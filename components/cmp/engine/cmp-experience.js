import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {FIELD,MACHINE,initialHeight} from './cmp-process.js';

export function mountExperience(container,process,{onProbe=()=>{},onSelect=()=>{},onFrame=()=>{},translate=value=>value}={}){
  const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.93;renderer.setClearColor('#25282b');
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.VSMShadowMap;
  renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label',translate('CMP旋转机台和联动的工作面放大视图，可拖动旋转和点选部件'));
  container.replaceChildren(renderer.domElement);
  const scene=new T.Scene();scene.background=new T.Color('#25282b');scene.fog=new T.Fog('#25282b',40,110);
  const camera=new T.PerspectiveCamera(34,1,.07,160);const controls=new OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true;controls.dampingFactor=.09;controls.enablePan=false;controls.minDistance=2.5;controls.maxDistance=70;controls.maxPolarAngle=Math.PI*.51;
  const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();scene.environment=pmrem.fromScene(room,.07).texture;scene.environmentIntensity=.36;room.dispose();
  scene.add(new T.HemisphereLight('#e9f1fa','#262424',.3));
  const key=new T.DirectionalLight('#fff4df',3.2);key.position.set(-6,13,8);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-13,right:13,top:12,bottom:-10,far:50});key.shadow.normalBias=.018;key.shadow.bias=-.00012;key.shadow.radius=4;key.shadow.blurSamples=8;scene.add(key);
  const rim=new T.DirectionalLight('#d9e8fa',1);rim.position.set(7,9,-8);scene.add(rim);
  const fill=new T.DirectionalLight('#fff7ed',.25);fill.position.set(2,3,14);scene.add(fill);
  let seed=3201;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const textures=[];function finishMap(kind){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#929292';x.fillRect(0,0,512,512);for(let i=0;i<15000;i++){const v=100+rnd()*70;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(rnd()*512,rnd()*512,kind==='brush'?18:1,1)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,3);textures.push(t);return t}
  const brush=finishMap('brush'),pore=finishMap('pore');
  const mats={white:new T.MeshPhysicalMaterial({name:'Ceramic white coated housing',color:'#d9dcd6',roughness:.4,metalness:.04,clearcoat:.12,clearcoatRoughness:.35}),
    edge:new T.MeshStandardMaterial({name:'Brushed stainless interfaces',color:'#899397',metalness:1,roughness:.24,roughnessMap:brush}),
    dark:new T.MeshStandardMaterial({name:'Drive couplings',color:'#30383b',metalness:.65,roughness:.42}),
    pad:new T.MeshStandardMaterial({name:'Porous polyurethane pad',color:'#a69670',roughness:.86,metalness:0,bumpMap:pore,bumpScale:.009}),
    groove:new T.MeshStandardMaterial({name:'Recessed pad channels',color:'#695e45',roughness:.91}),
    silicon:new T.MeshPhysicalMaterial({name:'Silicon wafer',color:'#4b596b',metalness:.75,roughness:.22,clearcoat:.4}),
    film:new T.MeshPhysicalMaterial({name:'Illustrative surface film',color:'#c7a56c',metalness:.35,roughness:.64,bumpMap:pore,bumpScale:.012,clearcoat:.05}),
    membrane:new T.MeshStandardMaterial({name:'Flexible membrane simplified',color:'#617f85',roughness:.56}),
    air:new T.MeshPhysicalMaterial({name:'Pressure cavity explanatory volume',color:'#92c5ca',transparent:true,opacity:.15,roughness:.5,depthWrite:false}),
    ring:new T.MeshStandardMaterial({name:'Polymer retaining ring',color:'#a7a49b',roughness:.48}),
    dielectric:new T.MeshStandardMaterial({name:'Underlying dielectric illustrative',color:'#d7ccb3',roughness:.48}),
    liquid:new T.MeshPhysicalMaterial({name:'Slurry illustration',color:'#d5e2df',roughness:.3,transparent:true,opacity:.6,metalness:.03})};
  const apparatus=new T.Group();apparatus.position.set(-3.4,0,-.3);scene.add(apparatus);
  let part='body';const clickables=[];
  function mesh(g,m,p,parent=apparatus){const o=new T.Mesh(g,m);o.position.set(...p);o.castShadow=true;o.receiveShadow=true;o.userData.part=part;parent.add(o);clickables.push(o);return o}
  function cyl(r,h,y,m,parent=apparatus,x=0,z=0){const b=Math.min(.035,h*.18,r*.05);const p=[[0,-h/2],[r-b,-h/2],[r,-h/2+b],[r,h/2-b],[r-b,h/2],[0,h/2]].map(a=>new T.Vector2(...a));return mesh(new T.LatheGeometry(p,128),m,[x,y,z],parent)}
  function ann(ro,ri,h,y,m,parent=apparatus,start=0,length=Math.PI*2){const s=new T.Shape();s.absarc(0,0,ro,start,start+length,false);s.lineTo(ri*Math.cos(start+length),ri*Math.sin(start+length));s.absarc(0,0,ri,start+length,start,true);s.closePath();const bevel=m===mats.white?Math.min(.055,h*.15):Math.min(.008,h*.08);const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSegments:4,bevelSize:bevel,bevelThickness:bevel,curveSegments:100});g.rotateX(-Math.PI/2);return mesh(g,m,[0,y-h/2,0],parent)}
  function box(w,h,d,p,m,parent=apparatus,r=.06){return mesh(new RoundedBoxGeometry(w,h,d,4,Math.min(r,h/3,w/4,d/4)),m,p,parent)}
  function tube(points,r,m,parent=apparatus){const c=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));return mesh(new T.TubeGeometry(c,48,r,12,false),m,[0,0,0],parent)}
  function arm(parent,a,b,w=.8,h=.4){
    const va=new T.Vector3(...a),v=new T.Vector3(...b).sub(va),length=Math.hypot(v.x,v.z),ra=w*.68,rb=w*.51;
    const s=new T.Shape();s.moveTo(0,-ra);s.lineTo(length,-rb);s.absarc(length,0,rb,-Math.PI/2,Math.PI/2,false);s.lineTo(0,ra);s.absarc(0,0,ra,Math.PI/2,Math.PI*1.5,false);s.closePath();
    const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:.045,bevelThickness:.035,bevelSegments:6,curveSegments:48});g.rotateX(-Math.PI/2);
    const o=mesh(g,mats.white,[a[0],a[1]-h/2,a[2]],parent);o.rotation.y=-Math.atan2(v.z,v.x);return o;
  }
  function turnedShell(parent,cut,start,length){
    // One continuous machined/coated shell, including the shoulder and crown.
    // Its inner contour clears the backplate; the polymer retainer is separate.
    const profile=[[1.57,.145],[1.71,.145],[1.765,.16],[1.8,.19],[1.82,.24],[1.82,.43],[1.813,.5],[1.79,.57],[1.745,.635],[1.68,.685],[1.58,.72],[1.42,.745],[1.19,.76],[.82,.765],[.5,.765],[.47,.74],[.47,.685],[1.32,.665],[1.46,.61],[1.53,.52],[1.57,.42],[1.57,.145]];
    mesh(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),192,Math.PI/2+start,length),mats.white,[0,0,0],parent);
    if(cut){const s=new T.Shape(profile.map(p=>new T.Vector2(...p)));const cap=new T.ShapeGeometry(s);const material=mats.white.clone();material.side=T.DoubleSide;for(const angle of [start,start+length]){const o=mesh(cap.clone(),material,[0,0,0],parent);o.rotation.y=angle}}
  }
  // Large quiet shapes establish the apparatus; engineering relationships come
  // from the source set, not from guessing identities in a film frame.
  cyl(4.42,1.05,.63,mats.white);cyl(4.38,.13,1.22,mats.edge);cyl(4.34,.17,1.32,mats.dark);
  ann(4.57,4.37,.22,1.38,mats.white);ann(4.59,4.44,.065,1.51,mats.edge);
  const PAD=1.56,padSpin=new T.Group();apparatus.add(padSpin);part='pad';
  // Pad base is below the deepest groove, never coplanar with the top mesh.
  cyl(4.3,.14,PAD-.105,mats.groove,padSpin);
  const rr=[0];for(let r=.13;r<4.27;r+=.13)rr.push(r-.009,r-.005,r+.005,r+.009);rr.push(4.3);
  const seg=384,pos=[],uv=[],idx=[];
  for(let j=0;j<rr.length;j++){const r=rr[j];let dep=Math.abs(r/.13-Math.round(r/.13))*.13<.006&&r>.05?.018:0;
    for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2;const radial=Math.abs(Math.sin(a*8))<.018&&r>.3?.018:0;pos.push(Math.sin(a)*r,PAD-Math.max(dep,radial),Math.cos(a)*r);uv.push(Math.sin(a)*r/8.6+.5,Math.cos(a)*r/8.6+.5);if(j<rr.length-1&&i<seg){const k=j*(seg+1)+i;idx.push(k,k+seg+1,k+1,k+1,k+seg+1,k+seg+2)}}}
  const padGeo=new T.BufferGeometry();padGeo.setAttribute('position',new T.Float32BufferAttribute(pos,3));padGeo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));padGeo.setIndex(idx);padGeo.computeVertexNormals();mesh(padGeo,mats.pad,[0,0,0],padSpin);
  box(.055,.012,.2,[0,PAD+.006,4.24],mats.white,padSpin,.005);
  const head=new T.Group();head.position.set(MACHINE.headX,PAD,MACHINE.headZ);apparatus.add(head);part='head';
  const fullHead=new T.Group(),cutHead=new T.Group();head.add(fullHead,cutHead);
  function buildHead(parent,cut){const start=cut?.03*Math.PI:0,len=cut?1.25*Math.PI:Math.PI*2;
    const R=(ro,ri,h,y,m)=>ann(ro,ri,h,y,m,parent,start,len);
    R(1.78,1.55,.13,.07,mats.ring); // Retaining ring, outside the wafer.
    R(MACHINE.waferRadius,.001,.035,.0175,mats.film); // Face-down processed film: bottom at pad.
    R(MACHINE.waferRadius,.001,.06,.065,mats.silicon);R(1.51,.001,.035,.113,mats.membrane);
    // Functional multi-zone section, explicitly simplified, not seven copied
    // coplanar chambers from EBARA's non-limiting example.
    for(const [ri,ro] of [[.001,.52],[.56,1.02],[1.06,1.49]])R(ro,ri,.15,.205,mats.air);
    for(const r of [.54,1.04,1.5])R(r+.014,r-.014,.15,.205,mats.membrane);
    R(1.48,.001,.10,.33,mats.edge);turnedShell(parent,cut,start,len);
    R(1.735,1.575,.018,.147,mats.dark);
    R(.52,.001,.14,.84,mats.edge);R(.32,.001,.52,1.15,mats.edge);R(.59,.001,.14,1.48,mats.white);
  }
  buildHead(fullHead,false);buildHead(cutHead,true);cutHead.visible=false;
  // Main carrier arm and separate fixed support; vertical position follows lift.
  const carriage=new T.Group();apparatus.add(carriage);
  cyl(.61,2.82,1.79,mats.white,apparatus,-3.0,-2.25);cyl(.62,.46,2.35,mats.dark,apparatus,-3,-2.25);cyl(.63,.12,3.23,mats.edge,apparatus,-3,-2.25);
  const liftGuide=cyl(.31,1,3.11,mats.edge,apparatus,-3,-2.25);
  arm(carriage,[-3,3.11,-2.25],[1.25,3.11,-.64],.94,.43);
  cyl(.48,.10,3.36,mats.white,carriage,-3,-2.25);cyl(.39,.10,3.36,mats.white,carriage,1.25,-.64);
  cyl(.39,.4,3.05,mats.dark,carriage,1.25,-.64);
  // Independent conditioner from the generic rotary CMP topology.
  part='conditioner';const conditioning=new T.Group();conditioning.position.set(-2.2,0,1.3);apparatus.add(conditioning);
  cyl(.72,.18,PAD+.12,mats.dark,conditioning);cyl(.65,.07,PAD+.035,mats.edge,conditioning);cyl(.22,.6,PAD+.45,mats.edge,conditioning);
  const condSpin=cyl(.38,.31,PAD+.86,mats.white,conditioning);
  cyl(.48,1.9,1.4,mats.white,apparatus,-4.1,2.15);cyl(.49,.45,2.01,mats.dark,apparatus,-4.1,2.15);
  arm(apparatus,[-4.1,2.44,2.15],[-2.2,2.44,1.3],.76,.36);
  cyl(.43,.09,2.66,mats.white,apparatus,-4.1,2.15);cyl(.33,.09,2.66,mats.white,apparatus,-2.2,1.3);
  // Slurry nozzle is a separate fixed path to the pad.
  part='slurry';tube([[-3.7,.5,-3.3],[-3.7,2.25,-3.3],[-2.4,2.45,-2.9],[-1.2,2.4,-1.5],[-1.2,2.1,-1.5]],.065,mats.edge);
  const drops=new T.InstancedMesh(new T.SphereGeometry(.023,8,6),mats.liquid,26);drops.userData.part='slurry';apparatus.add(drops);const dummy=new T.Object3D();
  // A separate rotated enlargement of the SAME surface on the downward-facing
  // wafer. This object is an observation view, not another wafer in the machine.
  part='surface';const sample=new T.Group();sample.position.set(5.2,.72,1.0);scene.add(sample);
  box(FIELD.width,.28,FIELD.depth,[0,.14,0],mats.silicon,sample,.035);
  box(FIELD.width,.18,FIELD.depth,[0,.37,0],mats.dielectric,sample,.025);
  box(FIELD.width,.12,FIELD.depth,[0,.52,0],mats.edge,sample,.018);
  const geom=new T.PlaneGeometry(FIELD.width,FIELD.depth,FIELD.nx,FIELD.nz);geom.rotateX(-Math.PI/2);
  const field=mesh(geom,mats.film,[0,0,0],sample);field.name='Same processed surface · rotated enlargement';field.castShadow=true;
  const skirtPos=[],skirtIdx=[];const boundary=[];
  for(let i=0;i<=FIELD.nx;i++)boundary.push([-FIELD.width/2+i/FIELD.nx*FIELD.width,FIELD.depth/2]);
  for(let i=1;i<=FIELD.nz;i++)boundary.push([FIELD.width/2,FIELD.depth/2-i/FIELD.nz*FIELD.depth]);
  for(let i=1;i<=FIELD.nx;i++)boundary.push([FIELD.width/2-i/FIELD.nx*FIELD.width,-FIELD.depth/2]);
  for(let i=1;i<FIELD.nz;i++)boundary.push([-FIELD.width/2,-FIELD.depth/2+i/FIELD.nz*FIELD.depth]);
  boundary.forEach(([x,z],i)=>{skirtPos.push(x,.58,z,x,initialHeight(x,z),z);const n=(i+1)%boundary.length;skirtIdx.push(i*2,n*2,i*2+1,i*2+1,n*2,n*2+1)});
  const skirtGeo=new T.BufferGeometry();skirtGeo.setAttribute('position',new T.Float32BufferAttribute(skirtPos,3));skirtGeo.setIndex(skirtIdx);skirtGeo.computeVertexNormals();mesh(skirtGeo,mats.film,[0,0,0],sample);
  const probe=new T.Group();sample.add(probe);const dot=new T.Mesh(new T.SphereGeometry(.05,16,12),new T.MeshBasicMaterial({color:'#e9f3ef'}));probe.add(dot);
  const guide=new T.Line(new T.BufferGeometry(),new T.LineBasicMaterial({color:'#d6e8ec',transparent:true,opacity:.8}));sample.add(guide);
  const ground=new T.Mesh(new T.PlaneGeometry(300,300),new T.MeshStandardMaterial({color:'#16181b',roughness:.9,metalness:0}));ground.rotation.x=-Math.PI/2;ground.position.y=.02;ground.receiveShadow=true;scene.add(ground);
  // Lightly visible floor notation is grounded to the reference's technical
  // stage. It is not drawn over the user interface.
  const grid=new T.GridHelper(100,100,'#34363a','#303236');grid.position.y=.023;grid.material.transparent=true;grid.material.opacity=.14;scene.add(grid);
  const rt=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,samples:4});
  const composer=new EffectComposer(renderer,rt);composer.addPass(new RenderPass(scene,camera));
  const ao=new GTAOPass(scene,camera,1,1);ao.blendIntensity=.7;ao.updateGtaoMaterial({radius:.5,distanceExponent:2,thickness:.7,scale:1,samples:16});composer.addPass(ao);composer.addPass(new OutputPass());
  const overlays=document.createElement('div');overlays.className='object-labels';container.append(overlays);
  const leaders=document.createElementNS('http://www.w3.org/2000/svg','svg');leaders.classList.add('section-leaders');overlays.append(leaders);
  const labelDefs=[{id:'head',text:'载头',p:()=>head.getWorldPosition(new T.Vector3()).add(new T.Vector3(.7,1.2,0))},{id:'pad',text:'抛光垫',p:()=>apparatus.localToWorld(new T.Vector3(-2.9,1.58,1.7))},{id:'conditioner',text:'修整器',p:()=>apparatus.localToWorld(new T.Vector3(-2.2,2.5,1.3))},{id:'surface',text:'工作面放大 · 已翻转',p:()=>sample.localToWorld(new T.Vector3(0,1.6,-FIELD.depth/2-.3))},
    ...[{text:'柔性膜',p:[.896,.113,-.084],offset:[-150,-60]},{text:'晶圆 · 加工面朝下',p:[.896,.065,-.084],offset:[-130,65]},{text:'保持环',p:[1.67,.07,-.157],offset:[125,65]},{text:'压力腔（简化）',p:[.896,.23,-.084],offset:[120,-105]}].map(l=>({...l,id:'head',detail:true,p:()=>head.localToWorld(new T.Vector3(...l.p))}))];
  labelDefs.forEach(l=>{l.el=document.createElement('button');l.el.textContent=translate(l.text);l.el.dataset.object=l.detail?'section':l.id;l.el.addEventListener('click',()=>select(l.id));overlays.append(l.el);if(l.detail){l.line=document.createElementNS('http://www.w3.org/2000/svg','path');leaders.append(l.line)}});
  const originals=[];for(const o of clickables){if(!o.material.isMeshStandardMaterial)continue;o.material=o.material.clone();o.userData.baseColor=o.material.color.clone();o.userData.baseEmissive=o.material.emissive.clone();originals.push(o)}
  let selected=null,section=false,view='scene',probeX=0,probeZ=0,lastDose=-1,disposed=false,elapsed=0,transition=null;
  function select(id){selected=selected===id?null:id;for(const o of originals){const own=o.userData.part===selected||(selected==='head'&&o.userData.part==='head');o.material.color.copy(o.userData.baseColor).multiplyScalar(selected&&!own?.64:1);o.material.emissive.copy(o.userData.baseEmissive);if(own)o.material.emissive.set('#112a2d')}
    labelDefs.forEach(l=>l.el.setAttribute('aria-pressed',String(l.id===selected)));onSelect(selected);
  }
  function setSection(value){section=value;fullHead.visible=!section;cutHead.visible=section;}
  const raycaster=new T.Raycaster(),pointer=new T.Vector2();let down;
  function pick(event,click=false){const r=renderer.domElement.getBoundingClientRect();pointer.set((event.clientX-r.left)/r.width*2-1,-(event.clientY-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects([apparatus,sample],true);const hit=hits.find(h=>h.object.isMesh);if(!hit)return;
    if(hit.object===field){const p=field.worldToLocal(hit.point.clone());probeX=p.x;probeZ=p.z;onProbe({x:probeX,z:probeZ});if(click)select('surface')}else if(click)select(hit.object.userData.part||null);
  }
  renderer.domElement.addEventListener('pointerdown',e=>down={x:e.clientX,y:e.clientY});renderer.domElement.addEventListener('pointermove',e=>{if(!e.buttons)pick(e)});renderer.domElement.addEventListener('pointerup',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<5)pick(e,true)});
  const baseDirection=new T.Vector3(4,9.5,24).normalize();
  function fit(animate=true){let bounds,target,direction=baseDirection.clone();const mobile=container.clientWidth<650;
    if(view==='surface'){bounds=new T.Box3().setFromObject(sample);target=bounds.getCenter(new T.Vector3());direction=new T.Vector3(7,8,12).normalize()}
    else if(view==='contact'){head.updateMatrixWorld(true);bounds=new T.Box3().setFromObject(head);target=bounds.getCenter(new T.Vector3());direction=new T.Vector3(5,.65,7).normalize()}
    else {bounds=new T.Box3(new T.Vector3(-8.1,.1,-4.65),new T.Vector3(8.1,3.7,4.3));target=new T.Vector3(-.3,1.5,.2);if(mobile){target.set(0,1.3,1.2);direction=new T.Vector3(1,18,22).normalize()}}
    const right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),direction).normalize(),up=new T.Vector3().crossVectors(direction,right).normalize(),tan=Math.tan(T.MathUtils.degToRad(camera.fov/2));let distance=0;
    const consider=p=>{p.sub(target);const depth=p.dot(direction);distance=Math.max(distance,Math.abs(p.dot(right))/(tan*camera.aspect*.92)+depth,Math.abs(p.dot(up))/(tan*.8)+depth)};
    if(view==='scene'){scene.updateMatrixWorld(true);for(const root of [apparatus,sample])root.traverse(o=>{const a=o.geometry?.attributes.position;if(!a||!o.visible)return;for(let i=0;i<a.count;i+=4)consider(new T.Vector3().fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld))})}
    else for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z])consider(new T.Vector3(x,y,z));
    const position=target.clone().addScaledVector(direction,distance);if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches){camera.position.copy(position);controls.target.copy(target);controls.update();transition=null}else transition={p:position,t:target};
  }
  controls.addEventListener('start',()=>transition=null);
  function setView(v){view=v;if(v==='contact')setSection(true);fit()}
  function setProbe(x,z=probeZ){probeX=Math.max(-FIELD.width/2,Math.min(FIELD.width/2,x));probeZ=Math.max(-FIELD.depth/2,Math.min(FIELD.depth/2,z))}
  function updateField(){const a=geom.attributes.position;for(let i=0;i<a.count;i++)a.setY(i,process.height(a.getX(i),a.getZ(i)));a.needsUpdate=true;geom.computeVertexNormals();const b=skirtGeo.attributes.position;boundary.forEach(([x,z],i)=>b.setY(i*2+1,process.height(x,z)));b.needsUpdate=true;skirtGeo.computeVertexNormals();lastDose=process.get().dose}
  function resize(){const {width,height}=container.getBoundingClientRect();if(!width||!height)return;const narrow=width<650;apparatus.position.set(narrow?-.65:-3.4,0,narrow?-2.2:-.3);sample.position.set(narrow?.35:5.2,.72,narrow?6.3:1.0);renderer.setSize(width,height,false);composer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix();fit(false)}
  const ro=new ResizeObserver(resize);ro.observe(container);const clock=new T.Timer();let frame=0,lastUI=0;
  function tick(ts){if(disposed)return;clock.update(ts);const dt=Math.min(.05,clock.getDelta());elapsed+=dt;process.advance(dt);const s=process.get();if(s.running){padSpin.rotation.y+=dt*s.padRPM*Math.PI*2/60;fullHead.rotation.y+=dt*s.headRPM*Math.PI*2/60;condSpin.rotation.y+=dt*.8}
    head.position.y=T.MathUtils.damp(head.position.y,PAD+(s.lift?1.45:0),7,dt);carriage.position.y=head.position.y-PAD;
    const extension=carriage.position.y+.12;liftGuide.scale.y=extension;liftGuide.position.y=3.05+extension/2;
    drops.visible=s.running&&s.slurry;for(let i=0;i<26;i++){const q=(elapsed*1.5+i/26)%1;dummy.position.set(-1.2+.025*Math.sin(i*5),2.12-q*.55,-1.5+.02*Math.cos(i*3));dummy.scale.set(.8,1.5,.8);dummy.updateMatrix();drops.setMatrixAt(i,dummy.matrix)}drops.instanceMatrix.needsUpdate=true;
    if(Math.abs(s.dose-lastDose)>.0003)updateField();
    if(transition){const k=1-Math.exp(-dt*7);camera.position.lerp(transition.p,k);controls.target.lerp(transition.t,k);if(camera.position.distanceTo(transition.p)<.005)transition=null}controls.update();camera.updateMatrixWorld();
    const h=process.height(probeX,probeZ);dot.position.set(probeX,h+.035,probeZ);guide.geometry.dispose();const path=[];for(let i=0;i<=FIELD.nx;i++){const x=-FIELD.width/2+i/FIELD.nx*FIELD.width;path.push(new T.Vector3(x,process.height(x,probeZ)+.014,probeZ))}guide.geometry=new T.BufferGeometry().setFromPoints(path);
    labelDefs.forEach(l=>{const p=l.p().project(camera),w=container.clientWidth,h=container.clientHeight,narrow=w<650;const hidden=Math.abs(p.x)>.97||Math.abs(p.y)>.95||p.z>1||(view==='contact'&&!l.detail)||(l.detail&&(view!=='contact'||!section))||(view==='surface'&&l.id!=='surface')||(narrow&&view==='scene'&&!['head','surface'].includes(l.id));l.el.hidden=hidden;
      const ax=(p.x*.5+.5)*w,ay=(-p.y*.5+.5)*h,ox=l.offset?.[0]||0,oy=l.offset?.[1]||0;const x=Math.max(65,Math.min(w-65,ax+ox*(narrow?.47:1))),y=Math.max(75,Math.min(h-50,ay+oy));l.el.style.left=`${x}px`;l.el.style.top=`${y}px`;if(l.line){l.line.style.display=hidden?'none':'';l.line.setAttribute('d',`M${ax},${ay}L${x},${y}`)}
    });
    composer.render();if(ts-lastUI>90){lastUI=ts;onFrame({...s,selected,section,view,probeX,probeZ,probeHeight:h,settled:!transition})}frame=requestAnimationFrame(tick);
  }
  updateField();resize();frame=requestAnimationFrame(tick);container.dataset.ready='true';
  return {select,setSection,setView,setProbe,getState:()=>({...process.get(),selected,section,view,probeX,probeZ,settled:!transition}),async exportScene(){const {GLTFExporter}=await import('three/addons/exporters/GLTFExporter.js');const g=new T.Group();g.add(apparatus.clone(true),sample.clone(true));const data=await new GLTFExporter().parseAsync(g,{binary:true,onlyVisible:true});return{data:Array.from(new Uint8Array(data)),camera:{position:camera.position.toArray(),target:controls.target.toArray(),fov:camera.fov},state:this.getState()}},dispose(){disposed=true;cancelAnimationFrame(frame);ro.disconnect();controls.dispose();const geometries=new Set(),materials=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>materials.add(m))});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());scene.environment?.dispose();pmrem.dispose();ao.dispose();composer.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();overlays.remove()}};
}

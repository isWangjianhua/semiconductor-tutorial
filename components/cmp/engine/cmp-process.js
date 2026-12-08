// A qualitative contact / planarization experiment, not a process recipe.
// Rotary kinematics: Zhao & Lu (2013), Eq.1. No nm/min calibration.
export const FIELD={width:5.6,depth:4.1,nx:96,nz:70};
export const MACHINE={headX:1.25,headZ:-.64,waferRadius:1.53,eccentricity:Math.hypot(1.25,.64)};
const TAU=2*Math.PI;
export function relativeSpeed(padRPM,headRPM,e=MACHINE.eccentricity,radius=MACHINE.waferRadius){
  const wp=padRPM*TAU/60,wh=headRPM*TAU/60;let total=0,n=0;
  for(let j=0;j<5;j++)for(let i=0;i<24;i++){const r=Math.sqrt((j+.5)/5)*radius,a=i*TAU/24;const x=r*Math.cos(a),z=r*Math.sin(a);total+=Math.hypot(-(wp-wh)*z,wp*e+(wp-wh)*x);n++}
  return total/n;
}
export function initialHeight(x,z){
  const waves=.045*Math.sin(x*5.1+z*2.4)+.025*Math.cos(z*8.8-x*1.8)+.016*Math.sin(x*12.8+z*11.2);
  const hills=.25*Math.exp(-((x+1.3)**2/.38+(z-.65)**2/.65))+.24*Math.exp(-((x-.65)**2/.75+(z+.7)**2/.35));
  const cells=Math.pow(.5+.5*Math.sin(x*2.8+.3),4)*Math.pow(.5+.5*Math.cos(z*3.1),3)*.24;
  return .92+waves+hills+cells;
}
export function heightAt(x,z,dose){
  // Contact-weighted peak removal is an explicit didactic approximation.
  const base=.82,delta=Math.max(0,initialHeight(x,z)-base);
  return Math.max(.65,base-.026*dose+delta*Math.exp(-1.7*dose));
}
const REF_SPEED=relativeSpeed(45,35);
export function createProcess(){
  const s={time:0,dose:0,running:false,pressure:1,padRPM:45,headRPM:35,lift:false,slurry:true};
  let history=[{time:0,dose:0}],replayEnd=0;
  function enabled(){return !s.lift&&s.slurry&&s.pressure>0&&relativeSpeed(s.padRPM,s.headRPM)>1e-9}
  function set(patch){Object.assign(s,patch);s.pressure=Math.max(0,Math.min(2,s.pressure));s.padRPM=Math.max(0,Math.min(90,s.padRPM));s.headRPM=Math.max(0,Math.min(90,s.headRPM));return get()}
  function advance(dt){if(!s.running||dt<=0)return get();
    if(s.time<replayEnd-1e-6){history=history.filter(h=>h.time<s.time);history.push({time:s.time,dose:s.dose});replayEnd=s.time}
    dt=Math.min(dt,.1);s.time+=dt;
    if(enabled())s.dose+=dt*.055*s.pressure*relativeSpeed(s.padRPM,s.headRPM)/REF_SPEED;
    history.push({time:s.time,dose:s.dose});replayEnd=s.time;
    if(history.length>20000)history=history.filter((_,i)=>i%2===0);
    return get();
  }
  function seek(time){s.running=false;s.time=Math.max(0,Math.min(replayEnd,time));let i=0;while(i<history.length-2&&history[i+1].time<s.time)i++;
    const a=history[i],b=history[Math.min(i+1,history.length-1)],f=(s.time-a.time)/Math.max(1e-9,b.time-a.time);s.dose=a.dose+(b.dose-a.dose)*Math.max(0,Math.min(1,f));return get();
  }
  function reset(){s.time=s.dose=0;history=[{time:0,dose:0}];replayEnd=0;return get()}
  function get(){const speed=relativeSpeed(s.padRPM,s.headRPM);return {...s,speed,normalizedSpeed:speed/REF_SPEED,removing:s.running&&enabled(),historyEnd:replayEnd,remainingRelief:Math.exp(-1.7*s.dose),model:'定性接触加权平整化；非真实材料去除率'}}
  return {set,advance,seek,reset,get,height:(x,z)=>heightAt(x,z,s.dose)};
}

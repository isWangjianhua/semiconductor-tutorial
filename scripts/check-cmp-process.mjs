import assert from 'node:assert/strict';
import test from 'node:test';
import {FIELD,MACHINE,createProcess,heightAt,initialHeight,relativeSpeed} from '../components/cmp/engine/cmp-process.js';

const near=(actual,expected,message,tolerance=1e-9)=>assert.ok(Math.abs(actual-expected)<=tolerance,`${message}: ${actual} ≠ ${expected}`);
const advance=(process,seconds)=>{for(let remaining=seconds;remaining>1e-10;){const dt=Math.min(.05,remaining);process.advance(dt);remaining-=dt;}return process.get();};
const points=[[-2.4,-1.6],[-1.3,.65],[.4,.3],[.65,-.7],[2.5,1.7]];
const snapshot=process=>({state:process.get(),heights:points.map(([x,z])=>process.height(x,z))});
const sameSurface=(process,previous,message)=>{
  near(process.get().dose,previous.state.dose,`${message}: accumulated removal stays`);
  points.forEach(([x,z],i)=>near(process.height(x,z),previous.heights[i],`${message}: height at ${x},${z} stays`));
};

test('rotary kinematics retains eccentric equal-RPM slip',()=>{
  near(MACHINE.eccentricity,Math.hypot(MACHINE.headX,MACHINE.headZ),'speed and visible geometry share eccentricity');
  const rpm=45,omega=rpm*2*Math.PI/60;
  near(relativeSpeed(rpm,rpm),omega*MACHINE.eccentricity,'equal-RPM eccentric slip is ωe');
  near(relativeSpeed(rpm,rpm,0),0,'coaxial equal-RPM surfaces have no slip');
  near(relativeSpeed(0,0),0,'both stopped have no slip');
  assert.ok(relativeSpeed(0,rpm)>0,'a rotating head over a stationary pad has slip');
  near(relativeSpeed(0,rpm*2),2*relativeSpeed(0,rpm),'head-only velocity scales with angular speed');
});

test('pressure changes affect only future accumulated removal',()=>{
  const changed=createProcess(),baseline=createProcess();
  changed.set({running:true,pressure:1});baseline.set({running:true,pressure:1});
  advance(changed,2);advance(baseline,2);
  const before=snapshot(changed);
  changed.set({pressure:2});sameSurface(changed,before,'changing pressure preserves the past');
  advance(changed,2);advance(baseline,2);
  near(changed.get().dose-before.state.dose,2*(baseline.get().dose-before.state.dose),'double pressure doubles subsequent dose');
  assert.ok(changed.height(.4,.3)<baseline.height(.4,.3),'larger subsequent dose lowers the same surface further');
});

test('lift, slurry-off, zero pressure and zero motion freeze existing removal',()=>{
  const process=createProcess();process.set({running:true});advance(process,2);
  for(const patch of [
    {lift:true},
    {lift:false,slurry:false},
    {slurry:true,pressure:0},
    {pressure:1,padRPM:0,headRPM:0},
  ]){
    const before=snapshot(process);process.set(patch);advance(process,1);
    sameSurface(process,before,JSON.stringify(patch));
    assert.ok(process.get().time>before.state.time,'experiment time can pass while removal is disabled');
    assert.equal(process.get().removing,false);
  }
  const before=snapshot(process);process.set({padRPM:45,headRPM:35});advance(process,1);
  assert.ok(process.get().dose>before.state.dose,'restoring contact conditions resumes from existing removal');
});

test('pause preserves time and accumulated surface',()=>{
  const process=createProcess();process.set({running:true});advance(process,2);
  const before=snapshot(process);process.set({running:false});advance(process,1);
  near(process.get().time,before.state.time,'paused experiment time stays');
  sameSurface(process,before,'pause');
});

test('seek replays stored dose, then continuation replaces the old future',()=>{
  const process=createProcess();process.set({running:true,pressure:1});advance(process,2);
  const atTwo=snapshot(process);process.set({pressure:2});advance(process,1);
  const oldAtThree=snapshot(process);advance(process,1);const atFour=snapshot(process);
  process.seek(0);near(process.get().dose,0,'initial recorded dose');
  points.forEach(([x,z])=>near(process.height(x,z),initialHeight(x,z),'initial recorded surface'));
  process.seek(2);sameSurface(process,atTwo,'seek to two seconds');
  process.seek(4);sameSurface(process,atFour,'seek forward to four seconds');
  process.seek(2);process.set({running:true,pressure:.5});advance(process,1);
  near(process.get().historyEnd,3,'new branch ends at its current time');
  assert.ok(process.get().dose<oldAtThree.state.dose,'new lower-pressure branch differs from the discarded future');
  const branch=snapshot(process);process.seek(4);
  near(process.get().time,3,'discarded future is no longer seekable');
  sameSurface(process,branch,'seek clamps to the new history end');
});

test('the full rendered field lowers monotonically and its relief converges',()=>{
  const doses=[0,.1,.5,1,2,4,8,12];
  const extents=doses.map(()=>({min:Infinity,max:-Infinity}));let count=0;
  for(let iz=0;iz<=FIELD.nz;iz++)for(let ix=0;ix<=FIELD.nx;ix++){
    const x=(ix/FIELD.nx-.5)*FIELD.width,z=(iz/FIELD.nz-.5)*FIELD.depth;
    let previous=Infinity;
    doses.forEach((dose,i)=>{
      const h=heightAt(x,z,dose);
      assert.ok(Number.isFinite(h),'surface height remains finite');
      assert.ok(h<=previous+1e-12,`removal cannot raise ${x},${z} at dose ${dose}`);
      if(i===0)near(h,initialHeight(x,z),'zero dose is the initial field');
      extents[i].min=Math.min(extents[i].min,h);extents[i].max=Math.max(extents[i].max,h);previous=h;
    });count++;
  }
  let previousRelief=Infinity;
  for(const {min,max} of extents){const relief=max-min;assert.ok(relief<=previousRelief+1e-12,'global peak-to-valley relief cannot grow');previousRelief=relief;}
  assert.equal(count,(FIELD.nx+1)*(FIELD.nz+1));
});

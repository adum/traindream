import * as T from 'three';
import {environment} from './line';

// Inks are given in display space, just like the colours in Batch. A district
// owns a sky, a haze colour, two reflected lights and a luminous accent.
export const districts = [
  // id, name, departure, zenith, horizon, haze, light, shadow, sun, water, tint
  ['coast',  'Floodline',    -.95, 0x231745,0xff3966,0x623975,0xff829b,0x2369e4,0xffcc5f,0x193e8f,0x42faff],
  ['field',  'Cinderworks',   262, 0x1b1529,0xffb81d,0x995030,0xffb540,0x695875,0xfff8af,0x52202a,0xffab32],
  ['desert', 'Red Expanse',   461, 0x4c122c,0xff6c28,0xc13532,0xffbd64,0x7c3555,0xffed9d,0x8b272c,0xffae46],
  ['grove',  'Sporewood',     709, 0x130e39,0x9950e5,0x4d338e,0xff74cc,0x425cd0,0x8cfff1,0x27194a,0xd961ff],
  ['snow',   'Static Peaks',  940, 0x091030,0x47e2e6,0x205597,0x9ffaff,0x3564b9,0xfffee0,0x164670,0x55fff7],
  ['gorge',  'Acid Falls',   1151, 0x091c38,0xcce547,0x267b6e,0xdcff5b,0x147c8a,0xfff8b0,0x207962,0xb1ff40],
  ['bloom',  'Ghost Market', 1423, 0x231344,0xff456b,0x9b245e,0xff9478,0x663aab,0xffe4b6,0x40144b,0xff385e],
  ['reef',   'Blackwater',   1707, 0x07275c,0x17a5bc,0x0a4879,0x50fffa,0x234599,0xabffef,0x0e455b,0x28fcf5],
  ['clouds', 'Halo Array',   2025, 0x0c0835,0xff5450,0x55296f,0xffb143,0x6846cf,0xfff2c1,0x391960,0xff7716]
].map(([id,name,start,...hex],index)=>({
  id,name,start,index,ink:hex.map(c=>new T.Vector3(c>>16,c>>8&255,c&255).multiplyScalar(1/255))
}));

export function sectorAt(s){
  const e=environment(s);
  return districts.reduce((a,b)=>e[b.id]>e[a.id]?b:a);
}

const keys=['zenith','horizon','hazeInk','keyInk','fillInk','discInk','tideInk','signalInk'];
export function inks(){
  const u=Object.fromEntries(keys.map(k=>[k,{value:new T.Vector3()}]));
  u.regions={value:new T.Vector4()};
  u.ranges={value:new T.Vector4()};
  return {u,set(s){
    const e=environment(s+8);
    for(let i=0;i<keys.length;i++){
      const out=u[keys[i]].value.setScalar(0);
      for(const d of districts)if(e[d.id]>0)out.addScaledVector(d.ink[i],e[d.id]);
    }
    u.regions.value.set(e.coast,e.field,e.desert,e.grove);
    u.ranges.value.set(e.snow,e.gorge,e.bloom,e.clouds);
  }};
}
export const inkUniforms=`
uniform vec3 zenith,horizon,hazeInk,keyInk,fillInk,discInk,tideInk,signalInk;
uniform vec4 regions,ranges;
`;

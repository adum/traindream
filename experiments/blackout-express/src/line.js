import {sin,cos,atan,max,sqrt,smooth,floor} from './shapes';
// Track stations run towards -Z. Horizontal bends and grades have different periods.
export const BLOCK=48, SPEED=12.5;
export const X=s=>-22*cos((s-16)/43)-4.5*cos((s-12)/23.5)+20*sin((s-6)/86)+21*cos((s+31)/133);
export const slope=s=>22/43*sin((s-16)/43)+4.5/23.5*sin((s-12)/23.5)+20/86*cos((s-6)/86)-21/133*sin((s+31)/133);
export const height=s=>9.6+1.56*sin((s+41)/78)+.68*cos((s+2)/36)+.9*sin(s/143);
export const stretch=s=>sqrt(1+slope(s)**2);
export function advance(s,len){
  const d=len/stretch(s);
  return s+len/stretch(s+d*.5);
}
export function frame(s){
  const t=atan(slope(s)),x=X(s),y=height(s),r=cos(t),v=sin(t);
  return {s,t,x,y,r,v,at:(a,b=0,d=0)=>[x+a*r-d*v,y+b,-s+a*v+d*r]};
}
// Align the districts to blocks so architecture can extend across seams.
export const ROUTE=50*BLOCK;
export function environment(s){
  const cycle=floor((s+48)/ROUTE),p=s+48-ROUTE*cycle;
  const band=(lo,hi)=>smooth(lo-53,lo+53,p)*(1-smooth(hi-53,hi+53,p));
  const field=band(247,465),desert=band(465,721),grove=band(721,945);
  const snow=band(945,1197),gorge=band(1197,1407),bloom=band(1407,1674);
  const reef=band(1674,1988),clouds=band(1988,2258);
  const coast=max(0,1-field-gorge-snow-bloom-grove-desert-reef-clouds);
  return {field,gorge,snow,bloom,coast,desert,grove,reef,clouds,cycle,p};
}
export function air(s){
  const {p}=environment(s);
  const arch=(lo,a,b,hi)=>smooth(lo,a,p)*(1-smooth(b,hi,p));
  const warm=arch(92,260,381,580),morning=arch(1070,1205,1264,1427);
  const eve=arch(1253,1464,1608,1771);
  const copper=arch(335,489,585,754);
  const night=arch(574,744,990,1230)+arch(1418,1573,1590,1738)*.731;
  const aurora=arch(759,930,1082,1180);
  const dark=night*.91+eve*.19+copper*.14;
  const dusk=arch(158,191,199,248);
  const reef=arch(1630,1705,1943,2012),clouds=arch(1925,2017,2171,2296);
  return {s,eve,morning,warm,copper,night,aurora,dark:dark+reef*.681,dusk,reef,clouds};
}

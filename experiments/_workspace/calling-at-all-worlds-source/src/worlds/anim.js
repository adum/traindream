// Small vertex and fragment snippets shared between worlds
export const LEAF = `void user(inout Surf s){ if(vM.x>.7&&vI.y>.05){ vec4 a=nz(vO*.55+vI.x),b=nz(vO*1.7+vI.x*2.); s.N=normalize(s.N+(a.xyw-.5)*.75+(b.yxw-.5)*.65); s.alb*=.62+a.x*.5+b.w*.42; s.ao*=.72+.4*b.x; } }`;
export const GRASS = `void user(inout Surf s){ s.N=normalize(mix(s.N,uUp,.72)); }`;
export const MILL = `void anim(inout vec3 p,inout vec3 n,float ph){ if(aMat.w>.9){ float a=uTime*.55+ph,c=cos(a),s=sin(a); vec3 q=p-vec3(-3.6,13.4,0.); q.yz=mat2(c,s,-s,c)*q.yz; p=q+vec3(-3.6,13.4,0.); n.yz=mat2(c,s,-s,c)*n.yz; } }`;
export const BOB = `void anim(inout vec3 p,inout vec3 n,float ph){ p.y+=sin(uTime*.35+ph)*2.; p.x+=sin(uTime*.13+ph*2.)*5.; p.z+=cos(uTime*.11+ph)*5.; }`;
export const FLAP = `void anim(inout vec3 p,inout vec3 n,float ph){ float id=floor(aMat.w*20.+.5); float w=sin(uTime*(7.+id*.35)+id*2.1); p.y+=abs(aMat.z*0.)+aCol.a*w*.9*sign(1.); float a=uTime*.12+ph; float R=46.; vec3 c=vec3(cos(a)*R,sin(uTime*.4+id)*2.,sin(a)*R); mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a)); p.xz=r*p.xz; p+=c; }`;
export const ROCK = `void user(inout Surf s){ vec4 a=nz(vO*.21+vI.x),b=nz(vO*.63+vI.x*2.),c=nz(vO*1.9); s.N=normalize(s.N+(a.xyw-.5)*.7+(b.yxw-.5)*.75+(c.xyw-.5)*.4); s.alb*=.66+.45*b.x+.35*(c.w-.2); s.ao*=.72+.4*b.y; }`;

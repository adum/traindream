import * as T from 'three';

// All passes work in the illustrator's sRGB palette. Alpha on opaque objects
// is a pen selector. Fine details like the crew need a different nib to a roof.
const vs=`
  varying vec2 at;
  void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const fs=`
  varying vec2 at;
  uniform sampler2D image;
  uniform vec2 stepUV;
  uniform float nib;
  uniform float water;
  uniform float drift;
  uniform highp sampler2D zBuffer;
  float depthAt(vec2 p){
    return 168./(560.-559.7*textureLod(zBuffer,p,0.).r);
  }
  float value(vec3 c){ return dot(c,vec3(.278,.61,.112)); }
  float noise(vec2 st){ return fract(52.982*fract(dot(st,vec2(.06711056,.00583715)))); }
`;

const extract=fs+`
  vec3 spark(vec2 offset){
    vec3 a=texture2D(image,at+stepUV*offset).rgb;
    return a*smoothstep(.68,.952,mix(value(a),max(a.r,max(a.g,a.b)),.56));
  }
  void main(){
    vec3 a=spark(vec2(-1.,-1.))+spark(vec2(-1.,1.))+spark(vec2(1.,1.))+spark(vec2(1.,-1.));
    gl_FragColor=vec4(a*.25,1.);
  }`;

const blur=fs+`
  void main(){
    vec3 sum=texture2D(image,at).rgb*.152;
    for(int i=0;i<2;i++){
      vec2 d=stepUV*(2.*float(i)-1.);
      sum+=.264*texture2D(image,at+d*1.447).rgb;
      sum+=.124*texture2D(image,at+d*3.374).rgb;
      sum+=.036*texture2D(image,at+d*5.261).rgb;
    }
    gl_FragColor=vec4(sum,1.);
  }`;

// A symmetric second difference suppresses marks on oblique planes. The
// stronger outer line belongs on the far side of a depth step, so it doesn't
// eat away at small lights, cables or eyes.
const contour=fs+`
  uniform float pixel;
  vec3 sampleAxis(vec2 u,float d,vec3 color){
    float a=depthAt(at-u),b=depthAt(at+u);
    float nearest=min(a,b);
    vec2 delta=(vec2(a,b)-d)/max(.0001,pixel*d);
    float curv=abs(delta.x+delta.y)/(1.+min(abs(delta.x),abs(delta.y)));
    float slope=smoothstep(1.1,4.1,curv);
    float seam=smoothstep(.51,3.42,curv);
    float outer=smoothstep(.006,.066,(d-nearest)/d)*slope;
    float inner=smoothstep(.01,.071,(max(a,b)-d)/d)*slope;
    vec3 c=texture2D(image,at-u).rgb,e=texture2D(image,at+u).rgb;
    vec3 contrast=max(color-c,color-e);
    float edge=smoothstep(.184,.531,value(contrast));
    float distanceFade=1.-smoothstep(46.,243.,min(d,nearest));
    return vec3(outer*(.26+.74*distanceFade),max(seam*.54,inner)*distanceFade,edge*distanceFade);
  }
  void main(){
    vec4 color=texture2D(image,at);
    float d=depthAt(at);
    vec3 x=sampleAxis(vec2(stepUV.x,0.),d,color.rgb);
    vec3 y=sampleAxis(vec2(0.,stepUV.y),d,color.rgb);
    gl_FragColor=vec4(max(x,y),color.a);
  }`;

// Resolve ink at the actual screen resolution. Filtering after drawing the
// black contour preserves very narrow white islands like eyes and rail glints.
const resolve=fs+`
  uniform float scale;
  void main(){
    vec2 q=.274*stepUV*scale;
    vec3 c=texture2D(image,at-q).rgb+texture2D(image,at+q).rgb;
    c+=texture2D(image,at+vec2(q.x,-q.y)).rgb+texture2D(image,at+vec2(-q.x,q.y)).rgb;
    gl_FragColor=vec4(c*.25,1.);
  }`;

const finish=fs+`
  uniform sampler2D keyline;
  uniform sampler2D lightMap;
  const vec3 black=vec3(.012,.009,.041);
  float spot(vec2 st,float radius) {
    float r=length(fract(st)-.5);
    return 1.-smoothstep(radius-.105,radius+.105,r);
  }
  void main(){
    vec4 paint=texture2D(image,at);
    vec3 c=paint.rgb;
    vec3 bloom=texture2D(lightMap,at).rgb;
    vec2 p=gl_FragCoord.xy;
    float d=depthAt(at);
    vec4 lines=texture2D(keyline,at);
    float far=1.-smoothstep(52.,214.,d);
    float inkWidth=mix(.56,1.,smoothstep(.18,.68,paint.a));
    float crew=1.-smoothstep(.13,.24,paint.a);
    float light=value(c);
    float lamp=smoothstep(.79,.994,max(c.r,max(c.g,c.b)))*smoothstep(.33,.73,light);
    float dry=.952+.104*sin(dot(p,vec2(.078,.036)))+.054*sin(dot(p,vec2(-.122,.221)));
    vec2 u=stepUV*nib*mix(.973,1.369,far)*dry*inkWidth;
    vec2 a=vec2(u.x,0.),b=vec2(0.,u.y);
    vec2 sw=texture2D(keyline,at-a).rg;
    vec2 se=texture2D(keyline,at+a).rg;
    vec2 nw=texture2D(keyline,at-b).rg;
    vec2 ne=texture2D(keyline,at+b).rg;
    vec2 wide=max(max(sw,se),max(nw,ne));
    float outline=max(lines.r,.918*wide.r);
    float ridges=max(.731*lines.g,.332*wide.g);
    float stroke=max(outline,max(ridges,lines.b*.662));
    // Dense pools of black at the junction of two strokes.
    float pool=dot(sw+se+nw+ne,vec2(.25,.098));
    stroke=max(stroke,pool*.757);
    stroke*=1.-.435*crew;
    stroke*=1.-.617*lamp;
    vec2 paper=p/max(.963,nib);
    vec2 grid=mat2(.866,-.5,.5,.866)*paper/3.95;
    float grain=noise(p)-.5;
    float halfTone=spot(grid,.215+.208*(1.-light));
    float weight=smoothstep(.055,.276,light)*(1.-smoothstep(.43,.793,light));
    // Coarse dot screen in the midtones, hand-hatched fill on dark planes.
    float line=abs(fract((paper.x+.62*paper.y+.508*sin(paper.y*.081))/4.64)-.5);
    float hatch=(1.-smoothstep(.026,.157,line))*smoothstep(.046,.121,light)*(1.-smoothstep(.192,.332,light));
    c=mix(c,black,(.246*halfTone*weight+.307*hatch)*(1.-.716*crew));
    c=mix(c,black,smoothstep(.0,.956,stroke)*.95);
    c+=bloom*(1.-c)*(.572-.193*stroke);
    if(water>.003){
      float a=(at.x-1.461)/(2.293-at.y)+drift*.092;
      float bands=.52+.24*sin(a*32.+drift*.478)+.19*sin(a*81.+drift*.364)+.13*sin(a*114.-drift*.466);
      float ray=.114*bands*bands+.074*smoothstep(.77,.84,bands);
      c+=vec3(.27,.87,1.)*water*ray*(.22+.78*at.y)*smoothstep(17.,91.,d);
    }
    float luma=value(c);
    c=mix(vec3(luma),c,1.086);
    float corner=smoothstep(.334,.734,length((at-vec2(.49,.51))*vec2(1.,.963)));
    c=mix(c,black,.221*corner);
    c+=grain*(.016+.025*weight);
    gl_FragColor=vec4(c,1.);
  }`;

export function lens(renderer,preview){
  const pixels=new T.WebGLRenderTarget(1,1,{
    depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),
    samples:Math.min(renderer.capabilities.maxSamples,4)
  });
  const a=new T.WebGLRenderTarget(1,1,{depthBuffer:false}),b=a.clone(),keyline=a.clone(),page=a.clone();
  const u={scale:{value:1},drift:{value:0},keyline:{value:keyline.texture},image:{value:null},lightMap:{value:a.texture},zBuffer:{value:pixels.depthTexture},
    stepUV:{value:new T.Vector2()},pixel:{value:0},nib:{value:1},water:{value:0}};
  const plate=new T.Scene(),cam=new T.Camera();
  const effect=code=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:code,uniforms:u,depthTest:false,depthWrite:false});
  const outlines=effect(contour),lights=effect(extract),filter=effect(blur),print=effect(finish),reduce=effect(resolve);
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),lights);
  quad.frustumCulled=false;plate.add(quad);
  function pass(material,input,target,x=1,y=1){
    quad.material=material;u.image.value=input.texture;
    u.stepUV.value.set(x/input.width,y/input.height);
    renderer.setRenderTarget(target);renderer.render(plate,cam);
  }
  function size(w,h,scale){
    u.scale.value=scale;
    pixels.setSize(w,h);
    if(scale>1)page.setSize(w,h);
    else page.setSize(1,1);
    keyline.setSize(w,h);
    a.setSize(Math.ceil(w/4),Math.ceil(h/4));b.setSize(a.width,a.height);
  }
  function show(scene,camera,climate){
    renderer.setRenderTarget(pixels);
    renderer.render(scene,camera);
    u.water.value=climate.reef;
    u.drift.value=camera.rotation.y+climate.scroll;
    u.pixel.value=2/(camera.projectionMatrix.elements[5]*pixels.height);
    u.nib.value=Math.min(2.028,Math.max(.59,1./(u.pixel.value*813)));
    pass(outlines,pixels,keyline);
    pass(lights,pixels,a);
    const radius=Math.max(.744,pixels.height*.00125);
    pass(filter,a,b,radius,0);
    pass(filter,b,a,0,radius);
    if(u.scale.value>1){
      pass(print,pixels,page);
      pass(reduce,page,null);
    }else pass(print,pixels,null);
  }
  return {size,show};
}

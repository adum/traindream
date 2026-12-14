/* Blackout Express | Includes Three.js, Copyright 2010-2025 three.js authors. MIT license in three-license.txt */
(()=>{var Nh=0,ic=1,Fh=2;var sc=1,Oh=2,ui=3,Kn=0,_n=1,Jt=2,Ii=0,ds=1,Kt=2,rc=3,oc=4,Bh=5,Zi=100,kh=101,zh=102,Vh=103,Hh=104,Gh=200,Wh=201,Xh=202,qh=203,Ho=204,Go=205,Yh=206,Zh=207,Jh=208,jh=209,$h=210,Kh=211,Qh=212,eu=213,tu=214,fa=0,da=1,pa=2,ps=3,ma=4,ga=5,xa=6,va=7,ac=0,nu=1,iu=2,Pi=0,su=1,ru=2,ou=3,au=4,lu=5,cu=6,hu=7;var lc=300,_s=301,ys=302,_a=303,ya=304,Gr=306,Ji=1e3,qi=1001,Wo=1002,En=1003,uu=1004;var Wr=1005;var An=1006,Ma=1007;var fi=1008;var di=1009,cc=1010,hc=1011,sr=1012,Sa=1013,Gn=1014,pi=1015,rr=1016,ba=1017,Ta=1018,or=1020,uc=35902,fc=1021,dc=1022,Wn=1023,pc=1024,mc=1025,$s=1026,ar=1027,Xr=1028,Ea=1029,gc=1030,Aa=1031;var wa=1033,qr=33776,Yr=33777,Zr=33778,Jr=33779,Ca=35840,Ra=35841,Ia=35842,Pa=35843,La=36196,Da=37492,Ua=37496,Na=37808,Fa=37809,Oa=37810,Ba=37811,ka=37812,za=37813,Va=37814,Ha=37815,Ga=37816,Wa=37817,Xa=37818,qa=37819,Ya=37820,Za=37821,jr=36492,Ja=36494,ja=36495,xc=36283,$a=36284,Ka=36285,Qa=36286;var Rr=2300,Xo=2301,Vo=2302,jl=2400,$l=2401,Kl=2402;var fu=3200,du=3201;var pu=0,mu=1,Li="",Nn="srgb",ms="srgb-linear",Ir="linear",It="srgb";var fs=7680;var Ql=519,gu=512,xu=513,vu=514,$r=515,_u=516,yu=517,Mu=518,Su=519,qo=35044;var vc="300 es",oi=2e3,Pr=2001;var Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wl=Math.PI/180,Yo=180/Math.PI;function Yi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Qd(n,e){return(n%e+e)%e}function Cl(n,e,t){return(1-t)*n+t*e}function ri(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Lt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],T=s[1],b=s[4],v=s[7],_=s[2],M=s[5],E=s[8];return r[0]=a*x+o*T+l*_,r[3]=a*g+o*b+l*M,r[6]=a*p+o*v+l*E,r[1]=c*x+h*T+f*_,r[4]=c*g+h*b+f*M,r[7]=c*p+h*v+f*E,r[2]=u*x+d*T+m*_,r[5]=u*g+d*b+m*M,r[8]=u*p+d*v+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=t*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Rl.makeScale(e,t)),this}rotate(e){return this.premultiply(Rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new je;function _c(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bu(){let n=Lr("canvas");return n.style.display="block",n}var fh={};function Kr(n){n in fh||(fh[n]=!0,console.warn(n))}function Tu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Eu(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Au(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var dh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ep(){let n={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Ir:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ms]:{primaries:e,whitePoint:i,transfer:Ir,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:i,transfer:It,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var ut=ep();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Us,Zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Us===void 0&&(Us=Lr("canvas")),Us.width=e.width,Us.height=e.height;let s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Us}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ei(t[i]/255)*255):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tp=0,Ks=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Il(s[a].image)):r.push(Il(s[a]))}else r=Il(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var np=0,vn=class n extends Ai{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,s=qi,r=An,a=fi,o=Wn,l=di,c=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Yi(),this.name="",this.source=new Ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=lc;vn.DEFAULT_ANISOTROPY=1;var vt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(d+1)/2,_=(p+1)/2,M=(h+u)/4,E=(f+x)/4,w=(m+g)/4;return b>v&&b>_?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=E/i):v>_?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=w/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=E/r,s=w/r),this.set(i,s,r,t),this}let T=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(f-x)/T,this.z=(u-h)/T,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends Ai{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ks(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Jo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Dr=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(f!==x||l!==u||c!==d||h!==m){let g=1-o,p=l*u+c*d+h*m+f*x,T=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let _=Math.sqrt(b),M=Math.atan2(_,p*T);g=Math.sin(g*M)/_,o=Math.sin(o*M)/_}let v=o*T;if(l=l*g+u*v,c=c*g+d*v,h=h*g+m*v,f=f*g+x*v,g===1-o){let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-o*d,e[t+2]=c*m+h*d+o*u-l*f,e[t+3]=h*m-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new F,mh=new Qn,ji=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vo.copy(i.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),_o.subVectors(this.max,Sr),Ns.subVectors(e.a,Sr),Fs.subVectors(e.b,Sr),Os.subVectors(e.c,Sr),zi.subVectors(Fs,Ns),Vi.subVectors(Os,Fs),ls.subVectors(Ns,Os);let t=[0,-zi.z,zi.y,0,-Vi.z,Vi.y,0,-ls.z,ls.y,zi.z,0,-zi.x,Vi.z,0,-Vi.x,ls.z,0,-ls.x,-zi.y,zi.x,0,-Vi.y,Vi.x,0,-ls.y,ls.x,0];return!Ll(t,Ns,Fs,Os,_o)||(t=[1,0,0,0,1,0,0,0,1],!Ll(t,Ns,Fs,Os,_o))?!1:(yo.crossVectors(zi,Vi),t=[yo.x,yo.y,yo.z],Ll(t,Ns,Fs,Os,_o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_i=[new F,new F,new F,new F,new F,new F,new F,new F],Jn=new F,vo=new ji,Ns=new F,Fs=new F,Os=new F,zi=new F,Vi=new F,ls=new F,Sr=new F,_o=new F,yo=new F,cs=new F;function Ll(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){cs.fromArray(n,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ip=new ji,br=new F,Dl=new F,wi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ip.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(br,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(Dl)),this.expandByPoint(br.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},yi=new F,Ul=new F,Mo=new F,Hi=new F,Nl=new F,So=new F,Fl=new F,Qs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ul.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(Ul);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mo),o=Hi.dot(this.direction),l=-Hi.dot(Mo),c=Hi.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ul).addScaledVector(Mo,u),d}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,i,s,r){Nl.subVectors(t,e),So.subVectors(i,e),Fl.crossVectors(Nl,So);let a=this.direction.dot(Fl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hi.subVectors(this.origin,e);let l=o*this.direction.dot(So.crossVectors(Hi,So));if(l<0)return null;let c=o*this.direction.dot(Nl.cross(Hi));if(c<0||l+c>a)return null;let h=-o*Hi.dot(Fl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class n{constructor(e,t,i,s,r,a,o,l,c,h,f,u,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,u,d,m,x,g)}set(e,t,i,s,r,a,o,l,c,h,f,u,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,m=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,x=c*f;t[0]=u+x*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,x=c*f;t[0]=u-x*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,m=o*h,x=o*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-u*f,t[8]=m*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*l,d=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=a*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sp,e,rp)}lookAt(e,t,i){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Gi.crossVectors(i,Dn),Gi.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Gi.crossVectors(i,Dn)),Gi.normalize(),bo.crossVectors(Dn,Gi),s[0]=Gi.x,s[4]=bo.x,s[8]=Dn.x,s[1]=Gi.y,s[5]=bo.y,s[9]=Dn.y,s[2]=Gi.z,s[6]=bo.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],T=i[3],b=i[7],v=i[11],_=i[15],M=s[0],E=s[4],w=s[8],y=s[12],S=s[1],R=s[5],D=s[9],U=s[13],B=s[2],G=s[6],z=s[10],j=s[14],H=s[3],re=s[7],ae=s[11],xe=s[15];return r[0]=a*M+o*S+l*B+c*H,r[4]=a*E+o*R+l*G+c*re,r[8]=a*w+o*D+l*z+c*ae,r[12]=a*y+o*U+l*j+c*xe,r[1]=h*M+f*S+u*B+d*H,r[5]=h*E+f*R+u*G+d*re,r[9]=h*w+f*D+u*z+d*ae,r[13]=h*y+f*U+u*j+d*xe,r[2]=m*M+x*S+g*B+p*H,r[6]=m*E+x*R+g*G+p*re,r[10]=m*w+x*D+g*z+p*ae,r[14]=m*y+x*U+g*j+p*xe,r[3]=T*M+b*S+v*B+_*H,r[7]=T*E+b*R+v*G+_*re,r[11]=T*w+b*D+v*z+_*ae,r[15]=T*y+b*U+v*j+_*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*f-s*c*f-r*o*u+i*c*u+s*o*d-i*l*d)+x*(+t*l*d-t*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+g*(+t*c*f-t*o*d-r*a*f+i*a*d+r*o*h-i*c*h)+p*(-s*o*h-t*l*f+t*o*u+s*a*f-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],T=f*g*c-x*u*c+x*l*d-o*g*d-f*l*p+o*u*p,b=m*u*c-h*g*c-m*l*d+a*g*d+h*l*p-a*u*p,v=h*x*c-m*f*c+m*o*d-a*x*d-h*o*p+a*f*p,_=m*f*l-h*x*l-m*o*u+a*x*u+h*o*g-a*f*g,M=t*T+i*b+s*v+r*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return e[0]=T*E,e[1]=(x*u*r-f*g*r-x*s*d+i*g*d+f*s*p-i*u*p)*E,e[2]=(o*g*r-x*l*r+x*s*c-i*g*c-o*s*p+i*l*p)*E,e[3]=(f*l*r-o*u*r-f*s*c+i*u*c+o*s*d-i*l*d)*E,e[4]=b*E,e[5]=(h*g*r-m*u*r+m*s*d-t*g*d-h*s*p+t*u*p)*E,e[6]=(m*l*r-a*g*r-m*s*c+t*g*c+a*s*p-t*l*p)*E,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*d+t*l*d)*E,e[8]=v*E,e[9]=(m*f*r-h*x*r-m*i*d+t*x*d+h*i*p-t*f*p)*E,e[10]=(a*x*r-m*o*r+m*i*c-t*x*c-a*i*p+t*o*p)*E,e[11]=(h*o*r-a*f*r-h*i*c+t*f*c+a*i*d-t*o*d)*E,e[12]=_*E,e[13]=(h*x*s-m*f*s+m*i*u-t*x*u-h*i*g+t*f*g)*E,e[14]=(m*o*s-a*x*s-m*i*l+t*x*l+a*i*g-t*o*g)*E,e[15]=(a*f*s-h*o*s+h*i*l-t*f*l-a*i*u+t*o*u)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,x=a*h,g=a*f,p=o*f,T=l*c,b=l*h,v=l*f,_=i.x,M=i.y,E=i.z;return s[0]=(1-(x+p))*_,s[1]=(d+v)*_,s[2]=(m-b)*_,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(u+p))*M,s[6]=(g+T)*M,s[7]=0,s[8]=(m+b)*E,s[9]=(g-T)*E,s[10]=(1-(u+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),a=Bs.set(s[4],s[5],s[6]).length(),o=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);let c=1/r,h=1/a,f=1/o;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,t.setFromRotationMatrix(jn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=oi){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s),d,m;if(o===oi)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Pr)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=oi){let l=this.elements,c=1/(t-e),h=1/(i-s),f=1/(a-r),u=(t+e)*c,d=(i+s)*h,m,x;if(o===oi)m=(a+r)*f,x=-2*f;else if(o===Pr)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bs=new F,jn=new pt,sp=new F(0,0,0),rp=new F(1,1,1),Gi=new F,bo=new F,Dn=new F,gh=new pt,xh=new Qn,wn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xh.setFromEuler(this),this.setFromQuaternion(xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},op=0,vh=new F,ks=new Qn,Mi=new pt,To=new F,Tr=new F,ap=new F,lp=new Qn,_h=new F(1,0,0),yh=new F(0,1,0),Mh=new F(0,0,1),Sh={type:"added"},cp={type:"removed"},zs={type:"childadded",child:null},Ol={type:"childremoved",child:null},Cn=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new wn,i=new Qn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new je}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(_h,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(Mh,e)}translateOnAxis(e,t){return vh.copy(e).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_h,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(Mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?To.copy(e):To.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Tr,To,this.up):Mi.lookAt(To,Tr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Mi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sh),zs.child=e,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cp),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sh),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Cn.DEFAULT_UP=new F(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new F,Si=new F,Bl=new F,bi=new F,Vs=new F,Hs=new F,bh=new F,kl=new F,zl=new F,Vl=new F,Hl=new vt,Gl=new vt,Wl=new vt,Ti=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){$n.subVectors(s,t),Si.subVectors(i,t),Bl.subVectors(e,t);let a=$n.dot($n),o=$n.dot(Si),l=$n.dot(Bl),c=Si.dot(Si),h=Si.dot(Bl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Hl.setScalar(0),Gl.setScalar(0),Wl.setScalar(0),Hl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,i),Wl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Wl,r.z),a}static isFrontFacing(e,t,i,s){return $n.subVectors(i,t),Si.subVectors(e,t),$n.cross(Si).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),$n.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,i),Hs.subVectors(r,i),kl.subVectors(e,i);let l=Vs.dot(kl),c=Hs.dot(kl);if(l<=0&&c<=0)return t.copy(i);zl.subVectors(e,s);let h=Vs.dot(zl),f=Hs.dot(zl);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Vs,a);Vl.subVectors(e,r);let d=Vs.dot(Vl),m=Hs.dot(Vl);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Hs,o);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return bh.subVectors(r,s),o=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(bh,o);let p=1/(g+x+u);return a=x*p,o=u*p,t.copy(i).addScaledVector(Vs,a).addScaledVector(Hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function Xl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ft=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Qd(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Xl(a,r,e+1/3),this.g=Xl(a,r,e),this.b=Xl(a,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let i=wu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return ut.fromWorkingColorSpace(un.copy(this),e),Math.round(rt(un.r*255,0,255))*65536+Math.round(rt(un.g*255,0,255))*256+Math.round(rt(un.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(un.copy(this),t);let i=un.r,s=un.g,r=un.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Nn){ut.fromWorkingColorSpace(un.copy(this),e);let t=un.r,i=un.g,s=un.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Eo);let i=Cl(Wi.h,Eo.h,t),s=Cl(Wi.s,Eo.s,t),r=Cl(Wi.l,Eo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new ft;ft.NAMES=wu;var hp=0,Ci=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=ds,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Go,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==Kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ho&&(i.blendSrc=this.blendSrc),this.blendDst!==Go&&(i.blendDst=this.blendDst),this.blendEquation!==Zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ur=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new F,Ao=new Ze,up=0,Tn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qo,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Lt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qo&&(e.usage=this.usage),e}};var Nr=class extends Tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fr=class extends Tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends Tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},fp=0,Hn=new pt,ql=new Cn,Gs=new F,Un=new ji,Er=new ji,sn=new F,Dt=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_c(e)?Fr:Nr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Un.min,Er.min),Un.expandByPoint(sn),sn.addVectors(Un.max,Er.max),Un.expandByPoint(sn)):(Un.expandByPoint(Er.min),Un.expandByPoint(Er.max))}Un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&(Gs.fromBufferAttribute(e,c),sn.add(Gs)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new F,l[w]=new F;let c=new F,h=new F,f=new F,u=new Ze,d=new Ze,m=new Ze,x=new F,g=new F;function p(w,y,S){c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,S),u.fromBufferAttribute(r,w),d.fromBufferAttribute(r,y),m.fromBufferAttribute(r,S),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(R),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),o[w].add(x),o[y].add(x),o[S].add(x),l[w].add(g),l[y].add(g),l[S].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let w=0,y=T.length;w<y;++w){let S=T[w],R=S.start,D=S.count;for(let U=R,B=R+D;U<B;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new F,v=new F,_=new F,M=new F;function E(w){_.fromBufferAttribute(s,w),M.copy(_);let y=o[w];b.copy(y),b.sub(_.multiplyScalar(_.dot(y))).normalize(),v.crossVectors(M,y);let R=v.dot(l[w])<0?-1:1;a.setXYZW(w,b.x,b.y,b.z,R)}for(let w=0,y=T.length;w<y;++w){let S=T[w],R=S.start,D=S.count;for(let U=R,B=R+D;U<B;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new Tn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Th=new pt,hs=new Qs,wo=new wi,Eh=new F,Co=new F,Ro=new F,Io=new F,Yl=new F,Po=new F,Ah=new F,Lo=new F,Vt=class extends Cn{constructor(e=new Dt,t=new Ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Yl.fromBufferAttribute(f,e),a?Po.addScaledVector(Yl,h):Po.addScaledVector(Yl.sub(t),h))}t.add(Po)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(wo.containsPoint(hs.origin)===!1&&(hs.intersectSphere(wo,Eh)===null||hs.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(Th.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Th),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],T=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=T,_=b;v<_;v+=3){let M=o.getX(v),E=o.getX(v+1),w=o.getX(v+2);s=Do(this,p,e,i,c,h,f,M,E,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let T=o.getX(g),b=o.getX(g+1),v=o.getX(g+2);s=Do(this,a,e,i,c,h,f,T,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],T=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=T,_=b;v<_;v+=3){let M=v,E=v+1,w=v+2;s=Do(this,p,e,i,c,h,f,M,E,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let T=g,b=g+1,v=g+2;s=Do(this,a,e,i,c,h,f,T,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function dp(n,e,t,i,s,r,a,o){let l;if(e.side===_n?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Kn,o),l===null)return null;Lo.copy(o),Lo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Lo);return c<t.near||c>t.far?null:{distance:c,point:Lo.clone(),object:n}}function Do(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Co),n.getVertexPosition(l,Ro),n.getVertexPosition(c,Io);let h=dp(n,e,t,i,Co,Ro,Io,Ah);if(h){let f=new F;Ti.getBarycoord(Ah,Co,Ro,Io,f),s&&(h.uv=Ti.getInterpolatedAttribute(s,o,l,c,f,new Ze)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,o,l,c,f,new Ze)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,l,c,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Ti.getNormal(Co,Ro,Io,u.normal),h.face=u,h.barycoord=f}return h}var tr=class n extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(f,2));function m(x,g,p,T,b,v,_,M,E,w,y){let S=v/E,R=_/w,D=v/2,U=_/2,B=M/2,G=E+1,z=w+1,j=0,H=0,re=new F;for(let ae=0;ae<z;ae++){let xe=ae*R-U;for(let Ne=0;Ne<G;Ne++){let me=Ne*S-D;re[x]=me*T,re[g]=xe*b,re[p]=B,c.push(re.x,re.y,re.z),re[x]=0,re[g]=0,re[p]=M>0?1:-1,h.push(re.x,re.y,re.z),f.push(Ne/E),f.push(1-ae/w),j+=1}}for(let ae=0;ae<w;ae++)for(let xe=0;xe<E;xe++){let Ne=u+xe+G*ae,me=u+xe+G*(ae+1),X=u+(xe+1)+G*(ae+1),se=u+(xe+1)+G*ae;l.push(Ne,me,se),l.push(me,X,se),H+=6}o.addGroup(d,H,y),d+=H,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ms(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=Ms(n[t]);for(let s in i)e[s]=i[s]}return e}function pp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Cu={clone:Ms,merge:pn},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},gs=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new F,wh=new Ze,Ch=new Ze,an=class extends gs{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Ch),t.subVectors(Ch,wh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ws=-90,Xs=1,$o=class extends Cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let r=new an(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let a=new an(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let o=new an(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let l=new an(Ws,Xs,e,t);l.layers=this.layers,this.add(l);let c=new an(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Or=class extends vn{constructor(e=[],t=_s,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Or(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:An}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new tr(5,5,5),r=new it({name:"CubemapFromEquirect",uniforms:Ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:Ii});r.uniforms.tEquirect.value=t;let a=new Vt(s,r),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=An),new $o(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ln=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var xs=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qo,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new F,Fn=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Lt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),i=Lt(i,this.array),s=Lt(s,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},li=class extends Ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qs,Ar=new F,Ys=new F,Zs=new F,Js=new Ze,wr=new Ze,Ru=new pt,Uo=new F,Cr=new F,No=new F,Rh=new Ze,Zl=new Ze,Ih=new Ze,ci=class extends Cn{constructor(e=new li){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ai(t,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new Fn(i,3,0,!1)),qs.setAttribute("uv",new Fn(i,2,3,!1))}this.geometry=qs,this.material=e,this.center=new Ze(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),Ru.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-Zs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Fo(Uo.set(-.5,-.5,0),Zs,a,Ys,s,r),Fo(Cr.set(.5,-.5,0),Zs,a,Ys,s,r),Fo(No.set(.5,.5,0),Zs,a,Ys,s,r),Rh.set(0,0),Zl.set(1,0),Ih.set(1,1);let o=e.ray.intersectTriangle(Uo,Cr,No,!1,Ar);if(o===null&&(Fo(Cr.set(-.5,.5,0),Zs,a,Ys,s,r),Zl.set(0,1),o=e.ray.intersectTriangle(Uo,No,Cr,!1,Ar),o===null))return;let l=e.ray.origin.distanceTo(Ar);l<e.near||l>e.far||t.push({distance:l,point:Ar.clone(),uv:Ti.getInterpolation(Ar,Uo,Cr,No,Rh,Zl,Ih,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Fo(n,e,t,i,s,r){Js.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(wr.x=r*Js.x-s*Js.y,wr.y=s*Js.x+r*Js.y):wr.copy(Js),n.copy(e),n.x+=wr.x,n.y+=wr.y,n.applyMatrix4(Ru)}var Br=class extends vn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=En,h=En,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jl=new F,vp=new F,_p=new je,si=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Jl.subVectors(i,t).cross(vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Jl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_p.getNormalMatrix(e),s=this.coplanarPoint(Jl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new wi,Oo=new F,kr=class{constructor(e=new si,t=new si,i=new si,s=new si,r=new si,a=new si){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],T=s[13],b=s[14],v=s[15];if(i[0].setComponents(l-r,u-c,g-d,v-p).normalize(),i[1].setComponents(l+r,u+c,g+d,v+p).normalize(),i[2].setComponents(l+a,u+h,g+m,v+T).normalize(),i[3].setComponents(l-a,u-h,g-m,v-T).normalize(),i[4].setComponents(l-o,u-f,g-x,v-b).normalize(),t===oi)i[5].setComponents(l+o,u+f,g+x,v+b).normalize();else if(t===Pr)i[5].setComponents(o,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Oo.x=s.normal.x>0?e.max.x:e.min.x,Oo.y=s.normal.y>0?e.max.y:e.min.y,Oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Qo=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ph=new pt,ec=new Qs,Bo=new wi,ko=new F,dn=class extends Cn{constructor(e=new Dt,t=new Qo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;Ph.copy(s).invert(),ec.copy(e.ray).applyMatrix4(Ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,x=d;m<x;m++){let g=c.getX(m);ko.fromBufferAttribute(f,g),Lh(ko,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,x=d;m<x;m++)ko.fromBufferAttribute(f,m),Lh(ko,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lh(n,e,t,i,s,r,a){let o=ec.distanceSqToPoint(n);if(o<t){let l=new F;ec.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ei=class extends vn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ri=class extends vn{constructor(e,t,i=Gn,s,r,a,o=En,l=En,c,h=$s){if(h!==$s&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var zr=class n extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,x=[],g=i/2,p=0;T(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(d,2));function T(){let v=new F,_=new F,M=0,E=(t-e)/i;for(let w=0;w<=r;w++){let y=[],S=w/r,R=S*(t-e)+e;for(let D=0;D<=s;D++){let U=D/s,B=U*l+o,G=Math.sin(B),z=Math.cos(B);_.x=R*G,_.y=-S*i+g,_.z=R*z,f.push(_.x,_.y,_.z),v.set(G,E,z).normalize(),u.push(v.x,v.y,v.z),d.push(U,1-S),y.push(m++)}x.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){let S=x[y][w],R=x[y+1][w],D=x[y+1][w+1],U=x[y][w+1];(e>0||y!==0)&&(h.push(S,R,U),M+=3),(t>0||y!==r-1)&&(h.push(R,D,U),M+=3)}c.addGroup(p,M,0),p+=M}function b(v){let _=m,M=new Ze,E=new F,w=0,y=v===!0?e:t,S=v===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*S,0),u.push(0,S,0),d.push(.5,.5),m++;let R=m;for(let D=0;D<=s;D++){let B=D/s*l+o,G=Math.cos(B),z=Math.sin(B);E.x=y*z,E.y=g*S,E.z=y*G,f.push(E.x,E.y,E.z),u.push(0,S,0),M.x=G*.5+.5,M.y=z*.5*S+.5,d.push(M.x,M.y),m++}for(let D=0;D<s;D++){let U=_+D,B=R+D;v===!0?h.push(B,B+1,U):h.push(B+1,B,U),w+=3}c.addGroup(p,w,v===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hi=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let T=p*u-a;for(let b=0;b<c;b++){let v=b*f-r;m.push(v,-T,0),x.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){let b=T+c*p,v=T+c*(p+1),_=T+1+c*(p+1),M=T+1+c*p;d.push(b,v,M),d.push(v,_,M)}this.setIndex(d),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ea=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ta=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function yp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var vs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},na=class extends vs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $l:r=e,o=2*t-i;break;case Kl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:a=e,l=2*i-t;break;case Kl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,T=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let _=0;_!==o;++_)r[_]=p*a[h+_]+T*a[c+_]+b*a[l+_]+v*a[f+_];return r}},ia=class extends vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},sa=class extends vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zo(t,this.TimeBufferType),this.values=zo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zo(e.times,Array),values:zo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new na(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Xo:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&yp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let x=t[f+m];if(x!==t[u+m]||x!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Xo;var $i=class extends On{constructor(e,t,i){super(e,t,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Rr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};ra.prototype.ValueTypeName="color";var oa=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};oa.prototype.ValueTypeName="number";var aa=class extends vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends On{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends On{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Rr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};la.prototype.ValueTypeName="vector";var ca=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Iu=new ca,ha=class{constructor(e){this.manager=e!==void 0?e:Iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=class extends gs{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ua=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Mc="\\[\\]\\.:\\/",Mp=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",Sp="[^"+Mc.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",Sc),Tp=/(WCOD+)?/.source.replace("WCOD",Sp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),Ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),wp=new RegExp("^"+bp+Tp+Ep+Ap+"$"),Cp=["material","materials","bones","map"],tc=class{constructor(e,t,i){let s=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(e){let t=wp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=tc;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ux=new Float32Array(1);var Dh=new pt,Hr=class{constructor(e,t,i=0,s=1/0){this.ray=new Qs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dh),this}intersectObject(e,t=!0,i=[]){return nc(e,this,i,t),i.sort(Uh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)nc(e[s],this,i,t);return i.sort(Uh),i}};function Uh(n,e){return n.distance-e.distance}function nc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)nc(r[a],e,t,!0)}}function bc(n,e,t,i){let s=Rp(i);switch(t){case fc:return n*e;case pc:return n*e;case mc:return n*e*2;case Xr:return n*e/s.components*s.byteLength;case Ea:return n*e/s.components*s.byteLength;case gc:return n*e*2/s.components*s.byteLength;case Aa:return n*e*2/s.components*s.byteLength;case dc:return n*e*3/s.components*s.byteLength;case Wn:return n*e*4/s.components*s.byteLength;case wa:return n*e*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ra:case Pa:return Math.max(n,16)*Math.max(e,8)/4;case Ca:case Ia:return Math.max(n,8)*Math.max(e,8)/2;case La:case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case za:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Va:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Za:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case jr:case Ja:case ja:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xc:case $a:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ka:case Qa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rp(n){switch(n){case di:case cc:return{byteLength:1,components:1};case sr:case hc:case rr:return{byteLength:2,components:1};case ba:case Ta:return{byteLength:2,components:4};case Gn:case Sa:case pi:return{byteLength:4,components:1};case uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function ef(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Pp(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,qp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,t1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,n1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,i1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l1="gl_FragColor = linearToOutputTexel( gl_FragColor );",c1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,m1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,T1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,E1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,I1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,P1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,L1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,D1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,V1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,g0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,x0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,A0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,B0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,k0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,z0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,X0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,q0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,j0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,K0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Q0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,em=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,nm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,im=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,om=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,am=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,cm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Up,alphamap_pars_fragment:Np,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:kp,batching_pars_vertex:zp,batching_vertex:Vp,begin_vertex:Hp,beginnormal_vertex:Gp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:jp,color_fragment:$p,color_pars_fragment:Kp,color_pars_vertex:Qp,color_vertex:e1,common:t1,cube_uv_reflection_fragment:n1,defaultnormal_vertex:i1,displacementmap_pars_vertex:s1,displacementmap_vertex:r1,emissivemap_fragment:o1,emissivemap_pars_fragment:a1,colorspace_fragment:l1,colorspace_pars_fragment:c1,envmap_fragment:h1,envmap_common_pars_fragment:u1,envmap_pars_fragment:f1,envmap_pars_vertex:d1,envmap_physical_pars_fragment:T1,envmap_vertex:p1,fog_vertex:m1,fog_pars_vertex:g1,fog_fragment:x1,fog_pars_fragment:v1,gradientmap_pars_fragment:_1,lightmap_pars_fragment:y1,lights_lambert_fragment:M1,lights_lambert_pars_fragment:S1,lights_pars_begin:b1,lights_toon_fragment:E1,lights_toon_pars_fragment:A1,lights_phong_fragment:w1,lights_phong_pars_fragment:C1,lights_physical_fragment:R1,lights_physical_pars_fragment:I1,lights_fragment_begin:P1,lights_fragment_maps:L1,lights_fragment_end:D1,logdepthbuf_fragment:U1,logdepthbuf_pars_fragment:N1,logdepthbuf_pars_vertex:F1,logdepthbuf_vertex:O1,map_fragment:B1,map_pars_fragment:k1,map_particle_fragment:z1,map_particle_pars_fragment:V1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:G1,morphinstance_vertex:W1,morphcolor_vertex:X1,morphnormal_vertex:q1,morphtarget_pars_vertex:Y1,morphtarget_vertex:Z1,normal_fragment_begin:J1,normal_fragment_maps:j1,normal_pars_fragment:$1,normal_pars_vertex:K1,normal_vertex:Q1,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:o0,premultiplied_alpha_fragment:a0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:f0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:x0,skinning_pars_vertex:v0,skinning_vertex:_0,skinnormal_vertex:y0,specularmap_fragment:M0,specularmap_pars_fragment:S0,tonemapping_fragment:b0,tonemapping_pars_fragment:T0,transmission_fragment:E0,transmission_pars_fragment:A0,uv_pars_fragment:w0,uv_pars_vertex:C0,uv_vertex:R0,worldpos_vertex:I0,background_vert:P0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:U0,cube_vert:N0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:k0,distanceRGBA_frag:z0,equirect_vert:V0,equirect_frag:H0,linedashed_vert:G0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:j0,meshnormal_vert:$0,meshnormal_frag:K0,meshphong_vert:Q0,meshphong_frag:em,meshphysical_vert:tm,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:rm,points_frag:om,shadow_vert:am,shadow_frag:lm,sprite_vert:cm,sprite_frag:hm},ve={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},mi={basic:{uniforms:pn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:pn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ft(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:pn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:pn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:pn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new ft(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:pn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:pn([ve.points,ve.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:pn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:pn([ve.common,ve.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:pn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:pn([ve.sprite,ve.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:pn([ve.common,ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:pn([ve.lights,ve.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};mi.physical={uniforms:pn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var el={r:0,b:0,g:0},Ss=new wn,um=new pt;function fm(n,e,t,i,s,r,a){let o=new ft(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function x(b){let v=!1,_=m(b);_===null?p(o,l):_&&_.isColor&&(p(_,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,v){let _=m(v);_&&(_.isCubeTexture||_.mapping===Gr)?(h===void 0&&(h=new Vt(new tr(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:Ms(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ss.copy(v.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(Ss)),h.material.toneMapped=ut.getTransfer(_.colorSpace)!==It,(f!==_||u!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Vt(new hi(2,2),new it({name:"BackgroundMaterial",uniforms:Ms(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ut.getTransfer(_.colorSpace)!==It,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,v){b.getRGB(el,yc(n)),i.buffers.color.setClear(el.r,el.g,el.b,v,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:x,addToRenderList:g,dispose:T}}function dm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(S,R,D,U,B){let G=!1,z=f(U,D,R);r!==z&&(r=z,c(r.object)),G=d(S,U,D,B),G&&m(S,U,D,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(S,R,D,U),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,R,D){let U=D.wireframe===!0,B=i[S.id];B===void 0&&(B={},i[S.id]=B);let G=B[R.id];G===void 0&&(G={},B[R.id]=G);let z=G[U];return z===void 0&&(z=u(l()),G[U]=z),z}function u(S){let R=[],D=[],U=[];for(let B=0;B<t;B++)R[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:U,object:S,attributes:{},index:null}}function d(S,R,D,U){let B=r.attributes,G=R.attributes,z=0,j=D.getAttributes();for(let H in j)if(j[H].location>=0){let ae=B[H],xe=G[H];if(xe===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(xe=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(xe=S.instanceColor)),ae===void 0||ae.attribute!==xe||xe&&ae.data!==xe.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function m(S,R,D,U){let B={},G=R.attributes,z=0,j=D.getAttributes();for(let H in j)if(j[H].location>=0){let ae=G[H];ae===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor));let xe={};xe.attribute=ae,ae&&ae.data&&(xe.data=ae.data),B[H]=xe,z++}r.attributes=B,r.attributesNum=z,r.index=U}function x(){let S=r.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function g(S){p(S,0)}function p(S,R){let D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[S]=1,U[S]===0&&(n.enableVertexAttribArray(S),U[S]=1),B[S]!==R&&(n.vertexAttribDivisor(S,R),B[S]=R)}function T(){let S=r.newAttributes,R=r.enabledAttributes;for(let D=0,U=R.length;D<U;D++)R[D]!==S[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function b(S,R,D,U,B,G,z){z===!0?n.vertexAttribIPointer(S,R,D,B,G):n.vertexAttribPointer(S,R,D,U,B,G)}function v(S,R,D,U){x();let B=U.attributes,G=D.getAttributes(),z=R.defaultAttributeValues;for(let j in G){let H=G[j];if(H.location>=0){let re=B[j];if(re===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){let ae=re.normalized,xe=re.itemSize,Ne=e.get(re);if(Ne===void 0)continue;let me=Ne.buffer,X=Ne.type,se=Ne.bytesPerElement,le=X===n.INT||X===n.UNSIGNED_INT||re.gpuType===Sa;if(re.isInterleavedBufferAttribute){let he=re.data,we=he.stride,qe=re.offset;if(he.isInstancedInterleavedBuffer){for(let Fe=0;Fe<H.locationSize;Fe++)p(H.location+Fe,he.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Fe=0;Fe<H.locationSize;Fe++)g(H.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,me);for(let Fe=0;Fe<H.locationSize;Fe++)b(H.location+Fe,xe/H.locationSize,X,ae,we*se,(qe+xe/H.locationSize*Fe)*se,le)}else{if(re.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)p(H.location+he,re.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let he=0;he<H.locationSize;he++)g(H.location+he);n.bindBuffer(n.ARRAY_BUFFER,me);for(let he=0;he<H.locationSize;he++)b(H.location+he,xe/H.locationSize,X,ae,xe*se,xe/H.locationSize*he*se,le)}}else if(z!==void 0){let ae=z[j];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(H.location,ae);break;case 3:n.vertexAttrib3fv(H.location,ae);break;case 4:n.vertexAttrib4fv(H.location,ae);break;default:n.vertexAttrib1fv(H.location,ae)}}}}T()}function _(){w();for(let S in i){let R=i[S];for(let D in R){let U=R[D];for(let B in U)h(U[B].object),delete U[B];delete R[D]}delete i[S]}}function M(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let D in R){let U=R[D];for(let B in U)h(U[B].object),delete U[B];delete R[D]}delete i[S.id]}function E(S){for(let R in i){let D=i[R];if(D[S.id]===void 0)continue;let U=D[S.id];for(let B in U)h(U[B].object),delete U[B];delete D[S.id]}}function w(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:y,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function pm(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];t.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*u[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function mm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Wn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let w=E===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==di&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==pi&&!w)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:_,maxSamples:M}}function gm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new si,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let T=r?0:i,b=T*4,v=p.clippingState||null;l.value=v,v=h(m,u,b,d);for(let _=0;_!==b;++_)v[_]=t[_];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=d;b!==x;++b,v+=4)a.copy(f[b]).applyMatrix4(T,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function xm(n){let e=new WeakMap;function t(a,o){return o===_a?a.mapping=_s:o===ya&&(a.mapping=ys),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===_a||o===ya)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ko(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var cr=4,Pu=[.125,.215,.35,.446,.526,.582],Es=20,Tc=new ir,Lu=new ft,Ec=null,Ac=0,wc=0,Cc=!1,Ts=(1+Math.sqrt(5))/2,lr=1/Ts,Du=[new F(-Ts,lr,0),new F(Ts,lr,0),new F(-lr,0,Ts),new F(lr,0,Ts),new F(0,Ts,-lr),new F(0,Ts,lr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],vm=new F,il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=vm}=r;Ec=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ec,Ac,wc),this._renderer.xr.enabled=Cc,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ec=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:rr,format:Wn,colorSpace:ms,depthBuffer:!1},s=Uu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_m(r)),this._blurMaterial=ym(r,e,t)}return s}_compileMaterial(e){let t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,Tc)}_sceneToCubeUV(e,t,i,s,r){let l=new an(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Lu),f.toneMapping=Pi,f.autoClear=!1;let m=new Ur({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),x=new Vt(new tr,m),g=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(Lu),g=!0);for(let T=0;T<6;T++){let b=T%3;b===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):b===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let v=this._cubeSize;tl(s,b*v,T>2?v:0,v,v),f.setRenderTarget(s),g&&f.render(x,l),f.render(e,l)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===_s||e.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Vt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;tl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Tc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Du[(s-r-1)%Du.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Vt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Es-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Es;g>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Es}`);let p=[],T=0;for(let E=0;E<Es;++E){let w=E/x,y=Math.exp(-w*w/2);p.push(y),E===0?T+=y:E<g&&(T+=2*y)}for(let E=0;E<p.length;E++)p[E]=p[E]/T;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-i;let v=this._sizeLods[s],_=3*v*(s>b-cr?s-b+cr:0),M=4*(this._cubeSize-v);tl(t,_,M,3*v,2*v),l.setRenderTarget(t),l.render(f,Tc)}};function _m(n){let e=[],t=[],i=[],s=n,r=n-cr+1+Pu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-cr?l=Pu[a-n+cr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,x=3,g=2,p=1,T=new Float32Array(x*m*d),b=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let M=0;M<d;M++){let E=M%3*2/3-1,w=M>2?0:-1,y=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];T.set(y,x*m*M),b.set(u,g*m*M);let S=[M,M,M,M,M,M];v.set(S,p*m*M)}let _=new Dt;_.setAttribute("position",new Tn(T,x)),_.setAttribute("uv",new Tn(b,g)),_.setAttribute("faceIndex",new Tn(v,p)),e.push(_),s>cr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Uu(n,e,t){let i=new fn(n,e,t);return i.texture.mapping=Gr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ym(n,e,t){let i=new Float32Array(Es),s=new F(0,1,0);return new it({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Nu(){return new it({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Fu(){return new it({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Bc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Mm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===_a||l===ya,h=l===_s||l===ys;if(c||h){let f=e.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new il(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new il(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Sm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Kr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function bm(n,e,t,i){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,m=f.attributes.position,x=0;if(d!==null){let T=d.array;x=d.version;for(let b=0,v=T.length;b<v;b+=3){let _=T[b+0],M=T[b+1],E=T[b+2];u.push(_,M,M,E,E,_)}}else if(m!==void 0){let T=m.array;x=m.version;for(let b=0,v=T.length/3-1;b<v;b+=3){let _=b+0,M=b+1,E=b+2;u.push(_,M,M,E,E,_)}}else return;let g=new(_c(u)?Fr:Nr)(u,1);g.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Tm(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*a,m),t.update(d,i,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function f(u,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,x,0,m);let p=0;for(let T=0;T<m;T++)p+=d[T]*x[T];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Em(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Am(n,e,t){let i=new WeakMap,s=new vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let y=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*_*4*f),E=new Dr(M,v,_,f);E.type=pi,E.needsUpdate=!0;let w=b*4;for(let S=0;S<f;S++){let R=g[S],D=p[S],U=T[S],B=v*_*4*S;for(let G=0;G<R.count;G++){let z=G*w;d===!0&&(s.fromBufferAttribute(R,G),M[B+z+0]=s.x,M[B+z+1]=s.y,M[B+z+2]=s.z,M[B+z+3]=0),m===!0&&(s.fromBufferAttribute(D,G),M[B+z+4]=s.x,M[B+z+5]=s.y,M[B+z+6]=s.z,M[B+z+7]=0),x===!0&&(s.fromBufferAttribute(U,G),M[B+z+8]=s.x,M[B+z+9]=s.y,M[B+z+10]=s.z,M[B+z+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:E,size:new Ze(v,_)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function wm(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var tf=new vn,Ou=new Ri(1,1),nf=new Dr,sf=new jo,rf=new Or,Bu=[],ku=[],zu=new Float32Array(16),Vu=new Float32Array(9),Hu=new Float32Array(4);function ur(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rl(n,e){let t=ku[e];t===void 0&&(t=new Int32Array(e),ku[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Rm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function Im(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function Pm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function Lm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Hu.set(i),n.uniformMatrix2fv(this.addr,!1,Hu),en(t,i)}}function Dm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Vu.set(i),n.uniformMatrix3fv(this.addr,!1,Vu),en(t,i)}}function Um(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;zu.set(i),n.uniformMatrix4fv(this.addr,!1,zu),en(t,i)}}function Nm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Fm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function Om(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function Bm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function km(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Vm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Hm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Gm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ou.compareFunction=$r,r=Ou):r=tf,t.setTexture2D(e||r,s)}function Wm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||sf,s)}function Xm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||rf,s)}function qm(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||nf,s)}function Ym(n){switch(n){case 5126:return Cm;case 35664:return Rm;case 35665:return Im;case 35666:return Pm;case 35674:return Lm;case 35675:return Dm;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return km;case 36294:return zm;case 36295:return Vm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}function Zm(n,e){n.uniform1fv(this.addr,e)}function Jm(n,e){let t=ur(e,this.size,2);n.uniform2fv(this.addr,t)}function jm(n,e){let t=ur(e,this.size,3);n.uniform3fv(this.addr,t)}function $m(n,e){let t=ur(e,this.size,4);n.uniform4fv(this.addr,t)}function Km(n,e){let t=ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Qm(n,e){let t=ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function eg(n,e){let t=ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tg(n,e){n.uniform1iv(this.addr,e)}function ng(n,e){n.uniform2iv(this.addr,e)}function ig(n,e){n.uniform3iv(this.addr,e)}function sg(n,e){n.uniform4iv(this.addr,e)}function rg(n,e){n.uniform1uiv(this.addr,e)}function og(n,e){n.uniform2uiv(this.addr,e)}function ag(n,e){n.uniform3uiv(this.addr,e)}function lg(n,e){n.uniform4uiv(this.addr,e)}function cg(n,e,t){let i=this.cache,s=e.length,r=rl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||tf,r[a])}function hg(n,e,t){let i=this.cache,s=e.length,r=rl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sf,r[a])}function ug(n,e,t){let i=this.cache,s=e.length,r=rl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||rf,r[a])}function fg(n,e,t){let i=this.cache,s=e.length,r=rl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nf,r[a])}function dg(n){switch(n){case 5126:return Zm;case 35664:return Jm;case 35665:return jm;case 35666:return $m;case 35674:return Km;case 35675:return Qm;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return og;case 36295:return ag;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return fg}}var Ic=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ym(t.type)}},Pc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dg(t.type)}},Lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function Gu(n,e){n.seq.push(e),n.map[e.id]=e}function pg(n,e,t){let i=n.name,s=i.length;for(Rc.lastIndex=0;;){let r=Rc.exec(i),a=Rc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gu(t,c===void 0?new Ic(o,n,e):new Pc(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Lc(o),Gu(t,f)),t=f}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);pg(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Wu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var mg=37297,gg=0;function xg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Xu=new je;function vg(n){ut._getMatrix(Xu,ut.workingColorSpace,n);let e=`mat3( ${Xu.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Ir:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+xg(n.getShaderSource(e),a)}else return s}function _g(n,e){let t=vg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yg(n,e){let t;switch(e){case su:t="Linear";break;case ru:t="Reinhard";break;case ou:t="Cineon";break;case au:t="ACESFilmic";break;case cu:t="AgX";break;case hu:t="Neutral";break;case lu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nl=new F;function Mg(){ut.getLuminanceCoefficients(nl);let n=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function bg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Qr(n){return n!==""}function Yu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(n){return n.replace(Eg,wg)}var Ag=new Map;function wg(n,e){let t=tt[e];if(t===void 0){let i=Ag.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Dc(t)}var Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(n){return n.replace(Cg,Rg)}function Rg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ig(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Oh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function Pg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _s:case ys:e="ENVMAP_TYPE_CUBE";break;case Gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lg(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ys&&(e="ENVMAP_MODE_REFRACTION"),e}function Dg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ac:e="ENVMAP_BLENDING_MULTIPLY";break;case nu:e="ENVMAP_BLENDING_MIX";break;case iu:e="ENVMAP_BLENDING_ADD";break}return e}function Ug(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ng(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ig(t),c=Pg(t),h=Lg(t),f=Dg(t),u=Ug(t),d=Sg(t),m=bg(r),x=s.createProgram(),g,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Qr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Qr).join(`
`),p.length>0&&(p+=`
`)):(g=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),p=[ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?tt.tonemapping_pars_fragment:"",t.toneMapping!==Pi?yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,_g("linearToOutputTexel",t.outputColorSpace),Mg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),a=Dc(a),a=Yu(a,t),a=Zu(a,t),o=Dc(o),o=Yu(o,t),o=Zu(o,t),a=Ju(a),o=Ju(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=T+g+a,v=T+p+o,_=Wu(s,s.VERTEX_SHADER,b),M=Wu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,_),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(_).trim(),B=s.getShaderInfoLog(M).trim(),G=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,_,M);else{let j=qu(s,_,"vertex"),H=qu(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+j+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||B==="")&&(z=!1);z&&(R.diagnostics={runnable:G,programLog:D,vertexShader:{log:U,prefix:g},fragmentShader:{log:B,prefix:p}})}s.deleteShader(_),s.deleteShader(M),w=new hr(s,x),y=Tg(s,x)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,mg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=M,this}var Fg=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nc(e),t.set(e,i)),i}},Nc=class{constructor(e){this.id=Fg++,this.code=e,this.usedTimes=0}};function Og(n,e,t,i,s,r,a){let o=new er,l=new Uc,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,S,R,D,U){let B=D.fog,G=U.geometry,z=y.isMeshStandardMaterial?D.environment:null,j=(y.isMeshStandardMaterial?t:e).get(y.envMap||z),H=j&&j.mapping===Gr?j.image.height:null,re=m[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let ae=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xe=ae!==void 0?ae.length:0,Ne=0;G.morphAttributes.position!==void 0&&(Ne=1),G.morphAttributes.normal!==void 0&&(Ne=2),G.morphAttributes.color!==void 0&&(Ne=3);let me,X,se,le;if(re){let Rt=mi[re];me=Rt.vertexShader,X=Rt.fragmentShader}else me=y.vertexShader,X=y.fragmentShader,l.update(y),se=l.getVertexShaderID(y),le=l.getFragmentShaderID(y);let he=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),qe=U.isInstancedMesh===!0,Fe=U.isBatchedMesh===!0,Ct=!!y.map,Mt=!!y.matcap,nt=!!j,L=!!y.aoMap,St=!!y.lightMap,He=!!y.bumpMap,Ye=!!y.normalMap,Ue=!!y.displacementMap,xt=!!y.emissiveMap,Re=!!y.metalnessMap,I=!!y.roughnessMap,A=y.anisotropy>0,W=y.clearcoat>0,te=y.dispersion>0,oe=y.iridescence>0,K=y.sheen>0,Oe=y.transmission>0,_e=A&&!!y.anisotropyMap,Ee=W&&!!y.clearcoatMap,ct=W&&!!y.clearcoatNormalMap,fe=W&&!!y.clearcoatRoughnessMap,Ie=oe&&!!y.iridescenceMap,Ve=oe&&!!y.iridescenceThicknessMap,We=K&&!!y.sheenColorMap,Pe=K&&!!y.sheenRoughnessMap,at=!!y.specularMap,et=!!y.specularColorMap,Nt=!!y.specularIntensityMap,O=Oe&&!!y.transmissionMap,Me=Oe&&!!y.thicknessMap,$=!!y.gradientMap,ne=!!y.alphaMap,be=y.alphaTest>0,Se=!!y.alphaHash,Ke=!!y.extensions,Ht=Pi;y.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ht=n.toneMapping);let cn={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:me,fragmentShader:X,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:le,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Fe,batchingColor:Fe&&U._colorsTexture!==null,instancing:qe,instancingColor:qe&&U.instanceColor!==null,instancingMorph:qe&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ms,alphaToCoverage:!!y.alphaToCoverage,map:Ct,matcap:Mt,envMap:nt,envMapMode:nt&&j.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:St,bumpMap:He,normalMap:Ye,displacementMap:u&&Ue,emissiveMap:xt,normalMapObjectSpace:Ye&&y.normalMapType===mu,normalMapTangentSpace:Ye&&y.normalMapType===pu,metalnessMap:Re,roughnessMap:I,anisotropy:A,anisotropyMap:_e,clearcoat:W,clearcoatMap:Ee,clearcoatNormalMap:ct,clearcoatRoughnessMap:fe,dispersion:te,iridescence:oe,iridescenceMap:Ie,iridescenceThicknessMap:Ve,sheen:K,sheenColorMap:We,sheenRoughnessMap:Pe,specularMap:at,specularColorMap:et,specularIntensityMap:Nt,transmission:Oe,transmissionMap:O,thicknessMap:Me,gradientMap:$,opaque:y.transparent===!1&&y.blending===ds&&y.alphaToCoverage===!1,alphaMap:ne,alphaTest:be,alphaHash:Se,combine:y.combine,mapUv:Ct&&x(y.map.channel),aoMapUv:L&&x(y.aoMap.channel),lightMapUv:St&&x(y.lightMap.channel),bumpMapUv:He&&x(y.bumpMap.channel),normalMapUv:Ye&&x(y.normalMap.channel),displacementMapUv:Ue&&x(y.displacementMap.channel),emissiveMapUv:xt&&x(y.emissiveMap.channel),metalnessMapUv:Re&&x(y.metalnessMap.channel),roughnessMapUv:I&&x(y.roughnessMap.channel),anisotropyMapUv:_e&&x(y.anisotropyMap.channel),clearcoatMapUv:Ee&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(y.sheenRoughnessMap.channel),specularMapUv:at&&x(y.specularMap.channel),specularColorMapUv:et&&x(y.specularColorMap.channel),specularIntensityMapUv:Nt&&x(y.specularIntensityMap.channel),transmissionMapUv:O&&x(y.transmissionMap.channel),thicknessMapUv:Me&&x(y.thicknessMap.channel),alphaMapUv:ne&&x(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ye||A),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Ct||ne),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:we,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Ne,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Ct&&y.map.isVideoTexture===!0&&ut.getTransfer(y.map.colorSpace)===It,decodeVideoTextureEmissive:xt&&y.emissiveMap.isVideoTexture===!0&&ut.getTransfer(y.emissiveMap.colorSpace)===It,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Jt,flipSided:y.side===_n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ke&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&y.extensions.multiDraw===!0||Fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return cn.vertexUv1s=c.has(1),cn.vertexUv2s=c.has(2),cn.vertexUv3s=c.has(3),c.clear(),cn}function p(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(T(S,y),b(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function T(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function b(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function v(y){let S=m[y.type],R;if(S){let D=mi[S];R=Cu.clone(D.uniforms)}else R=y.uniforms;return R}function _(y,S){let R;for(let D=0,U=h.length;D<U;D++){let B=h[D];if(B.cacheKey===S){R=B,++R.usedTimes;break}}return R===void 0&&(R=new Ng(n,S,y,r),h.push(R)),R}function M(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function E(y){l.remove(y)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:w}}function Bg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function kg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function $u(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ku(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,u,d,m,x,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),e++,p}function o(f,u,d,m,x,g){let p=a(f,u,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,u,d,m,x,g){let p=a(f,u,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||kg),i.length>1&&i.sort(u||$u),s.length>1&&s.sort(u||$u)}function h(){for(let f=e,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function zg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Ku,n.set(i,[a])):s>=r.length?(a=new Ku,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Vg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ft};break;case"SpotLight":t={position:new F,direction:new F,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Hg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Gg=0;function Wg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Xg(n){let e=new Vg,t=Hg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new pt,a=new pt;function o(c){let h=0,f=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,T=0,b=0,v=0,_=0,M=0,E=0;c.sort(Wg);for(let y=0,S=c.length;y<S;y++){let R=c[y],D=R.color,U=R.intensity,B=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*U,f+=D.g*U,u+=D.b*U;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],U);E++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,H=t.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=R.shadow.matrix,T++}i.directional[d]=z,d++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(D).multiplyScalar(U),z.distance=B,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[x]=z;let j=R.shadow;if(R.map&&(i.spotLightMap[_]=R.map,_++,j.updateMatrices(R),R.castShadow&&M++),i.spotLightMatrix[x]=j.matrix,R.castShadow){let H=t.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=G,v++}x++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(D).multiplyScalar(U),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=z,g++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let j=R.shadow,H=t.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=R.shadow.matrix,b++}i.point[m]=z,m++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(U),z.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[p]=z,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let w=i.hash;(w.directionalLength!==d||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==T||w.numPointShadows!==b||w.numSpotShadows!==v||w.numSpotMaps!==_||w.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+_-M,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,w.directionalLength=d,w.pointLength=m,w.spotLength=x,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=T,w.numPointShadows=b,w.numSpotShadows=v,w.numSpotMaps=_,w.numLightProbes=E,i.version=Gg++)}function l(c,h){let f=0,u=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let b=c[p];if(b.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(b.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Qu(n){let e=new Xg(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function qg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Qu(n),e.set(s,[o])):r>=a.length?(o=new Qu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Jg(n,e,t){let i=new kr,s=new Ze,r=new Ze,a=new vt,o=new ea({depthPacking:du}),l=new ta,c={},h=t.maxTextureSize,f={[Kn]:_n,[_n]:Kn,[Jt]:Jt},u=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Yg,fragmentShader:Zg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Dt;m.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Vt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let p=this.type;this.render=function(M,E,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let y=n.getRenderTarget(),S=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ii),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==ui&&this.type===ui,B=p===ui&&this.type!==ui;for(let G=0,z=M.length;G<z;G++){let j=M[G],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let re=H.getFrameExtents();if(s.multiply(re),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,H.mapSize.y=r.y)),H.map===null||U===!0||B===!0){let xe=this.type!==ui?{minFilter:En,magFilter:En}:{};H.map!==null&&H.map.dispose(),H.map=new fn(s.x,s.y,xe),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let ae=H.getViewportCount();for(let xe=0;xe<ae;xe++){let Ne=H.getViewport(xe);a.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),D.viewport(a),H.updateMatrices(j,xe),i=H.getFrustum(),v(E,w,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===ui&&T(H,w),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,S,R)};function T(M,E){let w=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new fn(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,w,u,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,w,d,x,null)}function b(M,E,w,y){let S=null,R=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)S=R;else if(S=w.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=S.uuid,U=E.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let G=B[U];G===void 0&&(G=S.clone(),B[U]=G,E.addEventListener("dispose",_)),S=G}if(S.visible=E.visible,S.wireframe=E.wireframe,y===ui?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:f[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=n.properties.get(S);D.light=w}return S}function v(M,E,w,y,S){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===ui)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let U=e.update(M),B=M.material;if(Array.isArray(B)){let G=U.groups;for(let z=0,j=G.length;z<j;z++){let H=G[z],re=B[H.materialIndex];if(re&&re.visible){let ae=b(M,re,y,S);M.onBeforeShadow(n,M,E,w,U,ae,H),n.renderBufferDirect(w,null,U,ae,M,H),M.onAfterShadow(n,M,E,w,U,ae,H)}}}else if(B.visible){let G=b(M,B,y,S);M.onBeforeShadow(n,M,E,w,U,G,null),n.renderBufferDirect(w,null,U,G,M,null),M.onAfterShadow(n,M,E,w,U,G,null)}}let D=M.children;for(let U=0,B=D.length;U<B;U++)v(D[U],E,w,y,S)}function _(M){M.target.removeEventListener("dispose",_);for(let w in c){let y=c[w],S=M.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}var jg={[fa]:da,[pa]:xa,[ma]:va,[ps]:ga,[da]:fa,[xa]:pa,[va]:ma,[ga]:ps};function $g(n,e){function t(){let O=!1,Me=new vt,$=null,ne=new vt(0,0,0,0);return{setMask:function(be){$!==be&&!O&&(n.colorMask(be,be,be,be),$=be)},setLocked:function(be){O=be},setClear:function(be,Se,Ke,Ht,cn){cn===!0&&(be*=Ht,Se*=Ht,Ke*=Ht),Me.set(be,Se,Ke,Ht),ne.equals(Me)===!1&&(n.clearColor(be,Se,Ke,Ht),ne.copy(Me))},reset:function(){O=!1,$=null,ne.set(-1,0,0,0)}}}function i(){let O=!1,Me=!1,$=null,ne=null,be=null;return{setReversed:function(Se){if(Me!==Se){let Ke=e.get("EXT_clip_control");Se?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),Me=Se;let Ht=be;be=null,this.setClear(Ht)}},getReversed:function(){return Me},setTest:function(Se){Se?he(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(Se){$!==Se&&!O&&(n.depthMask(Se),$=Se)},setFunc:function(Se){if(Me&&(Se=jg[Se]),ne!==Se){switch(Se){case fa:n.depthFunc(n.NEVER);break;case da:n.depthFunc(n.ALWAYS);break;case pa:n.depthFunc(n.LESS);break;case ps:n.depthFunc(n.LEQUAL);break;case ma:n.depthFunc(n.EQUAL);break;case ga:n.depthFunc(n.GEQUAL);break;case xa:n.depthFunc(n.GREATER);break;case va:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ne=Se}},setLocked:function(Se){O=Se},setClear:function(Se){be!==Se&&(Me&&(Se=1-Se),n.clearDepth(Se),be=Se)},reset:function(){O=!1,$=null,ne=null,be=null,Me=!1}}}function s(){let O=!1,Me=null,$=null,ne=null,be=null,Se=null,Ke=null,Ht=null,cn=null;return{setTest:function(Rt){O||(Rt?he(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(Rt){Me!==Rt&&!O&&(n.stencilMask(Rt),Me=Rt)},setFunc:function(Rt,Yn,vi){($!==Rt||ne!==Yn||be!==vi)&&(n.stencilFunc(Rt,Yn,vi),$=Rt,ne=Yn,be=vi)},setOp:function(Rt,Yn,vi){(Se!==Rt||Ke!==Yn||Ht!==vi)&&(n.stencilOp(Rt,Yn,vi),Se=Rt,Ke=Yn,Ht=vi)},setLocked:function(Rt){O=Rt},setClear:function(Rt){cn!==Rt&&(n.clearStencil(Rt),cn=Rt)},reset:function(){O=!1,Me=null,$=null,ne=null,be=null,Se=null,Ke=null,Ht=null,cn=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,T=null,b=null,v=null,_=null,M=null,E=new ft(0,0,0),w=0,y=!1,S=null,R=null,D=null,U=null,B=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=j>=2);let re=null,ae={},xe=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),me=new vt().fromArray(xe),X=new vt().fromArray(Ne);function se(O,Me,$,ne){let be=new Uint8Array(4),Se=n.createTexture();n.bindTexture(O,Se),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ke=0;Ke<$;Ke++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,ne,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(Me+Ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return Se}let le={};le[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(ps),He(!1),Ye(ic),he(n.CULL_FACE),L(Ii);function he(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function we(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function qe(O,Me){return f[O]!==Me?(n.bindFramebuffer(O,Me),f[O]=Me,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Me),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function Fe(O,Me){let $=d,ne=!1;if(O){$=u.get(Me),$===void 0&&($=[],u.set(Me,$));let be=O.textures;if($.length!==be.length||$[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Ke=be.length;Se<Ke;Se++)$[Se]=n.COLOR_ATTACHMENT0+Se;$.length=be.length,ne=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ne=!0);ne&&n.drawBuffers($)}function Ct(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let Mt={[Zi]:n.FUNC_ADD,[kh]:n.FUNC_SUBTRACT,[zh]:n.FUNC_REVERSE_SUBTRACT};Mt[Vh]=n.MIN,Mt[Hh]=n.MAX;let nt={[Gh]:n.ZERO,[Wh]:n.ONE,[Xh]:n.SRC_COLOR,[Ho]:n.SRC_ALPHA,[$h]:n.SRC_ALPHA_SATURATE,[Jh]:n.DST_COLOR,[Yh]:n.DST_ALPHA,[qh]:n.ONE_MINUS_SRC_COLOR,[Go]:n.ONE_MINUS_SRC_ALPHA,[jh]:n.ONE_MINUS_DST_COLOR,[Zh]:n.ONE_MINUS_DST_ALPHA,[Kh]:n.CONSTANT_COLOR,[Qh]:n.ONE_MINUS_CONSTANT_COLOR,[eu]:n.CONSTANT_ALPHA,[tu]:n.ONE_MINUS_CONSTANT_ALPHA};function L(O,Me,$,ne,be,Se,Ke,Ht,cn,Rt){if(O===Ii){x===!0&&(we(n.BLEND),x=!1);return}if(x===!1&&(he(n.BLEND),x=!0),O!==Bh){if(O!==g||Rt!==y){if((p!==Zi||v!==Zi)&&(n.blendEquation(n.FUNC_ADD),p=Zi,v=Zi),Rt)switch(O){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kt:n.blendFunc(n.ONE,n.ONE);break;case rc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case oc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case rc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case oc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}T=null,b=null,_=null,M=null,E.set(0,0,0),w=0,g=O,y=Rt}return}be=be||Me,Se=Se||$,Ke=Ke||ne,(Me!==p||be!==v)&&(n.blendEquationSeparate(Mt[Me],Mt[be]),p=Me,v=be),($!==T||ne!==b||Se!==_||Ke!==M)&&(n.blendFuncSeparate(nt[$],nt[ne],nt[Se],nt[Ke]),T=$,b=ne,_=Se,M=Ke),(Ht.equals(E)===!1||cn!==w)&&(n.blendColor(Ht.r,Ht.g,Ht.b,cn),E.copy(Ht),w=cn),g=O,y=!1}function St(O,Me){O.side===Jt?we(n.CULL_FACE):he(n.CULL_FACE);let $=O.side===_n;Me&&($=!$),He($),O.blending===ds&&O.transparent===!1?L(Ii):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ne=O.stencilWrite;o.setTest(ne),ne&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),xt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function He(O){S!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),S=O)}function Ye(O){O!==Nh?(he(n.CULL_FACE),O!==R&&(O===ic?n.cullFace(n.BACK):O===Fh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),R=O}function Ue(O){O!==D&&(z&&n.lineWidth(O),D=O)}function xt(O,Me,$){O?(he(n.POLYGON_OFFSET_FILL),(U!==Me||B!==$)&&(n.polygonOffset(Me,$),U=Me,B=$)):we(n.POLYGON_OFFSET_FILL)}function Re(O){O?he(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function I(O){O===void 0&&(O=n.TEXTURE0+G-1),re!==O&&(n.activeTexture(O),re=O)}function A(O,Me,$){$===void 0&&(re===null?$=n.TEXTURE0+G-1:$=re);let ne=ae[$];ne===void 0&&(ne={type:void 0,texture:void 0},ae[$]=ne),(ne.type!==O||ne.texture!==Me)&&(re!==$&&(n.activeTexture($),re=$),n.bindTexture(O,Me||le[O]),ne.type=O,ne.texture=Me)}function W(){let O=ae[re];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function te(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function We(O){me.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),me.copy(O))}function Pe(O){X.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),X.copy(O))}function at(O,Me){let $=c.get(Me);$===void 0&&($=new WeakMap,c.set(Me,$));let ne=$.get(O);ne===void 0&&(ne=n.getUniformBlockIndex(Me,O.name),$.set(O,ne))}function et(O,Me){let ne=c.get(Me).get(O);l.get(Me)!==ne&&(n.uniformBlockBinding(Me,ne,O.__bindingPointIndex),l.set(Me,ne))}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},re=null,ae={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,T=null,b=null,v=null,_=null,M=null,E=new ft(0,0,0),w=0,y=!1,S=null,R=null,D=null,U=null,B=null,me.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:we,bindFramebuffer:qe,drawBuffers:Fe,useProgram:Ct,setBlending:L,setMaterial:St,setFlipSided:He,setCullFace:Ye,setLineWidth:Ue,setPolygonOffset:xt,setScissorTest:Re,activeTexture:I,bindTexture:A,unbindTexture:W,compressedTexImage2D:te,compressedTexImage3D:oe,texImage2D:Ie,texImage3D:Ve,updateUBOMapping:at,uniformBlockBinding:et,texStorage2D:ct,texStorage3D:fe,texSubImage2D:K,texSubImage3D:Oe,compressedTexSubImage2D:_e,compressedTexSubImage3D:Ee,scissor:We,viewport:Pe,reset:Nt}}function Kg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return d?new OffscreenCanvas(I,A):Lr("canvas")}function x(I,A,W){let te=1,oe=Re(I);if((oe.width>W||oe.height>W)&&(te=W/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(te*oe.width),Oe=Math.floor(te*oe.height);f===void 0&&(f=m(K,Oe));let _e=A?m(K,Oe):f;return _e.width=K,_e.height=Oe,_e.getContext("2d").drawImage(I,0,0,K,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+K+"x"+Oe+")."),_e}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,A,W,te,oe=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=A;if(A===n.RED&&(W===n.FLOAT&&(K=n.R32F),W===n.HALF_FLOAT&&(K=n.R16F),W===n.UNSIGNED_BYTE&&(K=n.R8)),A===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.R8UI),W===n.UNSIGNED_SHORT&&(K=n.R16UI),W===n.UNSIGNED_INT&&(K=n.R32UI),W===n.BYTE&&(K=n.R8I),W===n.SHORT&&(K=n.R16I),W===n.INT&&(K=n.R32I)),A===n.RG&&(W===n.FLOAT&&(K=n.RG32F),W===n.HALF_FLOAT&&(K=n.RG16F),W===n.UNSIGNED_BYTE&&(K=n.RG8)),A===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RG8UI),W===n.UNSIGNED_SHORT&&(K=n.RG16UI),W===n.UNSIGNED_INT&&(K=n.RG32UI),W===n.BYTE&&(K=n.RG8I),W===n.SHORT&&(K=n.RG16I),W===n.INT&&(K=n.RG32I)),A===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGB8UI),W===n.UNSIGNED_SHORT&&(K=n.RGB16UI),W===n.UNSIGNED_INT&&(K=n.RGB32UI),W===n.BYTE&&(K=n.RGB8I),W===n.SHORT&&(K=n.RGB16I),W===n.INT&&(K=n.RGB32I)),A===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),W===n.UNSIGNED_INT&&(K=n.RGBA32UI),W===n.BYTE&&(K=n.RGBA8I),W===n.SHORT&&(K=n.RGBA16I),W===n.INT&&(K=n.RGBA32I)),A===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),A===n.RGBA){let Oe=oe?Ir:ut.getTransfer(te);W===n.FLOAT&&(K=n.RGBA32F),W===n.HALF_FLOAT&&(K=n.RGBA16F),W===n.UNSIGNED_BYTE&&(K=Oe===It?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(I,A){let W;return I?A===null||A===Gn||A===or?W=n.DEPTH24_STENCIL8:A===pi?W=n.DEPTH32F_STENCIL8:A===sr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Gn||A===or?W=n.DEPTH_COMPONENT24:A===pi?W=n.DEPTH_COMPONENT32F:A===sr&&(W=n.DEPTH_COMPONENT16),W}function _(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==En&&I.minFilter!==An?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function M(I){let A=I.target;A.removeEventListener("dispose",M),w(A),A.isVideoTexture&&h.delete(A)}function E(I){let A=I.target;A.removeEventListener("dispose",E),S(A)}function w(I){let A=i.get(I);if(A.__webglInit===void 0)return;let W=I.source,te=u.get(W);if(te){let oe=te[A.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&y(I),Object.keys(te).length===0&&u.delete(W)}i.remove(I)}function y(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let W=I.source,te=u.get(W);delete te[A.__cacheKey],a.memory.textures--}function S(I){let A=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let oe=0;oe<A.__webglFramebuffer[te].length;oe++)n.deleteFramebuffer(A.__webglFramebuffer[te][oe]);else n.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)n.deleteFramebuffer(A.__webglFramebuffer[te]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let W=I.textures;for(let te=0,oe=W.length;te<oe;te++){let K=i.get(W[te]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(W[te])}i.remove(I)}let R=0;function D(){R=0}function U(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function B(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function G(I,A){let W=i.get(I);if(I.isVideoTexture&&Ue(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let te=I.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,I,A);return}}t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+A)}function z(I,A){let W=i.get(I);if(I.version>0&&W.__version!==I.version){X(W,I,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+A)}function j(I,A){let W=i.get(I);if(I.version>0&&W.__version!==I.version){X(W,I,A);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+A)}function H(I,A){let W=i.get(I);if(I.version>0&&W.__version!==I.version){se(W,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+A)}let re={[Ji]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},ae={[En]:n.NEAREST,[uu]:n.NEAREST_MIPMAP_NEAREST,[Wr]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Ma]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},xe={[gu]:n.NEVER,[Su]:n.ALWAYS,[xu]:n.LESS,[$r]:n.LEQUAL,[vu]:n.EQUAL,[Mu]:n.GEQUAL,[_u]:n.GREATER,[yu]:n.NOTEQUAL};function Ne(I,A){if(A.type===pi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===An||A.magFilter===Ma||A.magFilter===Wr||A.magFilter===fi||A.minFilter===An||A.minFilter===Ma||A.minFilter===Wr||A.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,re[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,re[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,re[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ae[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,xe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===En||A.minFilter!==Wr&&A.minFilter!==fi||A.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function me(I,A){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",M));let te=A.source,oe=u.get(te);oe===void 0&&(oe={},u.set(te,oe));let K=B(A);if(K!==I.__cacheKey){oe[K]===void 0&&(oe[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),oe[K].usedTimes++;let Oe=oe[I.__cacheKey];Oe!==void 0&&(oe[I.__cacheKey].usedTimes--,Oe.usedTimes===0&&y(A)),I.__cacheKey=K,I.__webglTexture=oe[K].texture}return W}function X(I,A,W){let te=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(te=n.TEXTURE_3D);let oe=me(I,A),K=A.source;t.bindTexture(te,I.__webglTexture,n.TEXTURE0+W);let Oe=i.get(K);if(K.version!==Oe.__version||oe===!0){t.activeTexture(n.TEXTURE0+W);let _e=ut.getPrimaries(ut.workingColorSpace),Ee=A.colorSpace===Li?null:ut.getPrimaries(A.colorSpace),ct=A.colorSpace===Li||_e===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let fe=x(A.image,!1,s.maxTextureSize);fe=xt(A,fe);let Ie=r.convert(A.format,A.colorSpace),Ve=r.convert(A.type),We=b(A.internalFormat,Ie,Ve,A.colorSpace,A.isVideoTexture);Ne(te,A);let Pe,at=A.mipmaps,et=A.isVideoTexture!==!0,Nt=Oe.__version===void 0||oe===!0,O=K.dataReady,Me=_(A,fe);if(A.isDepthTexture)We=v(A.format===ar,A.type),Nt&&(et?t.texStorage2D(n.TEXTURE_2D,1,We,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,We,fe.width,fe.height,0,Ie,Ve,null));else if(A.isDataTexture)if(at.length>0){et&&Nt&&t.texStorage2D(n.TEXTURE_2D,Me,We,at[0].width,at[0].height);for(let $=0,ne=at.length;$<ne;$++)Pe=at[$],et?O&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Pe.width,Pe.height,Ie,Ve,Pe.data):t.texImage2D(n.TEXTURE_2D,$,We,Pe.width,Pe.height,0,Ie,Ve,Pe.data);A.generateMipmaps=!1}else et?(Nt&&t.texStorage2D(n.TEXTURE_2D,Me,We,fe.width,fe.height),O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe.width,fe.height,Ie,Ve,fe.data)):t.texImage2D(n.TEXTURE_2D,0,We,fe.width,fe.height,0,Ie,Ve,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){et&&Nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,We,at[0].width,at[0].height,fe.depth);for(let $=0,ne=at.length;$<ne;$++)if(Pe=at[$],A.format!==Wn)if(Ie!==null)if(et){if(O)if(A.layerUpdates.size>0){let be=bc(Pe.width,Pe.height,A.format,A.type);for(let Se of A.layerUpdates){let Ke=Pe.data.subarray(Se*be/Pe.data.BYTES_PER_ELEMENT,(Se+1)*be/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,Se,Pe.width,Pe.height,1,Ie,Ke)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Pe.width,Pe.height,fe.depth,Ie,Pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,We,Pe.width,Pe.height,fe.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Pe.width,Pe.height,fe.depth,Ie,Ve,Pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,We,Pe.width,Pe.height,fe.depth,0,Ie,Ve,Pe.data)}else{et&&Nt&&t.texStorage2D(n.TEXTURE_2D,Me,We,at[0].width,at[0].height);for(let $=0,ne=at.length;$<ne;$++)Pe=at[$],A.format!==Wn?Ie!==null?et?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,Pe.width,Pe.height,Ie,Pe.data):t.compressedTexImage2D(n.TEXTURE_2D,$,We,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?O&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Pe.width,Pe.height,Ie,Ve,Pe.data):t.texImage2D(n.TEXTURE_2D,$,We,Pe.width,Pe.height,0,Ie,Ve,Pe.data)}else if(A.isDataArrayTexture)if(et){if(Nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,We,fe.width,fe.height,fe.depth),O)if(A.layerUpdates.size>0){let $=bc(fe.width,fe.height,A.format,A.type);for(let ne of A.layerUpdates){let be=fe.data.subarray(ne*$/fe.data.BYTES_PER_ELEMENT,(ne+1)*$/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,fe.width,fe.height,1,Ie,Ve,be)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ie,Ve,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,fe.width,fe.height,fe.depth,0,Ie,Ve,fe.data);else if(A.isData3DTexture)et?(Nt&&t.texStorage3D(n.TEXTURE_3D,Me,We,fe.width,fe.height,fe.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ie,Ve,fe.data)):t.texImage3D(n.TEXTURE_3D,0,We,fe.width,fe.height,fe.depth,0,Ie,Ve,fe.data);else if(A.isFramebufferTexture){if(Nt)if(et)t.texStorage2D(n.TEXTURE_2D,Me,We,fe.width,fe.height);else{let $=fe.width,ne=fe.height;for(let be=0;be<Me;be++)t.texImage2D(n.TEXTURE_2D,be,We,$,ne,0,Ie,Ve,null),$>>=1,ne>>=1}}else if(at.length>0){if(et&&Nt){let $=Re(at[0]);t.texStorage2D(n.TEXTURE_2D,Me,We,$.width,$.height)}for(let $=0,ne=at.length;$<ne;$++)Pe=at[$],et?O&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Ie,Ve,Pe):t.texImage2D(n.TEXTURE_2D,$,We,Ie,Ve,Pe);A.generateMipmaps=!1}else if(et){if(Nt){let $=Re(fe);t.texStorage2D(n.TEXTURE_2D,Me,We,$.width,$.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ie,Ve,fe)}else t.texImage2D(n.TEXTURE_2D,0,We,Ie,Ve,fe);g(A)&&p(te),Oe.__version=K.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function se(I,A,W){if(A.image.length!==6)return;let te=me(I,A),oe=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);let K=i.get(oe);if(oe.version!==K.__version||te===!0){t.activeTexture(n.TEXTURE0+W);let Oe=ut.getPrimaries(ut.workingColorSpace),_e=A.colorSpace===Li?null:ut.getPrimaries(A.colorSpace),Ee=A.colorSpace===Li||Oe===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ct=A.isCompressedTexture||A.image[0].isCompressedTexture,fe=A.image[0]&&A.image[0].isDataTexture,Ie=[];for(let ne=0;ne<6;ne++)!ct&&!fe?Ie[ne]=x(A.image[ne],!0,s.maxCubemapSize):Ie[ne]=fe?A.image[ne].image:A.image[ne],Ie[ne]=xt(A,Ie[ne]);let Ve=Ie[0],We=r.convert(A.format,A.colorSpace),Pe=r.convert(A.type),at=b(A.internalFormat,We,Pe,A.colorSpace),et=A.isVideoTexture!==!0,Nt=K.__version===void 0||te===!0,O=oe.dataReady,Me=_(A,Ve);Ne(n.TEXTURE_CUBE_MAP,A);let $;if(ct){et&&Nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,at,Ve.width,Ve.height);for(let ne=0;ne<6;ne++){$=Ie[ne].mipmaps;for(let be=0;be<$.length;be++){let Se=$[be];A.format!==Wn?We!==null?et?O&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,0,0,Se.width,Se.height,We,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,at,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,0,0,Se.width,Se.height,We,Pe,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be,at,Se.width,Se.height,0,We,Pe,Se.data)}}}else{if($=A.mipmaps,et&&Nt){$.length>0&&Me++;let ne=Re(Ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,at,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(fe){et?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ie[ne].width,Ie[ne].height,We,Pe,Ie[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,at,Ie[ne].width,Ie[ne].height,0,We,Pe,Ie[ne].data);for(let be=0;be<$.length;be++){let Ke=$[be].image[ne].image;et?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,0,0,Ke.width,Ke.height,We,Pe,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,at,Ke.width,Ke.height,0,We,Pe,Ke.data)}}else{et?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,We,Pe,Ie[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,at,We,Pe,Ie[ne]);for(let be=0;be<$.length;be++){let Se=$[be];et?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,0,0,We,Pe,Se.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,be+1,at,We,Pe,Se.image[ne])}}}g(A)&&p(n.TEXTURE_CUBE_MAP),K.__version=oe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function le(I,A,W,te,oe,K){let Oe=r.convert(W.format,W.colorSpace),_e=r.convert(W.type),Ee=b(W.internalFormat,Oe,_e,W.colorSpace),ct=i.get(A),fe=i.get(W);if(fe.__renderTarget=A,!ct.__hasExternalTextures){let Ie=Math.max(1,A.width>>K),Ve=Math.max(1,A.height>>K);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,K,Ee,Ie,Ve,A.depth,0,Oe,_e,null):t.texImage2D(oe,K,Ee,Ie,Ve,0,Oe,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ye(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,oe,fe.__webglTexture,0,He(A)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,oe,fe.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(I,A,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let te=A.depthTexture,oe=te&&te.isDepthTexture?te.type:null,K=v(A.stencilBuffer,oe),Oe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=He(A);Ye(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,K,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,K,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,K,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,I)}else{let te=A.textures;for(let oe=0;oe<te.length;oe++){let K=te[oe],Oe=r.convert(K.format,K.colorSpace),_e=r.convert(K.type),Ee=b(K.internalFormat,Oe,_e,K.colorSpace),ct=He(A);W&&Ye(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,Ee,A.width,A.height):Ye(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,Ee,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(A.depthTexture);te.__renderTarget=A,(!te.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),G(A.depthTexture,0);let oe=te.__webglTexture,K=He(A);if(A.depthTexture.format===$s)Ye(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(A.depthTexture.format===ar)Ye(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function qe(I){let A=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),te){let oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,te.removeEventListener("dispose",oe)};te.addEventListener("dispose",oe),A.__depthDisposeCallback=oe}A.__boundDepthTexture=te}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");we(A.__webglFramebuffer,I)}else if(W){A.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[te]),A.__webglDepthbuffer[te]===void 0)A.__webglDepthbuffer[te]=n.createRenderbuffer(),he(A.__webglDepthbuffer[te],I,!1);else{let oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,K)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),he(A.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(I,A,W){let te=i.get(I);A!==void 0&&le(te.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&qe(I)}function Ct(I){let A=I.texture,W=i.get(I),te=i.get(A);I.addEventListener("dispose",E);let oe=I.textures,K=I.isWebGLCubeRenderTarget===!0,Oe=oe.length>1;if(Oe||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=A.version,a.memory.textures++),K){W.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[_e]=[];for(let Ee=0;Ee<A.mipmaps.length;Ee++)W.__webglFramebuffer[_e][Ee]=n.createFramebuffer()}else W.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let _e=0;_e<A.mipmaps.length;_e++)W.__webglFramebuffer[_e]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let _e=0,Ee=oe.length;_e<Ee;_e++){let ct=i.get(oe[_e]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Ye(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let _e=0;_e<oe.length;_e++){let Ee=oe[_e];W.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[_e]);let ct=r.convert(Ee.format,Ee.colorSpace),fe=r.convert(Ee.type),Ie=b(Ee.internalFormat,ct,fe,Ee.colorSpace,I.isXRRenderTarget===!0),Ve=He(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ie,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,W.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),he(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,A);for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)le(W.__webglFramebuffer[_e][Ee],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ee);else le(W.__webglFramebuffer[_e],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let _e=0,Ee=oe.length;_e<Ee;_e++){let ct=oe[_e],fe=i.get(ct);t.bindTexture(n.TEXTURE_2D,fe.__webglTexture),Ne(n.TEXTURE_2D,ct),le(W.__webglFramebuffer,I,ct,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,0),g(ct)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_e=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,te.__webglTexture),Ne(_e,A),A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)le(W.__webglFramebuffer[Ee],I,A,n.COLOR_ATTACHMENT0,_e,Ee);else le(W.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,_e,0);g(A)&&p(_e),t.unbindTexture()}I.depthBuffer&&qe(I)}function Mt(I){let A=I.textures;for(let W=0,te=A.length;W<te;W++){let oe=A[W];if(g(oe)){let K=T(I),Oe=i.get(oe).__webglTexture;t.bindTexture(K,Oe),p(K),t.unbindTexture()}}}let nt=[],L=[];function St(I){if(I.samples>0){if(Ye(I)===!1){let A=I.textures,W=I.width,te=I.height,oe=n.COLOR_BUFFER_BIT,K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(I),_e=A.length>1;if(_e)for(let Ee=0;Ee<A.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ee=0;Ee<A.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ee]);let ct=i.get(A[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,W,te,0,0,W,te,oe,n.NEAREST),l===!0&&(nt.length=0,L.length=0,nt.push(n.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.resolveDepthBuffer===!1&&(nt.push(K),L.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Ee=0;Ee<A.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ee]);let ct=i.get(A[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,ct,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function He(I){return Math.min(s.maxSamples,I.samples)}function Ye(I){let A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ue(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function xt(I,A){let W=I.colorSpace,te=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==ms&&W!==Li&&(ut.getTransfer(W)===It?(te!==Wn||oe!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}function Re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=Fe,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Ye}function Qg(n,e){function t(i,s=Li){let r,a=ut.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===ba)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ta)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cc)return n.BYTE;if(i===hc)return n.SHORT;if(i===sr)return n.UNSIGNED_SHORT;if(i===Sa)return n.INT;if(i===Gn)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===rr)return n.HALF_FLOAT;if(i===fc)return n.ALPHA;if(i===dc)return n.RGB;if(i===Wn)return n.RGBA;if(i===pc)return n.LUMINANCE;if(i===mc)return n.LUMINANCE_ALPHA;if(i===$s)return n.DEPTH_COMPONENT;if(i===ar)return n.DEPTH_STENCIL;if(i===Xr)return n.RED;if(i===Ea)return n.RED_INTEGER;if(i===gc)return n.RG;if(i===Aa)return n.RG_INTEGER;if(i===wa)return n.RGBA_INTEGER;if(i===qr||i===Yr||i===Zr||i===Jr)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ca||i===Ra||i===Ia||i===Pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===La||i===Da||i===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===La||i===Da)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ua)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Na||i===Fa||i===Oa||i===Ba||i===ka||i===za||i===Va||i===Ha||i===Ga||i===Wa||i===Xa||i===qa||i===Ya||i===Za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Na)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fa)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oa)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ba)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ka)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===za)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Va)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ha)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ga)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wa)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xa)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qa)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ya)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Za)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jr||i===Ja||i===ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===jr)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xc||i===$a||i===Ka||i===Qa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var e2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new vn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new it({vertexShader:e2,fragmentShader:t2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oc=class extends Ai{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,x=new Fc,g=t.getContextAttributes(),p=null,T=null,b=[],v=[],_=new Ze,M=null,E=new an;E.viewport=new vt;let w=new an;w.viewport=new vt;let y=[E,w],S=new ua,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let se=b[X];return se===void 0&&(se=new nr,b[X]=se),se.getTargetRaySpace()},this.getControllerGrip=function(X){let se=b[X];return se===void 0&&(se=new nr,b[X]=se),se.getGripSpace()},this.getHand=function(X){let se=b[X];return se===void 0&&(se=new nr,b[X]=se),se.getHandSpace()};function U(X){let se=v.indexOf(X.inputSource);if(se===-1)return;let le=b[se];le!==void 0&&(le.update(X.inputSource,X.frame,c||a),le.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let X=0;X<b.length;X++){let se=v[X];se!==null&&(v[X]=null,b[X].disconnect(se))}R=null,D=null,x.reset(),e.setRenderTarget(p),d=null,u=null,f=null,s=null,T=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,he=null,we=null;g.depth&&(we=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=g.stencil?ar:$s,he=g.stencil?or:Gn);let qe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new fn(u.textureWidth,u.textureHeight,{format:Wn,type:di,depthTexture:new Ri(u.textureWidth,u.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new fn(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(X){for(let se=0;se<X.removed.length;se++){let le=X.removed[se],he=v.indexOf(le);he>=0&&(v[he]=null,b[he].disconnect(le))}for(let se=0;se<X.added.length;se++){let le=X.added[se],he=v.indexOf(le);if(he===-1){for(let qe=0;qe<b.length;qe++)if(qe>=v.length){v.push(le),he=qe;break}else if(v[qe]===null){v[qe]=le,he=qe;break}if(he===-1)break}let we=b[he];we&&we.connect(le)}}let z=new F,j=new F;function H(X,se,le){z.setFromMatrixPosition(se.matrixWorld),j.setFromMatrixPosition(le.matrixWorld);let he=z.distanceTo(j),we=se.projectionMatrix.elements,qe=le.projectionMatrix.elements,Fe=we[14]/(we[10]-1),Ct=we[14]/(we[10]+1),Mt=(we[9]+1)/we[5],nt=(we[9]-1)/we[5],L=(we[8]-1)/we[0],St=(qe[8]+1)/qe[0],He=Fe*L,Ye=Fe*St,Ue=he/(-L+St),xt=Ue*-L;if(se.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(xt),X.translateZ(Ue),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),we[10]===-1)X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let Re=Fe+Ue,I=Ct+Ue,A=He-xt,W=Ye+(he-xt),te=Mt*Ct/I*Re,oe=nt*Ct/I*Re;X.projectionMatrix.makePerspective(A,W,te,oe,Re,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function re(X,se){se===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(se.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let se=X.near,le=X.far;x.texture!==null&&(x.depthNear>0&&(se=x.depthNear),x.depthFar>0&&(le=x.depthFar)),S.near=w.near=E.near=se,S.far=w.far=E.far=le,(R!==S.near||D!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,D=S.far),E.layers.mask=X.layers.mask|2,w.layers.mask=X.layers.mask|4,S.layers.mask=E.layers.mask|w.layers.mask;let he=X.parent,we=S.cameras;re(S,he);for(let qe=0;qe<we.length;qe++)re(we[qe],he);we.length===2?H(S,E,w):S.projectionMatrix.copy(E.projectionMatrix),ae(X,S,he)};function ae(X,se,le){le===null?X.matrix.copy(se.matrixWorld):(X.matrix.copy(le.matrixWorld),X.matrix.invert(),X.matrix.multiply(se.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Yo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let xe=null;function Ne(X,se){if(h=se.getViewerPose(c||a),m=se,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let he=!1;le.length!==S.cameras.length&&(S.cameras.length=0,he=!0);for(let Fe=0;Fe<le.length;Fe++){let Ct=le[Fe],Mt=null;if(d!==null)Mt=d.getViewport(Ct);else{let L=f.getViewSubImage(u,Ct);Mt=L.viewport,Fe===0&&(e.setRenderTargetTextures(T,L.colorTexture,L.depthStencilTexture),e.setRenderTarget(T))}let nt=y[Fe];nt===void 0&&(nt=new an,nt.layers.enable(Fe),nt.viewport=new vt,y[Fe]=nt),nt.matrix.fromArray(Ct.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ct.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Fe===0&&(S.matrix.copy(nt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),he===!0&&S.cameras.push(nt)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let Fe=f.getDepthInformation(le[0]);Fe&&Fe.isValid&&Fe.texture&&x.init(e,Fe,s.renderState)}}for(let le=0;le<b.length;le++){let he=v[le],we=b[le];he!==null&&we!==void 0&&we.update(he,se,c||a)}xe&&xe(X,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null}let me=new ef;me.setAnimationLoop(Ne),this.setAnimationLoop=function(X){xe=X},this.dispose=function(){}}},bs=new wn,n2=new pt;function i2(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,yc(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,T,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,T,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let T=e.get(p),b=T.envMap,v=T.envMapRotation;b&&(g.envMap.value=b,bs.copy(v),bs.x*=-1,bs.y*=-1,bs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.envMapRotation.value.setFromMatrix4(n2.makeRotationFromEuler(bs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,T,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,T){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let T=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s2(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){let v=b.program;i.uniformBlockBinding(T,v)}function c(T,b){let v=s[T.id];v===void 0&&(m(T),v=h(T),s[T.id]=v,T.addEventListener("dispose",g));let _=b.program;i.updateUBOMapping(T,_);let M=e.render.frame;r[T.id]!==M&&(u(T),r[T.id]=M)}function h(T){let b=f();T.__bindingPointIndex=b;let v=n.createBuffer(),_=T.__size,M=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,_,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function f(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){let b=s[T.id],v=T.uniforms,_=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,E=v.length;M<E;M++){let w=Array.isArray(v[M])?v[M]:[v[M]];for(let y=0,S=w.length;y<S;y++){let R=w[y];if(d(R,M,y,_)===!0){let D=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],B=0;for(let G=0;G<U.length;G++){let z=U[G],j=x(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,D+B,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(T,b,v,_){let M=T.value,E=b+"_"+v;if(_[E]===void 0)return typeof M=="number"||typeof M=="boolean"?_[E]=M:_[E]=M.clone(),!0;{let w=_[E];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return _[E]=M,!0}else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function m(T){let b=T.uniforms,v=0,_=16;for(let E=0,w=b.length;E<w;E++){let y=Array.isArray(b[E])?b[E]:[b[E]];for(let S=0,R=y.length;S<R;S++){let D=y[S],U=Array.isArray(D.value)?D.value:[D.value];for(let B=0,G=U.length;B<G;B++){let z=U[B],j=x(z),H=v%_,re=H%j.boundary,ae=H+re;v+=re,ae!==0&&_-ae<j.storage&&(v+=_-ae),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=j.storage}}}let M=v%_;return M>0&&(v+=_-M),T.__size=v,T.__cache={},this}function x(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function g(T){let b=T.target;b.removeEventListener("dispose",g);let v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let T in s)n.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var sl=class{constructor(e={}){let{canvas:t=bu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,T=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,_=!1;this._outputColorSpace=Nn;let M=0,E=0,w=null,y=-1,S=null,R=new vt,D=new vt,U=null,B=new ft(0),G=0,z=t.width,j=t.height,H=1,re=null,ae=null,xe=new vt(0,0,z,j),Ne=new vt(0,0,z,j),me=!1,X=new kr,se=!1,le=!1,he=new pt,we=new pt,qe=new F,Fe=new vt,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function nt(){return w===null?H:1}let L=i;function St(C,k){return t.getContext(C,k)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Se,!1),L===null){let k="webgl2";if(L=St(k,C),L===null)throw St(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let He,Ye,Ue,xt,Re,I,A,W,te,oe,K,Oe,_e,Ee,ct,fe,Ie,Ve,We,Pe,at,et,Nt,O;function Me(){He=new Sm(L),He.init(),et=new Qg(L,He),Ye=new mm(L,He,e,et),Ue=new $g(L,He),Ye.reverseDepthBuffer&&u&&Ue.buffers.depth.setReversed(!0),xt=new Em(L),Re=new Bg,I=new Kg(L,He,Ue,Re,Ye,et,xt),A=new xm(v),W=new Mm(v),te=new Pp(L),Nt=new dm(L,te),oe=new bm(L,te,xt,Nt),K=new wm(L,oe,te,xt),We=new Am(L,Ye,I),fe=new gm(Re),Oe=new Og(v,A,W,He,Ye,Nt,fe),_e=new i2(v,Re),Ee=new zg,ct=new qg(He),Ve=new fm(v,A,W,Ue,K,d,l),Ie=new Jg(v,K,Ye),O=new s2(L,xt,Ye,Ue),Pe=new pm(L,He,xt),at=new Tm(L,He,xt),xt.programs=Oe.programs,v.capabilities=Ye,v.extensions=He,v.properties=Re,v.renderLists=Ee,v.shadowMap=Ie,v.state=Ue,v.info=xt}Me();let $=new Oc(v,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=He.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=He.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(z,j,!1))},this.getSize=function(C){return C.set(z,j)},this.setSize=function(C,k,q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,j=k,t.width=Math.floor(C*H),t.height=Math.floor(k*H),q===!0&&(t.style.width=C+"px",t.style.height=k+"px"),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(z*H,j*H).floor()},this.setDrawingBufferSize=function(C,k,q){z=C,j=k,H=q,t.width=Math.floor(C*q),t.height=Math.floor(k*q),this.setViewport(0,0,C,k)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(xe)},this.setViewport=function(C,k,q,Y){C.isVector4?xe.set(C.x,C.y,C.z,C.w):xe.set(C,k,q,Y),Ue.viewport(R.copy(xe).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(Ne)},this.setScissor=function(C,k,q,Y){C.isVector4?Ne.set(C.x,C.y,C.z,C.w):Ne.set(C,k,q,Y),Ue.scissor(D.copy(Ne).multiplyScalar(H).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(C){Ue.setScissorTest(me=C)},this.setOpaqueSort=function(C){re=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,q=!0){let Y=0;if(C){let V=!1;if(w!==null){let ue=w.texture.format;V=ue===wa||ue===Aa||ue===Ea}if(V){let ue=w.texture.type,ye=ue===di||ue===Gn||ue===sr||ue===or||ue===ba||ue===Ta,Ae=Ve.getClearColor(),Le=Ve.getClearAlpha(),Xe=Ae.r,Ge=Ae.g,Be=Ae.b;ye?(m[0]=Xe,m[1]=Ge,m[2]=Be,m[3]=Le,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Xe,x[1]=Ge,x[2]=Be,x[3]=Le,L.clearBufferiv(L.COLOR,0,x))}else Y|=L.COLOR_BUFFER_BIT}k&&(Y|=L.DEPTH_BUFFER_BIT),q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ve.dispose(),Ee.dispose(),ct.dispose(),Re.dispose(),A.dispose(),W.dispose(),K.dispose(),Nt.dispose(),O.dispose(),Oe.dispose(),$.dispose(),$.removeEventListener("sessionstart",rh),$.removeEventListener("sessionend",oh),os.stop()};function ne(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=xt.autoReset,k=Ie.enabled,q=Ie.autoUpdate,Y=Ie.needsUpdate,V=Ie.type;Me(),xt.autoReset=C,Ie.enabled=k,Ie.autoUpdate=q,Ie.needsUpdate=Y,Ie.type=V}function Se(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ke(C){let k=C.target;k.removeEventListener("dispose",Ke),Ht(k)}function Ht(C){cn(C),Re.remove(C)}function cn(C){let k=Re.get(C).programs;k!==void 0&&(k.forEach(function(q){Oe.releaseProgram(q)}),C.isShaderMaterial&&Oe.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,q,Y,V,ue){k===null&&(k=Ct);let ye=V.isMesh&&V.matrixWorld.determinant()<0,Ae=Yd(C,k,q,Y,V);Ue.setMaterial(Y,ye);let Le=q.index,Xe=1;if(Y.wireframe===!0){if(Le=oe.getWireframeAttribute(q),Le===void 0)return;Xe=2}let Ge=q.drawRange,Be=q.attributes.position,ht=Ge.start*Xe,bt=(Ge.start+Ge.count)*Xe;ue!==null&&(ht=Math.max(ht,ue.start*Xe),bt=Math.min(bt,(ue.start+ue.count)*Xe)),Le!==null?(ht=Math.max(ht,0),bt=Math.min(bt,Le.count)):Be!=null&&(ht=Math.max(ht,0),bt=Math.min(bt,Be.count));let Yt=bt-ht;if(Yt<0||Yt===1/0)return;Nt.setup(V,Y,Ae,q,Le);let Gt,dt=Pe;if(Le!==null&&(Gt=te.get(Le),dt=at,dt.setIndex(Gt)),V.isMesh)Y.wireframe===!0?(Ue.setLineWidth(Y.wireframeLinewidth*nt()),dt.setMode(L.LINES)):dt.setMode(L.TRIANGLES);else if(V.isLine){let ze=Y.linewidth;ze===void 0&&(ze=1),Ue.setLineWidth(ze*nt()),V.isLineSegments?dt.setMode(L.LINES):V.isLineLoop?dt.setMode(L.LINE_LOOP):dt.setMode(L.LINE_STRIP)}else V.isPoints?dt.setMode(L.POINTS):V.isSprite&&dt.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))dt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ze=V._multiDrawStarts,on=V._multiDrawCounts,Tt=V._multiDrawCount,Zn=Le?te.get(Le).bytesPerElement:1,Ds=Re.get(Y).currentProgram.getUniforms();for(let Ln=0;Ln<Tt;Ln++)Ds.setValue(L,"_gl_DrawID",Ln),dt.render(ze[Ln]/Zn,on[Ln])}else if(V.isInstancedMesh)dt.renderInstances(ht,Yt,V.count);else if(q.isInstancedBufferGeometry){let ze=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,on=Math.min(q.instanceCount,ze);dt.renderInstances(ht,Yt,on)}else dt.render(ht,Yt)};function Rt(C,k,q){C.transparent===!0&&C.side===Jt&&C.forceSinglePass===!1?(C.side=_n,C.needsUpdate=!0,xo(C,k,q),C.side=Kn,C.needsUpdate=!0,xo(C,k,q),C.side=Jt):xo(C,k,q)}this.compile=function(C,k,q=null){q===null&&(q=C),p=ct.get(q),p.init(k),b.push(p),q.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==q&&C.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let Y=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ue=V.material;if(ue)if(Array.isArray(ue))for(let ye=0;ye<ue.length;ye++){let Ae=ue[ye];Rt(Ae,q,V),Y.add(Ae)}else Rt(ue,q,V),Y.add(ue)}),p=b.pop(),Y},this.compileAsync=function(C,k,q=null){let Y=this.compile(C,k,q);return new Promise(V=>{function ue(){if(Y.forEach(function(ye){Re.get(ye).currentProgram.isReady()&&Y.delete(ye)}),Y.size===0){V(C);return}setTimeout(ue,10)}He.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Yn=null;function vi(C){Yn&&Yn(C)}function rh(){os.stop()}function oh(){os.start()}let os=new ef;os.setAnimationLoop(vi),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(C){Yn=C,$.setAnimationLoop(C),C===null?os.stop():os.start()},$.addEventListener("sessionstart",rh),$.addEventListener("sessionend",oh),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(k),k=$.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,k,w),p=ct.get(C,b.length),p.init(k),b.push(p),we.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X.setFromProjectionMatrix(we),le=this.localClippingEnabled,se=fe.init(this.clippingPlanes,le),g=Ee.get(C,T.length),g.init(),T.push(g),$.enabled===!0&&$.isPresenting===!0){let ue=v.xr.getDepthSensingMesh();ue!==null&&El(ue,k,-1/0,v.sortObjects)}El(C,k,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(re,ae),Mt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Mt&&Ve.addToRenderList(g,C),this.info.render.frame++,se===!0&&fe.beginShadows();let q=p.state.shadowsArray;Ie.render(q,C,k),se===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,V=g.transmissive;if(p.setupLights(),k.isArrayCamera){let ue=k.cameras;if(V.length>0)for(let ye=0,Ae=ue.length;ye<Ae;ye++){let Le=ue[ye];lh(Y,V,C,Le)}Mt&&Ve.render(C);for(let ye=0,Ae=ue.length;ye<Ae;ye++){let Le=ue[ye];ah(g,C,Le,Le.viewport)}}else V.length>0&&lh(Y,V,C,k),Mt&&Ve.render(C),ah(g,C,k);w!==null&&E===0&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(v,C,k),Nt.resetDefaultState(),y=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],se===!0&&fe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function El(C,k,q,Y){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){Y&&Fe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(we);let ye=K.update(C),Ae=C.material;Ae.visible&&g.push(C,ye,Ae,q,Fe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let ye=K.update(C),Ae=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Fe.copy(C.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Fe.copy(ye.boundingSphere.center)),Fe.applyMatrix4(C.matrixWorld).applyMatrix4(we)),Array.isArray(Ae)){let Le=ye.groups;for(let Xe=0,Ge=Le.length;Xe<Ge;Xe++){let Be=Le[Xe],ht=Ae[Be.materialIndex];ht&&ht.visible&&g.push(C,ye,ht,q,Fe.z,Be)}}else Ae.visible&&g.push(C,ye,Ae,q,Fe.z,null)}}let ue=C.children;for(let ye=0,Ae=ue.length;ye<Ae;ye++)El(ue[ye],k,q,Y)}function ah(C,k,q,Y){let V=C.opaque,ue=C.transmissive,ye=C.transparent;p.setupLightsView(q),se===!0&&fe.setGlobalState(v.clippingPlanes,q),Y&&Ue.viewport(R.copy(Y)),V.length>0&&go(V,k,q),ue.length>0&&go(ue,k,q),ye.length>0&&go(ye,k,q),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function lh(C,k,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new fn(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?rr:di,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let ue=p.state.transmissionRenderTarget[Y.id],ye=Y.viewport||R;ue.setSize(ye.z*v.transmissionResolutionScale,ye.w*v.transmissionResolutionScale);let Ae=v.getRenderTarget();v.setRenderTarget(ue),v.getClearColor(B),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Mt&&Ve.render(q);let Le=v.toneMapping;v.toneMapping=Pi;let Xe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),se===!0&&fe.setGlobalState(v.clippingPlanes,Y),go(C,q,Y),I.updateMultisampleRenderTarget(ue),I.updateRenderTargetMipmap(ue),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Be=0,ht=k.length;Be<ht;Be++){let bt=k[Be],Yt=bt.object,Gt=bt.geometry,dt=bt.material,ze=bt.group;if(dt.side===Jt&&Yt.layers.test(Y.layers)){let on=dt.side;dt.side=_n,dt.needsUpdate=!0,ch(Yt,q,Y,Gt,dt,ze),dt.side=on,dt.needsUpdate=!0,Ge=!0}}Ge===!0&&(I.updateMultisampleRenderTarget(ue),I.updateRenderTargetMipmap(ue))}v.setRenderTarget(Ae),v.setClearColor(B,G),Xe!==void 0&&(Y.viewport=Xe),v.toneMapping=Le}function go(C,k,q){let Y=k.isScene===!0?k.overrideMaterial:null;for(let V=0,ue=C.length;V<ue;V++){let ye=C[V],Ae=ye.object,Le=ye.geometry,Xe=ye.group,Ge=ye.material;Ge.allowOverride===!0&&Y!==null&&(Ge=Y),Ae.layers.test(q.layers)&&ch(Ae,k,q,Le,Ge,Xe)}}function ch(C,k,q,Y,V,ue){C.onBeforeRender(v,k,q,Y,V,ue),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(v,k,q,Y,C,ue),V.transparent===!0&&V.side===Jt&&V.forceSinglePass===!1?(V.side=_n,V.needsUpdate=!0,v.renderBufferDirect(q,k,Y,V,C,ue),V.side=Kn,V.needsUpdate=!0,v.renderBufferDirect(q,k,Y,V,C,ue),V.side=Jt):v.renderBufferDirect(q,k,Y,V,C,ue),C.onAfterRender(v,k,q,Y,V,ue)}function xo(C,k,q){k.isScene!==!0&&(k=Ct);let Y=Re.get(C),V=p.state.lights,ue=p.state.shadowsArray,ye=V.state.version,Ae=Oe.getParameters(C,V.state,ue,k,q),Le=Oe.getProgramCacheKey(Ae),Xe=Y.programs;Y.environment=C.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(C.isMeshStandardMaterial?W:A).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Xe===void 0&&(C.addEventListener("dispose",Ke),Xe=new Map,Y.programs=Xe);let Ge=Xe.get(Le);if(Ge!==void 0){if(Y.currentProgram===Ge&&Y.lightsStateVersion===ye)return uh(C,Ae),Ge}else Ae.uniforms=Oe.getUniforms(C),C.onBeforeCompile(Ae,v),Ge=Oe.acquireProgram(Ae,Le),Xe.set(Le,Ge),Y.uniforms=Ae.uniforms;let Be=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Be.clippingPlanes=fe.uniform),uh(C,Ae),Y.needsLights=Jd(C),Y.lightsStateVersion=ye,Y.needsLights&&(Be.ambientLightColor.value=V.state.ambient,Be.lightProbe.value=V.state.probe,Be.directionalLights.value=V.state.directional,Be.directionalLightShadows.value=V.state.directionalShadow,Be.spotLights.value=V.state.spot,Be.spotLightShadows.value=V.state.spotShadow,Be.rectAreaLights.value=V.state.rectArea,Be.ltc_1.value=V.state.rectAreaLTC1,Be.ltc_2.value=V.state.rectAreaLTC2,Be.pointLights.value=V.state.point,Be.pointLightShadows.value=V.state.pointShadow,Be.hemisphereLights.value=V.state.hemi,Be.directionalShadowMap.value=V.state.directionalShadowMap,Be.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Be.spotShadowMap.value=V.state.spotShadowMap,Be.spotLightMatrix.value=V.state.spotLightMatrix,Be.spotLightMap.value=V.state.spotLightMap,Be.pointShadowMap.value=V.state.pointShadowMap,Be.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Ge,Y.uniformsList=null,Ge}function hh(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=hr.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function uh(C,k){let q=Re.get(C);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Yd(C,k,q,Y,V){k.isScene!==!0&&(k=Ct),I.resetTextureUnits();let ue=k.fog,ye=Y.isMeshStandardMaterial?k.environment:null,Ae=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ms,Le=(Y.isMeshStandardMaterial?W:A).get(Y.envMap||ye),Xe=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ge=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Be=!!q.morphAttributes.position,ht=!!q.morphAttributes.normal,bt=!!q.morphAttributes.color,Yt=Pi;Y.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Yt=v.toneMapping);let Gt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,dt=Gt!==void 0?Gt.length:0,ze=Re.get(Y),on=p.state.lights;if(se===!0&&(le===!0||C!==S)){let gn=C===S&&Y.id===y;fe.setState(Y,C,gn)}let Tt=!1;Y.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==on.state.version||ze.outputColorSpace!==Ae||V.isBatchedMesh&&ze.batching===!1||!V.isBatchedMesh&&ze.batching===!0||V.isBatchedMesh&&ze.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ze.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ze.instancing===!1||!V.isInstancedMesh&&ze.instancing===!0||V.isSkinnedMesh&&ze.skinning===!1||!V.isSkinnedMesh&&ze.skinning===!0||V.isInstancedMesh&&ze.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ze.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ze.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ze.instancingMorph===!1&&V.morphTexture!==null||ze.envMap!==Le||Y.fog===!0&&ze.fog!==ue||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==fe.numPlanes||ze.numIntersection!==fe.numIntersection)||ze.vertexAlphas!==Xe||ze.vertexTangents!==Ge||ze.morphTargets!==Be||ze.morphNormals!==ht||ze.morphColors!==bt||ze.toneMapping!==Yt||ze.morphTargetsCount!==dt)&&(Tt=!0):(Tt=!0,ze.__version=Y.version);let Zn=ze.currentProgram;Tt===!0&&(Zn=xo(Y,k,V));let Ds=!1,Ln=!1,Mr=!1,kt=Zn.getUniforms(),zn=ze.uniforms;if(Ue.useProgram(Zn.program)&&(Ds=!0,Ln=!0,Mr=!0),Y.id!==y&&(y=Y.id,Ln=!0),Ds||S!==C){Ue.buffers.depth.getReversed()?(he.copy(C.projectionMatrix),Eu(he),Au(he),kt.setValue(L,"projectionMatrix",he)):kt.setValue(L,"projectionMatrix",C.projectionMatrix),kt.setValue(L,"viewMatrix",C.matrixWorldInverse);let bn=kt.map.cameraPosition;bn!==void 0&&bn.setValue(L,qe.setFromMatrixPosition(C.matrixWorld)),Ye.logarithmicDepthBuffer&&kt.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&kt.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,Ln=!0,Mr=!0)}if(V.isSkinnedMesh){kt.setOptional(L,V,"bindMatrix"),kt.setOptional(L,V,"bindMatrixInverse");let gn=V.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),kt.setValue(L,"boneTexture",gn.boneTexture,I))}V.isBatchedMesh&&(kt.setOptional(L,V,"batchingTexture"),kt.setValue(L,"batchingTexture",V._matricesTexture,I),kt.setOptional(L,V,"batchingIdTexture"),kt.setValue(L,"batchingIdTexture",V._indirectTexture,I),kt.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&kt.setValue(L,"batchingColorTexture",V._colorsTexture,I));let Vn=q.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&We.update(V,q,Zn),(Ln||ze.receiveShadow!==V.receiveShadow)&&(ze.receiveShadow=V.receiveShadow,kt.setValue(L,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(zn.envMap.value=Le,zn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(zn.envMapIntensity.value=k.environmentIntensity),Ln&&(kt.setValue(L,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&Zd(zn,Mr),ue&&Y.fog===!0&&_e.refreshFogUniforms(zn,ue),_e.refreshMaterialUniforms(zn,Y,H,j,p.state.transmissionRenderTarget[C.id]),hr.upload(L,hh(ze),zn,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(hr.upload(L,hh(ze),zn,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&kt.setValue(L,"center",V.center),kt.setValue(L,"modelViewMatrix",V.modelViewMatrix),kt.setValue(L,"normalMatrix",V.normalMatrix),kt.setValue(L,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let gn=Y.uniformsGroups;for(let bn=0,Al=gn.length;bn<Al;bn++){let as=gn[bn];O.update(as,Zn),O.bind(as,Zn)}}return Zn}function Zd(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Jd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,k,q){let Y=Re.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Re.get(C.texture).__webglTexture=k,Re.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let q=Re.get(C);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};let jd=L.createFramebuffer();this.setRenderTarget=function(C,k=0,q=0){w=C,M=k,E=q;let Y=!0,V=null,ue=!1,ye=!1;if(C){let Le=Re.get(C);if(Le.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Le.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Le.__hasExternalTextures)I.rebindTextures(C,Re.get(C.texture).__webglTexture,Re.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Be=C.depthTexture;if(Le.__boundDepthTexture!==Be){if(Be!==null&&Re.has(Be)&&(C.width!==Be.image.width||C.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Xe=C.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ye=!0);let Ge=Re.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ge[k])?V=Ge[k][q]:V=Ge[k],ue=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?V=Re.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?V=Ge[q]:V=Ge,R.copy(C.viewport),D.copy(C.scissor),U=C.scissorTest}else R.copy(xe).multiplyScalar(H).floor(),D.copy(Ne).multiplyScalar(H).floor(),U=me;if(q!==0&&(V=jd),Ue.bindFramebuffer(L.FRAMEBUFFER,V)&&Y&&Ue.drawBuffers(C,V),Ue.viewport(R),Ue.scissor(D),Ue.setScissorTest(U),ue){let Le=Re.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Le.__webglTexture,q)}else if(ye){let Le=Re.get(C.texture),Xe=k;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.__webglTexture,q,Xe)}else if(C!==null&&q!==0){let Le=Re.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Le.__webglTexture,q)}y=-1},this.readRenderTargetPixels=function(C,k,q,Y,V,ue,ye){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Ae=Ae[ye]),Ae){Ue.bindFramebuffer(L.FRAMEBUFFER,Ae);try{let Le=C.texture,Xe=Le.format,Ge=Le.type;if(!Ye.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-Y&&q>=0&&q<=C.height-V&&L.readPixels(k,q,Y,V,et.convert(Xe),et.convert(Ge),ue)}finally{let Le=w!==null?Re.get(w).__webglFramebuffer:null;Ue.bindFramebuffer(L.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(C,k,q,Y,V,ue,ye){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Ae=Ae[ye]),Ae)if(k>=0&&k<=C.width-Y&&q>=0&&q<=C.height-V){Ue.bindFramebuffer(L.FRAMEBUFFER,Ae);let Le=C.texture,Xe=Le.format,Ge=Le.type;if(!Ye.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Be),L.bufferData(L.PIXEL_PACK_BUFFER,ue.byteLength,L.STREAM_READ),L.readPixels(k,q,Y,V,et.convert(Xe),et.convert(Ge),0);let ht=w!==null?Re.get(w).__webglFramebuffer:null;Ue.bindFramebuffer(L.FRAMEBUFFER,ht);let bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Tu(L,bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Be),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ue),L.deleteBuffer(Be),L.deleteSync(bt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,q=0){let Y=Math.pow(2,-q),V=Math.floor(C.image.width*Y),ue=Math.floor(C.image.height*Y),ye=k!==null?k.x:0,Ae=k!==null?k.y:0;I.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,ye,Ae,V,ue),Ue.unbindTexture()};let $d=L.createFramebuffer(),Kd=L.createFramebuffer();this.copyTextureToTexture=function(C,k,q=null,Y=null,V=0,ue=null){ue===null&&(V!==0?(Kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=V,V=0):ue=0);let ye,Ae,Le,Xe,Ge,Be,ht,bt,Yt,Gt=C.isCompressedTexture?C.mipmaps[ue]:C.image;if(q!==null)ye=q.max.x-q.min.x,Ae=q.max.y-q.min.y,Le=q.isBox3?q.max.z-q.min.z:1,Xe=q.min.x,Ge=q.min.y,Be=q.isBox3?q.min.z:0;else{let Vn=Math.pow(2,-V);ye=Math.floor(Gt.width*Vn),Ae=Math.floor(Gt.height*Vn),C.isDataArrayTexture?Le=Gt.depth:C.isData3DTexture?Le=Math.floor(Gt.depth*Vn):Le=1,Xe=0,Ge=0,Be=0}Y!==null?(ht=Y.x,bt=Y.y,Yt=Y.z):(ht=0,bt=0,Yt=0);let dt=et.convert(k.format),ze=et.convert(k.type),on;k.isData3DTexture?(I.setTexture3D(k,0),on=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(I.setTexture2DArray(k,0),on=L.TEXTURE_2D_ARRAY):(I.setTexture2D(k,0),on=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let Tt=L.getParameter(L.UNPACK_ROW_LENGTH),Zn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ds=L.getParameter(L.UNPACK_SKIP_PIXELS),Ln=L.getParameter(L.UNPACK_SKIP_ROWS),Mr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Gt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Gt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xe),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Be);let kt=C.isDataArrayTexture||C.isData3DTexture,zn=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let Vn=Re.get(C),gn=Re.get(k),bn=Re.get(Vn.__renderTarget),Al=Re.get(gn.__renderTarget);Ue.bindFramebuffer(L.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,Al.__webglFramebuffer);for(let as=0;as<Le;as++)kt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.get(C).__webglTexture,V,Be+as),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.get(k).__webglTexture,ue,Yt+as)),L.blitFramebuffer(Xe,Ge,ye,Ae,ht,bt,ye,Ae,L.DEPTH_BUFFER_BIT,L.NEAREST);Ue.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||Re.has(C)){let Vn=Re.get(C),gn=Re.get(k);Ue.bindFramebuffer(L.READ_FRAMEBUFFER,$d),Ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,Kd);for(let bn=0;bn<Le;bn++)kt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vn.__webglTexture,V,Be+bn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Vn.__webglTexture,V),zn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gn.__webglTexture,ue,Yt+bn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gn.__webglTexture,ue),V!==0?L.blitFramebuffer(Xe,Ge,ye,Ae,ht,bt,ye,Ae,L.COLOR_BUFFER_BIT,L.NEAREST):zn?L.copyTexSubImage3D(on,ue,ht,bt,Yt+bn,Xe,Ge,ye,Ae):L.copyTexSubImage2D(on,ue,ht,bt,Xe,Ge,ye,Ae);Ue.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else zn?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(on,ue,ht,bt,Yt,ye,Ae,Le,dt,ze,Gt.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(on,ue,ht,bt,Yt,ye,Ae,Le,dt,Gt.data):L.texSubImage3D(on,ue,ht,bt,Yt,ye,Ae,Le,dt,ze,Gt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ue,ht,bt,ye,Ae,dt,ze,Gt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ue,ht,bt,Gt.width,Gt.height,dt,Gt.data):L.texSubImage2D(L.TEXTURE_2D,ue,ht,bt,ye,Ae,dt,ze,Gt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Tt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Zn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ds),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ln),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Mr),ue===0&&k.generateMipmaps&&L.generateMipmap(on),Ue.unbindTexture()},this.copyTextureToTexture3D=function(C,k,q=null,Y=null,V=0){return Kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,k,q,Y,V)},this.initRenderTarget=function(C){Re.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),Ue.unbindTexture()},this.resetState=function(){M=0,E=0,w=null,Ue.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var pe=Math.PI,De=2*pe,{sin:N,cos:J,abs:Wt,min:lt,max:Qe,sqrt:Bn,pow:iy,atan:ol,atan2:es,floor:Mn,round:yn}=Math,_t=(n,e,t)=>n+(e-n)*t,ti=n=>Qe(0,lt(1,n)),r2=n=>n*n*(3-2*n),de=(n,e,t)=>r2(ti((t-n)/(e-n))),Ft=(n,e)=>lt(255,yn((n>>16)*e))*65536+lt(255,yn((n>>8&255)*e))*256+lt(255,yn((n&255)*e)),st=(n,e,t)=>yn(_t(n>>16,e>>16,t))*65536+yn(_t(n>>8&255,e>>8&255,t))*256+yn(_t(n&255,e&255,t));function $e(n){let e=Math.imul(n,1540483477)+17484833|0;return(t=0,i=1)=>{e=e+1831565813|0;let s=e;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),_t(t,i,((s^s>>>14)>>>0)/4294967296)}}var af=([n,e,t])=>{let i=1/(Math.hypot(n,e,t)||1);return[n*i,e*i,t*i]},zc=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],o2=([n,e,t],[i,s,r])=>[e*r-t*s,t*i-n*r,n*s-e*i];function Qi(n,e,t){return af(o2(zc(e,n),zc(t,n)))}var kc=[];function of(n){return kc[n]||(kc[n]=Array.from({length:n},(e,t)=>[N(De*t/n),J(De*t/n)])),kc[n]}var ke=class{constructor(){this.v=[],this.ix=[],this.m=new pt,this.stack=[]}push(e=0,t=0,i=0,s=0,r=0,a=0){this.stack.push(this.m),this.m=new pt().makeRotationFromEuler(new wn(r,s,a,"YXZ")).setPosition(e,t,i).premultiply(this.m)}pop(){this.m=this.stack.pop()}vertex(e,t,i,s,r,a,o,l=0){let c=this.m.elements,h=this.v.length/10;return this.v.push(c[0]*e+c[4]*t+c[8]*i+c[12],c[1]*e+c[5]*t+c[9]*i+c[13],c[2]*e+c[6]*t+c[10]*i+c[14],c[0]*s+c[4]*r+c[8]*a,c[1]*s+c[5]*r+c[9]*a,c[2]*s+c[6]*r+c[10]*a,(o>>16)/255,(o>>8&255)/255,(o&255)/255,l),h}tri(e,t,i,s,r=0,a=Qi(e,t,i)){let o=this.vertex(...e,...a,s,r);this.vertex(...t,...a,s,r),this.vertex(...i,...a,s,r),this.ix.push(o,o+1,o+2)}quad(e,t,i,s,r,a=0,o=Qi(e,t,i),l=r){let c=this.vertex(...e,...o,r,a);this.vertex(...t,...o,r,a),this.vertex(...i,...o,l,a),this.vertex(...s,...o,l,a),this.ix.push(c,c+1,c+2,c,c+2,c+3)}box(e,t,i,s,r,a,o,l=0){let c=e-s*.5,h=e+s*.5,f=t-r*.5,u=t+r*.5,d=i-a*.5,m=i+a*.5,x=[c,f,d],g=[c,f,m],p=[h,f,m],T=[h,f,d],b=[c,u,d],v=[c,u,m],_=[h,u,m],M=[h,u,d];this.quad(g,p,_,v,o,l,[0,0,1]),this.quad(T,x,b,M,o,l,[0,0,-1]),this.quad(p,T,M,_,o,l,[1,0,0]),this.quad(x,g,v,b,o,l,[-1,0,0]),this.quad(v,_,M,b,o,l,[0,1,0]),this.quad(x,T,p,g,o,l,[0,-1,0])}lathe(e,t,i,s,r,a=12,o=0,l=1,c=!1){let h=of(a);for(let f=1;f<s.length;f++){let[u,d,m=r]=s[f-1],[x,g,p=m]=s[f],T=Math.hypot(d-g,x-u)||1,b=(d-g)/T,v=(x-u)/T,_=this.v.length/10;for(let M=0;M<a;M++){let[E,w]=h[M],[y,S]=h[(M+1)%a];if(c)this.quad([e+d*E,t+u,i+d*w*l],[e+d*y,t+u,i+d*S*l],[e+g*y,t+x,i+g*S*l],[e+g*E,t+x,i+g*w*l],m,o,af([(E+y)*v*.5,b,(w+S)*v*.5/l]),p);else{let R=this.vertex(e+d*E,t+u,i+d*w*l,E*v,b,w*v/l,m,o);this.vertex(e+g*E,t+x,i+g*w*l,E*v,b,w*v/l,p,o);let D=M===a-1?_:R+2;this.ix.push(R,D,D+1,R,D+1,R+1)}}}}cyl(e,t,i,s,r,a,o=12,l=0,c=s,h=1,f=!1){this.lathe(e,t,i,[[-r*.5,0],[-r*.5,s],[r*.5,c],[r*.5,0]],a,o,l,h,f)}oval(e,t,i,s,r,a,o,l=9,c=5,h=0,f=1){let u=of(l);for(let d=0;d<=c;d++){let m=pe*(d/c-.5),x=J(m),g=N(m),p=f===1?o:Ft(o,_t(f,1,d/c));for(let T=0;T<l;T++){let b=x*u[T][0],v=x*u[T][1],_=this.vertex(e+s*b,t+r*g,i+a*v,b,g,v,p,h);if(d){let M=T===l-1?_-l+1:_+1;this.ix.push(_-l,M-l,M,_-l,M,_)}}}}beam(e,t,i,s,r=0,a=6,o=i){let l=zc(t,e),c=Math.hypot(...l);this.push((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,es(l[0],l[2]),Math.acos(Qe(-1,lt(1,l[1]/(c||1))))),this.lathe(0,0,0,[[-c/2,i],[c/2,o]],s,a,r),this.pop()}strip(e,t,i,s=0,r=[0,1,0]){let a=this.v.length/10;for(let o=0;o<e.length;o++){let l=typeof i=="number"?i:i[o],c=typeof r[0]=="number"?r:r[o],h=this.vertex(...e[o],...c,l,s);this.vertex(...t[o],...c,l,s),h>a&&this.ix.push(h-2,h-1,h,h,h-1,h+1)}}mesh(e){let t=new Dt,i=new ai(new Float32Array(this.v),10);for(let[s,r,a]of[["position",3,0],["normal",3,3],["ink",4,6]])t.setAttribute(s,new Fn(i,r,a));return t.setIndex(this.ix),t.computeBoundingSphere(),this.v=null,this.ix=null,new Vt(t,e)}};var Ut=48,lf=12.5,Ce=n=>-22*J((n-16)/43)-4.5*J((n-12)/23.5)+20*N((n-6)/86)+21*J((n+31)/133),al=n=>22/43*N((n-16)/43)+4.5/23.5*N((n-12)/23.5)+20/86*J((n-6)/86)-21/133*N((n+31)/133),tn=n=>9.6+1.56*N((n+41)/78)+.68*J((n+2)/36)+.9*N(n/143),mt=n=>Bn(1+al(n)**2);function Rn(n,e){let t=e/mt(n);return n+e/mt(n+t*.5)}function Je(n){let e=ol(al(n)),t=Ce(n),i=tn(n),s=J(e),r=N(e);return{s:n,t:e,x:t,y:i,r:s,v:r,at:(a,o=0,l=0)=>[t+a*s-l*r,i+o,-n+a*r+l*s]}}var gi=50*Ut;function gt(n){let e=Mn((n+48)/gi),t=n+48-gi*e,i=(d,m)=>de(d-53,d+53,t)*(1-de(m-53,m+53,t)),s=i(247,465),r=i(465,721),a=i(721,945),o=i(945,1197),l=i(1197,1407),c=i(1407,1674),h=i(1674,1988),f=i(1988,2258),u=Qe(0,1-s-l-o-c-a-r-h-f);return{field:s,gorge:l,snow:o,bloom:c,coast:u,desert:r,grove:a,reef:h,clouds:f,cycle:e,p:t}}function cf(n){let{p:e}=gt(n),t=(d,m,x,g)=>de(d,m,e)*(1-de(x,g,e)),i=t(92,260,381,580),s=t(1070,1205,1264,1427),r=t(1253,1464,1608,1771),a=t(335,489,585,754),o=t(574,744,990,1230)+t(1418,1573,1590,1738)*.731,l=t(759,930,1082,1180),c=o*.91+r*.19+a*.14,h=t(158,191,199,248),f=t(1630,1705,1943,2012),u=t(1925,2017,2171,2296);return{s:n,eve:r,morning:s,warm:i,copper:a,night:o,aurora:l,dark:c+f*.681,dusk:h,reef:f,clouds:u}}var a2=`
  varying vec2 at;
  void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`,eo=`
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
`,l2=eo+`
  vec3 spark(vec2 offset){
    vec3 a=texture2D(image,at+stepUV*offset).rgb;
    return a*smoothstep(.68,.952,mix(value(a),max(a.r,max(a.g,a.b)),.56));
  }
  void main(){
    vec3 a=spark(vec2(-1.,-1.))+spark(vec2(-1.,1.))+spark(vec2(1.,1.))+spark(vec2(1.,-1.));
    gl_FragColor=vec4(a*.25,1.);
  }`,c2=eo+`
  void main(){
    vec3 sum=texture2D(image,at).rgb*.152;
    for(int i=0;i<2;i++){
      vec2 d=stepUV*(2.*float(i)-1.);
      sum+=.264*texture2D(image,at+d*1.447).rgb;
      sum+=.124*texture2D(image,at+d*3.374).rgb;
      sum+=.036*texture2D(image,at+d*5.261).rgb;
    }
    gl_FragColor=vec4(sum,1.);
  }`,h2=eo+`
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
  }`,u2=eo+`
  uniform float scale;
  void main(){
    vec2 q=.274*stepUV*scale;
    vec3 c=texture2D(image,at-q).rgb+texture2D(image,at+q).rgb;
    c+=texture2D(image,at+vec2(q.x,-q.y)).rgb+texture2D(image,at+vec2(-q.x,q.y)).rgb;
    gl_FragColor=vec4(c*.25,1.);
  }`,f2=eo+`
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
  }`;function hf(n,e){let t=new fn(1,1,{depthTexture:new Ri(1,1,Gn),samples:Math.min(n.capabilities.maxSamples,4)}),i=new fn(1,1,{depthBuffer:!1}),s=i.clone(),r=i.clone(),a=i.clone(),o={scale:{value:1},drift:{value:0},keyline:{value:r.texture},image:{value:null},lightMap:{value:i.texture},zBuffer:{value:t.depthTexture},stepUV:{value:new Ze},pixel:{value:0},nib:{value:1},water:{value:0}},l=new xs,c=new gs,h=v=>new it({vertexShader:a2,fragmentShader:v,uniforms:o,depthTest:!1,depthWrite:!1}),f=h(h2),u=h(l2),d=h(c2),m=h(f2),x=h(u2),g=new Vt(new hi(2,2),u);g.frustumCulled=!1,l.add(g);function p(v,_,M,E=1,w=1){g.material=v,o.image.value=_.texture,o.stepUV.value.set(E/_.width,w/_.height),n.setRenderTarget(M),n.render(l,c)}function T(v,_,M){o.scale.value=M,t.setSize(v,_),M>1?a.setSize(v,_):a.setSize(1,1),r.setSize(v,_),i.setSize(Math.ceil(v/4),Math.ceil(_/4)),s.setSize(i.width,i.height)}function b(v,_,M){n.setRenderTarget(t),n.render(v,_),o.water.value=M.reef,o.drift.value=_.rotation.y+M.scroll,o.pixel.value=2/(_.projectionMatrix.elements[5]*t.height),o.nib.value=Math.min(2.028,Math.max(.59,1/(o.pixel.value*813))),p(f,t,r),p(u,t,i);let E=Math.max(.744,t.height*.00125);p(d,i,s,E,0),p(d,s,i,0,E),o.scale.value>1?(p(m,t,a),p(x,a,null)):p(m,t,null)}return{size:T,show:b}}var ts=[["coast","Floodline",-.95,2299717,16726374,6437237,16745115,2320868,16763999,1654415,4389631],["field","Cinderworks",262,1774889,16758813,10047536,16758080,6903925,16775343,5382186,16755506],["desert","Red Expanse",461,4985388,16739368,12662066,16760164,8140117,16772509,9119532,16756294],["grove","Sporewood",709,1248825,10047717,5059470,16741580,4349136,9240561,2562378,14246399],["snow","Static Peaks",940,593968,4711142,2119063,10484479,3499193,16776928,1459824,5636087],["gorge","Acid Falls",1151,597048,13428039,2521966,14483291,1342602,16775344,2128226,11665216],["bloom","Ghost Market",1423,2298692,16729451,10167390,16749688,6699691,16770230,4199499,16726110],["reef","Blackwater",1707,468828,1549756,673913,5308410,2311577,11272175,935259,2686197],["clouds","Halo Array",2025,788533,16733264,5581167,16757059,6833871,16773825,3742048,16742166]].map(([n,e,t,...i],s)=>({id:n,name:e,start:t,index:s,ink:i.map(r=>new F(r>>16,r>>8&255,r&255).multiplyScalar(1/255))}));function uf(n){let e=gt(n);return ts.reduce((t,i)=>e[i.id]>e[t.id]?i:t)}var Vc=["zenith","horizon","hazeInk","keyInk","fillInk","discInk","tideInk","signalInk"];function ff(){let n=Object.fromEntries(Vc.map(e=>[e,{value:new F}]));return n.regions={value:new vt},n.ranges={value:new vt},{u:n,set(e){let t=gt(e+8);for(let i=0;i<Vc.length;i++){let s=n[Vc[i]].value.setScalar(0);for(let r of ts)t[r.id]>0&&s.addScaledVector(r.ink[i],t[r.id])}n.regions.value.set(t.coast,t.field,t.desert,t.grove),n.ranges.value.set(t.snow,t.gorge,t.bloom,t.clouds)}}}var ll=`
uniform vec3 zenith,horizon,hazeInk,keyInk,fillInk,discInk,tideInk,signalInk;
uniform vec4 regions,ranges;
`;function df(n){let e=document.createElement("canvas"),t=6144;e.width=n?4096:t,e.height=e.width*3/16;let i=e.getContext("2d",{alpha:!1}),s=$e(871);i.scale(e.width/t,e.width/t);let r=(u,d=1)=>"rgba("+u+",255,0,"+d+")",a=u=>"rgb(0,0,"+u+")";function o(u,d){i.beginPath();for(let m of u)i.lineTo(...m);i.closePath(),i.fillStyle=d,i.fill()}function l(u,d,m,x,g){i.beginPath(),i.moveTo(u,d),i.bezierCurveTo(u+m*.36,d-.13*x,u+m*.56,d-1.27*x,u+m,d-x),i.bezierCurveTo(u+m*.7,d-.83*x,u+m*.44,d+x*.197,u,d),i.fillStyle=g,i.fill()}for(let u=0;u<214;u++){let d=s(52,359);l(s(2,5790),s(400,909),d,d*s(.028,.107),r(167,.231))}function c(u,d,m){i.save(),i.translate(u,d),i.scale(m,m);let x=[];for(let p=0;p<10;p++){let T=s(26,64),b=(p-4.5)*39,v=-s(8,26)-s(.56,1.37)*52*Math.exp(-((b/97)**2));x.push([b,v,T])}function g(p,T,b,v){i.beginPath(),i.ellipse(p,T,b,b*.69,0,0,De),i.fillStyle=v,i.fill()}for(let[p,T,b]of x)g(p,T+2,b+3,r(12));for(let[p,T,b]of x){g(p,T,b+1,r(198)),g(p+4,T-1,b,r(66)),g(p-2,T+8,b*.861,r(41));for(let v=0;v<4;v++){let _=p+s(-.63,.411)*b,M=T+b*s(.017,.299),E=s(14,70);l(_,M,E,E*.094,r(v===0?119:25))}}for(let p=0;p<7;p++){let T=p*51-166,b=-s(0,9),v=s(33,51);g(T,b,v,r(60)),g(T-4,b+3,v*.883,r(26))}for(let p=0;p<19;p++){let T=s(-321,166),b=s(94,318),v=s(-4,35);o([[T,v],[T+b*.33,v-b*.046],[T+b*.51,v-b*.052-s(1,8)],[T+b,v-b*.074],[T+b*.724,v-b*.049],[T+b*.71,v-b*.056],[T+b*.417,v-b*.021]],r(p%4?27:172))}i.restore()}for(let u=0;u<48;u++)c(s(100,t-130),s(808,890),s(.14,.48));for(let u=0;u<17;u++){let d=u*365+s(-56,58);d>2220&&d<3680||c(d,s(630,822),s(.56,1.3))}for(let u of[[2180,760,.69],[2320,848,.81],[2489,632,.91],[2616,648,.42],[2723,851,.36],[2861,841,.45],[2993,734,.38],[3095,774,.434],[3235,842,.29],[3379,705,.45],[3511,573,1.267],[3697,761,.56]])c(...u);for(let u=0;u<136;u++){let d=s(0,t),m=s(486,898);for(let x=0;x<5;x++){let g=s(27,291);l(d+s(-54,112),m+x*3.9,g,g*.047,r(x%3?78:216,s(.228,.79)))}}function h(u,d,m,x,g,p,T){if(p<=0){T.push([u,d]);return}let b=(u+m)*.5+s(-1,1)*g*.42,v=(d+x)*.5+s(-g,g);h(u,d,b,v,g*.54,p-1,T),h(b,v,m,x,g*.54,p-1,T)}for(let u=0;u<2;u++)for(let d=0;d<41;d++){let m=d*162+s(-71,55),x=s(718,881)+u*83,g=s(105,282),p=s(139,371),T=[],b=[],v=[];h(m-g,955,m,x,22,6,T),h(m,x,m+p,955,21,6,b),h(m,x,m-p*.17,990,37,5,v);let _=u===0?151:89;o([...T,...b,[m+p,1100],[m-g,1100]],a(_)),o([...v,...b.slice().reverse()],a(_+54));for(let M of[T,b])for(let E=0;E<61;){let w=Mn(s(1,6)),[y,S]=M[E];o([...M.slice(E,E+w+1),[y-s(6,61),S+s(12,66)]],a(_+Mn(s(-14,M===T?9:69)))),E+=w}}let f=new ei(e);return f.wrapS=Ji,f.anisotropy=2,f}var pf=`
varying vec3 ray;
void main(){
  ray=(vec4(position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.,0.)*viewMatrix).xyz;
  gl_Position=vec4(position.xy,1.,1.);
}`,mf=ll+`
uniform sampler2D panorama;
uniform vec2 magic;
uniform float clock;
varying vec3 ray;
vec2 hash(vec2 p){
  vec3 d=fract(vec3(p.xyx)*vec3(.1231,.1277,.1114));
  d+=dot(d,d.yzx+19.19);
  return fract((d.xx+d.yz)*d.zy);
}
float stars(vec2 p,float freq,float t) {
  vec2 cell=floor(p*freq),id=hash(cell);
  vec2 dp=abs(fract(p*freq)-.8*id-.1);
  float r=length(dp);
  float size=.024+.058*pow(id.x,5.);
  float flicker=.72+.28*sin(t*2.7+id.y*210.);
  float ray=(1.-smoothstep(.056,.201,max(dp.x,dp.y)+min(dp.x,dp.y)*10.))*step(.956,id.x);
  return ((1.-smoothstep(.36*size,size+.029,r))+ray)*flicker;
}
vec3 curtains(float a,float h,float t){
  vec3 col=vec3(0.);
  for(int j=0;j<3;j++){
    float n=float(j);
    float u=a*4.1+t*.138+n*7.6;
    float fold=sin(u+sin(u*1.46-t*.25))*.047+.021*sin(2.2*u+t*.31);
    float base=.124+.067*n+fold+.009*sin(u*5.64);
    float y=h-base;
    float filament=.598+.144*sin(u*27.1+fold*167.+t*.461)+.101*sin(u*45.+n+t*.63);
    float glow=exp(-max(0.,y)*12.)*smoothstep(-.018,.007,y);
    glow+=.209*(1.-smoothstep(.001,.006,abs(y)));
    float v=.44+.41*sin(u*1.54+.6*t);
    col+=mix(vec3(.017,1.,.66),vec3(.561,.22,.989),clamp(n*.261+y*2.,0.,1.))
            *glow*filament*(.5+.68*v);
  }
  return col;
}
float hole(float r,float w){return 1.-smoothstep(w-.0012,w+.0012,r);}
vec3 body(vec3 sky,vec2 v,vec2 center,float scale,float kind){
  vec2 q=v-center;
  float d=length(q);
  vec3 c=sky+discInk*exp(-max(0.,d-scale)*12.)*.347;
  vec3 light=mix(discInk,horizon,clamp(.2-.41*q.y/scale,0.,1.));
  float mask=hole(d,scale);
  if(kind==1.){
    // Black sun, two very fine arcs outside the corona.
    c+=discInk*(hole(d,scale*1.162)-hole(d,scale*1.146))*.673;
    c+=discInk*(hole(d,scale*1.324)-hole(d,scale*1.317))*.55;
    light=mix(discInk,zenith*.54,hole(length(q-vec2(.001,.003)),scale*.912));
  }else if(kind==2.){
    mask*=1.-hole(length(q-vec2(.034,.021)),scale*.968);
    c+=vec3(.16,.11,.26)*exp(-d*11.);
  }else if(kind==3.){
    // A ring shadow, curved bands on the atmosphere, then the near ring.
    vec2 uv=mat2(.94,-.342,.342,.94)*q/scale;
    float r=length(uv*vec2(1.,4.1));
    float z=sqrt(max(0.,1.-dot(q,q)/(scale*scale)));
    float lat=uv.y+.226*z+.026*sin(12.*uv.x+uv.y*4.);
    float band=floor((.58+.21*sin(lat*24.)+.08*sin(lat*97.)+.166*sin(17.*lat))*6.)/6.;
    float ring=step(1.27,r)*(1.-step(1.73,r))+.717*step(1.781,r)*(1.-step(1.826,r));
    vec3 rock=mix(discInk,signalInk,step(1.43,r));
    light=mix(hazeInk,keyInk,band)*(.436+.512*smoothstep(-.627,-.616,uv.y-uv.x*.52));
    light=mix(light,discInk,hole(z,.126));
    c=mix(c,rock,ring*.67);
    c=mix(c,light,mask);
    return mix(c,rock,ring*step(uv.y,0.));
  }else if(kind==4.){
    light=mix(discInk,horizon,smoothstep(-scale*.22,scale,q.y)*.37);
    float scratches=step(.74,fract(q.y*89.))*(1.-smoothstep(-.05,.035,q.y));
    light=mix(light,horizon,scratches*.89);
  }
  return mix(c,light,mask);
}
void main(){
  vec3 d=normalize(ray);
  float h=asin(d.y),a=atan(d.x,-d.z);
  vec2 v=vec2(a,h);
  float dusk=smoothstep(-.029,.381-.217*ranges.w,h);
  vec3 sky=mix(horizon,zenith,pow(dusk,.817));
  float dust=stars(v,26.,clock)+.529*stars(v,49.,clock*.86);
  sky+=dust*vec3(.861,.941,1.)*smoothstep(.091-.044*ranges.w,.221-.119*ranges.w,h)*(.29+min(1.,ranges.x+ranges.w+regions.w));
  if(ranges.x>.001)sky+=curtains(a,h,clock)*ranges.x*.827;
  if(regions.x>.001)sky=mix(sky,body(sky,v,vec2(-.317,.17),.132,4.),regions.x);
  if(regions.y>.001)sky=mix(sky,body(sky,v,vec2(-.71,.211),.119,0.),regions.y);
  if(regions.z>.001)sky=mix(sky,body(sky,v,vec2(-.388,.139),.117,1.),regions.z);
  if(regions.w>.001)sky=mix(sky,body(sky,v,vec2(-.498,.176),.089,2.),regions.w);
  if(ranges.x>.001)sky=mix(sky,body(sky,v,vec2(-.362,.237),.071,2.),ranges.x);
  if(ranges.y>.001)sky=mix(sky,body(sky,v,vec2(.269,.192),.161,1.),ranges.y);
  if(ranges.z>.001)sky=mix(sky,body(sky,v,vec2(-.229,.169),.131,0.),ranges.z);
  if(ranges.w>.001)sky=mix(sky,body(sky,v,vec2(-.031,.17),.139,3.),ranges.w);
  vec2 p=vec2(.5+a/6.2831853,.20138889+h*.84882636);
  vec3 hills=texture2D(panorama,p).rgb;
  vec3 cloud=texture2D(panorama,p+vec2(clock*.000456,0.)).rgb;
  vec3 bank=mix(zenith*.76,horizon,cloud.r)+keyInk*cloud.r*.146;
  float coverage=cloud.g*clamp(1.-.523*ranges.x-.438*regions.w-.886*ranges.w,0.,1.);
  sky=mix(sky,bank,coverage);
  if(regions.w>.001)hills=texture2D(panorama,p+vec2(0.,.081*regions.w)).rgb;
  vec3 ridge=mix(hazeInk*.458,horizon,.761*hills.b);
  float skyline=step(.11,hills.b)*(1.-ranges.w);
  sky=mix(sky,ridge,skyline);
  sky=mix(sky,mix(hazeInk,horizon,.55),1.-smoothstep(-.052,.036,h));
  if(magic.x>.001){
    vec2 g=vec2(a*7.,h*11.);
    float mesh=sin(g.x*4.+clock*.39+sin(g.y*9.+g.x*2.))*.5+.5;
    vec3 roof=mix(vec3(.016,.084,.216),vec3(.074,.667,.749),smoothstep(.054,.438,h));
    roof+=smoothstep(.121,.446,h)*(.171*step(.79,mesh)+.061*sin(h*122.+clock*.875+a*17.));
    sky=mix(sky,roof,magic.x);
  }
  gl_FragColor=vec4(sky,1.);
}`;var P=526362,Q=1315625,Z=2700369,ee=6059412,Xt=10272974,At=16772549,Di=16776165,Te=16757547,ie=16525597,ot=16732964,Ot=9442091,Hc=5378345,ge=6488055,As=429471,nn=1658487,zt=pe/2,gf=[0,0,1];function Pt(n,e,t,i,s=0){let r=n.v.length/10;for(let a=0;a<e.length;a++){let[o,l]=e[a];n.vertex(o,l,t,0,0,1,i,s),a>1&&n.ix.push(r,r+a-1,r+a)}}function rn(n,e,t,i,s,r=2,a=Z){Pt(n,e,t,s,r);for(let o=0;o<e.length;o++){let l=e[o],c=e[(o+1)%e.length];n.quad([...l,t-i],[...c,t-i],[...c,t],[...l,t],a,r)}Pt(n,e,t-i,a,r)}function yt(n,e,t,i,s,r,a,o,l=0){let c=e-s/2,h=e+s/2,f=t+r/2,u=t-r/2;Pt(n,[[c,u+a],[c+a,u],[h-a,u],[h,u+a],[h,f-a],[h-a,f],[c+a,f],[c,f-a]],i,o,l)}function ce(n,e,t,i,s,r,a,o=0,l=16){n.push(e,t,i,0,zt),n.cyl(0,0,0,s,r,a,l,o),n.pop()}function wt(n,e,t,i,s,r,a,o=0,l=32,c=0,h=De){let f=(u,d)=>[e+u*J(d),t+u*N(d),i];for(let u=0;u<l;u++){let d=c+(h-c)*u/l,m=c+(h-c)*(u+1)/l;n.quad(f(s,d),f(s,m),f(s-r,m),f(s-r,d),a,o,gf)}}function $t(n,e,t,i,s,r,a,o=Te,l=.71,c=1){for(let h=0;h<a;h++){let f=(h/a-.5)*s+e,u=s/a*.506,d=c*u*.92;Pt(n,[[f,t-r/2],[f+u,t-r/2],[f+u+d,t+r/2],[f+d,t+r/2]],i,o,l)}}function cl(n,e,t,i,s,r,a=At){let o=l=>Pt(n,l.map(([c,h])=>[e+c*s,t+h*r]),i,a,1);o([[-.491,-.392],[-.347,.496],[-.21,.496],[-.351,-.401]]),o([[-.489,-.392],[-.343,-.311],[-.083,-.311],[-.116,-.494],[-.424,-.494]]),o([[-.224,-.423],[-.079,.412],[.035,.397],[-.103,-.394]]),o([[-.341,.494],[-.02,.494],[.035,.383],[-.094,.312],[-.371,.312]]),o([[.105,.499],[.501,.499],[.471,.304],[.071,.304]]),o([[.313,.341],[.47,.341],[.166,-.5],[.012,-.5]])}function Ui(n,e,t,i,s,r,a=Te,o=1){let l=c=>Pt(n,c.map(([h,f])=>[e+h*s,t+f*r]),i,a,o);l([[-.5,-.092],[.007,.5],[.46,.5],[.017,.069]]),l([[-.5,-.092],[.018,.069],[.51,.069],[-.04,-.093]]),l([[-.043,-.046],[.51,.069],[-.388,-.5]])}function to(n,e,t,i,s,r,a,o=20){let l=$e(a);for(let c=0;c<o;c++){let h=e+s*l(-.49,.452),f=t+r*l(-.475,.471),u=l(.012,.124),d=l(.009,.038),m=l(.014,.066);n.tri([h,f,i],[h+d,f+d,i],[h+u,f+m,i],c%4?P:At,.9,gf)}}function mn(n,e,t,i,s,r,a=0,o=10){let l=c=>e.map((h,f)=>h*(1-c)**2+t[f]*2*c*(1-c)+i[f]*c*c);for(let c=0;c<o;c++)n.beam(l(c/o),l((c+1)/o),s,r,a,6)}function xf(){let n=document.createElement("canvas");n.width=n.height=2048;let e=n.getContext("2d",{alpha:!1}),t=$e(16645),i="#0b0719",s="#fff1be",r="#ff2c32",a="#ff298a",o="#40fff5",l="#863cda",c="#ffae25",h=(v,_,M,E=0,w=512)=>{e.fillStyle=M,e.fillRect(E,v,w,_)},f=(v,_)=>{e.fillStyle=_,e.fill(new Path2D(v))},u=(v,_,M)=>{e.strokeStyle=_,e.lineWidth=M,e.stroke(new Path2D(v))},d=(v,_,M,E)=>{e.fillStyle=E,e.beginPath(),e.arc(v,_,M,0,De),e.fill()};function m(v,_,M,E,w,y){e.save(),e.translate(_,M),e.font='900 200px Impact, "Arial Black", sans-serif';let S=e.measureText(v);e.scale(E/S.width,w/(S.actualBoundingBoxAscent+S.actualBoundingBoxDescent)),e.fillStyle=y,e.fillText(v,0,S.actualBoundingBoxAscent),e.restore()}function x(v,_,M,E){e.save(),e.translate(v,_);for(let w=0;w<M;w++){e.rotate(De/M);let y=1200*pe/M*.561;f("M0 0L"+-y+" -1200H"+y+"Z",E)}e.restore()}function g(v,_,M){e.save(),e.translate(v,_),e.scale(M,M),e.translate(-256,-310),f("M10 314 Q245 36 502 314 Q266 549 10 314Z",i),f("M50 312 Q252 127 460 312 Q260 483 50 312Z",s),d(256,308,94,i),d(256,308,67,r),d(256,308,52,i),d(256,308,27,r),d(270,296,15,s);for(let E of[-1,1])e.save(),e.translate(256,0),e.scale(E,1),f("M108 190L143 75L165 237ZM153 211L223 108L201 239ZM31 228L55 129L79 223Z",i),e.restore();e.restore()}function p(){f("M28 104L187 198Q240 178 306 193L480 83L462 307L504 359L450 355L487 398L393 408L433 445L274 530L230 530L70 449L113 419L13 379L62 350L8 334L48 291Z",i);for(let v of[-1,1])e.save(),e.translate(256,0),e.scale(v,1),f("M120 207L192 148L179 266Z M22 337L182 288L121 363L48 361Z",o),f("M94 312L106 312L99 355L91 332Z",i),u("M97 403L207 390 M88 422L220 417",s,7),e.restore();f("M222 400H292L256 424Z M239 197H299L264 248H296L206 314L240 261H216Z",a)}function T(v,_,M){e.save(),e.translate(-55,v);for(let E=0;E<12;E++)f("M0 "+_+"L"+_+" 0H"+(_+28)+"L28 "+_+"Z",M),e.translate(53,0);e.restore()}for(let v=0;v<8;v++){if(e.save(),e.translate(v%4*512,v<4?0:1024),e.beginPath(),e.rect(0,0,512,1024),e.clip(),h(0,1024,i),v===0)h(0,1024,r),x(256,341,24,"#a30d37"),f("M256 30L493 522H17Z",s),g(256,313,.978),u("M256 433V546 M316 445V478 M294 422V513",i,12),f("M0 580L512 536V1024H0Z",i),e.save(),e.transform(1,-.082,0,1,0,62),m("OBEY",28,562,456,238,s),h(825,13,r,27,454),m("THE AUTHORITY",31,857,452,46,r),e.restore(),T(961,35,r);else if(v===1){h(0,1024,"#071b33");for(let _ of[18,477])h(17,989,o,_,12);h(28,83,o,53,401),m("GRID",82,39,351,54,i),u("M113 153H406M253 154V300M77 246V211H432V246M114 259H213M114 299H213M296 259H393M296 299H393M111 344H399V474H111ZM113 408H399M251 336V509Q251 557 301 557H390Q433 557 433 503",o,28),u("M81 696H418L386 893Q380 932 287 903M237 594Q232 836 90 932",o,44),T(961,35,a)}else if(v===2){h(0,1024,a),x(252,301,19,"#d6308b"),p(),h(549,421,i,23,466),m("NEKO",43,578,424,181,s),m("FM",41,782,176,147,a);for(let _=0;_<11;_++)h(927-t(36,137),151,o,243+_*19,11);h(929,48,i,226,250)}else if(v===3){h(0,1024,"#130b29"),h(27,971,r,24,464),h(41,943,i,40,432);for(let _=0;_<5;_++){let M=_*173+77;e.save(),e.translate(65,M),f("M0 58L194 0L382 58V139L194 83L0 146Z",_%2?a:r),e.restore()}}else if(v===4){h(0,1024,c),T(12,39,i),T(972,39,i),m("ZONE",31,83,446,103,i),m("02",21,226,473,461,i),h(731,9,i),m("RESTRICTED",31,779,449,62,i);for(let _=32;_<478;){let M=t(2,11);h(878,62,i,_,M),_+=M+t(3,9)}}else if(v===5){h(0,1024,"#3d072e");for(let _ of[19,466])h(12,996,a,_,23);u("M212 52L279 86M76 131H439M195 169Q132 293 72 326M143 252V481M322 155Q278 250 202 296M298 217H412Q382 401 204 489M239 292Q313 436 435 474M309 264L337 302",s,31),u("M203 550Q150 618 76 674M221 664L78 810M157 732V966M254 585H421M237 719H445M358 724V913Q358 962 273 938",s,38),h(509,12,a,71,382)}else if(v===6){h(0,1024,o),x(260,453,29,"#08b5ba"),d(256,351,221,i);for(let _=0;_<6;_++)e.save(),e.translate(256,351),e.rotate(_*pe/3),f("M-20 -169H20V160H-20Z M-30 -84L-98 -104L-109 -72L-19 -40Z",o),e.restore();m("POLAR",24,639,463,195,i),m("RELAY   05",34,851,444,78,i)}else h(0,1024,l),x(263,362,23,"#6222ae"),d(256,307,191,s),h(319,298,l),g(256,318,.916),m("WATCH",16,500,481,157,i),h(696,306,i,17,478),m("24/7",37,718,436,235,s);e.globalAlpha=.156;for(let _=0;_<4207;_++){let M=t(0,512),E=t(0,1024);h(E,t(1,6),_%3?i:s,M,t(1,9))}e.globalAlpha=.236;for(let _=0;_<1024;_+=7)h(_,2,i);e.restore()}let b=new ei(n);return b.anisotropy=4,b}function ni(n,e,t,i,s,r,a,o=ge){n.push(e,t,i),n.box(0,0,-.283,s+.46,r+.59,.505,P),n.box(0,0,-.077,s+.128,r+.144,.116,o,11);let l=n.v.length/10;for(let[c,h]of[[0,0],[1,0],[1,1],[0,1]])n.vertex(s*(c-.5),r*(h-.5),.018,0,0,1,(c*255<<16)+(h*255<<8)+a,25);n.ix.push(l,l+1,l+2,l,l+2,l+3);for(let c of[-1,1])for(let h of[-1,1])n.box(c*(s*.5+.119),h*r*.446,-.151,.269,r*.092,.649,Z),n.box(c*s*.441,h*(r*.5+.129),-.156,s*.137,.278,.738,ee);n.pop()}var no=ll+`
uniform highp sampler2DShadow shadowTex;
uniform vec3 weather;
uniform vec4 phases;
uniform vec3 lamp;
uniform vec3 aim;
uniform vec3 heart;
uniform float base;
uniform mat4 sunMatrix;
uniform float pixel;
uniform float mirror;
uniform vec2 magic;
uniform float clock;
float dapple(vec2 p){
  vec2 q=vec2(dot(p,vec2(.76,.65)),dot(p,vec2(.65,-.76)));
  vec2 r=sin(q*1.3+clock*.927)+sin(p*.84-clock*.711)+sin(q.yx*1.94-clock*.57);
  float c=min(abs(r.x+.623*r.y),abs(r.y-.412*r.x));
  return .46*exp(-c*6.1)+.54*exp(-c*33.);
}
varying vec3 world;
float shadowAt(vec3 p){
  vec3 s=(sunMatrix*vec4(p,1.)).xyz*.5+.5;
  float edge=max(abs(s.x-.5),abs(s.y-.5));
  if(edge>.497||s.z<0.||s.z>1.)return 1.;
  s.z-=.00037;
  vec2 a=vec2(.38,.76)*pixel,b=vec2(-.76,.38)*pixel;
  float v=texture(shadowTex,vec3(s.xy+a,s.z))+texture(shadowTex,vec3(s.xy+b,s.z))+
          texture(shadowTex,vec3(s.xy-a,s.z))+texture(shadowTex,vec3(s.xy-b,s.z));
  return mix(v*.25,1.,smoothstep(.435,.498,edge));
}
vec3 haze(vec3 rgb,float dist){
  float near=1.-exp(-max(dist-18.,0.)*(.0064+.0031*magic.x));
  vec3 fog=mix(hazeInk,horizon,.156*smoothstep(15.,96.,world.y));
  float mist=smoothstep(37.,309.,dist);
  vec3 c=mix(rgb,fog,near*.714);
  c=mix(c,mix(fog,horizon,.55),mist*.939);
  c=mix(c,mix(hazeInk,horizon,.184),magic.y*(1.-smoothstep(-8.,9.,world.y))*.583);
  return c;
}
float grain(){
  return (fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*.009;
}
`,vf=`
attribute vec4 ink;
varying vec3 local;
varying float whale;
varying vec3 world;
varying vec3 n;
varying vec4 color;
uniform float tailZ;
uniform vec2 magic;
uniform float clock;
void main(){
  local=position;
  vec4 v = modelMatrix*vec4(position,1.);
  vec3 nn=mat3(modelMatrix)*normal;
  float k=ink.a;
  // At altitude the drowned city is still far below the rail line.
  #ifndef ROLLING
    v.y-=magic.y*smoothstep(132.,269.,abs(cameraPosition.z-v.z))*137.;
  #endif
  whale=step(29.5,k);
  if(k>=30.){
    k-=30.;
    float scale=length(modelMatrix[0].xyz);
    float pulse=(1.-scale)*3.617;
    float sway=clock*2.018-position.x*.135+pulse;
    float stroke=sin(sway);
    float strength=smoothstep(-13.,27.,position.x);
    float flap=sin(clock*1.906+1.413+pulse)*smoothstep(5.23,15.,abs(position.z))*(1.-smoothstep(13.,22.,position.x));
    v.y+=scale*(strength*stroke*5.15+flap*3.37);
    nn=normalize(nn);
    nn.x+=nn.y*strength*.496*cos(sway);
  }
  if(k>=7.&&k<8.){
    k-=7.;
    float phase=modelMatrix[3].y*1.131+clock*2.1;
    float flap=sin(clock*6.22+phase*.38)*smoothstep(.17,.69,sin(clock*1.29+phase*.17));
    v.y+=max(abs(position.x)-.08,0.)*flap*.53;
  }
  if(k==26.){
    float t=clock*.697+position.y*.187+position.z*.11;
    v.y+=.533*sin(t);v.x+=.836*cos(t*.936);
  }
  if(k==12.){
    float u=(position.z-2.91)/1.61;
    float f=u*6.8-9.1*clock+position.x;
    v.y+=u*(.23*sin(f)+.117*cos(4.81*clock+position.x));
    v.x+=u*(.197*cos(f*1.247)+.115*cos(7.*clock));
    k=.31;
  }
  if(k==17.||k==19.){
    bool stop=v.z>tailZ-24.;
    bool lit=stop==(k==17.);
    k=lit?1.:0.;
    if(!lit)nn=vec3(0.,0.,1.);
    color=ink;
    color.rgb=lit?ink.rgb:vec3(.139,.185,.201);
    n=nn;color.a=k;world=v.xyz;
    gl_Position=projectionMatrix*viewMatrix*v;
    return;
  }
  if(k==14.){
    v.x+=.079*position.y*sin(clock*1.599+position.z*.387);
    k=.167;
  }
  if(k>=15.&&k<16.){
    v.y+=.334*sin(clock*2.84+position.x*.992+position.z*.45);
    v.z+=.317*cos(clock*5.71+position.x*1.831);
    k=k>15.25?11.:.355;
  }
  if(k>=16.&&k<17.){
    v.y+=1.36*sin(clock*1.324+position.z*.083);
    v.x+=.261*cos(position.y*.917+position.z*.429-clock*2.094);
    k=k>16.65?10.:k>16.15?.872:2.06;
  }
  if(k==13.){
    v.y+=1.696*sin(clock*.525+position.z*.116);
    v.x+=2.1*sin(clock*.426+position.z*.062);
    k=.997;
  }
  n=nn;
  color=ink;
  color.a=k;
  world=v.xyz;
  gl_Position=projectionMatrix*viewMatrix*v;
}`,_f=no+`
varying vec3 n;
varying vec4 color;
varying vec3 local;
varying float whale;
uniform vec3 sun;
uniform sampler2D noiseMap;
uniform sampler2D posterInk;
float hash12(vec2 p){
  vec3 m=fract(vec3(p.xyx)*vec3(.1031,.1141,.1378));
  m+=dot(m,m.zxy+31.33);
  return fract((m.x+m.y)*m.z);
}
// High-rise windows are cut directly into the wall in metres. At long range
// they collapse into quieter bands instead of sparkling as the camera moves.
vec3 windows(vec3 c,vec3 N,vec3 p,float d,float mode){
  if(abs(N.y)>.32)return c;
  float across=dot(p.xz,vec2(N.z,-N.x));
  vec2 uv=vec2(across,p.y)*vec2(.61,.49);
  if(mode>20.5)uv*=vec2(.74,.82);
  vec2 q=floor(uv);
  float f=hash12(q);
  vec2 a=abs(fract(uv)-.5);
  vec2 footprint=max(fwidth(uv),vec2(.022));
  vec2 rect=1.-smoothstep(vec2(.34,.151)-footprint*.5,vec2(.34,.151)+footprint*.5,a);
  float slit=rect.x*rect.y;
  float block=hash12(floor(q*vec2(.18,.31)));
  vec3 bulb=block<.36?vec3(1.,.506,.192):block<.67?vec3(.974,.172,.368):signalInk;
  if(mode>20.5)bulb=block<.61?discInk:signalInk;
  float lit=smoothstep(.74-block*.22,.766-block*.22,f);
  float dim=.697+.193*f+.076*sin(clock*.781+q.y);
  c*=.741+.321*step(.166,a.y);
  return mix(c,mix(vec3(.025,.026,.083),bulb*dim*1.284,lit),slit);
}
void main(){
  if(mirror>.5 && world.y<-.015)discard;
  vec3 N=normalize(n);
  vec3 V=cameraPosition-world;
  float d=length(V);V/=d;
  float k=color.a;
  float spec=k>1.5&&k<3.?k-1.6:0.;
  float unlit=k<1.5?k:0.;
  float shadow=1.;
  if(d<106.&&mirror<.5&&k<9.5)shadow=shadowAt(world+N*.049);
  float energy=dot(N,sun);
  float cut=energy-.57*(1.-shadow);
  float rim=1.-abs(dot(N,V));
  float top=N.y;
  vec3 pig=color.rgb;
  vec3 c;
  float pen=1.;
  #ifdef ROLLING
    // Separate flats and cold reflected light keep vermilion paint readable
    // even while the train is travelling below the waterline.
    float light=smoothstep(-.13,-.06,cut)*.346+smoothstep(.277,.336,cut)*.318+smoothstep(.697,.741,cut)*.151;
    vec3 baseLight=vec3(.344,.237,.393)+light*vec3(.91,.994,.97);
    baseLight+=.20*keyInk*max(.0,energy);
    c=pig*baseLight+vec3(.015,.019,.041);
    c+=smoothstep(.48,.531,-energy)*pig*vec3(.013,.34,.51);
    c+=smoothstep(.576,.612,rim)*(.124+.24*spec)*mix(fillInk,vec3(.254,.84,1.),.624);
    c+=smoothstep(.855,.921,rim)*vec3(.114,.283,.328);
    if(spec>0.){
      vec3 R=reflect(-V,N);
      float sheen=smoothstep(.182,.202,R.y)*(1.-smoothstep(.387,.409,R.y));
      float gloss=smoothstep(.971,.985,max(0.,dot(N,normalize(sun+V))));
      c+=spec*(.26*sheen*vec3(.513,.847,1.)+.71*gloss*shadow*vec3(1.,.87,.683));
      // Streaks of missing paint, fixed to the original sheet metal.
      vec2 uv=vec2(local.x+local.y*1.733,local.z+local.y*2.125);
      float chip=texture2D(noiseMap,uv*vec2(.058,.016)).x;
      float worn=texture2D(noiseMap,uv*.0098).x;
      c=mix(c,vec3(.048,.045,.112),.67*smoothstep(.759,.84,.66*chip+.34*worn));
    }
    float aura=length((heart-world)*vec3(.91,1.,.916));
    c+=vec3(.015,.256,.32)*(1.-smoothstep(.45,2.97,aura))*max(.0,dot(N,normalize(heart-world)));
    c=mix(c,pig,clamp(unlit,0.,1.));
    if(k>9.6||k>3.5&&k<4.5)c=pig;
    pen=k>9.6?.18:.486;
  #else
    // The scenery uses three broad ink washes. One extra band of light
    // follows the ridgeline, leaving large uninterrupted masses of shadow.
    float step1=smoothstep(-.168,-.105,cut+.186*top);
    float step2=smoothstep(.236,.302,cut);
    float step3=smoothstep(.712,.786,cut);
    vec3 blue=fillInk*(.164+.303*step1)+vec3(.066,.044,.106);
    vec3 light=keyInk*(.154*step1+.344*step2+.168*step3);
    c=pig*(blue+light+vec3(.087,.051,.11)*step2)+blue*.083;
    c+=fillInk*(.051+.106*spec)*step1;
    c+=keyInk*(.059+.221*spec)*smoothstep(.754,.81,rim)*step2;
    if(k>6.5&&k<6.8){
      vec2 p=vec2(world.x,world.z-base);
      float chip=texture2D(noiseMap,p*vec2(.016,.024)).x;
      float wash=texture2D(noiseMap,p*vec2(.002,.0045)).x;
      float shade=step(.567,chip*.32+wash*.68);
      c*=.846+.223*shade;
      c=mix(c,tideInk,.59*(1.-smoothstep(.11,1.27,world.y)));
      c+=signalInk*.39*(1.-smoothstep(.035,.198,world.y));
    }
    if(k>19.5&&k<21.5)c=windows(c,N,local,d,k);
    float bar=k>3.5&&k<4.5?1.:0.;
    float shine=.44+.56*unlit;
    c=mix(c,pig*shine,clamp(.828*unlit+bar,0.,1.));
    if(k>9.65&&k<11.3){
      float pulse=.927+.072*sin(clock*1.94+world.y*.72+world.x*.31);
      c=pig*(k>10.5?1.297:pulse*1.149);
    }
    if(k>24.5&&k<25.5){
      float i=floor(color.b*255.+.5);
      vec2 uv=(vec2(mod(i,4.),1.-floor(i*.25))+mix(vec2(.012),vec2(.988),color.rg))/vec2(4.,2.);
      float flicker=.968+.03*sin(7.*clock+i);
      float bar=smoothstep(.869,.995,fract(color.g*.561-clock*.24+i*.39));
      c=texture2D(posterInk,uv).rgb*(1.261*flicker+.143*bar);
    }
    if(k>25.5&&k<26.5){
      float side=dot(N,vec3(-.56,.631,.433));
      c=mix(pig*vec3(.459,.36,.46),pig*vec3(.79,.585,.597),smoothstep(.22,.27,side));
      c+=keyInk*.23*smoothstep(.78,.86,side);
    }
    if(k>26.5&&k<27.5){
      float height=.743*N.y+.526*N.x-.242*N.z;
      c=mix(vec3(.086,.049,.178),vec3(.199,.112,.309),smoothstep(.042,.083,height));
      c=mix(c,vec3(.513,.211,.431),smoothstep(.562,.611,height));
      c=mix(c,vec3(1.,.507,.231),smoothstep(.794,.831,height));
      c+=smoothstep(.84,.91,rim)*vec3(.185,.103,.097);
    }
    if(k>23.5&&k<24.5){
      float band=.66*N.y-.52*N.x+.35*N.z;
      c=mix(vec3(.063,.051,.124),vec3(.211,.194,.327),smoothstep(.076,.139,band));
      c=mix(c,mix(hazeInk,keyInk,.421),smoothstep(.751,.791,band));
      c=mix(c,keyInk,smoothstep(.876,.97,rim)*step(.11,band)*.911);
    }
    if(k>21.5&&k<22.5)c=signalInk;
    if(k>22.5&&k<23.5)c=discInk;
    if(k>5.9&&k<6.1)c+=vec3(.26,.075,.025)*(.81+.19*sin(clock*1.85+world.z*3.));
    if(magic.x>.001&&d<112.){
      vec2 p=(world.xz-vec2(0.,base)+world.y*vec2(.478,.387))*.913;
      c+=smoothstep(.145,.32,dapple(p))*vec3(.04,.406,.391)*magic.x*max(0.,energy)*shadow;
    }
    vec3 v=world-lamp;
    float forward=dot(v,aim);
    if(forward>0.&&forward<42.){
      float rad=length(v-forward*aim);
      float beam=(1.-smoothstep(.97+forward*.097,1.25+forward*.187,rad))*(1.-smoothstep(6.,42.,forward));
      c+=vec3(.431,.87,1.)*beam*(pig*.573+.127);
    }
  #endif
  if(whale>.5&&k>.8)c=pig*1.247;
  vec3 result=haze(c,mix(d,d*.46,whale));
  if(k>9.65&&k<11.3||k>24.5&&k<25.5)result=mix(result,c,.299*(1.-smoothstep(51.,178.,d)));
  gl_FragColor=vec4(result+grain(),pen);
}`,d2=`
varying vec3 world;
void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  world=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}`,p2=no+`
uniform sampler2D noiseMap;
uniform sampler2D reflection;
uniform vec2 res;
float r(vec2 p){return texture2D(noiseMap,p*.00390625).r;}
void main(){
  vec3 V=cameraPosition-world;
  float d=length(V);V/=d;
  vec2 st=vec2(world.x,world.z-base);
  vec2 uv=gl_FragCoord.xy/res;
  float t=clock;
  float a=r(st*vec2(.38,3.62)+vec2(t*.79,t*.62));
  float b=r(st*vec2(.87,6.27)-vec2(.45*t,t*1.12));
  float c=r(st*vec2(.114,.195)+t*.046);
  float chop=a*.71+b*.29;
  float s=shadowAt(world);
  vec3 deep=mix(tideInk*.36,tideInk,smoothstep(.39,.49,c))*(.61+.39*s);
  vec2 distort=vec2((a-b)*.017,(chop-.5)*.126)*(1.-smoothstep(60.,240.,d));
  vec3 refl=texture2D(reflection,clamp(vec2(uv.x,1.-uv.y)+distort,.002,.998)).rgb;
  float fresnel=pow(1.-abs(V.y),2.);
  vec3 rgb=mix(deep,refl,(.51+.351*fresnel)*(.69+s*.31));
  float wave=smoothstep(.678,.721,chop);
  float spark=smoothstep(.76,.805,chop);
  rgb*=.347+.653*smoothstep(.239,.29,chop);
  rgb+=(.151*wave+.51*spark)*(.31+.69*s)*(1.-smoothstep(31.,144.,d))*mix(signalInk,discInk,smoothstep(.46,.49,c));
  if(magic.x>.002)rgb=mix(rgb,vec3(.016,.132,.238)+vec3(.028,.338,.37)*smoothstep(.13,.17,dapple(st*.613)),magic.x);
  if(magic.y>.002){
    float f=r(st*.129+clock*.036)+.41*r(st*.299-clock*.041)+.179*r(st*.7);
    vec3 cloud=mix(zenith,hazeInk,.29+.408*step(.51,f)+.27*step(.79,f));
    cloud+=keyInk*.278*step(1.01,f);
    rgb=mix(rgb,cloud,magic.y);
  }
  gl_FragColor=vec4(haze(rgb,d)+grain(),1.);
}`;function m2(){let n=new Uint8Array(65536),e=$e(797);for(let i=0;i<n.length;i++)n[i]=e(0,256);let t=new Br(n,256,256,Xr);return t.needsUpdate=!0,t.wrapS=t.wrapT=Ji,t.magFilter=An,t.minFilter=fi,t.generateMipmaps=!0,t}function g2(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,1,64,64,64);return t.addColorStop(0,"rgba(255,205,91,.95)"),t.addColorStop(.19,"rgba(255,53,14,.61)"),t.addColorStop(.45,"rgba(255,51,8,.2)"),t.addColorStop(1,"rgba(255,10,2,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new ei(n)}function yf(n,e,t){let i=new sl({canvas:n,context:e,alpha:!1,antialias:!0,powerPreference:"low-power"});i.info.autoReset=!1,i.autoClear=!0;let s=hf(i,t),r=new xs,a=new an(52,1,.3,560),o=new an,l=new fn(400,300),c=t?1024:2048,h=new Ri(c,c,Gn);h.magFilter=h.minFilter=An,h.compareFunction=$r;let f=new fn(c,c,{depthTexture:h}),u=new ir(-52,52,52,-52,1,216);u.layers.enable(4);let d=new it({vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",colorWrite:!1,side:Jt}),m=new F(.68,.94,.37).normalize(),x=ff(),g={...x.u,shadowTex:{value:h},sun:{value:m},clock:{value:0},mirror:{value:0},pixel:{value:1/c},tailZ:{value:0},magic:{value:new Ze},phases:{value:new vt},lamp:{value:new F},aim:{value:new F},heart:{value:new F},sunMatrix:{value:new pt},res:{value:new Ze},weather:{value:new F},base:{value:0},posterInk:{value:xf()},noiseMap:{value:m2()},reflection:{value:l.texture},panorama:{value:df(t)}},p=new it({vertexShader:vf,fragmentShader:_f,uniforms:g,side:Jt}),T=new it({vertexShader:vf,fragmentShader:_f,uniforms:g,side:Jt,defines:{ROLLING:1}}),b=new li({map:g2(),depthWrite:!1,transparent:!0,blending:Kt}),v=new Vt(new hi(1040,1040),new it({vertexShader:d2,fragmentShader:p2,uniforms:g,side:Jt}));v.rotation.x=-Math.PI/2,v.renderOrder=1,v.layers.set(1),r.add(v);let _=new Vt(new hi(2,2),new it({vertexShader:pf,fragmentShader:mf,uniforms:g,depthWrite:!1}));_.frustumCulled=!1,_.renderOrder=3,_.layers.set(2),r.add(_),a.layers.enableAll();let M=new F,E=new F,w=new F;function y(R,D,U){a.aspect=R/D;let B=lt(U,Math.sqrt((t?9e5:315e4)/(R*D))),G=Qe(1,yn(R*B)),z=Qe(1,yn(D*B)),j=t?1:lt(1.65,Math.sqrt(263e4/(G*z)),1380/z),H=j<1.08?1:j,re=yn(G*H),ae=yn(z*H);i.setSize(G,z,!1),s.size(re,ae,H),g.res.value.set(re,ae),l.setSize(Qe(1,yn(re*.48)),Qe(1,yn(ae*.42)))}function S(R,D,U,B,G){i.info.reset(),x.set(D.s),g.tailZ.value=G.position.z,g.clock.value=R,g.magic.value.set(D.reef,D.clouds),g.weather.value.set(D.warm,D.morning,D.eve),g.base.value=U%65536,g.phases.value.set(D.copper,D.night,D.aurora,D.dusk),g.lamp.value.set(0,2.44,-4.93).applyQuaternion(B.quaternion).add(B.position),g.heart.value.set(0,5.35,1.027).applyQuaternion(G.quaternion).add(G.position),g.aim.value.set(0,-.124,-1).normalize().applyQuaternion(B.quaternion),m.set(.76-.477*D.copper+.086*N(R*.076),.817-.42*D.copper,.411-1.139*D.copper-.494*D.night).normalize(),a.getWorldDirection(w),E.copy(a.position).addScaledVector(w,34),E.y=6,u.position.copy(E).addScaledVector(m,108),u.lookAt(E),M.copy(E).applyQuaternion(u.quaternion.clone().invert());let z=104/c;M.set(yn(M.x/z)*z-M.x,yn(M.y/z)*z-M.y,0).applyQuaternion(u.quaternion),u.position.add(M),i.setRenderTarget(f),r.overrideMaterial=d,i.render(r,u),g.sunMatrix.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),r.overrideMaterial=null,v.position.set(a.position.x,0,a.position.z),o.copy(a),o.layers.set(0),o.layers.enable(2),o.position.y*=-1,w.y*=-1,o.lookAt(w.add(o.position)),g.mirror.value=1,D.reef<.999&&D.clouds<.999&&(i.setRenderTarget(l),i.render(r,o)),g.mirror.value=0,D.scroll=R*.089,s.show(r,a,D)}return{scene:r,camera:a,material:p,trainMat:T,glow:b,renderer:i,resize:y,render:S}}var Mf=n=>String(n+1).padStart(2,"0"),ii=n=>document.getElementById(n);function Sf(n,e){n.style.setProperty("--left",50*(e.index%3)+"%"),n.style.setProperty("--top",50*Math.floor(e.index/3)+"%")}function bf(n){let e=n.get("biome")?.toLowerCase(),t=ts.find(i=>String(i.index+1)===e||i.id===e||i.name.toLowerCase().replaceAll(" ","-")===e)??ts[Math.floor(Math.random()*ts.length)];return Sf(ii("opening"),t),t.start}function Tf(n,e,t,i){let s=ii("controls"),r=ii("route"),a=ii("pause"),o=ii("sound"),l=ii("atlas"),c=ii("districts"),h,f=!1,u,d=0,m=ii("camera");m.addEventListener("click",()=>{d=(d+1)%i.length,t(d),m.title=i[d]+" \xB7 Change camera (C)",m.setAttribute("aria-label",i[d]+" view. Change camera"),g()});let x=ts.map(_=>{let M=document.createElement("button");return M.type="button",M.className="stop",M.setAttribute("aria-label",_.name),M.setAttribute("aria-keyshortcuts",String(_.index+1)),Sf(M,_),M.innerHTML='<span class="art"></span><span class="count">'+Mf(_.index)+'</span><span class="name">'+_.name+"</span>",M.addEventListener("click",()=>b(_)),c.append(M),M});function g(){!s.classList.contains("quiet")&&u&&performance.now()-u<250||(s.classList.remove("quiet"),u=performance.now())}function p(_){let M=uf(_+8);M!==h&&(h&&x[h.index].removeAttribute("aria-current"),h=M,x[M.index].setAttribute("aria-current","location"),ii("number").textContent=Mf(M.index),ii("place").textContent=M.name,r.setAttribute("aria-label",M.name+". Choose a district"),g()),!f&&performance.now()-u>4600&&s.classList.add("quiet")}function T(){if(l.open){l.close();return}e(!0),l.showModal(),x[h.index].focus({preventScroll:!0})}function b(_){l.open&&l.close(),n(_.start),g()}function v(){f=!f;let _=f?"Resume":"Pause";a.setAttribute("aria-label",_),a.title=_+" (P)",a.classList.toggle("paused",f),e(f),g()}return r.addEventListener("click",T),a.addEventListener("click",v),ii("close").addEventListener("click",()=>l.close()),l.addEventListener("click",_=>{if(_.target!==l)return;let M=l.getBoundingClientRect();(_.clientX<M.left||_.clientX>M.right||_.clientY<M.top||_.clientY>M.bottom)&&l.close()}),l.addEventListener("close",()=>{e(f),g()}),document.addEventListener("pointermove",g,{passive:!0}),document.addEventListener("pointerdown",g,{passive:!0}),document.addEventListener("keydown",_=>{if(_.altKey||_.ctrlKey||_.metaKey||_.repeat)return;g();let M=_.key.toLowerCase();if(M==="r")T();else if(/^[1-9]$/.test(M))b(ts[Number(M)-1]);else if(l.open){let E=x.indexOf(document.activeElement),w=getComputedStyle(c).gridTemplateColumns.split(" ").length,y={arrowleft:-1,arrowright:1,arrowup:-w,arrowdown:w}[M];if(y===void 0)return;x[(Math.max(E,0)+y+x.length)%x.length].focus()}else if(M==="p")v();else if(M==="m")o.click();else if(M==="c")m.click();else if(M==="h")s.hidden=!s.hidden;else return;_.preventDefault()}),s.hidden=!1,p}var Ef=["Chase","Crew","Locomotive","Lookout"];function Af(n,e){let t=0,i=new F,s=new F;function r(h){n.aspect=h;let f=de(1,.416,h),u=Qe(2*Math.atan(.314/h)*180/pe,52.4+de(1.68,1,h)*1.8+f*13.75);n.fov=t===0?u:t===1?46+15*f:t===2?48+14*f:65+13*f,n.updateProjectionMatrix()}let a=new F;function o(h,f){let u=Rn(h,14),d=Rn(h,35),m=es(Ce(u)-Ce(h),u-h),x=es(Ce(d)-Ce(h),d-h)-m,g=n.aspect,p=de(1.03,.44,g),{p:T}=gt(h),b=(B,G)=>de(B-42,B,T)*(1-de(G,G+42,T)),v=b(147,204)+b(953,1036)+b(1760,1902),_=v+b(1500,1622)*.857+b(2080,2300)*.877,M=(1-p)*de(1,1.671,g)*(.028+.081*N(h*.028+.42)+.073*v),w=(1-Qe(b(124,278),b(531,613),b(1388,1738),b(1933,2183)))*(.109-.099*p),y=m-.466+x*.36+p*.201-M-w,S=7.526+p*1.84,R=Math.sqrt(15.19*15.19-S*S);n.position.set(Ce(h)-N(y)*R,tn(h)+S,f-h+J(y)*R);let D=m-.278+x*.26+p*.119-.658*M-.624*w,U=.178+p*.078-_*(.071-.038*p);a.set(N(D)*J(U),-N(U),-J(D)*J(U)).add(n.position),n.lookAt(a)}function l(h,f,u,d,m,x,g){let p=h.quaternion;n.position.copy(i.set(f,u,d).applyQuaternion(p).add(h.position)),n.lookAt(a.set(m,x,g).applyQuaternion(p).add(h.position))}function c(h,f,u,d){let m=n.aspect,x=de(1.12,.431,m);if(t===0)o(h,d);else if(t===1){let g=Qe(4.321,2.049/(Math.tan(n.fov*pe/360)*m)),p=1.382+.491*N(u*.413+.712);l(e[0],p,3.52+g*.147+.129*J(u*.718),4.19+g,0,2.801,4.176)}else if(t===2){let g=_t(5.627,3.691,x)+.49*N(u*.251);l(e[3],g,4.538+.56*J(u*.36),-10.892-x*2.112,.061,2.469,-2.402-x*1.219)}else{let g=e[3],p=_t(2.27,1.816,x);n.position.copy(i.set(p,5.211,3.186).applyQuaternion(g.quaternion).add(g.position));let T=Je(Rn(f,18));s.set(T.x,T.y+1.535,d-T.s),n.lookAt(s)}}return{place:c,fit:r,get view(){return t},set(h){t=h,r(n.aspect)}}}var Gc=1382188,wf=8126463,Cf=16265760,hl=591898;function x2(n){let e=new ke,t=4.38-n*.335,i=.364-.011*n,s=(c,h)=>{let f=i*(.636+.391*c)*(1-.97*de(.745,.843,c));return[c*t,.112*N(c*pe)+.26*c*c+.051*(1-Wt(h)),h*f+.458*c*c]},r=[0,.176,.375,.519,.672,.711,.769,.814,.857,.91,.965,1],a=[-1,-.852,-.096,.042,.892,1],o=13358554,l=5726341;for(let c=1;c<r.length;c++){let h=r[c-1],f=r[c];for(let u=1;u<a.length;u++){let d=a[u-1],m=a[u],x=u===1||u===5||u===3||c===5,g=x?Gc:c===7?o:c===4||c===6?hl:n%2===0?Cf:l,p=[-.107*f,.931,u<3?-.466:.355];e.quad(s(h,d),s(h,m),s(f,m),s(f,d),g,x?2.06:.657,p)}e.beam(s(h,-1),s(f,-1),.042,wf,11,5)}return e}function Rf(n,e,t){let i=new ke,s=[];for(let f of[-1,1]){let u=f*1.448;i.beam([f*.775,4.219,.393],[u,4.198,.283],.128,hl,2.21,9),i.beam([f*1.356,3.912,.17],[u,4.199,.249],.112,Cf,2,10),i.cyl(u,4.137,.18,.238,.426,hl,18,2.28);for(let x of[3.977,4.296])i.cyl(u,x,.18,.275,.082,Gc,18,2.4);i.oval(u,4.368,.18,.133,.132,.133,16730923,12,7,.94);let d=new ln;d.position.set(u,4.198,.18),d.scale.x=f,n.add(d);let m=new ln;d.add(m),s.push({root:m,sign:f})}let r=i.mesh(e);n.add(r),r.layers.set(4);for(let f=0;f<6;f++){let u=x2(f).mesh(e);u.layers.set(4);for(let{root:d}of s){let m=u.clone();m.position.set(f*.036,-.048*f,.054*f),d.add(m)}}let a=new ke;for(let f=0;f<4;f++){let u=f*.291;a.beam([u,.18,-.08],[u+.293,.184,-.126],.083,Gc,2.46,8),f%2===0&&(a.cyl(u,.204,-.056,.142,.173,hl,12,2),a.oval(u,.297,-.058,.087,.049,.087,wf,9,5,.82))}let o=a.mesh(e);o.layers.set(4);for(let{root:f}of s){f.add(o.clone());let u=new ci(new li({map:t,color:5898239,transparent:!0,blending:Kt,depthWrite:!1}));u.layers.set(3),u.position.set(4.31,.276,.462),f.children[0].add(u)}let l=0,c=0,h=0;return(f,u,d)=>{let m=gt(d),x=de(244,264,m.p)*(1-de(399,420,m.p));u<h&&(l=c),h=u;let g=Qe(_t(l,1,de(.015,.925,u))*(1-de(4.86,6.056,u)),.914*(m.reef||0));c=g,g*=1-x;for(let{root:p,sign:T}of s){let b=N(f*2.838+T*.085),v=N(f*2.84-1.309);p.rotation.set(.041+.17*g,_t(1.536,.144,g),.073+g*(.354+b*.278)+.032*v,"YXZ"),p.scale.set(.792+.208*g,.91,.651+.349*g);for(let M=0;M<6;M++)p.children[M].rotation.set(-.08-.14*g,.026-M*(.031+g*.182),.017*b+g*(J(f*2.838-.61-M*.24)*.103-M*.029),"YXZ");let _=p.children[0].children[0];_.scale.setScalar(g*(1.35+.213*v)),_.material.opacity=.853*g}}}function ul(n,e=0,t=0,i=0){let s=new ln;return n.add(s),s.position.set(e,t,i),s}function Sn(n,e,t,i=0,s=0,r=0,a=4){let o=e.mesh(t);return o.layers.set(a),n.add(o),o.position.set(i,s,r),o}function v2(n,e){let t=ul(n,0,2.377,4.235),i=ul(t,0,.454,.105);t.scale.setScalar(1.233);let s=new ke,r=16746020,a=9382179,o=16772558;s.oval(0,.14,.048,.351,.243,.192,Z,16,7,.31);for(let u of[-1,1])if(s.beam([u*.301,.256,.192],[u*.037,.029,.26],.036,P,.42,7),s.beam([u*.242,.213,.235],[u*.14,.129,.271],.012,Te,.9,6),s.oval(u*.328,.021,.19,.127,.087,.121,P,12,6,.68),u<0)for(let d=-1;d<=1;d++)s.oval(u*.339+d*.062,-.012,.269,.042,.058,.049,ee,8,4,.67),s.box(u*.339+d*.062,.017,.306,.032,.042,.026,At,.79);s.oval(0,.217,.126,.357,.142,.185,Ot,18,6,.49),s.oval(0,.253,.158,.362,.118,.175,ie,18,6,.683),Pt(s,[[-.296,.204],[-.021,.022],[.32,.227],[-.112,.217]],.325,ot,.686),Pt(s,[[-.331,.217],[.157,.136],[.321,.211],[-.018,.243]],.339,ie,.994),Pt(s,[[-.21,.195],[-.041,.099],[.24,.193],[.057,.152]],.351,Ot,.776),Sn(t,s,e),s=new ke,s.oval(0,0,0,.393,.312,.293,r,24,12,.438);for(let u of[-1,1]){let d=[.372*u,.082,.091],m=[u*.081,.173,.155],x=[u*.398,.472,-.028];s.tri(d,m,x,P,.586,[.36*u,.22,.88]),s.tri([u*.356,.134,.111],[u*.152,.211,.158],[u*.37,.39,.033],r,.66,[0,0,1]),s.tri([u*.319,.155,.121],[u*.194,.225,.171],[u*.351,.337,.069],Ot,.71,[0,0,1]),s.tri(x,[u*.293,.134,-.129],d,a,.38,[u,0,0]);for(let g=0;g<3;g++){let p=.07-.097*g;s.tri([u*.249,p-.107,.162],[u*.458,p+.047,.079],[u*.278,p+.076,.164],g===2?At:r,.544,[u*.58,0,1]),s.tri([u*.24,p+.023,.241],[u*.414,p+.058,.139],[u*.326,p-.019,.209],P,.75,[u*.41,.18,.91])}s.oval(u*.137,-.107,.182,.211,.147,.115,o,16,8,.469),s.oval(u*.071,-.082,.281,.096,.074,.068,o,12,6,.511);for(let g=0;g<2;g++)s.beam([u*.217,-.087-g*.04,.279],[u*.478,-.062-g*.134,.312],.008,P,.4,4,.001);s.beam([0,-.108,.346],[u*.069,-.143,.341],.009,P,.87,6),s.beam([u*.069,-.143,.341],[u*.101,-.119,.321],.009,P,.8,5),s.push(u*.347,.024,-.013,0,0,-u*zt),s.cyl(0,0,0,.167,.135,P,10),s.cyl(0,.087,0,.126,.068,ee,10,2),s.cyl(0,.123,0,.079,.036,ie,10,.922),s.pop()}s.beam([-.397,.189,.131],[-.438,.386,.045],.013,P),s.oval(-.438,.399,.043,.027,.027,.027,ie,7,5,11),Pt(s,[[-.049,-.049],[.046,-.049],[0,-.097]],.356,P,.75),s.beam([-.307,.031,.228],[-.367,.114,.068],.039,P,.62,7),ce(s,-.164,.027,.274,.151,.079,P,.721,12),ce(s,-.164,.027,.323,.122,.032,ee,2.16,12),ce(s,-.164,.027,.344,.107,.026,P,.72),ce(s,-.164,.027,.363,.084,.021,As,.88),wt(s,-.164,.027,.382,.083,.026,ge,11,21),ce(s,-.164,.027,.389,.036,.012,ge,11,10),s.box(-.167,.026,.399,.242,.009,.012,Di,11),s.beam([.214,.119,.251],[.151,-.06,.299],.012,Ot,.742,5),Pt(s,[[.05,.065],[.157,.043],[.281,.114],[.273,.141],[.074,.097]],.306,P,.938),s.push(.004,.193,-.014,.071,0,-.158),s.cyl(0,.069,0,.27,.111,P,20,.68,.274),s.cyl(0,.056,0,.279,.051,ie,20,.829),s.oval(0,.018,.203,.328,.031,.228,P,20,6,.58),s.oval(.021,.035,.196,.283,.019,.229,Z,20,6,.67),s.lathe(0,.092,0,[[0,.281],[.078,.336],[.123,.306],[.147,.117],[.143,0]],Z,20,.29),s.cyl(0,.169,0,.343,.021,ee,20,.74),ce(s,0,.124,.311,.103,.04,P,.73,8),ce(s,0,.124,.338,.086,.033,ie,.86,8),Ui(s,0,.125,.361,.096,.172,At,1),s.pop(),Sn(i,s,e),s=new ke,s.oval(.154,0,.269,.072,.079,.039,P,12,6,.854),s.oval(.155,-.004,.298,.046,.056,.023,Te,12,6,.98),s.oval(.155,0,.317,.013,.047,.012,P,8,4,.921),s.oval(.17,.016,.338,.016,.018,.013,Di,8,4,11);let l=Sn(i,s,e,0,.009,0);s=new ke,s.oval(0,.066,0,.082,.149,.08,ie,12,6,.547),s.cyl(0,.141,.013,.088,.049,ee,10,2.1),s.oval(0,.216,.014,.113,.113,.089,Q,14,6,.51);for(let u=-1;u<2;u++)s.oval(u*.066,.291-.015*Wt(u),.026,.042,.065,.058,Z,10,5,.48),s.oval(u*.062,.29-.014*Wt(u),.076,.028,.035,.017,ee,8,4,.68);ce(s,0,.207,.098,.056,.023,ge,11,6);let c=Sn(t,s,e,.327,.056,.306),h=[],f=t;for(let u=0;u<8;u++){let d=new ke,m=u===7?At:u%2?P:r;d.oval(0,.064,0,u>5?.073:.06,.107,u>5?.079:.063,m,9,5,.46),f=Sn(f,d,e,u===0?-.309:0,u===0?.023:.117,u===0?.12:0),h.push(f)}return(u,d)=>{let m=Qe(de(.02,.3,d)*(1-de(2.55,2.94,d)),de(.05,.44,J(u*1.136+.69))*.92);h.forEach((x,g)=>{x.rotation.z=g===0?2.402:-.153-.044*J(u*4.81-.387*g)-.081*m,x.rotation.x=g===0?.462:.037*J(u*3.34-.416*g)}),t.position.z=4.247+.116*m,i.rotation.set(-.175+.082*N(u*2.42),.264+.343*N(.85*u)+.125*N(1.982*u),.096*J(u*2.14)+m*.182,"YXZ"),i.position.y=.451+.021*J(5.24*u)+.046*m,i.position.x=-.041*m+.029*N(u*1.52),l.scale.y=Qe(.042,de(.041,.139,Wt((u+.46)%3.175-1.587))),c.rotation.z=-1.565+m*(1.281+.502*N(u*10.83)),c.position.x=.125+.202*m,c.position.y=.003+.069*m,c.scale.setScalar(.739+.311*m)}}function _2(n,e,t,i,s,r,a,o){let l=new ci(new li({map:e,color:a,opacity:o,transparent:!0,blending:Kt,depthWrite:!1}));return n.add(l),l.position.set(t,i,s),l.scale.setScalar(r),l.layers.set(3),l}function y2(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,.5,64,64,64);for(let[i,s]of[[0,1],[.15,.713],[.4,.19],[.74,.051],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new ei(n)}function M2(n,e,t){let i=ul(n,0,4.233,.829),s=new ke;s.box(0,.054,0,2.01,.17,1.688,Q),s.box(0,.162,0,1.933,.129,1.42,ee,2);let r=1.019;for(let h of[-1,1])s.push(h*.87,.244,0),s.box(0,.113,0,.342,.457,1.531,ie,2.1),s.beam([0,.224,.392],[.182*h,.735,.129],.141,Z,2.21,8),s.beam([0,.224,-.412],[.182*h,.735,-.128],.141,Q,.37,8),s.push(.184*h,.772,0,0,0,zt),s.cyl(0,0,0,.265,.479,ee,12,2.021),s.cyl(0,-h*.236,0,.218,.102,P,12),s.cyl(0,-h*.297,0,.158,.068,ot,12,11),s.pop(),mn(s,[h*.326,-.159,-1.943],[h*.489,1.152,-1.772],[h*.151,.642,-.28],.064,As),mn(s,[h*.188,.059,-1.947],[h*.316,.583,-.672],[.031,.722,.011],.073,Q),s.pop(),s.box(h*.537,.217,.723,.417,.132,.069,P),$t(s,h*.537,.211,.768,.421,.115,3,Te,.851,h);Sn(i,s,e);let a=ul(i,0,r,0);s=new ke,ce(s,0,0,-.083,.974,.502,P,.52,16),ce(s,0,0,.193,.923,.113,Ot,2.121,16),ce(s,0,0,.271,.814,.113,ee,2.24,16),ce(s,0,0,.341,.794,.082,Q,.51,24),wt(s,0,0,.394,.753,.036,ge,11,48);for(let h=0;h<8;h++){s.push(0,0,0,0,0,De*h/8),rn(s,[[-.282,.801],[.283,.801],[.394,1.002],[.276,1.067],[-.276,1.067],[-.394,1.002]],.432,.782,h%2?ie:Z,2.153,h%2?Ot:Q),s.box(0,.88,.444,.476,.066,.047,P),s.box(0,.901,.481,.346,.043,.061,h%2?At:ge,11);for(let u of[-1,1])ce(s,u*.267,.992,.443,.036,.041,Xt,.835,6);s.pop()}ce(s,0,0,.493,.388,.337,Z,2.21,10),ce(s,0,0,.668,.332,.071,P,.46,10),ce(s,0,0,.722,.268,.079,As,.844),wt(s,0,0,.769,.261,.042,ge,11),ce(s,0,0,.778,.141,.062,ge,11),s.oval(0,0,.81,.089,.089,.056,Di,9,5,11),Sn(a,s,e);let o=_2(a,t,0,0,.963,2.193,3079167,.768);s=new ke;for(let h=0;h<11;h++)s.push(0,0,0,0,0,h*De/11),Pt(s,[[-.011,.256],[.277,.611],[.155,.697],[-.066,.643],[-.141,.393]],.472,h%3?nn:ee,2.069),Pt(s,[[.018,.334],[.291,.618],[.169,.656]],.487,ge,11),s.pop();let l=Sn(a,s,e);s=new ke;for(let h=0;h<3;h++){let f=h*De/3;wt(s,0,0,.621,.523,.039,ge,11,12,f,f+1.017),wt(s,0,0,.623,.615,.023,2996986,11,14,f+.361,f+1.561)}let c=Sn(a,s,e);return(h,f)=>{let u=de(0,.163,f)*(1-de(.42,2.64,f)),d=de(0,2.57,f)*De;l.rotation.z=-h*2.169-d,c.rotation.z=h*3.763+d*1.491,a.rotation.y=.149+.093*N(.843*h),a.rotation.x=-.173-.051*N(h*1.241)-.23*u,o.material.opacity=.592+.341*u+.074*N(h*4.27),o.scale.setScalar(2.07+.187*N(h*3.752)+u*1.782)}}function S2(n,e){let t=new ke;for(let i of[-1,1]){let s=i*1.233,r=2.91,a=i<0?1.792:1.112;t.cyl(s,4.263,r,.153,.397,P,10),t.cyl(s,4.439,r,.178,.081,ot,10,.627),t.beam([s,4.476,r],[s+i*a*.09,4.452+a,r+.217*a],.046,P,.941,8,.022),t.oval(s+i*a*.09,4.452+a,r+.217*a,.055,.068,.056,i<0?ie:ge,7,4,11);for(let l=0;l<3;l++)t.cyl(s+i*.03,4.583+l*.108,r+.062,.067,.058,ee,8,2);if(i===1)continue;let o=(l,c,h=0)=>[s-1.114*l,5.846-.491*c-.559*l,2.91+l*1.61+h];for(let l=0;l<24;l++){let c=l/24,h=(l+1)/24;for(let[f,u]of[[0,.089],[.089,.34],[.34,.53],[.53,.8],[.8,1]]){let d=(x,g)=>o(x*(1-.323*(1-Wt(g-.53)*1.836)),g),m=f===0||u===1?P:l===3?At:ot;t.quad(d(c,f),d(c,u),d(h,u),d(h,f),m,12,[-.41,.32,.91])}}for(let l of[.244,.349,.454])t.quad(o(l,.248,.034),o(l+.067,.248,.034),o(l+.174,.782,.034),o(l+.093,.782,.034),At,12,[-.51,.24,.93])}for(let i of[-1,1]){for(let s=0;s<2;s++){let r=i*.866,a=-1.819-s*.681,o=.809+s*.374;t.cyl(r,4.293,a,.334,.311,Q,8),t.cyl(r,4.379+o*.5,a,.239,o,Z,12,2.176);for(let l=0;l<3;l++)t.cyl(r,4.461+o*.177*l,a,.274,.074,l===2?ie:ee,12,2);t.cyl(r,4.331+o,a,.348,.282,P,10),t.cyl(r,4.372+o,a,.354,.095,ot,10,11),t.cyl(r,4.496+o,a,.238,.025,Te,10,11),t.cyl(r,4.517+o,a,.158,.025,P,10)}t.beam([i*.814,4.332,-3.774],[i*.814,4.338,-.315],.078,Z,2.32),t.beam([i*.766,4.332,1.726],[i*.766,4.282,3.521],.078,Xt,2.32)}for(let i=0;i<5;i++){let s=2.196+i*.251;t.box(0,4.26,s,1.167,.091,.177,P),t.box(0,4.323,s,1.081,.082,.121,ee,2.14)}Sn(n,t,e)}function b2(n,e){let t=new ke;t.box(0,4.308,0,2.947,.213,7.179,P);for(let i of[-1,1]){t.push(i*.73,4.759,0,0,zt),t.cyl(0,0,0,.543,6.034,Q,12,2);for(let s=0;s<6;s++){let r=(s-2.5)*1.034;t.cyl(0,r,0,.57,.893,s%2?ee:nn,10,2),t.cyl(0,r+.382,0,.606,.088,P,10),t.cyl(0,r-.389,0,.606,.138,P,10),t.cyl(0,r-.503,0,.589,.109,ge,10,11)}for(let s of[-1,1])t.cyl(0,s*3.206,0,.617,.382,Z,10,2),t.cyl(0,s*3.397,0,.499,.095,ie,10,2),t.cyl(0,s*3.466,0,.337,.078,P,10),t.cyl(0,s*3.512,0,.224,.036,ge,10,11);t.pop(),t.beam([i*1.377,4.752,3.181],[i*1.377,4.752,-3.237],.078,ot,.87);for(let s=-1;s<=1;s++)t.box(i*1.333,4.534,2.371*s,.28,.393,.493,Z),t.box(i*1.472,4.531,2.371*s,.046,.251,.449,ie)}t.box(0,5.248,0,1.121,.256,5.922,Z,2);for(let i=0;i<9;i++)t.box(0,5.414,(i-4)*.634,1.177,.096,.291,i%3?Q:Te,.813);Sn(n,t,e)}function T2(n,e){let t=new ke;for(let s=0;s<2;s++){let r=-2.161+s*2.408;t.box(0,4.268,r,2.897,.258,2.423,P);for(let a of[-1,1]){t.push(a*.676,4.817,r),t.box(0,0,0,1.298,.898,2.294,s?ee:Ot,2),t.box(0,.347,0,1.327,.173,2.316,s?Z:ot,2);for(let o of[-1,1])t.box(0,0,o*.717,1.379,.997,.169,P),t.box(.687*a,.066,o*.717,.061,.206,.19,Xt,2);t.box(a*.663,0,0,.094,.33,.978,P),t.box(a*.712,0,0,.033,.122,.864,ge,11),t.pop()}}t.cyl(0,4.521,2.457,.657,.567,Q,10),t.cyl(0,4.809,2.457,.694,.146,ie,10,.93),t.cyl(0,5.026,2.457,.128,.573,ee,10,2),Sn(n,t,e),t=new ke,t.lathe(0,0,0,[[0,.095],[.13,.72],[.467,1.138],[.526,1.091],[.209,.716],[.069,.122]],ee,14,2),t.cyl(0,.467,0,1.159,.047,ge,16,11),t.cyl(0,.498,0,1.105,.027,Z,16),t.cyl(0,.713,0,.078,.681,Q,8);for(let s=0;s<4;s++)t.beam([J(zt*s),.499,N(zt*s)],[0,1.074,0],.042,Xt,2);t.oval(0,1.118,0,.179,.156,.174,ot,9,5,11);let i=Sn(n,t,e,0,5.268,2.457);return(s,r)=>i.rotation.set(1.013+.147*N(s*1.238),s*.682+.42*de(.1,2,r),0,"YXZ")}function E2(n,e){let t=new ke;for(let o of[-1,1]){for(let l=0;l<3;l++){let c=-2.46+1.67*l;t.push(o*1.163,.79,c,pe*.5),wt(t,0,0,0,.708,.101,ie,.824,22),t.pop()}t.box(o*1.357,1.371,-1.65,.146,.112,5.524,Xt,2.153)}Sn(n,t,e);let i=new ke,s=[];for(let o=0;o<8;o++)i.push(0,0,0,0,0,pe*o/4),i.box(0,.341,0,.084,.579,.089,Xt,2.153),i.pop();ce(i,0,0,0,.138,.123,Q,2.153),ce(i,.311,0,0,.096,.13,Xt,2.153);let r=i.mesh(e);for(let o=0;o<6;o++){let l=r.clone();l.layers.set(4),l.position.set(o<3?-1.193:1.193,.79,-2.46+1.67*(o%3)),n.add(l),s.push(l)}let a=[];for(let o of[-1,1]){let l=new ke;l.box(0,0,0,.136,.151,3.51,14933456,2.153);for(let c=-1;c<=1;c++)l.push(0,0,c*1.67,0,0,pe*.5),l.cyl(0,0,0,.169,.212,ot,12,2.153),l.cyl(0,0,0,.093,.248,Xt,10,2.153),l.pop();a.push(Sn(n,l,e,o*1.335,.731,-.79))}return o=>a.forEach((l,c)=>{let h=-o*15.625+c*pe/2;l.position.y=.79-N(h)*.311,l.position.z=-.79+.311*J(h);for(let f=0;f<3;f++)s[3*c+f].rotation.set(h,-pe*.5,0,"XYZ")})}function If(n,e){let t=y2(),i=n[0],s=v2(i,e),r=M2(i,e,t);S2(i,e),b2(n[1],e);let a=Rf(i,e,t),o=T2(n[2],e),l=E2(n[3],e);return(c,h,f)=>{s(c,h),r(c,h),o(c,h),l(c),a(c,h,f)}}var dl=1185586,In=16749606,io=16773050,ns=16774875,pl=15677477,so=16745336,fl=1576478,fr=7353895,A2={bunny:[14605544,8985163,"letter"],owl:[12344120,2512749,"book"],bear:[14318398,2324903,"tea"],panda:[14174503,1272944,"wave"],mouse:[11250642,9913452,"book"],chick:[16761386,12989465,"look"],pup:[16771516,1271929,"nap"],frog:[4370333,7943255,"bloom"],fox:[16740646,7679848,"letter"],penguin:[1651541,2328461,"flag"],driver:[5851480,13774627,"wave"]};function Wc(n,e,t,i,s,r,a=.013){let o=l=>[e+s*J(l),t+s*N(l),i];for(let l=0;l<14;l++)n.beam(o(De*l/14),o(De*(l+1)/14),a,r,0,5)}function w2(n,e,t,i,s,r){for(let a=0;a<6;a++){let o=a*pe/3;n.oval(e+J(o)*s*.642,t+N(o)*s*.642,i,.433*s,.433*s,.298*s,r,6,3)}n.oval(e,t,i+.264*s,s*.441,s*.441,s*.299,16757276,7,4)}function C2(n,e){let{kind:t,coat:i}=e;n.oval(0,0,0,.294,.251,.237,i,16,9,0,.891);for(let r of[-1,1]){if(t==="owl")n.tri([r*.263,.084,.076],[r*.261,.312,-.066],[r*.041,.211,.081],i,0,[0,.22,.93]),n.oval(r*.121,.019,.175,.146,.146,.078,io,10,6),Wc(n,r*.119,.023,.263,.114,P,.029),Wc(n,r*.119,.023,.279,.103,ge,.012),n.beam([r*.212,.021,.262],[r*.279,.045,.084],.012,In,0,4);else if(t==="bear"||t==="mouse"){let a=t==="mouse"?.148:.093;n.oval(r*.202,.178,-.024,a,a,.074,i,10,5),n.oval(r*.207,.184,.024,a*.727,a*.691,.033,t==="mouse"?so:fr,9,4)}else t==="panda"||t==="fox"||t==="driver"?(n.tri([r*.259,.062,.09],[r*.253,.327,-.054],[r*.025,.192,.096],t==="driver"?fr:io,0,[0,.32,.93]),n.tri([r*.236,.146,.087],[r*.231,.278,-.021],[r*.115,.201,.099],t==="fox"?fr:so,0,[0,.361,.93]),n.oval(r*.134,-.081,.137,.151,.107,.079,ns,10,5),t!=="fox"&&(n.push(r*.128,.013,.16,0,0,r*.431),n.oval(0,0,0,.108,.093,.077,t==="driver"?2564662:fr,10,5),n.pop(),n.oval(r*.111,.119,.171,.061,.03,.037,io,7,4))):t==="penguin"?n.oval(r*.103,-.039,.128,.152,.172,.118,ns,11,6):t==="frog"?(n.oval(r*.132,.143,.067,.137,.141,.137,i,10,5),n.oval(r*.127,.117,.169,.102,.109,.078,ns,9,5)):t==="pup"&&(n.oval(r*.251,.027,.028,.088,.196,.109,fr,10,6),r===-1&&n.oval(r*.121,.061,.127,.109,.145,.111,13731398,10,5));if((t==="chick"||t==="penguin"||t==="driver")&&(n.push(0,.191,0,.089,0,-.062),r===1&&(n.oval(0,.03,-.046,.244,.088,.205,t==="penguin"?pl:dl,12,5),n.oval(0,.016,.141,.232,.032,.139,dl,12,4),n.cyl(0,.033,-.022,.218,.052,In,14),n.oval(0,.093,.143,.044,.043,.054,In,7,4)),n.pop()),t==="bear"||t==="panda"||t==="pup"||t==="driver"||t==="fox"?n.oval(r*.057,-.086,.197,.098,.073,.072,io,9,5):t!=="owl"&&n.oval(r*.178,-.053,.196,.044,.024,.022,so,8,4),!["chick","owl","penguin"].includes(t)){let a=t==="frog"?-.01:-.106,o=t==="frog"?.239:.262;n.beam([0,a,o],[r*.044,a-.018,o-.004],.008,fl,0,5),n.beam([r*.044,a-.018,o-.004],[r*.079,a+.008,o-.009],.009,fl,0,5)}}t==="chick"||t==="penguin"?(n.oval(0,-.052,.241,.083,.041,.056,16740898,9,5),n.oval(0,-.087,.234,.057,.034,.036,14831141,8,4)):t==="owl"?n.tri([-.046,-.04,.261],[.046,-.04,.261],[0,-.135,.283],In,0,[0,-.17,1]):t!=="frog"&&n.oval(0,-.059,.249,.044,.036,.036,t==="bunny"||t==="mouse"?14571097:fl,9,5);let s=["frog","chick","fox","driver","bunny"].includes(t);for(let r of[-1,1])n.push(r*.274,.01,-.003,0,0,-r*pe*.5),n.cyl(0,0,0,.132,.072,P,9),n.cyl(0,.052,0,.102,.046,Z,10),n.cyl(0,.081,0,.061,.026,t==="bunny"?ie:ge,9),n.pop(),s&&n.beam([r*.303,.027,.034],[r*.219,.079,.223],.026,P,0,5);if(s){let r=t==="frog"?.121:.024;yt(n,0,r,.263,.489,.163,.045,P),yt(n,0,r+.009,.274,.423,.109,.034,t==="bunny"?Ot:nn),Pt(n,[[-.174,r+.035],[-.113,r-.019],[.181,r+.029],[.138,r+.047]],.281,ge),n.box(-.049,r,.287,.051,.097,.009,ge)}else if(t==="owl"){n.beam([-.292,.053,.023],[-.361,.349,.006],.012,P,0,5),n.oval(-.361,.349,.006,.029,.029,.029,ot,8,4),yt(n,0,-.164,.224,.319,.12,.045,P);for(let r=-2;r<=2;r++)n.box(r*.044,-.161,.235,.019,.077,.022,ee)}else{for(let r of[-1,1])n.beam([.14*r,.093,.223],[.062*r,.073,.233],.014,P,0,5);if(t==="bear"||t==="panda"||t==="pup"){yt(n,0,-.141,.256,.303,.151,.051,Z);for(let r=-1;r<=1;r++)n.box(r*.061,-.148,.274,.028,.068,.026,P);for(let r of[-1,1])ce(n,r*.142,-.119,.261,.06,.069,ee,0,8)}}}function R2(n,e){if(["frog","chick","fox","driver","bunny"].includes(e)){for(let t of[-1,1])n.push(.116*t,.013,.294,0,0,t*.286),n.box(0,0,0,.081,.031,.018,ge),n.pop();return}for(let t of[-1,1]){let i=t*.117,s=e==="owl"?.268:e==="panda"||e==="pup"||e==="driver"?.234:e==="frog"||e==="penguin"?.241:.213;n.oval(i,0,s,.042,.057,.031,fl,9,6),n.oval(i+.009,.017,s+.026,.013,.016,.008,16777215,6,4)}}function Pf(n,e,t){let{action:i,coat:s}=e;if(i==="letter")n.box(0,0,0,.396,.264,.05,P),yt(n,0,0,.029,.357,.217,.046,ee),yt(n,0,0,.033,.321,.191,.032,P),n.box(-.111,.051,.04,.059,.019,.013,ge),n.box(-.102,.018,.04,.077,.011,.013,ge),Ui(n,.035,0,.045,.139,.199,ge);else if(i==="book"){if(t){n.box(.107,0,0,.209,.208,.011,ns);return}for(let r of[-1,1])n.push(0,0,0,-r*.478),n.box(r*.113,0,-.02,.218,.224,.045,ns),n.box(r*.113,0,.01,.238,.241,.028,e.kind==="owl"?Z:Ot),n.box(r*.128,.061,.029,.122,.022,.009,ge),n.box(r*.116,-.072,.029,.163,.015,.009,ee),n.pop();n.box(0,0,.022,.041,.247,.056,In)}else if(i==="tea"){if(t){for(let r=0;r<3;r++)n.oval(.038*N(r*3.79),r*.073,0,.025+r*.006,.052,.024,16774349,7,4);return}n.cyl(0,0,0,.093,.151,pl,12,0,.117),n.cyl(0,.081,0,.122,.019,ns,12),n.cyl(0,.092,0,.093,.012,fr,12),Wc(n,.121,.019,0,.049,ns,.018),n.oval(0,0,.108,.042,.042,.011,In,7,4)}else if(i==="look"){for(let r of[-1,1])n.push(r*.119,0,0,0,pe/2),n.cyl(0,0,0,.084,.143,dl,10,0,.106),n.cyl(0,.079,0,.104,.026,In,10),n.cyl(0,.097,0,.079,.019,2247793,10),n.oval(.023,.114,.013,.031,.011,.03,9234430,6,3),n.pop();n.box(0,0,0,.318,.079,.044,dl)}else if(i==="bloom")if(t){n.beam([0,0,0],[0,.269,0],.014,2715962,0,5);for(let r of[-1,1])n.oval(r*.059,.137,0,.08,.041,.024,7723082,7,3);w2(n,0,.271,.018,.152,16736388)}else n.cyl(0,0,0,.084,.17,14701348,10,0,.114),n.cyl(0,.067,0,.13,.044,In,10);else i==="flag"&&(n.beam([0,-.113,0],[0,.506,0],.018,In,0,5),n.tri([0,.497,0],[0,.256,0],[.298,.379,0],pl,0,[0,.117,1]),n.oval(.099,.378,.006,.052,.046,.013,io,7,4))}function I2(n){for(let e=0;e<12;e++)n.push(0,0,0,0,0,De*e/12),n.tri([-.091,.089,0],[.092,.089,0],[0,e%2?.26:.331,0],P),n.tri([-.068,.104,.011],[.066,.104,.011],[0,e%2?.217:.277,.011],In),n.pop();ce(n,0,0,.008,.161,.024,In),Pt(n,[[-.019,-.043],[.029,-.043],[.076,.176],[-.031,.176]],.031,P),ce(n,-.006,-.103,.047,.035,.012,P,0,7)}function Lf(n,e,t){let[i,s,r]=A2[e.kind];Object.assign(e,{coat:i,shirt:s,action:r});let a=n.v.length+9;function o(l){for(;a<n.v.length;a+=10)n.v[a]=t*9+l}n.quad([-e.w*.5,0,0],[e.w*.5,0,0],[e.w*.5,e.h,0],[-e.w*.5,e.h,0],ns),o(0),n.oval(0,.056,0,.248,.289,.166,s,10,6),n.oval(0,.084,.149,.106,.153,.026,Z,8,5),n.oval(0,.196,0,.23,.064,.189,e.kind==="bunny"?pl:In,10,4),o(1),C2(n,e),o(2),R2(n,e.kind),o(3);for(let l=0;l<2;l++){if(n.lathe(0,0,0,[[0,.079],[.788,.066],[.799,.066,In],[1,.062,In]],s,8),o(104+l),n.oval(0,.006,.014,.086,.089,.074,Z,9,5),e.action==="wave"||e.action==="nap"){n.oval(0,.006,.086,.034,.031,.009,ge,7,4);for(let c=-1;c<2;c++)n.oval(.034*c,.044-Wt(c)*.009,.079,.013,.015,.01,so,6,3)}o(l+4)}if(Pf(n,e,!1),o(6),e.kind==="bunny")for(let l of[-1,1])n.push(l*.102,.189,-.014,0,0,-l*.171),n.oval(0,.121,0,.079,.183,.064,i,10,6),n.oval(0,.133,.048,.041,.131,.019,so,8,5),n.pop();else["book","tea","bloom"].includes(r)&&Pf(n,e,!0);o(7),I2(n),o(8)}var P2=`
  attribute vec4 ink;
  uniform mat4 joints[49];
  uniform vec4 seats[7];
  uniform vec4 act[7];
  varying vec4 paint;
  varying vec3 detail;
  varying vec4 ambient;
  varying vec3 inside;
  varying vec3 lightNormal;
  varying vec3 eye;
  void main(){
    int index=int(ink.a+.1);
    bool sleeve=index>=100;
    if(sleeve)index-=100;
    int chair=index/9;
    int part=index-chair*9;
    vec4 seat=seats[chair];
    ambient=act[chair];
    vec3 p=position;
    vec3 n=normal;
    vec3 love=vec3(0.);
    if(part==8){
      float u=ambient.w;
      float size=smoothstep(0.,.128,u)*(1.-smoothstep(.553,1.,u));
      // Face the viewer for a readable greeting even on an oblique bend.
      love=vec3(p.xy,p.z)*size*1.18;
      p=vec3(sin(u*7.)*.116,.84+u*.881,.373);
    }else if(part!=0){
      mat4 joint=joints[chair*7+part-1];
      if(sleeve){
        vec3 a=(joints[chair*7]*vec4(part==4?-.164:.164,.079,.046,1.)).xyz;
        vec3 b=joint[3].xyz;
        vec3 f=normalize(b-a+vec3(.0001));
        vec3 side=normalize(cross(f,vec3(0.,.99,.05)));
        vec3 up=cross(f,side);
        p=mix(a,b,position.y)+position.x*side+position.z*up;
        n=mat3(side,f,up)*normal;
      }else{
        p=(joint*vec4(position,1.)).xyz;
        n=mat3(joint)*normal;
      }
    }
    detail=vec3(seat.yz,seat.w);
    inside=p;
    p.x+=seat.x;
    paint=vec4(ink.rgb,float(part));
    vec4 w=modelMatrix*vec4(p,1.);
    eye=cameraPosition-w.xyz;
    lightNormal=mat3(modelMatrix)*n;
    vec4 projected=viewMatrix*w;
    projected.xyz+=love;
    gl_Position=projectionMatrix*projected;
  }
`,L2=`
  uniform vec3 sun;
  uniform float clock;
  uniform vec4 phases;
  uniform vec3 weather;
  uniform vec2 magic;
  varying vec4 paint;
  varying vec3 detail;
  varying vec4 ambient;
  varying vec3 inside;
  varying vec3 lightNormal;
  varying vec3 eye;
  void main(){
    vec2 q=inside.xy;
    float y=q.y/detail.y,hw=detail.x*.5;
    float phase=detail.z;
    if(q.y<0.)discard;
    if(inside.z<.061&&(abs(q.x)>hw||y>1.))discard;
    float wave=ambient.z;
    float light=ambient.y;
    float sway=sin(clock*2.52+.67*phase);
    vec3 c;
    if(paint.a<.5){
      vec2 end=abs(q-vec2(0.,detail.y*.5))-detail.xy*.5+.085;
      if(length(max(end,vec2(0.)))>.085)discard;
      float x=q.x/hw;
      float led=step(.44,fract(phase));
      vec3 dye=mix(vec3(1.,.214,.094),vec3(.106,.876,1.),led);
      vec3 panel=vec3(.037,.043,.112);
      float cell=floor((x+1.)*6.);
      float a=fract(cell*.7625+phase);
      float rib=step(.234,fract((x+1.)*6.));
      float tower=.27+.371*a;
      c=mix(panel,dye,(.079+.52*light+.177*sway+.092*wave)*(.53+.48*y));
      if(y<tower)c=panel*(.63+a*.61);
      if(y<tower-.047&&rib>.5&&fract(y*13.47)<.451)c=mix(c,dye,.27+.53*a);
      if(y>.79&&y<.837&&abs(x)<.8)c=dye;
      if(y>.922)c=panel;
      // Retract shutter strips as the passengers rise to their windows.
      float shutter=.091+.91*ambient.x;
      float slat=fract((abs(x)-shutter)*4.72);
      if(abs(x)>shutter){
        c=mix(vec3(.027,.021,.094),vec3(.176,.23,.325),step(.112,slat));
        if(fract(y*8.)<.143)c*=.44;
        if(abs(x)-shutter<.056)c=dye;
        if(y>.4&&y<.526)c=mod(floor((x-y)*6.1),2.)<1.?vec3(.907,.329,.023):panel;
      }
    }else if(paint.a>7.5){
      c=paint.rgb;
    }else{
      vec3 N=normalize(lightNormal),V=normalize(eye);
      float key=dot(N,normalize(vec3(.53,.79,.267)));
      float rim=1.-abs(dot(N,V));
      vec3 cold=vec3(.449,.38,.57);
      vec3 fill=mix(cold,vec3(.874,.819,.897),smoothstep(-.32,-.237,key));
      fill+=vec3(.226,.214,.148)*smoothstep(.378,.432,key);
      c=paint.rgb*fill;
      c=mix(c,vec3(.034,.776,.947),smoothstep(.694,.769,rim)*.596);
      c*=.735+.265*smoothstep(0.,.12,q.y);
      if(paint.g>.91&&paint.b>.86&&paint.r<.58)c=paint.rgb;
      c+=vec3(.094,.029,.007)*wave;
    }
    gl_FragColor=vec4(c,paint.a<.5?.49:.124);
  }
`;function Df(n,e,t){let i=Array.from({length:49},()=>new pt),s=Array.from({length:7},()=>new vt),r={...e.uniforms,joints:{value:i},act:{value:s},seats:{value:t}},a=new it({vertexShader:P2,fragmentShader:L2,uniforms:r,side:Jt}),o=n.mesh(a);return o.layers.set(3),o.geometry.boundingSphere=new wi(new F(0,.74,.212),4.754),{joints:i,act:s,bank:o}}var Xc=[["panda","mouse","chick","pup","bear","penguin","fox"],["frog","bunny","panda","mouse","frog","chick","pup"],["fox","penguin","bear","driver","chick","owl","fox"],["driver","chick","bear"]],ml=(n,e,t)=>de(0,t,n)*(1-de(e-t,e,n)),D2=new wn(0,0,0,"YXZ");function xi(n,e,t,i,s=0,r=0,a=0,o=null){return n.makeRotationFromEuler(D2.set(r,s,a,"YXZ")).setPosition(e,t,i),o&&n.premultiply(o),n}var Uf=new F,Nf=new pt;function U2(n,e,t,i,s,r,a){let{phase:o,kind:l,action:c,side:h}=n,f=e-n.focus,u=ml(f,2.41,.33),d=ml(t-n.order*.095,2.38,.556),m=Qe(i,d),x=Qe(u,m),g=e*n.tempo+o,p=(e+n.offset)%n.period,T=ml(p,n.period*n.duty,.797),b=Qe(x,T),v=de(.06,.951,b),_=Qe(.044,de(.016,.109,Wt((e+o)%3.819-.44))),M=c==="nap"?(1-x)*de(-.31,.41,N(g*1.219)):0,E=u*Wt(N(9.6*f)),w=h?(l==="bunny"?.368:.409)+x*.059+.037*N(o*16.3):l==="bunny"?.462:.505,y=_t(-.649,w,v)+v*(.028*N(g*2.39)+.022*J(g*5.2)-.196*M+.059*E),S=Qe(x,ml((e+o)%5.44,2.16,.43)),R=(1-x)*de(-.073,.634,J(g*1.112)),D=c==="book"||c==="tea"||c==="letter"?R:0,U=v*(h?.024:.081)+.013*R+.031*u+.044*x,B=(h?.041*h:0)+.022*N(g*1.3),G=h?-h*(.813+.254*N(g*.91)):.249+.294*N(g*.817),z=G*.678,j=h?-h*1.132:.286,H=_t(G+.176*J(g*1.631),j,x),re=-.224+.316*D+.312*M+.1*J(g*2.187)-.086*u,ae=.113*N(g*1.819)+.357*M+.11*x*N(e*8.61+o),xe=xi(r[a],B,y-.328,U*.538,z),Ne=xi(r[a+1],B+.025*N(H),y,U,H,re,ae);xi(r[a+2],0,l==="frog"?.111:.018,0,0,0,0,Ne).scale(Uf.set(1,Qe(.034,_*(1-M)*(1-.72*E)),1));let me=r[a+5],X=r[a+6],se=0,le=-.311,he=h?.193:.236,we=0,qe=-.111,Fe=.203,Ct=!0;if(c==="book"?(Fe=.216,le=-.328+.107*R,qe=-.212-.146*R):c==="tea"?(Fe=.126,le=-.347+.182*R,qe=.247*R):c==="letter"?(Fe=.188,le=-.333+.077*R,we=.158*N(g*2.57)):c==="look"?(le=-.327+.344*R,he=.278,qe=-.166*R,Fe=.213):c==="bloom"?(se=.216,le=-.383,Fe=.115):c==="flag"?(se=.249+.046*J(e*6.46),le=-.249+.126*S,we=-.441+.44*S*N(g*6.87)):Ct=!1,Ct)if(xi(Nf,B,y,U,z),xi(me,se,le-.096*x,he,0,qe,we,Nf),c==="book"){let L=de(0,1.04,(e+o)%4.342);xi(X,0,.028,-.022,.511+(pe-1.022)*L,-.083,0,me)}else if(c==="tea"){let L=(.727*e+o)%1,St=(1-de(.78,1,L))*de(0,.121,L);xi(X,.041*J(g*4),.126+.328*L,0,0,0,.157*N(g*2),me).scale(Uf.setScalar(St*.849+.004))}else c==="bloom"&&xi(X,0,.074,0,.139,0,-.39+.299*N(e*2.557+o),me);l==="bunny"&&xi(X,0,0,0,0,0,.109*J(g*4.96)+S*.136*N(g*8.74),Ne);for(let L=0;L<2;L++){let St=L?1:-1,He=.204*St,Ye=-.371+.009*N(g*3.24+St),Ue=h?.127:.204;Ct&&(c!=="flag"&&c!=="bloom"||L===1)&&(He=se+Fe*St,Ye=le-.012-.061*x+we*Fe*St,Ue=he+.033,c==="flag"&&(He=se,Ye=le-.021,Ue=he+.055));let xt=c==="wave"||c==="nap",Re=L===0||xt&&L===1&&h===-1?Qe(u,xt?S*(1-M):m):0;(c==="flag"||c==="bloom")&&(Re=L===0?x:0);let I=N(e*10.443+o);xt&&h===-1&&L===0&&(Re=0),He=_t(He,St*(.293+.061*I),Re),Ye=_t(Ye,-.104+.083*J(e*9.533+o),Re),Ue=_t(Ue,.16,Re),xi(r[a+3+L],He,Ye+.328,Ue+.383*U,0,.173,-St*(.14+.64*Re+.417*I*Re),xe)}let Mt=1-.731*(1-b)*(1-b)*(.795+.205*J(g*2.06)),nt=.296+.326*(1-v)+.146*N(g*.647)+.167*J(g*1.121);s.set(Mt,nt,x,Qe(0,lt(1,(f-.156)/1.382)))}function Ff(n,e){let t=[],i=[],s=$e(17253);function r(x,g,p,T,b,v,_,M,E,w){let y=new ke,S=Array.from({length:7},()=>new vt),R=[],D=t.length;T.forEach((G,z)=>{let j=p===0&&g===0,H=(z-(T.length-1)/2)*w,re=s(.04,6.231)+(j?1.271:0),ae=j?13.71:s(10.14,16.158),xe=j?z===0?1.36:7.92:ae*((.237+z*.3819+g*.227)%1),Ne=p?g*7+(p===1?z:6-z)+1:z*.962,me={kind:G,phase:re,period:ae,w:v,h:_,x:H,order:Ne,side:p,offset:xe,focus:-8,tempo:s(.831,1.221),duty:j?.832:s(.626,.793)};S[z].set(H,v,_,re),Lf(y,me,z),R.push(me)});let U=Df(y,e,S),B=U.bank;B.position.set(p*E,M,b),B.rotation.y=p*pe*.5,B.name="Window bank "+D,x.add(B),t.push({people:R,side:p,...U});for(let G=0;G<R.length;G++)i.push({row:U,seat:R[G],id:G})}for(let x of[1,-1]){for(let g=0;g<3;g++){let p=x===1?Xc[g]:Xc[g].slice().reverse();r(n[g],g,x,p,0,.882,1.014,2.342,1.626,1.116)}r(n[3],3,x,Xc[3],3.18,.709,.951,2.486,1.656,1.09)}r(n[0],0,0,["owl","bunny"],4.161,.679,1.009,2.339,0,2.081),r(n[3],3,0,["pup","driver","mouse"],4.989,.704,.861,2.541,0,.972);let a=0,o=new F,l=new Qn;function c(x,g,p,T){a=x;let{p:b}=gt(p),v=de(317,335,b)*(1-de(382,393,b));for(let _ of t){let M=_.bank;if(T&&_.side){o.copy(T.position).sub(M.parent.position).applyQuaternion(l.copy(M.parent.quaternion).invert());let E=_.side*o.x-_.side*M.position.x;if(M.visible=E>0,!M.visible)continue;M.scale.z=.004+.996*de(0,3.428,E)}for(let E=0;E<_.people.length;E++)U2(_.people[E],x,g,v,_.act[E],_.joints,E*7)}}let h=new F,f=new F,u=new F;function d(x,g){let p=1/0,T;for(let{row:b,seat:v,id:_}of i){if(!b.bank.visible)continue;let M=b.bank.matrixWorld;if(u.set(0,0,1).transformDirection(M),!(u.dot(x.direction)>.01))for(let E=0;E<2;E++){if(E)f.set(v.x,v.h*.47,0);else{if(f.setFromMatrixPosition(b.joints[_*7+1]),f.y<.004)continue;f.x+=v.x}if(f.applyMatrix4(M),x.closestPointToPoint(f,h),x.origin.distanceTo(h)>g+.361)continue;let y=E?.509:.369,S=h.distanceToSquared(f)/(y*y);S<1&&S<p&&(T=v,p=S)}}return T}function m(x){x.focus=a}return{move:c,nearest:d,greet:m}}function ro(n,e,t,i,s,r){yt(n,e,t,i,s+.145,r+.15,.131,P,.69),yt(n,e,t,i+.009,s+.079,r+.071,.104,ee,2.12),yt(n,e,t,i+.019,s+.006,r+.009,.083,Q),n.box(e,t-r/2-.017,i+.063,s+.142,.112,.157,P),n.box(e,t-r/2+.023,i+.089,s+.073,.036,.146,Xt,.83),n.box(e,t+r/2-.042,i+.053,s-.083,.042,.069,ge,11)}function Of(n,e,t){let i=e*.5,s=[[-1.724,3.541],[-1.724,3.764],[-1.228,4.113],[-.966,4.217],[.965,4.217],[1.228,4.113],[1.724,3.764],[1.724,3.541]],r=s.slice().reverse();rn(n,r,i,e,t,2.06,Z);for(let a=0;a<s.length-1;a++){let[o,l]=s[a],[c,h]=s[a+1],f=a===0||a===6?Ot:a===3?Z:t,u=c-o,d=h-l,m=Math.hypot(u,d);if(n.push(o+u*.5,l+d*.5,0,0,0,es(d,u)),n.box(0,.011,0,m,.046,e-.097,f,2.183),e>6){for(let x of[-2.977,-.92,1.143,3.331])n.box(0,.053,x,m+.035,.044,.054,P);(a===1||a===5)&&(n.box(0,.043,0,.227,.044,6.968,Q),n.box(0,.076,0,.086,.042,6.812,ge,11))}n.pop()}for(let a of[-1,1])n.box(a*1.691,3.539,0,.132,.117,e,P),n.box(a*1.71,3.594,0,.109,.039,e-.117,ot,.8),n.box(a*.882,4.271,0,.091,.059,e-.16,ee,2.151)}function Bf(n,e,t=.43){for(let i of[-1,1])n.push(i*.9,t,e,0,0,-zt*i),n.cyl(0,0,0,t,.2,P,18),n.cyl(0,.11,0,t*.84,.082,ee,18,2.134),n.cyl(0,.152,0,t*.74,.047,Hc,18),n.cyl(0,.189,0,t*.46,.091,Z,12),n.cyl(0,.235,0,t*.223,.124,ot,8,.67),n.pop()}function N2(n,e){n.box(0,.94,0,3.051,.231,e,Q),n.box(0,.587,0,1.886,.538,e-.321,P);for(let t of[-1,1]){let i=t*(e*.5-1.48);for(let s of[-1,1]){Bf(n,i+s*.76),n.box(s*1.246,.573,i,.212,.402,2.38,Z),n.box(s*1.372,.584,i,.083,.071,2.218,ee,2);for(let r of[-.76,.76])n.box(s*1.388,.464,i+r,.164,.32,.36,P),n.box(s*1.471,.514,i+r,.027,.064,.217,Xt)}n.box(0,.74,t*(e*.5+.24),.28,.25,.62,P),n.box(0,.73,t*(e*.5+.563),.41,.34,.23,Q),n.box(t*1.514,.936,0,.135,.167,e,P),n.box(t*1.595,.975,0,.083,.064,e-.17,ge,11),n.box(t*1.627,.734,0,.126,.166,2.147,Z);for(let s=-3;s<=3;s++)n.box(t*1.705,.751,s*.27,.062,.186,.11,ee)}}function F2(n){n.push(0,0,4.105),rn(n,[[-1.273,.938],[1.273,.938],[1.697,1.341],[1.697,2.021],[1.492,2.229],[-1.492,2.229],[-1.697,2.021],[-1.697,1.341]],.159,.323,ie,2.05,Ot),Pt(n,[[-1.693,1.364],[1.693,1.364],[1.263,.973],[-1.263,.973]],.176,Ot),yt(n,0,1.661,.18,3.384,.657,.126,P,.73),yt(n,0,1.651,.195,3.314,.438,.102,Hc,.55),yt(n,0,1.649,.203,2.954,.31,.061,P),n.box(0,2.11,.174,3.184,.039,.038,ot,1),n.box(0,2.182,.136,2.918,.041,.07,P);for(let i of[-1,1]){ro(n,i*1.041,2.84,.015,.727,1.071),n.box(i*1.537,2.856,.039,.157,1.317,.167,Ot,2),n.box(i*1.566,2.816,.135,.055,.986,.061,ie,2),n.box(i*1.427,2.713,.126,.062,.569,.086,Q);for(let s of[2.39,3.27])ce(n,i*1.548,s,.149,.048,.052,Xt,.67,6);n.box(i*1.651,2.744,.052,.056,1.067,.139,P);for(let s of[2.258,3.298])n.box(i*1.624,s,.108,.222,.122,.191,ee,2.06);n.box(i*1.647,2.767,.131,.047,.858,.078,Te,.82)}ro(n,0,2.838,.014,1.171,1.108),yt(n,0,2.846,.052,1.153,1.064,.074,1331563,.73),n.box(0,2.268,.14,1.334,.072,.254,P),n.box(0,2.294,.232,1.325,.041,.086,ee,2.22);for(let i of[-1,1]){let s=i*1.236;yt(n,s,1.679,.221,.717,.521,.109,ee,2),yt(n,s,1.679,.231,.66,.47,.097,P),ce(n,s,1.672,.27,.274,.12,P,.14,10),ce(n,s,1.672,.332,.223,.034,ie,.845,16),ce(n,s,1.672,.36,.18,.039,16725276,11,16),ce(n,s,1.672,.385,.126,.026,16772823,11,18),n.box(s,1.672,.407,.406,.05,.036,16772004,11);for(let r=0;r<3;r++){let a=1.829-r*.146,o=.962-r*.138;Pt(n,[[i*.259,a-.127],[i*(o-.089),a-.053],[i*o,a+.054],[i*.273,a-.033]],.227,At,.907)}n.box(i*.867,1.196,.192,.77,.104,.068,P),$t(n,i*.867,1.194,.231,.747,.091,5,Te,1,-i),ce(n,i*1.474,2.065,.195,.051,.057,Q,.52,8),ce(n,i*.546,2.061,.195,.032,.057,Q,.52,8),to(n,i*.931,2.056,.215,.984,.121,i*51,11),n.push(.999*i,.814,.12,0,0,i*.114),n.box(0,0,0,1.116,.406,.542,P),n.box(0,.059,.258,1.082,.281,.127,ee,2.17),n.box(0,-.017,.335,.876,.17,.089,Z);for(let r of[-1,1])ce(n,r*.38,.021,.389,.052,.039,Xt,.52,6);n.pop(),mn(n,[i*1.017,.769,.352],[i*.736,-.117,.687],[.258*i,.77,.517],.052,P),mn(n,[i*.798,.712,.378],[i*.695,.083,.584],[.373*i,.94,.453],.031,ee,.244),n.box(1.357*i,.537,.176,.408,.221,.221,Z)}ce(n,0,1.651,.251,.501,.103,P,.33,8),ce(n,0,1.651,.311,.414,.04,ot,.964,8),ce(n,0,1.651,.344,.362,.046,P,.933,8),Ui(n,0,1.651,.379,.459,.702,ge,11),n.box(0,.794,.38,.508,.392,.642,P),n.box(0,.815,.709,.572,.281,.132,ee,2.18),n.box(0,.792,.795,.411,.167,.072,P),yt(n,0,3.81,.124,3.31,.378,.093,P);for(let i of[-1,1]){let s=(r,a)=>[i*r,a];Pt(n,[s(.536,3.629),s(1.669,3.629),s(1.669,3.749),s(1.351,3.974),s(.78,3.974)],.147,Ot),Pt(n,[s(.649,3.72),s(1.597,3.72),s(1.418,3.873),s(.76,3.873)],.159,ot,.922),Pt(n,[s(.782,3.724),s(1.587,3.724),s(1.494,3.79),s(.844,3.79)],.172,At,.92),n.box(i*1.372,3.612,.132,.414,.051,.082,16729911,11)}yt(n,0,3.854,.158,1.537,.538,.162,P),yt(n,0,3.854,.166,1.338,.454,.141,ee,2),yt(n,0,3.854,.179,1.273,.389,.123,P),cl(n,0,3.856,.191,.542,.305,Di);for(let i of[-1,1])for(let s=0;s<2;s++)n.box(i*(.433+.072*s),3.869,.195,.041,.139,.017,ge,11);n.pop()}function qc(n){let e=n===0,t=[ie,nn,ie][n],i=n===1?As:Ot,s=new ke;N2(s,8.26),s.box(0,1.643,0,3.141,1.176,8.198,i),s.box(0,2.829,0,3.139,1.39,8.196,Z),s.box(0,3.475,0,3.294,.166,8.261,Q),s.box(0,3.422,0,3.298,.041,8.279,ie);for(let r of[-1,1]){s.push(r*1.58,0,0,r*zt),s.box(0,2.126,.025,8.246,.136,.12,P),s.box(0,2.164,.084,8.246,.036,.068,ot,.83),s.box(0,1.261,.079,8.237,.286,.09,P),s.box(0,1.244,.127,7.982,.046,.081,At,.932);for(let a=-3;a<=3;a++){let o=a*1.116;if(ro(s,o,2.841,.006,.948,1.088),a<3&&(s.box(o+.558,2.846,.051,.119,1.256,.108,P),s.box(o+.558,2.739,.119,.057,.896,.056,t,2.1)),yt(s,o,1.716,.062,1.079,.701,.061,P),yt(s,o,1.726,.076,1.016,.651,.061,t,2.099),Pt(s,[[o-.481,1.432],[o+.472,1.432],[o+.479,1.571],[o-.236,1.534]],.087,i),a===0)cl(s,o,1.772,.1,.761,.417);else if(a===2||a===-2){yt(s,o,1.739,.095,.877,.386,.053,P);for(let l=0;l<4;l++)s.box(o,1.593+l*.088,.109,.777,.041,.023,l?ee:ge,l?.344:11)}else{let l=n===2?.21:.467;Pt(s,[[o-.49,1.532],[o+l-.192,1.563],[o+l,1.934],[o-.313,1.914]],.097,i),Math.abs(a)===3?$t(s,o,1.722,.115,.788,.219,4,At,.94):Ui(s,o,1.72,.108,.367,.502,At,1),to(s,o,1.755,.123,.936,.49,a*103+12*n,14)}for(let l of[-1,1])s.box(o+l*.444,1.966,.102,.064,.063,.032,Xt,.642)}for(let a of[-1,1])s.box(a*3.989,2.788,.049,.211,1.439,.145,t,2.12),s.box(a*4.033,2.295,.149,.088,2.459,.077,P),s.box(a*4.02,2.297,.21,.064,1.943,.052,Xt,2.13),s.box(a*3.938,1.727,.131,.194,.587,.164,Q),s.box(a*3.938,1.724,.231,.091,.344,.091,ge,11);if(s.pop(),!e||r===-1){s.box(0,2.266,r*4.224,2,2.726,.267,P);for(let a=0;a<4;a++)s.box(0,2.28,r*(4.15+.092*a),2.496,2.819,.063,Z)}}return Of(s,8.39,t),e&&F2(s),s}function O2(n){n.push(0,2.469,-4.674,pe);for(let[e,t,i,s,r]of[[1.26,.106,.33,Q,2],[1.188,.273,.119,ie,2],[1.104,.348,.108,Z,2],[1.02,.429,.127,P,0],[.903,.486,.084,ee,2.248],[.832,.544,.121,Q,2],[.684,.632,.083,As,2],[.549,.689,.072,P,0],[.487,.731,.049,ot,11],[.417,.763,.052,16759374,11],[.338,.791,.046,Di,11]])ce(n,0,0,t,e,i,s,r,20);wt(n,0,0,.611,.809,.049,ge,11,40);for(let e=0;e<12;e++){let t=De*e/12;n.push(0,0,0,0,0,t),n.box(0,.669,.676,.094,.219,.039,P),e%3===0?(n.box(0,1.086,.346,.274,.337,.309,P),n.box(0,1.079,.507,.226,.264,.034,ee,2.226),n.box(0,1.079,.529,.134,.041,.028,ie,11)):(n.box(0,1.069,.421,.101,.198,.081,Xt,2.23),ce(n,0,1.093,.473,.052,.048,P,2,6)),n.pop()}for(let e of[-1,1]){n.box(e*1.237,-.562,.162,.81,.616,.645,Ot,2),n.box(e*1.261,-.557,.499,.711,.591,.164,Q);for(let t=0;t<2;t++){let i=e*(1.137+t*.287);n.box(i,-.551,.596,.208,.413,.062,ee),n.box(i,-.553,.642,.182,.361,.071,P),n.box(i,-.559,.687,.127,.289,.046,ge,11)}n.beam([1.36*e,-.151,.127],[1.36*e,.416,.084],.071,Q),n.box(e*1.366,.441,.072,.244,.311,.265,P),n.box(e*1.371,.447,.224,.181,.209,.048,ie,11),n.box(e*1.527,-.051,-.872,.262,.844,2.062,Z),n.box(e*1.661,-.071,-.861,.033,.556,1.839,ie,2),n.push(e*1.691,-.074,-.879,e*zt),$t(n,0,0,0,1.617,.378,6,P,0,e),n.pop(),mn(n,[1.351*e,-.21,.217],[2.211*e,.292,-.35],[1.243*e,.672,-3.339],.064,P),mn(n,[1.361*e,-.25,.191],[1.971*e,.721,-.234],[1.217*e,.688,-2.981],.037,ee,2)}n.box(0,-1.071,.398,3.388,.348,.569,ie,2.173),n.box(0,-.936,.473,3.337,.062,.431,At,11),n.box(0,-1.257,.481,3.439,.119,.547,P);for(let e of[-1,1])n.box(e*1.45,-1.169,.62,.419,.447,.383,Z,2),n.box(e*1.459,-1.184,.821,.241,.129,.073,ge,11),$t(n,e*.891,-1.098,.689,.639,.193,5,At,1,-e);yt(n,0,-1.121,.769,1.081,.522,.098,Xt,2),yt(n,0,-1.121,.796,1.013,.449,.069,P),cl(n,.016,-1.125,.811,.591,.302),n.push(0,-1.706,.547,0,.266),n.box(0,0,0,3.076,.826,.318,ee,2.06);for(let e=-5;e<=5;e++)n.box(e*.261,.012,.168,.157,.681,.066,P),n.box(e*.261,.227,.21,.105,.082,.056,e%2?Te:ot,11);n.box(0,-.367,.228,3.169,.187,.331,ie,2),n.box(0,-.312,.394,3.179,.046,.086,Z),n.pop(),n.pop()}function B2(){let n=new ke;n.box(0,1.07,0,3.124,.399,9.93,Ot),n.box(0,1.311,0,3.17,.126,10.08,P),n.box(0,1.351,0,3.196,.072,10.08,ge,11);for(let e of[-4,-2.46,-.79,.88,2.78,4.08])Bf(n,e,e<2&&e>-4?.8:.49);n.push(0,0,3.18),n.box(0,2.482,0,3.173,2.476,3.47,ie,2),n.box(0,2.98,0,3.217,1.346,3.51,Z),n.box(0,2.268,0,3.236,.093,3.52,Q);for(let e=-1;e<=1;e++)ro(n,e*.972,2.969,1.768,.774,.921);for(let e of[-1,1]){n.push(e*1.614,0,0,e*zt);for(let t=-1;t<=1;t++)ro(n,t*1.09,2.962,0,.78,1.02);$t(n,0,1.858,.03,2.836,.344,9,P),n.pop()}n.push(0,.136,0),Of(n,3.78,ie),n.pop(),n.pop(),n.push(0,2.469,-1.564,0,zt),n.cyl(0,0,0,1.123,6.23,Z,10,2.156,1.119,1,!0);for(let e=-3;e<=3;e++)n.cyl(0,e*.942,0,1.212,.234,P,10,2),n.cyl(0,e*.942,0,1.239,.095,e===-3?ie:ge,10,e===-3?2:11);n.pop();for(let e of[-1,1]){n.box(e*1.116,2.459,-1.518,.329,1.268,6.173,Ot,2),n.box(e*1.219,2.735,-1.397,.313,.56,6.176,ie,2.089);for(let t=0;t<6;t++)n.box(e*1.356,2.182,.843-.963*t,.216,.326,.726,Q);n.beam([e*.97,3.269,-4.372],[e*.97,3.269,1.447],.122,ee,2),n.beam([e*1.367,3.041,-4.366],[e*1.367,3.041,1.451],.091,At,.9),n.box(e*1.661,1.597,-1.434,.14,.292,6.308,Z),n.box(e*1.723,1.636,-1.434,.07,.076,6.124,ie,11),n.push(0,1.29,-4.714,0,.395),n.box(e*.78,-.307,0,1.569,1.178,.355,Z),n.box(e*.78,-.196,-.181,1.562,.291,.05,ot),n.pop()}n.box(0,3.598,-.612,1.578,.374,3.71,P);for(let e=0;e<6;e++)n.box(0,3.851,.862-e*.549,1.632,.182,.323,ee,2);return n.lathe(0,3.267,-3.63,[[0,.871],[.4,.771],[.541,.48],[1.113,.488],[1.33,.781],[1.626,.781],[1.626,0]],Q,10,2.1,1,!0),n.cyl(0,4.821,-3.63,.818,.116,ie,10,.889),n.cyl(0,4.647,-3.63,.822,.113,ge,10,11),n.cyl(0,4.916,-3.63,.58,.071,P,10),n.cyl(0,4.963,-3.63,.41,.033,16744523,10,11),O2(n),n}function kf(n,e,t){let i=[qc(0),qc(1),qc(2),B2()].map((c,h)=>{let f=c.mesh(e);return f.layers.set(4),f.name=["Observation","Coach A","Coach B","Engine"][h],n.add(f),f}),s=If(i,e),r=Ff(i,e),a=[];for(let c of[-1,1]){let h=new ci(t);h.layers.set(3),h.position.set(c*1.236,1.672,4.559),h.scale.setScalar(1.08),i[0].add(h),a.push(h)}let o=new ci(t);o.layers.set(3),o.position.set(0,2.469,-5.561),o.scale.setScalar(3.186),i[3].add(o);function l(c,h,f,u,d,m,x){let g=c;for(let p=0;p<4;p++){let T=i[p],b=p===3?5.02:4.104,v=Rn(g,b),_=Rn(v,b),M=Je(Rn(v,-b*.68)),E=Je(Rn(v,b*.68)),w=-es(E.x-M.x,E.s-M.s);T.position.set((M.x+E.x)*.5,(M.y+E.y)*.5+.014+N(h*9+p)*.009,f-(M.s+E.s)*.5),T.rotation.set(es(E.y-M.y,Math.hypot(E.s-M.s,E.x-M.x)),w,.008*N(h*3.1-p*1.5)-.146*(E.t-M.t),"YXZ"),g=Rn(_,.724)}x?.(g),s(h,u,c),r.move(h,u,c,m);for(let p of a)p.scale.setScalar(1.54+d*.17+.107*N(h*4)+Math.exp(-u*2.18)*1.12);return g}return{move:l,cars:i,cabins:r}}var oo=16721018,Gf=16734767,zf=[4464715,1516873,3283256,2307687,792363,5514567,2372439];function qt(n,e,t,i,s,r=ie){n.push(e,t,i),n.cyl(0,s*.227,0,s*.064,s*.459,Z,6,2,s*.036),n.cyl(0,s*.676,0,s*.021,s*.693,P,6,.846,s*.009),n.cyl(0,s*.441,0,s*.074,s*.038,r,6,11),n.oval(0,s*1.012,0,.13,.18,.13,r,7,4,11),n.pop()}function is(n,e,t,i,s,r,a){n.push(e,t,i,r),n.cyl(0,s*.294,0,s*.185,s*.628,Q,8),n.cyl(0,s*.391,0,s*.189,s*.059,a,8,11),n.push(0,s*.508,0,0,.823),n.lathe(0,0,0,[[0,s*.091],[s*.246,s*.727],[s*.517,s],[s*.561,s],[s*.278,s*.716],[s*.104,0]],ee,14,2.1,1,!0),n.lathe(0,0,0,[[s*.504,s*1.004],[s*.557,s*1.004]],a,14,11);for(let o=0;o<8;o++){let l=o*pe/4;n.beam([s*.93*J(l),s*.486,s*.93*N(l)],[0,s*1.047,0],s*.025,Q,.451,4),n.beam([s*J(l),s*.521,s*N(l)],[0,s*.011,0],s*.037,P,.45,4)}n.cyl(0,s*.553,0,s*.057,s*.953,Z,6),n.cyl(0,s*1.1,0,s*.123,s*.217,Q,8),n.cyl(0,s*1.221,0,s*.137,s*.062,a,8,11),n.pop(),n.pop()}function k2(n,e,t,i){if(e>=-69||e<-325)return t;let s=10-e,r=Math.abs((n-2)/s+.31),a=.157+(i*.77+3)/s;return r<a?lt(t,(15+.106*s)*.796):t}function Vf(n,e,t,i,s,r,a){n.box(0,t+.326,0,i+.362,.664,s+.467,Q);let o=a?2:4;for(let l=0;l<o;l++){let c=e(-.34,.34)*i,h=e(-.35,.35)*s,f=e(.689,2.868);n.box(c,t+f*.5,h,.232*i,f,.231*s,Z),(l===1||!a&&l%2===0)&&qt(n,c,t+f,h,e(i*.23,i*.86),l===1?r:ie)}}function Xn(n,e,t,i,s,r,a,o,l=0,c=-1,h=!1,f=null){o=k2(t,s,o,r);let u=f??[oo,ge,Gf,4431871,16761655][Mn(e(0,5))],d=zf[Mn(e(0,zf.length))],m=e()>.5?nn:Z;n.push(t,i,s,l),n.box(0,o*.5,0,r,o,a,d,e()>.66?21:20);let x=e()>.5?1:-1,g=h?1:2;for(let p=0;p<g;p++){let T=p?x:-x,b=e(.59,1.172)*o,v=a*e(-.267,.31),_=T*r*e(.374,.488);if(n.box(_,b*.5,v,r*.263,b,a*.42,p?Q:m,20),n.box(_,b,v,r*.274,.562,a*.462,Q),n.box(_+T*r*.138,b*.637,v,.218,b*.693,.518,u,11),!h){n.box(_+T*r*.145,b*.694,v+.627,.101,b*.562,.142,u,11);for(let M=0;M<3;M++){let E=b*(.72+.057*M);n.box(_,E,v,r*.296,.627,a*.47,P)}}}if(e()>.391){let p=e(.07,.24)*o;n.box(0,o+p*.5,0,r*.694,p,a*.813,Z,20),n.box(0,o+p,0,r*.699,.392,a*.827,u,11),Vf(n,e,o+p,r*.646,a*.762,u,h)}else Vf(n,e,o,r,a,u,h);for(let p of[o*.246,o*.753,o-.379])n.box(0,p,0,r+.291,.587,a+.417,P),p>o*.5&&e()>.44&&n.box(0,p+.292,0,r+.154,.191,a+.456,u,11);if(!h){n.push(0,0,a/2);for(let p of[-1,1]){let T=p*r*.467;n.box(T,o*.483,.203,.741,o*.961,.53,Q),e()<.81&&n.box(T,o*.659,.466,.181,o*.482,.108,u,11);for(let b=0;b<3;b++)n.box(T,o*.806-1.27*b,.487,r*.106,.467,.177,Xt)}if(n.box(-r*.266,o*.27,.267,r*.148,o*.511,.554,m),c>=0){let p=lt(r*.801,o*.383);n.box(0,o*.534,.337,p+1.274,p*2+1.093,.794,P),ni(n,0,o*.534,.942,p,2*p,c,u);for(let T of[-1,1])for(let b=0;b<3;b++)n.box(T*(p*.5+.386),o*.534+(b-1)*p*.671,.954,.374,p*.228,.672,ee),n.box(T*(p*.5+.387),o*.534+(b-1)*p*.671,1.294,.206,p*.179,.048,u,11)}else{let p=o*e(.479,.716);n.box(0,p,.526,r*.767,3.19,1.23,Z);for(let T=0;T<6;T++)n.box(0,p+.99-T*.371,1.179,r*.718,.212,.136,P);e()>.58&&n.box(0,p-1.286,1.217,r*.701,.289,.111,u,11)}n.pop();for(let p of[-1,1]){n.push(r*.53*p,0,.268*a,p*zt);let T=o*.617;if(n.box(0,T,0,a*.332,o*.47,.821,Z),e()>.65&&c===-1)ni(n,0,T,.632,.291*a,.641*a,e()>.5?5:3,u);else for(let b=0;b<3;b++)n.box(a*(b-1)*.08,T,.433,a*.03,o*.41,.11,b===1?P:u,11);n.pop()}}n.pop()}function kn(n,e,t,i,s=.06,r=P,a=.41,o=14){let l=c=>[_t(e[0],t[0],c),_t(e[1],t[1],c)-i*4*c*(1-c),_t(e[2],t[2],c)];for(let c=0;c<o;c++)n.beam(l(c/o),l((c+1)/o),s,r,a,4)}function Zc(n,e,t,i,s,r=!0){let a=Je(e);n.push(a.x,a.y,-e,-a.t);for(let o of[-1,1]){let l=o*t;n.box(l,i*.5-4,0,1.19,i+19,2.174,Q),n.box(l-o*.477,i*.5,1.118,.211,i+6.951,.189,ee),n.box(l,i*.5,1.107,.32,i+10,.118,s,11);for(let c=-8;c<=i+5;c+=4.23)n.box(l,c,0,1.48,.48,2.54,Z);n.beam([l,i-4.69,0],[l-o*4.78,i+.12,0],.348,Z,0,6),qt(n,l,i+5,0,4.331,ie),n.box(l,i+3.296,0,1.394,2.057,2.799,Z)}if(r){n.box(0,i,0,t*2+2.536,.699,2.597,Q),n.box(0,i+.549,0,t*2+2.661,.434,2.666,ee),n.box(0,i-.149,1.347,t*1.941,.148,.174,s,11),n.box(0,i+.638,.917,6.142,2.133,1.213,P);for(let o of[-1,1])$t(n,1.708*o,i+.637,1.541,2.116,.638,5,Te,.941,-o),n.box(o*5.57,i-.458,0,.998,.281,2.21,s,11);ce(n,0,i+.586,1.593,.937,.246,ee,2,10),ce(n,0,i+.586,1.766,.748,.189,P,0,10),wt(n,0,i+.586,1.888,.654,.127,s,11),ce(n,0,i+.586,1.892,.344,.036,ie,11)}for(let o=0;o<4;o++){let l=i+(r?4.611:1.546);kn(n,[-t,l+.246*o,-.214*o],[t,l-.229*o,.37*o],1.329+o*.664,o===2?.098:.061,P)}n.pop()}function Hf(n,e,t,i){n.push(e,0,t,i),n.box(0,2,0,5.79,6.417,5.339,Z),n.box(0,5,0,6,.466,5.396,ie);for(let s of[-1,1]){for(let r of[-1,1])n.box(s*1.109,17,r*1.109,.281,26,.281,ee);for(let r=0;r<9;r++){let a=r*2.684+5.33,o=r%2?1:-1;n.beam([s*1.109,a,o*1.109],[s*1.109,a+2.684,-o*1.109],.112,ie,.51,5),n.beam([o*1.109,a,s*1.109],[-o*1.109,a+2.684,s*1.109],.112,Z,.45,5)}}n.box(0,29,0,4.42,3.679,5.83,Q),n.box(1.976,29.658,0,.683,.866,4.321,Te,11),n.box(5.127,31,0,31.367,.529,1.173,ie),n.box(-7.27,30.087,0,5.421,2.439,2.61,ee),n.beam([-5,31,0],[.416,36.599,0],.208,Q),n.beam([.416,36.599,0],[4.311,31,0],.208,Q),kn(n,[.416,36.599,0],[20.4,31,0],.397,.09),n.oval(20.524,31.412,0,.236,.23,.236,ie,8,4,11);for(let s of[-1,1])n.beam([14.627+s,31,0],[14.627+s,16.56,0],.051,P),n.beam([14.627+s,16.56,0],[14.627+3*s,14.76,0],.073,P);n.box(14.627,13.213,0,7.691,3.256,3.321,ie);for(let s=-5;s<=5;s++)n.box(14.627+s*.66,13.213,1.642,.163,2.847,.157,Q);n.pop()}function Yc(n,e,t,i,s,r){n.push(t,0,i,s),n.box(0,1.203,0,13.471,4.121,15.867,Q),n.box(0,3.111,0,14.113,.837,16.179,Z),n.box(0,2.868,0,14.112,.293,16.214,r,11),n.box(-1,5,0,10.351,4.568,14.527,Z,21),n.box(-1,7.257,0,11.102,.461,14.917,P),n.box(-1,7.581,0,10.841,.279,14.663,ee);for(let a=0;a<3;a++)n.box(-3.163+3.162*a,5.21,7.327,2.891,2.967,.347,Q),n.box(-3.163+3.162*a,6.48,7.516,2.473,.227,.116,r,11);for(let a=0;a<7;a++)n.box(5.141,4.362,a*2.104-6.214,2.186,1.837,1.941,a%2?ie:ee),n.box(6.246,4.416,a*2.104-6.214,.049,.652,1.466,P);for(let a=-1;a<=1;a++)n.cyl(-2.131,9.214,a*3.167,1.129,3.741,Z,10),n.cyl(-2.131,10.29,a*3.167,1.181,.217,r,10,11),n.cyl(-2.131,11.067,a*3.167,1.207,.461,Q,10);qt(n,2.714,7.73,4.246,e(4,9),ie),n.pop()}function dr(n,e,t,i,s,r,a,o,l,c){let h=new ke,f=c?Te:ge;rn(h,[[-2.51,0],[-1.823,-.72],[1.854,-.72],[2.47,.186],[1.851,.361],[-2.271,.367]],4.114,8.227,Z,2.071,Q),h.box(0,.917,-.659,3.519,1.347,5.613,P),h.box(0,1.067,-.657,3.571,.339,5.659,f,11),h.box(0,1.688,-.677,3.683,.296,5.714,ie),h.box(0,.139,4.172,3.279,.161,.21,ie,11);for(let x of[-1,1])h.box(2.39*x,.358,0,.678,1.042,8.511,Z),h.box(2.39*x,.489,0,.712,.209,8.541,f,11),ce(h,2.39*x,.149,4.173,.568,.691,P,0,10),ce(h,2.39*x,.149,4.611,.436,.257,f,11,10),ce(h,2.39*x,.149,4.74,.241,.039,At,11,10),c||(h.box(x*3.346,-.133,1.921,1.472,.284,2.278,ie),h.push(3.83*x,.017,2.214,0,0,-x*.314),h.box(0,.688,0,.143,1.821,2.118,ee),h.box(0,1.629,0,.16,.174,2.158,ie,11),h.pop());if(c){qt(h,1.093,1.864,.564,2.892,ie);for(let x of[-1,1])for(let g=0;g<2;g++)h.push(x*2.28,-.509,3.617,0,0),h.tri([0,0,0],[x*(.84+g*.41),0,4.339],[x*(1.014+g*.763),0,5.026],ge,.829,[0,1,0]),h.pop()}let d=h.mesh(t);d.scale.setScalar(l),d.layers.set(c?0:2),n.add(d);let m=e(-3,3);i.push(x=>{let g=m+x*(c?.197:.312);d.position.set(s+J(g)*1.188,r+N(x*1.731+m)*(c?.116:.863),a+N(g)*(c?8.73:13.36)),d.rotation.set(.044*N(g*4),o+.195*J(g),.083*J(x*1.738+m),"YXZ")})}function*Wf(n,e,t,i,s,r,a){let o=(t/Ut%50+50)%50;if(!(o<46&&o>4)){for(let l of[-1,1]){for(let u=0;u<13;u++){let d=t+e(.3,47.8),m=e(75,192),x=e(7.571,23.341),g=e(27,98)+(u===0?37:0),p=Ce(d)+l*m,T=o<3&&p<6&&p>-71;Xn(n,e,p,-3,-d,x,x*e(.65,1.314),T?g*.471:g,e(-.521,.499),-1,!0),u%4===0&&(yield)}for(let u=0;u<3;u++){let d=t+7+u*16+e(-3.27,3.3);if(t<150&&t>=-12&&l===-1)continue;let m=e(8.514,17.347),x=e(24.45,64.77),g=Ce(d)+l*e(42,68);Xn(n,e,g,-3,-d,m,m*.917,x,-l*e(.176,.712),u===2&&o%2?l===1?1:7:-1,!1)}if(yield,o===4&&l===1||t>=0&&t<=96&&l===-1)continue;let c=t+e(12,27),h=Ce(c)+l*e(25.9,34.53)*mt(c),f=-l*e(.493,.956);if((o+(l>0?1:0))%3===1)Yc(n,e,h,-c,f,l===1?ge:ie),o%2===1&&Hf(n,h+l*16,-c-6,f+pe/4);else{let u=e(26,53);Xn(n,e,h,-3,-c,12.1,11.64,u,f,[0,3,7,2,7,1,2][(o+l+9)%7],!1,l===1?ge:oo),a(h,u*.64,-c+5,8,l===1?ge:oo,.426)}o%2===0&&dr(i,e,s,r,h+l*11,32+e(2,21),t-c,1.043*l,e(.647,1.269),!1),yield}if(t>=0&&t<=96){if(o===0&&(Yc(n,e,-33,-17,.973,ge),Xn(n,e,-51,-2,-23,16,17,56,.962,1,!1,ge),dr(i,e,s,r,-21.1,.598,-21.869,-.884,.856,!0),dr(i,e,s,r,18.485,.552,-20.1,.514,.723,!0)),o===1){Xn(n,e,-44,-3,-54,13.111,13.513,39,.666,0,!1,ie),Xn(n,e,-61,-4,-71,13.74,11.676,58,.33,-1,!1,oo),Xn(n,e,-12,-2,-64,11.073,12.571,16,.041,-1,!1,ge),Yc(n,e,-18.3,-47.2,.489,Gf),dr(i,e,s,r,1.859,.492,-62.333,-.287,.979,!0);for(let l=0;l<4;l++)kn(n,[-44,24.723+l*.537,-54],[-11.94,14.116+l*.391,-64],2.348+l*.416,.074);for(let l=0;l<3;l++)kn(n,[-44,29.384+l*.911,-54],[-54,33.216+l*.573,-22],3.726+l*.937,.084)}if(o===2){for(let l=0;l<7;l++){let c=-56+l*12,h=l<3?24+e(0,4):e(28,54);Xn(n,e,c,-3,-e(102,129),12,12,h,e(-.21,.48),l===4?2:-1,!1)}Hf(n,1.671,-98.13,.256),Xn(n,e,19.57,-4,-111,12.851,14.646,39.42,.452,1,!1,ge),dr(i,e,s,r,11,34,-20,-.76,1.571,!1)}}if((o===1||o===3||o===47||o===49)&&Zc(n,t+32,14.8,16.913,o===1?ge:oo,o!==49),o===0||o===2||o===47||o===48){let l=t+36;dr(i,e,s,r,Ce(l)+(o===0?23:-17),30.91,-36,.863,.763,!1)}}}function Jc(n,e,t,i,s,r,a=P){n.push(t,i,s,e(-pe,pe),0,e(-.179,.139));let o=a,l=r*.063,c=[[0,-.08,0],[-.024,.351,.012],[.053,.581,.004],[-.027,.792,0],[.017,1,-.051]];for(let h=0;h<4;h++){let f=u=>c[u].map(d=>d*r);n.beam(f(h),f(h+1),l*(1-h*.219),o,.36,5,l*(h===3?.021:.893-h*.219))}for(let h=0;h<5;h++){let f=h%2?1:-1,u=h*.894,d=[0,r*(.338+h*.091),0],m=[f*r*.165,r*(.43+h*.081),N(u)*r*.099],x=[m[0]*1.236,m[1]+r*e(.131,.226),m[2]*1.218],g=[m[0]*1.747,m[1]+.106*r,m[2]*.813];n.beam(d,m,l*.588,o,.34,4,l*.321),n.beam(m,x,l*.362,o,.34,4,l*.018),n.beam(m,g,l*.226,o,.34,4,l*.021)}n.pop()}function gl(n,e,t,i,s,r,a=0,o=0){if(a===0||a===4){Jc(n,e,t,i,s,r);return}if(a===1){let l=r*e(.157,.246);n.lathe(t,i,s,[[0,l*.17],[.79*r,l*.061]],P,5);for(let c=0;c<4;c++){let h=i+r*(.131+c*.192),f=l*(1-.188*c),u=r*(.452-.043*c),d=o>.38?1521239:1396803;n.lathe(t,h,s,[[0,0,P],[.043*u,f,P],[u,0,d]],d,7,.119,1,!0);let m=o>.38?12443634:5473324;n.lathe(t,h,s,[[.13*u,f*.94,d],[.242*u,f*.91,m],[.263*u,f*.807,m],[u*1.027,.019,9019324]],m,7,.076,1,!0)}}else{let l=r*e(.271,.367),c=3412775,h=st(15740001,16750738,e()),f=e(-.074,.119)*r;n.beam([t,i,s],[t+f,i+r*.489,s],l*.147,c,0,6,l*.085);for(let u=0;u<5;u++){let d=De*u/5+e(-.24,.24),m=[t+f+J(d)*l*.651,i+r*e(.536,.786),s+N(d)*l*.642];n.beam([t+f,i+r*.448,s],m,l*.081,c,0,5,l*.046),n.oval(...m,l*.674,l*.467,l*.699,Ft(h,e(.793,1.167)),8,5,.169,.452);for(let x=0;x<4;x++){let g=d+x*1.577,p=l*e(.172,.316);n.oval(m[0]+l*.539*J(g),m[1]+e(-.164,.197)*l,m[2]+l*.542*N(g),p*1.162,p*.892,p,Ft(h,e(.872,1.228)),6,4,.183,.41)}}n.oval(t+f,i+r*.83,s,l*.984,r*.169,l*.777,h,9,5,.231,.59)}}function pr(n,e,t,i,s,r,a=7974726){n.oval(t,i,s,r,.812*r,r*.86,a,7,4,0,.37),n.oval(t+r*.71,i-r*.1,s+r*.18,r*.61,r*.69,r*.66,Ft(a,.88),6,4,0,.48)}function z2(n,e){let t=e(-6);n.push(t.x,t.y,-t.s,-t.t),n.box(0,-12.6,0,3.516,21.664,2.018,Z),n.box(0,-2.234,0,4.316,1.935,2.648,ee),n.box(0,-2.571,0,4.653,.573,2.972,P),n.box(0,-8.239,0,4.236,1.649,3.039,Q),n.box(0,-11.227,0,4.78,5.247,3.823,Z),n.box(0,-8.974,0,4.981,.469,3.972,ee),n.box(0,-8.552,0,4.847,.326,3.872,P);for(let s of[-1,1]){n.box(s*1.856,-5.41,0,.487,5.702,1.263,Q),n.box(s*2.129,-5.109,0,.243,4.922,.526,ee,2.22),n.box(s*2.26,-4.868,0,.033,3.728,.198,ge,22),n.box(0,-5.419,s*1.078,1.981,5.2,.328,Q);for(let r of[-1,1])n.cyl(r*1.492,-5.827,s*1.136,.172,6.372,ie,6,.25);n.push(s*2.331,-2.562,0,s*pe*.5),$t(n,0,0,.026,2.397,.369,7,Te,.927),n.pop();for(let r=0;r<4;r++)n.box(0,-3.287-r*.982,s*1.227,2.003,.167,.139,ee)}n.pop();let i=(s,r,a,o,l,c,h,f)=>{let u=e(s),d=e(a),m=d.y-u.y+o-r,x=u.at(l,r),p=d.at(l,o).map((T,b)=>T-x[b]);n.push(...x,-Math.atan2(p[0],-p[2]),Math.atan2(m,Math.hypot(p[0],p[2]))),n.box(0,0,-Math.hypot(...p)/2,h,c,Math.hypot(...p),f),n.box(0,.5*c,-Math.hypot(...p)/2,h+.154,.144,Math.hypot(...p),Z),n.pop()};for(let s of[-1,1]){for(let a of[-1,1])i(a*5,-5.66,a*1.07,-1.12,s*1.673,.727,.537,ee),n.beam(e(a*4.71).at(s*1.442,-5.81),e(a*1.2).at(s*1.511,-1.278),.218,P,0,5),n.beam(e(a*4.96).at(s*1.939,-4.76),e(a*1.25).at(s*1.96,-.956),.107,ie,.29,5);let r=a=>e(-6+12*a).at(s*2.012,-2.27-2.266*N(pe*a));for(let a=0;a<10;a++)n.beam(r(a/10),r((a+1)/10),.079,P,.811,5);for(let a=0;a<3;a++){let o=e(-6+a*4),l=e(-2+a*4);n.beam(o.at(s*2.24,-1.451),l.at(s*2.24,-1.451),.189,Q,0,6),n.beam(o.at(s*2.284,-1.778),l.at(s*2.284,-1.778),.091,ee,2.1,6),a===1&&n.beam(o.at(s*2.371,-1.799),l.at(s*2.371,-1.799),.089,ot,11,6)}}}function V2(n,e,t){n.push(...e.at(2.36*t,-.676),-e.t),n.box(0,.164,0,.46,.41,.48,P),n.cyl(0,1.926,0,.088,3.57,Z,9,2,.072);for(let i=0;i<5;i++)n.cyl(0,1.04+i*.285,0,.095,.139,Te,9);n.box(0,3.241,0,.498,1.196,.362,P),n.oval(0,3.86,0,.25,.202,.18,P,9,4);for(let i=0;i<3;i++)n.push(0,3.665-.383*i,.211,0,pe/2),n.cyl(0,0,0,.166,.096,1123641),n.cyl(0,.063,0,.12,.04,i===0?16723985:i===2?4718502:2634817,12,i===1?.05:17+i),n.pop();n.pop()}function Xf(n,e,t){n.push(...e.at(2.419*t,-.759),-e.t),n.box(0,1.811,0,.192,3.649,.227,P),n.box(0,.607,0,.353,.976,.349,Z),n.box(0,2.794,0,.217,.812,.263,ee),n.push(-t*.271,3.877,0,0,0,t*.721),n.box(0,0,0,.351,1.312,.314,Q),n.box(-t*.177,.019,0,.072,1.003,.313,ge,22),n.box(0,.056,.184,.112,1.085,.052,ge,22),n.pop();for(let i=0;i<3;i++)n.box(0,1.336+i*.259,0,.236,.121,.275,Te,.81);n.pop()}function*qf(n,e){let t=new ke,i=$e(9593+n),s=Array.from({length:65},(c,h)=>Je(n+h*Ut/64)),r=gt(n+24);t.push(0,0,n);for(let c=0;c<4;c++)z2(t,h=>Je(n+6+c*12+h));yield;let a=(c,h,f,u,d,m=0,x=0)=>{t.strip(s.map(g=>g.at(c,h)),s.map(g=>g.at(f,u)),d,m,x?s.map(g=>[x*g.r,0,x*g.v]):[0,1,0])};a(-2.576,-.442,2.576,-.442,Z),a(-1.54,-.388,1.54,-.388,2368312);for(let c of[-1,1]){let h=c*2.46;a(h,-1.24,h,-.502,Z,0,c),a(c*2.577,-.654,c*2.577,-.333,ee,0,c),a(c*1.557,-.246,c*2.577,-.246,r.snow>.69?8955081:4544374),a(c*1.557,-.435,c*1.557,-.246,P,0,-c),a(c*2.208,-.237,c*2.354,-.237,9420236,.76),a(c*2.58,-.556,c*2.58,-.477,ge,22,c);for(let u of[.124,.453]){let d=2.439*c;a(d-.045,u,d+.045,u,u>.3?ee:Q,.651),a(d-.048*c,u-.067,d-.048*c,u,P,0,-c),a(d+.048*c,u-.067,d+.048*c,u,P,0,c)}let f=.89*c;a(f-.137,-.177,f+.137,-.177,P),a(f-.078,0,f+.078,0,12443891,.74);for(let u of[-1,1])a(f+.073*u,-.182,f+.073*u,0,ee,2,u)}for(let c=0;c<16;c++){c===0&&(yield);let h=Je(n+3*c);t.push(h.x,h.y,-h.s,-h.t);for(let f of[-1,1]){let u=2.433*f;t.box(u,.124,0,.135,.772,.131,Z),t.box(u,.481,0,.199,.167,.209,P),t.box(u,.571,0,.184,.074,.194,c%4?ee:Te,c%4?2:11),c%2===0?(t.box(f*2.418,-.682,0,.454,.968,1.911,P),t.box(f*2.624,-.667,0,.149,.732,1.646,Z),t.push(f*2.716,-.691,0,f*pe*.5),$t(t,0,.164,0,1.446,.23,5,ot,.898),t.box(0,-.157,.016,.96,.104,.047,ge,22),t.pop()):(t.box(1.906*f,-.202,0,.315,.056,1.168,P),t.box(1.906*f,-.171,0,.162,.031,.914,ge,22)),t.box(u,-.152,0,.245,.21,.25,P)}t.pop()}let o=Math.round(Ut*mt(n+24)/.79);for(let c=0;c<o;c++){c%16===0&&(yield);let h=Je(n+(c+.5)*Ut/o);t.push(h.x,h.y,-h.s,-h.t),t.box(0,-.281,0,2.84,.194,.33,Ft(5653585,i(.78,1.07)));for(let f of[-1,1])t.box(f*.907,-.174,0,.464,.046,.314,P),t.box(f*1.075,-.126,0,.074,.08,.098,ee);t.pop()}for(let c=0;c<12;c++){let h=Je(n+c*4+2);t.push(h.x,h.y,-h.s,-h.t);for(let f of[-1,1])t.box(f*2.03,-.241,0,.898,.028,.034,P);t.pop()}let l=n/Ut;return l%3===1?V2(t,Je(n+30),-1):l%2===0&&Xf(t,Je(n+33),-1),(r.bloom>.3||r.field>.61)&&Xf(t,Je(n+9),-1),t.pop(),yield,t.mesh(e)}var H2=`
  attribute vec4 flow;
  varying vec3 world,orientation;
  varying vec4 stream;
  uniform float clock;
  void main(){
    stream=flow;
    vec3 p=position;
    orientation=normal;
    float u=flow.x,v=flow.y-clock;
    float swell=sin(u*2.4+v*6.3)+.52*sin(u*4.51-v*8.4+.87*sin(3.7*u+v*4.1));
    p+=normal*swell*flow.w*(.012+.084*smoothstep(0.,.79,flow.z));
    world=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,G2=no+`
  uniform sampler2D noiseMap;
  uniform vec3 sun;
  varying vec3 orientation;
  varying vec4 stream;
  float ripple(vec2 p){return texture2D(noiseMap,p/256.).r;}
  void main(){
    if(mirror>.5&&world.y<0.)discard;
    vec3 V=cameraPosition-world;
    float d=length(V);V/=d;
    vec3 N=normalize(orientation);
    float u=stream.x, v=stream.y-clock, t=stream.z;
    float veil=smoothstep(.14,.89,t);
    float splash=smoothstep(.78,1.03,t);
    float crest=1.-smoothstep(.035,.303,abs(t-.107));
    float wash=ripple(vec2(u*1.13,v*1.58));
    float f=u+.178*wash+.069*sin(u*2.34+v*5.04)+.029*sin(v*12.6+u*4.13);
    float broad=ripple(vec2(f*1.71,v*3.57+u*.129));
    float streak=ripple(vec2(f*4.23,v*6.49));
    float fine=ripple(vec2(f*10.59,v*12.36));
    float froth=ripple(vec2(f*3.89+17.,v*14.71));
    float beads=ripple(vec2(f*6.1+11.,v*23.6+wash));
    float flecks=smoothstep(.641,.819,.446*beads+.554*froth);
    float rim=1.-abs(dot(V,N));
    float sunward=clamp(.37+.63*dot(sun,N),0.,1.);
    float light=mirror>.5?1.:shadowAt(world+N*.056);
    float backlight=.32+.68*light;
    vec3 water=mix(vec3(.045,.444,.587),vec3(.251,.811,.839),.24+.55*broad+.2*sunward);
    water+=vec3(.151,.102,.066)*(1.-veil)*crest;
    float cream=.32*broad+.265*streak+.165*fine+.119*wash+.131*froth;
    cream+=.068*veil+.121*splash+.147*splash*froth+.106*crest+.034*rim+.123*flecks;
    cream+=(1.-stream.w)*.139+.018;
    float lace=smoothstep(.525,.672,cream);
    float whitecap=smoothstep(.637,.698,cream+.097*(fine-.5));
    water=mix(water,vec3(.715,.959,1.),lace);
    water=mix(water,vec3(1.,1.,.957),whitecap);
    water+=.093*pow(max(rim,0.),3.)+.074*(fine-.4)+.213*flecks;
    water*=mix(vec3(.702,.852,.959),vec3(1.04,1.005,.971),backlight*(.43+.57*sunward));
    water=mix(water,water*vec3(1.02,.83,.819)+vec3(.087,.007,.021),weather.z);
    water*=mix(vec3(1.),vec3(.44,.665,.81),phases.y);
    // Three hard plates in the chemical falls, each keyed to the moving
    // threads of the physical sheet rather than to screen coordinates.
    vec3 acid=mix(vec3(.019,.206,.193),vec3(.347,.839,.115),smoothstep(.417,.454,cream));
    acid=mix(acid,vec3(.757,1.,.097),smoothstep(.553,.577,cream));
    acid=mix(acid,vec3(1.,1.,.639),smoothstep(.704,.717,cream));
    acid+=vec3(.143,.178,.047)*crest;
    water=mix(water,acid,ranges.y);
    water=mix(water,mix(vec3(.686,.199,.231),vec3(1.,.852,.263),smoothstep(.43,.65,cream)),ranges.w);
    vec3 c=haze(water,d);
    gl_FragColor=vec4(c+grain(),1.);
  }`,W2=`
  attribute vec2 corner;
  attribute vec4 launch;
  attribute vec3 size;
  varying vec3 world;
  varying vec2 uvp;
  varying vec3 style;
  uniform float clock;
  void main(){
    float kind=size.z,seed=launch.w;
    float life=fract(seed+clock*size.y);
    vec3 p=position;
    float radius=size.x;
    float alpha=1.;
    if(kind<.5){
      p+=launch.xyz*corner.x+vec3(-launch.z,0.,launch.x)*corner.y*radius;
    }else if(kind<1.5){
      p+=life*launch.xyz;
      radius*=.65+.86*life;
      alpha=smoothstep(0.,.21,life)*(1.-smoothstep(.25,1.,life));
    }else if(kind>2.5){
      // Beads separating from the sheet follow the same accelerated arc.
      p.xz+=life*(1.24-.24*life)*launch.xz;
      p.y-=life*life*launch.y;
      alpha=smoothstep(.073,.296,life)*(1.-smoothstep(.85,1.,life));
    }else{
      p+=life*launch.xyz;
      p.y-=life*life*launch.y;
      alpha=smoothstep(0.,.097,life)*(1.-smoothstep(.73,1.,life));
    }
    world=(modelMatrix*vec4(p,1.)).xyz;
    vec4 v=viewMatrix*vec4(world,1.);
    if(kind>.5){
      v.xy+=corner*radius*(kind>2.5?vec2(.72,.83+2.57*life):kind>1.5?vec2(.77,1.28):vec2(1.16,.97));
    }
    gl_Position=projectionMatrix*v;
    uvp=corner;
    style=vec3(kind,alpha,seed);
  }`,X2=no+`
  uniform sampler2D noiseMap;
  varying vec3 style;
  varying vec2 uvp;
  float r(vec2 p){return texture2D(noiseMap,p/256.).r;}
  void main(){
    float rad=length(uvp);
    if(rad>1.)discard;
    float d=length(cameraPosition-world);
    float seed=style.z;
    float alpha=style.y;
    vec3 white=vec3(.909,1.01,1.);
    if(style.x<.5){
      if(mirror>.5)discard;
      vec2 p=uvp*vec2(13.,6.7);
      float a=r(p+clock*.939);
      float b=r(2.35*p-clock*1.31);
      float c=r(p*.421+.232*clock);
      float ring=length(uvp*vec2(1.,1.173))+.078*(c-.5)+.039*(a-.5);
      float ripple=sin(ring*37.-clock*5.87+seed);
      float froth=1.-smoothstep(.22,.62,ring+.34*(a-.5)+.18*(b-.5));
      float band=smoothstep(.72,.99,ripple)*smoothstep(.279,.711,.64*b+.36*c);
      float wake=max(froth,band);
      white=mix(vec3(.235,.878,.89),white,.851*wake+.133*b);
      alpha=(1.-smoothstep(.565,.983,rad))*(.319+.678*wake);
    }else if(style.x<1.5){
      float vapor=r(uvp*2.68+seed+vec2(clock*.23,-clock*.42));
      float curl=r(uvp*6.32-seed+clock*.319);
      alpha*=.594*(1.-smoothstep(.01,.97,rad+.198*(vapor-.5)+.136*(curl-.5)));
      white=mix(vec3(.591,.887,.954),white,.478+.52*vapor);
    }else{
      alpha*=1.-smoothstep(.48,1.,rad);
    }
    white*=mix(vec3(1.),vec3(.489,.704,.831),phases.y);
    white*=mix(vec3(1.),vec3(.669,1.,.123),ranges.y);
    white*=mix(vec3(1.),vec3(1.,.546,.203),ranges.w);
    gl_FragColor=vec4(haze(white,d),alpha*(1.-smoothstep(102.,221.,d)));
  }`;function Yf(n){return[new it({vertexShader:H2,fragmentShader:G2,uniforms:n,side:Jt}),new it({vertexShader:W2,fragmentShader:X2,uniforms:n,side:Jt,depthWrite:!1,transparent:!0,forceSinglePass:!0})]}var ss=new F,xl=new F,vl=class{constructor(){this.data=[],this.index=[]}add(e,t,i,s){if(!this.data.length)return;let r=new Dt,a=i.reduce((h,[,f])=>h+f,0),o=new ai(new Float32Array(this.data),a),l=0;for(let[h,f]of i)r.setAttribute(h,new Fn(o,f,l)),l+=f;r.setIndex(this.index),r.computeBoundingSphere(),r.boundingSphere.radius+=s;let c=new Vt(r,t);c.layers.set(2),e.add(c)}},_l=class{constructor(e){this.flow=new vl,this.spray=new vl,this.r=$e(e*59+4871),this.drops=$e(e*431+71)}attach(e,[t,i]){this.flow.add(e,t,[["position",3],["normal",3],["flow",4]],.21),this.spray.add(e,i,[["position",3],["corner",2],["launch",4],["size",3]],14)}pour(e,t,i,s,r,a,o,l=0,c=3){let{r:h,flow:f}=this,u=h(1,118),d=r<.66,m=lt(.517,r*.197),x=d?18:28,g=d?6:r<2?10:18,p=Bn(2*a/10.6),T=de(.23,1.06,r)*.64+.36,b=h(.127,.316),v=h(-.103,.103),_=o*1.24,M=Math.hypot(_,l),E=_/M,w=-l/M;for(let y=-4;y<=x;y++){let S=y<0?y*c/(4*_):y/x,R=Qe(0,S),D=de(-.34,0,S),U=a*R*R,B=s+o*S*(1.24-.24*R),G=i-U-.11*S,z=t+l*S,j=2*a*R+.11,H=o*(1.24-.48*R),re=1/Math.hypot(j,H),ae=H*re,xe=j*re,Ne=1-.166*de(0,.46,R)+b*de(.32,1,R),me=f.data.length/10;for(let X=0;X<g;X++){let se=De*X/g,le=N(se),he=J(se),we=le*r*.5*Ne,qe=N(u+le*5.76+R*1.41)+.47*J(le*11.2-1.67*R+u),Fe=m*(1-.527*de(.08,.631,R)+.433*R*R),Ct=m*(qe*.237+v*le*3.3)*D,Mt=Fe*he+Ct+(.29*qe+.48*v*le)*R*T,nt=B+w*we+xe*Mt+D*.151*qe*T;ss.set(z+we*E,G+ae*Mt,nt).applyMatrix4(e);let L=le*(lt(.96,Fe*2/r)+.035)+.126*J(u+le*5.76)*he*T;if(xl.set(L*E,ae*he,xe*he+L*w).transformDirection(e),f.data.push(ss.x,ss.y,ss.z,xl.x,xl.y,xl.z,u+le*r*.523+he*.179,S*p+u*.253,S,T),y>-4){let St=me+X,He=me+(X+1)%g;f.index.push(St-g,He-g,St,St,He-g,He)}}}if(r>1){let y=this.drops;for(let S=0;S<r*6;S++){let R=S%2===0?1:-1,D=S%3?y(.36,.51)*R:y(-.46,.46);this.quad(e,t+D*r,i,s+.129,l+R*y(.067,.988),a,o*y(.925,1.127)+.264,y(.022,.081),y(.927,1.083)/p,3,y)}}}quad(e,t,i,s,r,a,o,l,c,h,f=this.r){let{spray:u}=this,d=f(0,52);ss.set(t,i,s).applyMatrix4(e);let m=e.elements,x=m[0]*r+m[8]*o,g=m[2]*r+m[10]*o,p=u.data.length/12;for(let T of[-1,1])for(let b of[-1,1])u.data.push(ss.x,ss.y,ss.z,T,b,x,a,g,d,l,c,h);u.index.push(p,p+1,p+2,p+2,p+1,p+3)}sprayPool(e,t,i,s,r,a=1,o=!0){let l=this.r,c=a;if(o){let h=r*.687+3.11*c;this.quad(e,t,i+.082,s,h,0,0,(4.87*c+.168*r)/h,0,0)}for(let h=0;h<r*1.5+9;h++){let f=h%2===0;this.quad(e,t+r*l(-.53,.53),i+l(-.37,.29)*c,s+l(-.59,.81)*c,l(-1.7,1.7)*c,l(.855,f?5.82:1.872)*c,l(.81,f?4.16:2.31)*c,l(1.19,f?3.44:1.83)*c,l(.34,.871)*(f?1:1.76),1)}for(let h=0;h<r*6+31;h++){let f=l(-1.87,1.87),u=l(.945,4.9)*c,d=l(1.7,8.81)*c;this.quad(e,t+r*l(-.54,.54),i+.197*c,s+l(-.39,.51)*c,N(f)*u,d,J(f)*u,l(.041,.141)*c,Bn(5.58/d),2)}}};var yl=12713792;function q2(n,e,t,i){for(let s of[-1,1]){let r=s*t*.79;n.box(r,e*.65,-.338,3.561,e*.909,5.924,Z),n.box(r,e*.681,2.532,2.993,e*.836,.876,Q),n.box(r,e*.743,3.049,.671,e*.66,.36,yl,11),n.box(r,e+2.617,-.219,4.721,4.968,6.689,ee,21),n.box(r,e+4.911,-.074,5.043,.724,7.068,P),n.box(r,e+4.784,-.074,5.126,.113,7.114,ot,11);for(let a=-1;a<=1;a++)n.box(r+a*1.467,e+2.9,3.211,1.331,1.446,.376,P),n.box(r+a*1.468,e+3.044,3.461,1.199,.496,.16,Te,11);qt(n,r,e+5.032,0,5.276,ie),n.box(r,e+1.103,3.236,4.067,.78,.412,P),$t(n,r,e+1.11,3.478,3.764,.606,6,Te,.941),n.beam([r,e+1.374,-2.77],[r+s*6,e+1.374,-2.774],.38,ee,2,8);for(let a=0;a<3;a++){let o=e*(.412+.161*a);n.box(r,o,1.102,4.163,.452,4.654,Z),n.box(r,o+.169,3.467,3.942,.269,.133,ot,.679)}n.box(s*t*.826,e*.293,-5.512,6.233,e*.62,9.842,Q);for(let a=0;a<2;a++){let o=r+s*(3.12+a*2.89),l=e*(.869-a*.129);n.cyl(o,l*.42,-3.16,1.247,l*1.21,4731204,10,2.073),n.beam([o,l,-3.191],[o,l,1.899],1.226,Z,2.155,10),ce(n,o,l,2.044,1.523,.592,Q,2,12),ce(n,o,l,2.4,1.373,.218,ee,2,12),ce(n,o,l,2.517,1.083,.112,P,.49,12),wt(n,o,l,2.591,.913,.141,yl,11,12);for(let c=-1;c<=1;c++)n.box(o+.421*c,l,2.618,.106,1.795,.15,Q)}}n.box(0,e-.496,-2.846,t*1.436,1.897,2.718,P),n.box(0,e+1.026,-3.867,t*1.649,3.16,1.126,Z),n.box(0,e+2.442,-3.16,t*1.641,.298,.314,yl,11);for(let s=-3;s<=3;s++){n.box(s*t*.181,e+1.143,-3.243,t*.16,1.982,.35,Q);for(let r=0;r<3;r++)n.box(s*t*.181,e+.67+r*.381,-3.039,t*.14,.191,.146,yl,11)}for(let s=0;s<3;s++)kn(n,[-t*.79,e+7.632+s*.571,0],[t*.79,e+7.632+s*.571,0],s*.518+1.386,.081)}var jc=[{station:1181,offset:21.8,angle:.38,top:19.8,span:9.2},{station:1222,offset:20.6,angle:.49,top:29.5,span:11.4},{station:1270,offset:24.5,angle:.32,top:26.9,span:9.6},{station:1315,offset:22.6,angle:.75,top:17.6,span:10.2}];function Kc(n,e){let t=e===1?1:0;return lt(Wt(n-48-jc[t].station),Wt(n-48-jc[t+2].station))}function Zf(n,e,t,i,s){let r=Kc(s,i),a=de(42,19,r)*de(32,19.5,t/mt(e));return _t(n,lt(n,-2.63),a)}function qn(n,e,t,i,s,r,a,o,l=!0,c=null){let h=r>4,f=h?11:8,u=st(3691626,6981760,e(.09,.953)),d=st(4485707,9616977,e(.09,.922)),m=Ft(u,.677),x=Ft(u,1.16),g=h?[[0,1.21,m],[.239,1.067,u],[.462,.937,Ft(u,.937)],[.521,.905,x],[.744,.898,u],[.892,.773,x],[.963,.694,l?3433812:x],[.995,.587,l?d:x]]:[[0,.983,m],[.459,1,u],[.844,.714,x],[.991,.472,l?d:x]],p=e(0,De),T=e(-.197,.174),b=Array.from({length:f},(_,M)=>{let E=(M+e(-.204,.204))*De/f+p;return[J(E)*e(.837,1.142),N(E)*e(.863,1.12),e(.886,1.047),e(-1,1)]}),v;for(let _=0;_<g.length;_++){let[M,E,w]=g[_],y=b.map(([S,R,D,U],B)=>{let G=lt(M,1-M),z=E+e(-.075,.091)*G*2,j=c===null?i+o*(R*z+(h?.086:.217)*(1-M)+U*G*.097):c+o*(R*(.745+.15*(1-M))-.8)+1.569*(1-M);return[t+a*(S*z+T*(1-M)+U*G*.136),s+r*(M+G*(U*.11+e(-.067,.067))-.015*Wt(U)*M),j]});if(v)for(let S=0;S<f;S++){let R=(S+1)%f,D=v[R],U=v[S],B=y[S],G=y[R],z=b[S][2],j=Ft(g[_-1][2],z),H=Ft(w,z);n.quad(D,U,B,G,j,.054,Qi(D,U,B),H)}v=y}for(let _=0;_<f;_++)n.tri(v[(_+1)%f],v[_],[t,s+r,i],Ft(g[g.length-1][2],e(.912,1.067)),.049)}function ws(n,e,t,i,s,r,a){for(let o=0;o<a;o++){let l=(o?1:-1)*e(.12,.68)*r;gl(n,e,t+l,i-.41,s+e(-.376,.377)*r,e(2.61,5.46)*(o?.859:1.126),1)}for(let o=0;o<4;o++){let l=e(.185,.46)*r;pr(n,e,t+e(-.725,.725)*r,i+e(-.35,.08),s+e(-.478,.731)*r,l,o%2?6527029:3569748)}}function $c(n,e,t,i,s,r){let a=st(2453588,9550148,e(.26,.778));for(let o=0;o<6;o++){let l=t+r*e(-1,1),c=s+e(-.287,.347),h=e(.713,3.716),f=e(-.357,.493),u=e(.04,.497);n.beam([l,i,c],[l+f,i-h,c+u],.033,3562290,0,4,.011);for(let d=0;d<7;d++){let m=d/7,x=d%2===1?-1:1,g=(1-m*.723)*.33,p=l+m*f,T=i-m*h,b=c+m*u;n.tri([p,T,b],[p+x*g,T-.167,b+.174],[p+x*g*.51,T-.481,b+.069],Ft(a,e(.69,1.229)),.231,[x*.467,.367,.812])}}}function Ml(n,e,t,i,s,r,a){let o=st(4809591,5535347,e(.11,.869)),l=st(4817740,8890935,e()),c=Ft(o,1.239),h=t<0?-1:1;n.push(t,i,s,e(-.1,.12),0,e(-.231,.176));let f=[[-1,-.973,.857,o],[-.433,-.273,1.418,c],[-.123,0,1.471,o],[-.054,-.043,1.42,3831630],[0,-.113,1.383,l]],u,d=[.02,-.127,.147,.019,-.041,.156,-.057,.246];for(let[m,x,g,p]of f){let T=d.map((b,v)=>{let _=v*De/8,M=N(_);return[h*r*(.585+.721*Wt(m))+r*(M+(M*h<0?-.231*M:0))*g,a*(m+b*.242),r*(x+J(_)*(.988+b)+b*m)]});if(u)for(let b=0;b<8;b++){let v=(b+1)%8;n.quad(u[b],u[v],T[v],T[b],u.col,.086,Qi(u[b],u[v],T[v]),p)}T.col=p,u=T}for(let m=0;m<8;m++)n.tri(u[m],u[(m+1)%8],[h*r*.557,.072,-.11],l,.073);for(let m=0;m<4;m++){let x=r*e(.139,.389);n.oval(h*e(.07,1.317)*r,0,e(-.05,.519)*r,x,.856*x,x*.87,m===2?4164449:l,7,4,.119,.431)}$c(n,e,h*r*.532,-.08,r*.977,r*.842);for(let m=0;m<14;m++){let x=h*e(-.291,1.338)*r,g=e(.083,.223)*r,p=e(.421,.811)*r;n.tri([x-.233,0,p],[x+.221,0,p],[x+e(-.41,.53),g+.194,p+.081],m%2===0?11322691:6073412,.141,[0,.862,.51]),m%3===0&&n.oval(x,g+.086,p+.062,.102,.118,.11,m%2?16763444:16746102,5,3,.67)}n.pop()}function Y2(n,e,t,i,s,r){let a=$e(e);for(let o of[-1,1]){let l=o===r,c=o*(s*.47+.494);Ml(n,a,c,i+a(.293,1.26),-.718,a(1.526,2.212),a(4.469,6.297));let h=a(.715,.849)*i;if(Ml(n,a,c*a(1.269,1.606),h,l?.131:1.377,a(1.824,2.918),a(5.178,7.24)),t!==2&&!(t===1&&o===-1)&&t!==3){let f=a(.242,.523)*i;Ml(n,a,c*1.321,f,l?1.399:2.111,a(1.564,2.458),a(3.158,6.013))}for(let f=0;f<4;f++){let u=o*(s*.611+f*1.689),d=a(.352,1.176),m=(t===2?9.73:7.137)-f*a(.052,.857);qn(n,a,u,m,-.618,d+.657,a(.969,1.944),a(1.133,1.961),f>0),f>0&&pr(n,a,u,d,m,a(.444,1.197),f===1?5608784:7907388)}}t===1&&Ml(n,a,-3.118,i*.659+.547,.891,1.135,3.71)}function*Jf(n,e,t,i){let s=(e/Ut%50+50)%50-24,r=jc[s],a=e+r.station%48,o=$e(e*971+371),l=r.top+o(-.75,.84),c=r.span,h=r.angle-Math.atan(al(a))*t,f=Ce(a)+r.offset*mt(a)*t;n.push(f,0,-a,t*(h-pe*.5)),qn(n,o,0,-9.78,-2,l+1.73,c*1.549,11.41,!1,0),qn(n,o,t*2,-15.4,-2,l+5.6,c*1.77,10.267),ws(n,o,1,l+3.6,-12.8,4.887,3);for(let m of[-1,1]){let x=m*t,g=l+o(1.11,5.86),p=m*c*.897,T=x>0?-5.561:-4.168;qn(n,o,p,T,-2.7,g+2.7,5.899,7.652),ws(n,o,p,g,T+.624,3.66,3);let b=l*o(.671,.881);qn(n,o,p*1.67,-8.75,-2,b+2,8.48,8.911),ws(n,o,p*1.67,b,-8.31,3.723,2),yield;let v=l*o(.393,.693)*(x>0?.783:1),_=m*c*o(.798,.926),M=x>0?-.392:.815;qn(n,o,_,M,-1.9,v+1.9,4.879,4.813),ws(n,o,_,v,M+.597,2.97,2),$c(n,o,_,v-.524,M+3.476,1.279);for(let E=0;E<6;E++){let w=m*(c*.672+E*1.423+o(-.466,.614)),y=o(1.439,5.883)*(E===2||E===4?1.51:.747),S=o(1.694,3.179)-E*(x===1?.42:.613);qn(n,o,w,S,-1.6,1.6+y,o(2.173,4.313),o(2.13,4.49),E!==0),E%2===1&&ws(n,o,w,y,S,1.733,E===1?0:1)}for(let E=0;E<12;E++){let w=o(.329,1.647);qn(n,o,m*o(c*.514,c*.915),o(5.58,8.91),-.84,.83+w*o(.275,1),w*1.31,w,!1)}yield}Y2(n,e+9135,s,l,c,t),(s===0||s===2||s===3)&&q2(n,l,c,s),yield;let u=n.m;function d(m,x,g,p,T,b,v,_=5){let M=x-T;if(i.pour(u,m,x,g,p,M+.24,b,v,_),!(p<1.33))for(let E of[-1,1])i.pour(u,m+E*.49*p,x-.016,g+o(-.17,.141),o(.18,.418),M+.25,b*o(.756,.913),v+E*o(.236,.627),_*.68)}if(s===0)d(-1.77,l,0,4.91,0,8.882,-.976),d(2.38,l-.094,.037,2.96,0,7.109,.43),d(4.165,l-.227,.24,.437,0,6.294,1.179),i.sprayPool(u,-.646,0,8.218,10.7,1.14);else if(s===1){d(.31,l,.103,6.891,0,9.687,-.492),d(4.253,l-.056,-.319,2.573,0,8.243,.448),d(5.47,l-.159,-.14,.287,0,7.639,.91),i.sprayPool(u,.52,0,9.128,10.119,1.226),yield;let m=l*.659;qn(n,o,-5.427,-2.27,-1,m+.81,3.826,6.821,!0,2.11),ws(n,o,-6.723,m,-.02,1.454,0),d(-4.459,m,2.023,2.114,0,5.03,-.627),d(-5.881,m-.067,1.924,.534,0,3.94,-.176),i.sprayPool(u,-5.037,0,7.053,3.023,.863)}else if(s===2){let m=l*.396;qn(n,o,0,.528,-1.6,m+1.389,8.98,7.34,!1,6.473);for(let x of[-1,1])qn(n,o,x*5.927,2.471,-.971,m+1.671,3.501,4.351),ws(n,o,x*5.776,m+.712,3.741,2.09,1),$c(n,o,x*5.59,m+.39,6.032,.941);d(-.784,l,.137,5.03,m,4.57,.886),d(2.827,l-.146,-.377,1.496,m,4.891,-.12),i.sprayPool(u,.25,m,4.378,7.87,.826,!1),yield,qn(n,o,.607,6.55,m-3.38,4.451,1.258,1.613),pr(n,o,.591,m+.918,6.485,.678,7647031),d(-1.848,m,6.236,4.023,0,5.538,-1.137,4.453),d(2.18,m-.056,6.387,2.638,0,4.186,.933,4.61),d(3.811,m-.1,6.094,.44,0,3.399,1.234,4.181),i.sprayPool(u,-.49,0,11.291,10.22,1.157)}else d(1.531,l,.129,5.907,0,8.96,1.487),d(-2.724,l-.08,-.015,2.261,0,7.178,-.575),d(-4.634,l-.146,-.32,.762,0,5.978,-1.325),i.sprayPool(u,.104,0,8.186,10.478,1.083);n.pop(),yield}var Cs=2364207,Qc=9312059,ao=3740969,Z2=16756566,Ni=16721281,jf=2;function J2(n,e,t,i,s,r){n.push(e,t,i,r),n.box(0,.32,0,10.744,3.641,10.744,Cs);for(let o=0;o<s;o++){let l=4.58-o*.432,c=o*4.9+1.621;n.box(0,c+2,0,l*1.589,4.496,l*1.589,Qc);for(let h=0;h<4;h++){n.push(0,c,0,h*pe/2);for(let f=-2;f<=2;f++)n.box(f*l*.281,2.076,l*.803,l*.216,2.243,.152,o%2?16738356:Z2,10),n.box(f*l*.281,2.076,l*.825,.08,2.3,.123,ao);if(n.box(0,1.003,l,l*2.07,.232,.201,ie),n.box(0,1.081,l+.105,l*1.998,.069,.102,o%2?ge:Ni,11),n.box(0,2.601,l*.836,l*1.418,.094,.196,P),o===1)for(let f=-3;f<=3;f++)n.box(f*l*.243,1.681,l*.892,.769,.813,.334,ao);for(let f=-3;f<=3;f++)n.beam([l*f/3,.161,l],[l*f/3,1.132,l],.055,ao);n.pop()}n.push(0,c,0,pe/4),n.cyl(0,.067,0,1.46*l,.231,ao,4,0,1.533*l,1,!0),n.lathe(0,0,0,[[3.77,l*1.841],[4.079,l*1.987],[4.384,1.45*l],[5.482,l*.788]],Cs,4,.117,1,!0),n.cyl(0,4,0,l*1.986,.163,Ni,4,11,1.99*l,1,!0),n.pop();for(let h=0;h<4;h++)n.push(0,c,0,h*pe/2),n.oval(l*1.154,3.288,l*1.146,.347,.493,.347,16719673,8,6,11),n.beam([l*1.195,4,l*1.195],[1.479*l,4.826,1.479*l],.113,Te,jf,5,.041),n.pop()}let a=1.62+s*4.9;n.push(0,a,0,pe/4),n.cyl(0,1.514,0,4.984,3.476,Cs,4,0,.189,1,!0),qt(n,0,2.6,0,7.176,ie),is(n,1.987,1.167,1.713,1.411,-.972,Ni);for(let o=0;o<4;o++)n.oval(0,3.51+o*.443,0,.511-.071*o,.145,.507-.071*o,Te,10,4,.47);n.pop(),n.pop()}function j2(n,e){n.push(e.x,e.y,-e.s,-e.t);for(let t of[-1,1]){n.cyl(10.53*t,6,0,.614,18.512,ie,12,.27,.482),n.box(10.53*t,7.902,.567,.169,8.781,.113,Ni,11),n.box(11.214*t,8.342,.087,.114,11.414,.131,Q),n.box(12.721*t,8.488,0,3.219,.314,.469,Q),ni(n,13.625*t,8.366,.319,3.622,7.664,t>0?2:5,Ni),n.cyl(10.53*t,1,0,.796,5.448,Cs,10);for(let i of[3.67,12.63,14.21])n.cyl(10.53*t,i,0,.732,.224,Te,10,11);n.beam([t*10.53,8.71,0],[t*6.907,11.956,0],.368,Qc);for(let i=0;i<4;i++){let s=(6.7+i*1.41)*t,r=11.2-.54*N(i);n.beam([s,12.31,0],[s,r,0],.036,ao),n.oval(s,r-.35,0,.397,.609,.397,16729632,12,7,11),n.cyl(s,r-1.026,0,.155,.318,Te,8,.84)}}n.box(0,12.217,0,25.18,.6,.754,ie),n.box(0,14.769,0,26.728,1.032,1.228,ie),n.box(0,15.523,0,28.478,.601,1.811,Cs),n.box(0,13.347,.146,1.521,2.639,1.005,Te,jf),n.box(0,13.347,.674,1.225,2.312,.135,Cs);for(let t of[-1,1])n.box(6.969*t,14.766,.677,11.244,.519,.257,P),n.box(6.946*t,14.712,.811,10.917,.167,.051,Ni,11),qt(n,11.976*t,15.722,0,4.039,ie),kn(n,[-11.976,17.419,0],[11.976,17.419,t],1.394+t*.214,.069),n.box(6.461*t,12.197,.398,10.956,.112,.105,ge,11);ce(n,0,13.338,.816,.511,.142,P,1),wt(n,0,13.338,.903,.485,.114,Te,11,16),ce(n,0,13.338,.938,.183,.209,ie,11),n.pop()}function $2(n,e,t,i){for(let s=0;s<18;s++){let r=t+e(0,Ut),a=Ce(r)+(s%2?1:-1)*e(8,53),o=tn(r)+e(5.5,36),l=e(.246,.837),c=l*2.612;n.push(a,o,-r,e(-.735,.59),0,e(-.119,.125)),n.lathe(0,0,0,[[0,l*.691,16756774],[c*.142,l,16768860],[c*.809,l,16720212],[c,l*.687,10946098],[c,0,16675109]],Te,8,13);for(let h of[.128,.838])n.lathe(0,0,0,[[h*c,l*1.024],[(h+.046)*c,l*1.024]],2626862,8,13);n.oval(0,.173*c,0,l*.419,l*.617,l*.419,16773529,7,4,13),n.pop(),i(a,o+c*.43,-r,l*4.685,16726609,-.647)}}function K2(n,e,t,i,s,r,a){n.push(t,i,s,-r*1.103),n.box(0,-1.168,0,18.711,6.991,7.34,Q),n.box(0,2.172,0,18.778,.474,7.542,ee);for(let o=-1;o<=1;o++){let l=e(8,13.7),c=o===-1?ge:o===0?Ni:Te;n.push(o*6.036,2.438,0),n.box(0,l/2,0,5.908,l,6.021,o===-1?Cs:Qc,21),n.box(0,l+.12,0,6.173,.489,6.377,P),n.box(0,l-.439,3.049,5.792,.223,.211,c,11),n.box(1.369,l+.511,0,2.334,.92,2.511,Z),o!==0?qt(n,1.411,l+.989,0,e(2.17,6.79),ie):is(n,0,l+.343,0,1.259,.678,ge),n.box(0,1.936,3.056,5.498,3.613,.419,P),n.box(0,1.96,3.298,5.161,2.999,.196,16746027,10);for(let h=-3;h<=3;h++)n.box(h*.714,2.308,3.444,.135,2.561,.196,Q);n.box(0,.628,3.657,5.496,1.279,.573,Ot),n.box(0,1.259,3.821,5.727,.181,.736,P),n.box(0,.366,4.013,5.26,.119,.184,c,10),n.push(0,3.885,3.828,0,.331);for(let h=-4;h<=4;h++){let f=h%2?P:o===-1?1141382:Ot;n.box(h*.648,0,0,.651,.139,2.212,f),n.box(h*.648,-.247,1.124,.63,.49,.092,f),n.box(h*.648,-.432,1.197,.593,.087,.071,c,11)}n.pop();for(let h of[-1,1])n.box(h*2.821,2.174,4.735,.161,4.508,.147,Q),n.oval(h*2.146,2.688,4.316,.399,.638,.399,ie,8,5,11),n.cyl(h*2.146,2.161,4.316,.268,.165,Q,8);if(!o)n.push(0,10.921,5.501,r*.613),n.box(0,-2.566,-.613,1.638,11.117,.881,P),ni(n,0,0,0,5.213,10.397,a,c),n.pop();else{n.box(0,5.405,3.417,5.751,1.176,.798,P),n.box(0,5.413,3.857,5.524,.872,.114,c,11);for(let h=0;h<9;h++)n.box(-2.164+h*.534,5.436,3.949,e(.115,.39),.506,.103,P)}n.pop()}for(let o=0;o<3;o++)kn(n,[-8.844,11.551,4.28],[8.821,15,4.996],2.732+o*.369,.048);n.pop()}function*$f(n,e,t,i){let s=$e(t*18391+4732);if($2(n,s,e,i),(t===29||t===32)&&j2(n,Je(e+22)),t===28||t===30||t===31||t===33){let r=Je(e+23);J2(n,r.x+(t%2===0?-21:25),r.y-2.15,-r.s,t===30?5:3,s(-.574,.519))}yield;for(let r of[-1,1]){let a=t===30?1:t===31?-1:t%2?1:-1;if(t>=29&&t<33&&r===a){let h=e+(t===29?37:20),f=Ce(h)+r*19.44*mt(h);K2(n,s,f,tn(h)-2.343,-h,r,t%2?2:5),i(f-r*6,tn(h)+10.4,-h+4,5.82,Ni,.572)}if(t===30&&r<0)continue;let o=e+s(11,29),l=Ce(o)+r*s(38,56),c=s(24,42);Xn(n,s,l,0,-o,11.51,12.972,c,-r*.531,r>0?7:1,!1,r>0?Ni:Te);for(let h=0;h<4;h++){let f=e+s(0,Ut),u=s(70,121);Xn(n,s,Ce(f)+r*u,-1,-f,s(10,19),s(12,23),s(24,57),s(-.517,.528),-1,!0,ie)}yield}}var lo=4784059,co=16724889,bl=4396112,Sl=2431298;function eh(n,e,t,i,s,r,a){n.push(t,i,s,0,0,e(-.158,.159)),n.cyl(0,-r*.179,0,r*.124,r*.44,bl,6),n.lathe(0,0,0,[[0,.041,P],[r*.284,r*.469,a],[r*.694,r*.474,a],[r*1.166,r*.106,16776382],[r*1.292,0,a]],a,8,10,.73,!0);for(let o=0;o<5;o++){let l=o*De/5;n.beam([0,-r*.116,0],[r*.508*J(l),r*.351,r*.413*N(l)],r*.087,P,0,5,r*.071),n.beam([r*.508*J(l),r*.351,r*.413*N(l)],[r*.566*J(l),r*.897,r*.416*N(l)],r*.071,P,0,5,.012)}n.pop()}function Qf(n,e,t,i,s,r,a){let o=[t,i,s];for(let l=0;l<6;l++){let c=(l+1)/6,h=[t+.251*N(c*9.78+t),i-c*r,s+.237*J(c*8.61+i)];if(n.beam(o,h,.058+.141*(1-c),P,0,4),l%2===1){let f=l===3?1:-1;n.tri(o,[h[0]+f*.616,h[1]+.061,h[2]+.276],[h[0]+f*.727,h[1]-.637,h[2]+.451],bl)}o=h}n.oval(...o,.179,.317,.187,a,7,4,11)}function Q2(n,e,t,i,s,r){n.push(t,i,s,e(-pe,pe));let a=o=>[r*.079*N(o*7.413),o*r,r*.067*N(o*10.18)];for(let o=0;o<9;o++){let l=o/9,c=a(l),h=a(l+1/9),f=r*(.127-.117*l);n.beam(c,h,f,Sl,.087,8,f*.867);for(let u=0;u<3;u++){let d=u*De/3+l*4.361;n.beam([c[0]+f*J(d),c[1],c[2]+f*N(d)],[h[0]+f*.882*J(d+.48),h[1],h[2]+f*.882*N(d+.48)],f*.236,P,.047,5,f*.191)}}for(let o=0;o<7;o++){let l=.371+o*.08,c=a(l),h=r*e(.138,.298);n.push(...c,o*2.398);let f=[[0,0,0],[h*.626,h*.361,.097*h],[h,h*.433,.21*h],[h*1.437,h*.798,.129*h],[h*1.519,h*1.261,0]];for(let d=0;d<4;d++){let m=d===3?.067:h*(.102-d*.023);n.beam(f[d],f[d+1],h*(.136-d*.033),Sl,.117,6,m),d===2&&n.beam(f[d],[h*1.42,h*.43,-h*.12],h*.047,P,0,5,.021)}let u=o%2?lo:co;for(let d=0;d<3;d++){let m=e(.451,.992);Qf(n,e,m*h,h*(.391+(m-.79)*.246),m*h*.19,e(.36,.981)*h,u)}eh(n,e,...f[3],h*.271,u),n.pop()}n.pop()}function ex(n,e,t,i,s,r,a){n.push(t,i,s,r,.084,e(-.211,.147)),n.box(0,6,0,7.381,17,5.146,Z),n.box(0,13.17,0,8.671,3.367,6.188,Sl);for(let o=0;o<5;o++)n.box(0,12.041+o*.511,3.098,7.318,.274,.241,P),o%2&&n.box(0,12.041+o*.511,3.239,6.862,.106,.171,a,11);for(let o of[-1,1])n.box(o*3.176,4.831,2.543,1.552,14.161,1.041,P),n.box(o*3.176,6.482,3.07,.253,6.526,.081,a,11),n.cyl(o*3.797,13.414,-1.32,.356,5.094,Q,6),qt(n,o*3.797,15.891,-1.32,e(4.417,8.813)),n.push(o*3.98,9.266,0,o*zt),$t(n,0,-.47,.038,3.642,1.176,6,Te,.81),n.pop();n.box(0,6.337,2.63,5.429,10.024,.448,P),ce(n,0,7.572,2.919,2.041,.333,Q,.51),wt(n,0,7.572,3.12,1.871,.169,a,11);for(let o=0;o<3;o++)n.push(0,7.572,3.152,0,0,De*o/3),wt(n,0,0,0,1.472,1.016,Te,.958,10,-.602,.602),n.pop();ce(n,0,7.572,3.173,.269,.061,a,11,10);for(let o=0;o<12;o++){let l=e(-3.869,4.204);Qf(n,e,l,14.829,3.31,e(2.932,7.842),o%2?co:lo),o%3===0&&eh(n,e,l,14.639,1.864,e(1.2,3.726),o%2?lo:co)}for(let o=0;o<6;o++){let l=e(-3.971,3.729);mn(n,[l,4.291,2.977],[l*1.287,7.061,5.386],[l*1.634,12.692,2.961],e(.114,.323),bl,.37)}n.pop()}function*ed(n,e,t,i){if(!(t<14||t>18))for(let s of[-1,1]){for(let r=0;r<3;r++){let a=e+r*16+i(1,14);Q2(n,i,Ce(a)+i(31.683,64.119)*s*mt(a),6,-a,i(22,42.77)),yield}if(t!==18){if(t%2===1==(s===1)){let r=e+33;ex(n,i,Ce(r)+s*21.118*mt(r),5.816,-r,-s*.733,s<0?lo:co);let a=e+11;kn(n,[Ce(a)+s*31.677,20.331,-a],[Ce(r)+s*21.118*mt(r),19.414,-r],4.589,.178,bl)}for(let r=0;r<6;r++){let a=e+8*r,o=Je(a),l=s*i(6.4,9.5),c=o.at(l,-3.324);n.push(...c),n.lathe(0,0,0,[[-4,1.13],[.216,.779],[.916,.411],[1.113,.016]],Sl,6,0,1.14,!0);for(let h=0;h<3;h++)eh(n,i,.426*(h-1),.524,.357*N(h),i(.62,1.748),h===1?lo:co);n.pop()}}}}var mr=11388891,Rs=2569560,td=16732727;function Kf(n,e,t,i,s,r,a){n.push(t,i,s,r),n.box(0,2.34,0,10.431,10.169,9.261,Rs,21),n.box(0,5.419,0,10.761,2.781,9.778,Q),n.box(0,6.24,0,10.84,.231,9.894,td,11),n.box(0,7.147,0,10.964,.667,9.919,Z),n.box(0,7.529,0,11.21,.359,10.128,mr);for(let o=-2;o<=2;o++)n.box(o*1.936,4.862,4.931,1.694,1.197,.134,ee),n.box(o*1.936,4.921,5.064,1.441,.761,.13,Te,11),n.box(o*1.936,4.487,5.15,1.522,.162,.331,mr),n.box(o*1.936,5.398,5.163,.109,1.341,.117,Rs),n.box(o*1.936,1.841,4.741,1.189,3.09,.246,Z);for(let o of[-1,1])n.box(o*4.94,2.079,5.131,.761,10.941,.896,Q),n.box(o*4.94,2.374,5.624,.227,8.804,.115,ie),qt(n,o*4.836,7.698,3.719,4.416,ie);if(a)is(n,0,7.703,0,6.783,.091,ge),n.push(-5.71,7.064,.019,-zt),ni(n,0,1.118,0,3.8,7.61,6,ge),n.pop();else{n.cyl(0,8.19,0,4.136,1.172,ee,14),n.cyl(0,8.488,0,4.234,.159,ge,14,11);let o=(l,c)=>[4.098*J(l*pe/9)*J(c*De/12+l*pe/12),8.79+4.154*N(l*pe/9),4.098*J(l*pe/9)*N(c*De/12+l*pe/12)];for(let l=0;l<12;l++)for(let c=0;c<4;c++){let h=o(c,l),f=o(c+1,l),u=o(c,l+1),d=o(c+1,l+1);n.tri(h,f,u,Ft(mr,e(.48,.89)),.066),n.tri(f,d,u,Ft(mr,e(.74,1.009)),.163),n.beam(h,f,.039,Rs,.131,4),n.beam(u,f,.046,Rs,.141,4)}qt(n,0,12.79,0,6.819,ie)}n.pop()}function tx(n,e,t,i,s,r){n.push(t,i,s),n.cyl(0,.236*r,0,1.061,r*.601,Rs,7);let a=(o,l)=>[o*(.41+2.412*(1-l)),r*(l-.014),0];for(let o of[-1,1]){n.beam(a(o,0),a(o,1),.219,Z,.217,6,.116);for(let l=0;l<9;l++)n.beam(a(o,l/9),a(-o,(l+1)/9),.076,l%3?Z:ie,.194,4),l%3===1&&n.box(0,(l/9-.011)*r,0,5.91-l*.476,.461,2.069,ee)}for(let o of[-1,1])n.box(o*.799,r*.623,.45,.136,r*.457,.211,ge,11),n.push(o*1.534,r*.774,0,o*1.2),ce(n,0,0,.867,1.293,1.431,Rs,2,10),ce(n,0,0,1.651,1.237,.263,mr,2,10),wt(n,0,0,1.806,.826,.109,ie,11,14),n.pop();qt(n,0,r-.418,0,4.246),n.box(0,r-.39,0,1.811,.39,1.712,td,11),n.pop()}function*nd(n,e,t,i){if(!(t<18||t>23))for(let s of[-1,1]){let r=e+23,a=t%2===1?-1:1;if(t!==18&&t!==23&&a===s){let c=mt(r)*s*22.51;Kf(n,i,Ce(r)+c,tn(r)-.51,-r,-s*.694,t%3!==1||t===20);let h=r+14;Kf(n,i,Ce(h)+s*mt(h)*27.144,tn(h)+.016,-h,-s*.527,!1)}yield;let o=e+i(6,36),l=i(34,56)*s;tx(n,i,Ce(o)+l,9.92,-o,i(19.616,33.115));for(let c=0;c<11;c++){let h=e+i(0,48),f=Ce(h)+s*i(47,86),u=i(6.551,12.628),d=i(9.423,29.189),m=i(1.783,4.483);n.push(f,u,-h,i(-pe,pe),i(-.11,.087),i(-.31,.38)),n.lathe(0,0,0,[[0,m*1.12,Rs],[d*.672,m,5539759],[d,.061,14744319]],mr,5,.123,1,!0),n.pop()}yield}}function nx(n,e){n.push(e*6.974,-.239,.164),n.box(-1.317*e,.208,-1.417,3.519,1.132,2.632,Z),n.cyl(0,0,0,2.031,2.079,ee,12,2.057,2.192,1.629,!0),n.cyl(0,.517,0,2.229,.426,P,12,0,2.31,1.632),n.cyl(0,.861,0,2.266,.248,ie,12,.843,2.213,1.627),n.cyl(0,1.171,0,1.919,.486,Q,12,2,1.881,1.632),n.cyl(0,-1.243,0,1.871,.557,P,12,2,2.06,1.53),n.cyl(0,-1.58,0,1.674,.138,ge,12,11,1.669,1.54),n.cyl(0,-1.677,0,1.193,.104,nn,12,2,1.191,1.54);for(let t=-1;t<=1;t++)n.box(t*.577,-.019,3.43,.211,.687,.348,At,11);n.pop()}function id(n,e,t,i,s=!1){let r=new ke,a=new ln;n.add(a),r.oval(0,0,-1.81,5.201,4.337,7.464,Z,14,9,.091),rn(r,[[-4.972,-.82],[-2.748,-3.381],[2.748,-3.381],[4.972,-.82],[4.496,2.048],[2.468,3.602],[-2.468,3.602],[-4.496,2.048]],3.257,4.685,Z,2,Q),yt(r,0,.211,3.449,9.4,3.816,.973,P,.63),ce(r,0,.08,3.74,2.96,.68,Q,2,16),ce(r,0,.08,4.17,2.756,.586,ee,2,16),ce(r,0,.08,4.586,2.413,.457,P,.566,16),wt(r,0,.08,4.866,2.173,.164,ie,11,36),ce(r,0,.08,4.993,1.631,.373,5837092,.439,16),ce(r,0,.08,5.213,1.141,.37,ie,11,16),ce(r,0,.08,5.448,.714,.269,16756541,11,16),r.box(0,.111,5.668,4.623,.124,.126,At,11);for(let d of[-1,1])nx(r,d),r.box(d*3.711,-.017,3.578,1.851,.317,.151,ie,11),r.box(d*2.476,3.817,-1.942,1.662,1.126,4.813,ee,2),r.box(d*2.456,4.323,-2.41,1.686,.189,3.94,P),r.beam([d*2.66,4.42,-2.13],[d*3.381,7.831,-3.417],.124,Q,0,5,.038),r.oval(d*3.381,7.831,-3.417,.168,.187,.177,ie,8,4,11),r.push(0,0,-6.331,0,0,d*.517),r.box(d*3.576,.879,0,.493,4.123,4.423,Z),r.box(d*3.576,3.187,0,.518,.529,4.433,ot,11),r.pop(),mn(r,[d*5.91,-1.108,0],[d*4.612,-4.138,-2.717],[0,-1.163,-4.167],.221,P);r.box(0,-3.616,0,4.151,.941,5.011,Q),r.cyl(0,-4.101,.428,1.829,.574,ee,12,2),r.cyl(0,-4.429,.428,1.452,.236,s?ge:Te,12,11);let l=r.mesh(e);l.layers.set(2),a.add(l);let c=new Vt(new zr(1.127,6.723,31,24,1,!0),new it({transparent:!0,depthWrite:!1,side:Kn,blending:Kt,vertexShader:`varying float h;
      varying vec3 n,v;
      void main(){
        h=uv.y;n=normalMatrix*normal;
        vec4 p=modelViewMatrix*vec4(position,1.);
        v=-p.xyz;gl_Position=projectionMatrix*p;
      }`,fragmentShader:`varying float h;
      varying vec3 n,v;
      void main(){
        float f=abs(dot(normalize(v),normalize(n)));
        gl_FragColor=vec4(vec3(1.,.775,.371),smoothstep(.0,.84,h)*(.08+.34*h)*f);
      }`}));c.userData.ownMaterial=!0,c.layers.set(3),c.position.y=-15.5;let h=new ln;a.add(h),h.position.set(0,-4.556,.427),h.add(c);let f=Je(t+25),u=s?41.6:36.031;a.scale.setScalar(s?.689:1.116),i.push(d=>{a.position.set(f.x+19.6*N(d*.139+1.137),u+2.183*J(d*.594),-28+6.496*J(d*.187)),a.rotation.set(.071+.095*J(d*.671),-.573+.33*N(d*.417),.093*N(d*.894),"YXZ"),h.rotation.z=.42*N(d*.746),h.rotation.x=.26*J(d*.291)+.078})}var Fi=9188648,Oi=6965574,sd=16166499,ho=13668965,Pn=3151913,od=16732953,ix=16761165;function rd(n,e,t,i,s,r,a=!1,o){let l=Ce(e)+t*(t>0?29.172:a?31.2:28.3)*mt(e);n.push(l,i,-e,s,.081,r),n.m.scale({x:1.236,y:1.236,z:1.236}),n.lathe(0,-9,0,[[0,11.38,Pn],[5.23,10.21,Fi],[7.1,7.74,Oi],[8.4,5.61,Pn],[8.55,0,Pn]],Fi,11,0,.825,!0);let c=$e(889);for(let f=0;f<18;f++){let u=f*De/18,d=c(5.437,8.811),m=c(.467,1.612);n.push(J(u)*d,-1.367-c(.1,1.427),N(u)*d*.774,c(-.6,.6),c(-.53,.64),c(-.62,.34)),n.box(0,0,0,2*m,1.648*m,1.492*m,f%3?Oi:Fi),n.pop()}n.oval(0,6.132,-2.811,7.377,7.113,6.431,Oi,16,11,.023,.686),n.cyl(0,-.639,0,4.361,6.429,Pn,10),rn(n,[[-5.341,-2.12],[5.341,-2.12],[7.136,5.92],[5.116,10.718],[2.114,12.211],[-3.416,12.013],[-6.938,8.684]],2.716,7.746,Pn,0,Oi),n.push(0,3.416,3.517),rn(n,[[-3.126,-4.619],[3.126,-4.619],[5.911,.739],[4.37,5.639],[-4.371,5.639],[-5.911,.739]],1.038,3.367,Q,.37,Oi);for(let f of[-1,1]){n.push(f*6.431,2.971,-4.541,f*zt),ce(n,0,0,0,3.564,3.251,Pn,0,12),ce(n,0,0,1.641,3.304,.778,ho,2,12),ce(n,0,0,2.071,2.622,.512,P,.6,12),ce(n,0,0,2.446,1.781,.739,Fi,2,12),wt(n,0,0,2.926,1.461,.261,a?Z:Te,a?.32:11,18),ce(n,0,0,2.922,.682,.326,P,.681,8);for(let d=0;d<8;d++){let m=De*d/8;ce(n,J(m)*2.907,N(m)*2.907,2.037,.191,.22,Pn,0,6)}n.pop();let u=(d,m)=>[f*d,m];rn(n,[u(.091,5.238),u(5.612,6.691),u(4.783,8.722),u(2.58,9.819),u(.18,9.241)],1.661,4.394,ho,.543,Fi),Pt(n,[u(.096,5.217),u(5.633,6.666),u(5.347,7.212),u(.11,5.814)],1.707,sd,.688);for(let d=0;d<4;d++){let m=1.466+d*.647,x=8.142+.221*d;Pt(n,[u(m,x),u(m+.37,x-.841),u(m+.764,x-.761),u(m+.342,x+.063)],1.694,Pn,.474)}rn(n,[u(1.676,.967),u(5.969,2.078),u(5.383,-2.96),u(2.862,-4.246)],1.56,3.176,ho,.441,Fi),Pt(n,[u(2.337,.972),u(5.417,1.787),u(4.988,1.113),u(3.143,.261)],1.649,P,.796),rn(n,[u(4.7,5.62),u(7.121,5.914),u(7.413,-.641),u(5.296,.136)],1.854,3.426,Oi,.418,Pn);for(let d=0;d<3;d++)n.box(f*6.288,1.272+d*.729,1.897,1.468,.33,.266,P);for(let d=0;d<3;d++)mn(n,[f*5.872,-.631,1.04],[f*(7.63+d),-9.381,2+d],[f*(9.673+d),-2.706,-1.163],.261,P,.57);n.push(f*5.694,5.772,-2.476,0,0,-f*.274),n.box(0,2.598,0,.649,6.288,1.673,Pn),n.box(0,4.576,0,.723,.628,1.794,sd),f===1?qt(n,0,5.661,0,5.061,ie):n.box(0,6.34,0,.324,1.733,1.048,P),n.pop(),to(n,f*2.76,7.563,1.778,3.812,1.913,f*584,44)}yt(n,0,3.304,1.127,10.414,3.312,.978,P,.7),n.box(0,3.29,1.162,10.12,.17,.046,a?Fi:ie,a?.223:11);let h=a?-1.18:.937;for(let[f,u,d,m]of[[1.849,1.312,Fi,.22],[1.641,1.602,Z,2],[1.41,1.788,P,.9],[1.243,1.967,a?Fi:od,a?.31:11],[.946,2.117,P,.691],[.727,2.25,a?Z:ie,a?.237:11],[.516,2.388,a?Pn:ix,a?.25:11]])ce(n,h,3.293,u,f,.363,d,m,24);if(!a){ce(n,h,3.291,2.579,.263,.216,Di,11,14),n.box(h,3.287,2.718,3.092,.087,.112,Te,11);let f=n.m.elements,u=d=>f[12+d]+f[d]*h+f[4+d]*3.287+f[8+d]*2.801;o(u(0),u(1),u(2)-Math.floor(e/Ut)*Ut,7.62,ie,.891)}rn(n,[[-2.337,-4.693],[2.433,-4.693],[2.048,.351],[.674,1.149],[-.764,1.117],[-1.941,.174]],2.334,2.318,Oi,.279,Pn),yt(n,0,-1.63,2.442,3.483,3.846,.634,P);for(let f=0;f<5;f++)n.box(0,-2.923+f*.658,2.613,3.461,.261,.42,ho);n.pop(),n.pop()}function sx(n,e,t){n.push(Ce(e)+t*24.67*mt(e),tn(e)-4.161,-e,-t*.738,0,t*.227),n.box(0,1,0,8.67,8.641,5.38,Oi),n.box(0,2.671,2.47,7.948,5.77,1.691,Pn);for(let i=0;i<5;i++){let s=[1.139,1.396,1.264,.952,.79][i];n.push(-3.097+i*1.991,4.092,0,0,0,-(i-1.5)*.123);for(let r=0;r<3;r++)n.push(0,0,0,0,-.08-r*.175,0),n.box(0,0,0,1.426,1.319,1.441,Q),ce(n,0,0,.776,.494,.421,ee,2,10),n.box(0,s*1.531,0,1.677,s*2.39,1.943,ho,.14),n.box(0,s*1.639,1.023,1.321,s*1.21,.222,Oi),n.box(0,s*1.163,1.159,1.288,.166,.16,od,11),n.push(0,s*2.861,0);for(let r=0;r<6;r++)n.pop();n.pop()}n.pop()}var ad=n=>n===1?22.674:-15.483;function rx(n,e,t){n.push(...e.at(ad(t),0),-e.t,0,t*.107);for(let i of[-1,1]){n.beam([i*2.38,-10,0],[i*.491,14,0],.284,Pn,.517,5);for(let s=0;s<7;s++){let r=-7+s*3.02;n.beam([i*(1.986-.211*s),r,0],[-i*(1.726-.211*s),r+3.016,0],.094,P,.253,5)}}for(let i=0;i<2;i++){n.box(0,10.761+i*2.84,0,8.621,.449,.67,Q);for(let s of[-1,1]){n.cyl(3.797*s,10.261+i*2.84,0,.169,1.096,ox,7);for(let r=0;r<3;r++)n.cyl(3.797*s,9.853+i*2.84+.229*r,0,.341,.116,r===0?ie:ee,7,r===0?11:0)}}n.pop()}var ox=3613488;function*ld(n,e,t,i,s){if(t<9||t>13)return;t===10&&rd(n,e+12,-1,10.21,.661,-.236,!1,s),t===11&&sx(n,e+19,1),t===12&&rd(n,e+36,-1,6.783,.457,.272,!0),yield;let r=t<=10?1:-1,a=e+13;if(rx(n,Je(a),r),t===9||t===11||t===12)for(let o=0;o<3;o++){let l=r*.107,c=o%2?3.797:-3.797,h=o===2?12.661:9.821,f=u=>Je(u).at(ad(r)+c*J(l)-h*N(l),c*N(l)+h*J(l));kn(n,f(a),f(a+Ut),o===2?5.72:4.881,.068,P)}}var Bi=1052706,gr=15149607,Is=16759607,hd=15913156,ax=1196135,cd=1445144;function lx(n,e,t,i){let s=[12596526,2437186,11110715,1581379,5453386][e%5],r=e%4,a=[15309639,16776173,10048055,15955254][r];for(let l of[-1,1]){n.oval(t*l*.153,t*.112,t*.033,t*.158,t*.138,t*.23,Bi,7,4,.196);let c=r===1;n.push(t*l*.239,t*1.335,0,0,0,-l*.286),r===3||r===0?(n.lathe(0,0,0,[[-.104*t,.193*t],[t*.339,.006]],a,6,.342),n.tri([-.136*t,0,.152*t],[.136*t,0,.152*t],[0,.276*t,.038*t],16755602,.474,[0,0,1])):(n.oval(0,c?t*.112:0,0,t*.144,(c?.414:.179)*t,t*.105,a,8,4,.344),n.oval(0,c?t*.147:0,t*.049,t*.086,(c?.324:.107)*t,t*.077,16221825,7,4,.47)),n.pop()}n.oval(0,t*.537,0,t*.411,t*.488,t*.327,s,10,5,.319,.776),n.cyl(0,.837*t,0,t*.331,.121*t,r%2?gr:Is,10,.438),n.oval(0,1.148*t,0,t*.475,t*.403,t*.376,a,12,7,.442,.736);for(let l of[-1,1])n.oval(l*.179*t,t*1.154,t*.351,t*.051,.073*t,.032*t,cd,7,4,.683),n.oval(l*.18*t+.011*t,t*1.173,t*.38,t*.016,.019*t,.013*t,16777208,5,3,.9),n.oval(l*.257*t,t*1.067,t*.313,t*.075,.047*t,.025*t,16750713,7,4,.514),r!==1&&n.oval(l*.081*t,t*1.038,t*.327,t*.149,t*.114,.099*t,hd,8,5,.453),l<0&&n.beam([.124*t*l,t*.344,t*.38],[.365*t*l,.711*t,.012*t],.087*t,s,.37,7,.121*t);n.box(0,t*1.146,t*.367,.664*t,.196*t,.129*t,Bi),n.box(0,t*1.151,t*.44,.497*t,.062*t,.026*t,e%2?6881279:Is,11),n.box(0,t*.997,t*.417,.347*t,.199*t,.086*t,3354696);for(let l of[-1,0,1])n.box(l*.082*t,t*1.011,t*.478,.038*t,.103*t,.052*t,cd);let o=new ke;if(o.oval(0,.144*t,0,.113*t,.237*t,.104*t,s,9,4,.413),o.oval(0,.343*t,0,.111*t,.131*t,.128*t,a,9,4,.461),e%3){o.beam([0,t*.312,-.021],[0,t*.784,-.021],.016*t,Bi,.521,4);let l=e%2===1?Is:gr;o.tri([0,t*.809,-.018],[0,t*.537,-.018],[t*.442,t*.703,-.018],l,.623,[0,0,1])}return n.box(0,.414*t,.321*t,.539*t,.397*t,.302*t,e%2?ax:Bi),n.box(0,.414*t,.321*t,.062*t,.413*t,.318*t,e%2?Is:gr),n.box(0,.434*t,.321*t,.554*t,.071*t,.311*t,e%2?Is:gr),o}function ud(n,e,t,i,s,r){for(let a=0;a<12;a++){let o=e+a*4+1.904,l=Je(o);if(n.push(...l.at(-3.974,.361),-l.t+1.071),a===3||a===9){n.cyl(0,.177,0,.576,.356,Bi,14),n.cyl(0,1.133,0,.503,1.808,gr,16);for(let c of[.413,1.421,2.166])n.cyl(0,c,0,.526,.065,Is,16,2.15);n.oval(0,2.14,0,.568,.339,.571,gr,14,7),n.box(0,1.815,.499,.661,.18,.121,Bi),n.box(0,1.015,.512,.541,.414,.047,hd,.334),n.tri([-.259,1.211,.547],[.259,1.211,.547],[0,.919,.547],Is,.467,[0,0,1])}else{let c=a%3===1?2:1;for(let h=0;h<c;h++){let f=c===1?0:h?-.741:.616,u=t(.963,1.28);n.push(f,0,0);let d=lx(n,a+h,u,t).mesh(s);d.position.set(.39*u,.656*u,.147*u).applyMatrix4(n.m),d.rotation.order="YXZ",d.rotation.y=-l.t+1.071,d.layers.set(4),i.add(d),r.push(m=>{d.rotation.z=-.837+.582*N(m*(7.147+.089*a)+a*2.322+h)}),n.pop()}}if(n.pop(),a%2===0){n.push(...l.at(-6.049,.351),-l.t);for(let c=-1;c<=1;c++)n.box(.234*c,.573,0,.201,.1,2.816,3420747),n.box(-.397,.961+.211*c,0,.099,.174,2.816,4666694);for(let c of[-.976,.976])n.box(-.459,.616,c,.092,1.23,.087,Bi),n.box(.254,.276,c,.089,.566,.087,Bi),n.box(0,.468,c,.81,.118,.12,Bi);n.pop()}}}var th=10434608,uo=5718602,xr=3221044,vr=16733992;function pd(n,e,t,i,s,r,a,o=6509939){for(let l=0;l<a;l++){let c=l/a,h=r*(.87+c*1.31),f=t-r*(l*.66+c*c*6.426),u=i+r*l*.689,d=s+e(-.27,.27)*h;n.oval(f,u,d,1.62*h,h,h,o,8,6,26),n.oval(f-h*.824,u+h*.267,d+h*.453,h*.747,h*.778,h*.724,o,7,5,26)}}function fd(n,e,t,i,s,r,a){n.push(t,0,i),n.cyl(0,.226*s,0,r*1.673,.458*s,xr,9,0,r*1.271),n.cyl(0,.698*s,0,r*1.207,.572*s,uo,9,0,r*.891);for(let o=0;o<4;o++){let l=s*(.64+o*.099),c=r*(1.16-o*.069);n.cyl(0,l,0,c,.047*s,o%2?th:Q,9),n.cyl(0,l+.011*s,0,c*1.063,.012*s,o===3?ie:xr,9,o===3?11:.22)}n.cyl(0,s,0,r*1.128,.029*s,Z,10),n.cyl(0,.985*s,0,r*1.151,.012*s,Te,10,11),n.cyl(0,s*.44,0,r*1.651,.017*s,Z,9),a&&pd(n,e,0,s,0,r*1.061,8),n.pop()}function cx(n,e,t,i,s,r,a){n.push(t,0,i);let o=[[0,1.13,Z],[.411,1.13,Z],[.451,1.078,uo],[.572,.836,8869457],[.684,.72,10709843],[.804,.679,10443590],[.907,.714,13337940],[.981,.811,uo],[1,.832,Z],[1,.719,Q],[.728,.64,Q]];n.lathe(0,0,0,o.map(([l,c,h])=>[l*s,c*r,h]),Z,18,0,1,!0);for(let l=0;l<18;l++){let c=De*l/18;for(let h=2;h<8;h++){let f=([u,d])=>[J(c)*d*r,u*s,N(c)*d*r];n.beam(f(o[h]),f(o[h+1]),.091,Q,.31,4)}l%3===0&&n.oval(J(c)*r*.812,s+.181,N(c)*r*.812,.172,.231,.172,ie,7,4,11)}n.cyl(0,s*.959,0,.812*r,.031*s,th,18),n.cyl(0,s*.981,0,.81*r,.012*s,vr,18,11),n.cyl(0,s*.426,0,r*1.137,.033*s,xr,18),n.cyl(0,s*.475,0,r*1.065,.012*s,Te,18,11),pd(n,e,0,s,0,r*.618,7,11105893),n.pop(),a(t,s,i,13,vr,.327)}function dd(n,e,t,i,s,r,a){n.push(t,0,i,a),n.box(0,r*.5,0,s,r,s*.787,xr,21),n.box(0,r-.189,0,s*1.084,.659,s*.851,P),n.box(0,r+.186,0,s*1.084,.177,s*.851,Te,11);for(let o=0;o<3;o++){let l=s*(o-1)*.289;n.box(l,r*.763,s*.423,s*.186,r*.367,s*.115,uo),n.box(l,r*.769,s*.486,s*.151,r*.302,.162,P);for(let c=0;c<4;c++)n.box(l,r*(.66+c*.064),s*.504,s*.136,.363,.127,vr,11);n.cyl(l,r+.511,-.241*s,.117*s,2.339,Z,8),n.cyl(l,r+1.633,-.241*s,.127*s,.229,vr,8,11),n.beam([l,r*.62,s*.476],[l,r*.428,s*.624],s*.057,ee,2.13,8),n.cyl(l,r*.28,s*.624,s*.057,r*.306,ee,8,2.13)}for(let o of[-1,1])n.box(o*s*.447,r*.447,s*.436,.436,r*.874,.489,ie,.26),n.box(o*s*.517,r*.846,0,.257,r*.274,s*.788,Q);n.box(0,r*.548,s*.51,s*1.061,.614,s*.178,P),n.box(0,r*.561,s*.601,s*.816,.151,.135,Te,11),n.pop()}function hx(n,e,t,i,s,r){let a=Array.from({length:13},(c,h)=>Je(e+4*h)),o=(c,h,f,u)=>n.strip(a.map(d=>d.at(c,f)),a.map(d=>d.at(h,f)),u);o(-2.631,-10.126,.356,Z),o(-2.653,-2.953,.37,Te),n.strip(a.map(c=>c.at(-2.65,.341)),a.map(c=>c.at(-2.65,-3.417)),xr,0,a.map(c=>[c.r,0,c.v]));for(let c=0;c<12;c++){let h=a[c],f=a[c+1];n.push(...h.at(0,0),-h.t),n.box(-5.361,2.9,0,.297,5.114,.337,P),n.box(-5.361,1.649,0,.483,1.966,.431,Z),n.beam([-5.329,4.066,0],[-3.121,5.587,0],.171,xr),n.box(-8.478,2.586,0,1.26,6.228,4.454,Z,21),n.box(-7.77,2.532,0,.187,3.326,3.472,P),n.box(-7.643,3.634,0,.084,.274,3.11,ge,11),n.box(-4.01,5.18,0,2.38,.139,.231,Te,11),n.push(-7.674,2.427,0,zt),(c===1||c===7||c===11)&&ni(n,0,0,.266,1.272,2.672,c===7?0:4,Te),n.pop(),n.pop(),n.quad(h.at(-2.907,5.51),f.at(-2.907,5.51),f.at(-9.586,6.131),h.at(-9.586,6.131),ee,0,[.13,.99,0]),n.beam(h.at(-2.986,5.517),f.at(-2.986,5.517),.234,P,0,6),n.beam(h.at(-2.873,5.447),f.at(-2.873,5.447),.113,vr,11,6)}let l=Je(e+27);n.push(...l.at(-11.816,-7.557),.411-l.t),n.box(0,11,0,6.426,22,6.437,Z,21),n.box(0,21.624,0,7.442,.851,7.291,P),n.box(0,22.186,0,7.431,.185,7.249,Te,11),ni(n,0,16.52,3.519,4.729,9.72,4,Te),qt(n,1,22.34,-.468,5.627,ie),n.pop(),ud(n,e,r,t,i,s)}function*md(n,e,t,i,s,r,a,o){if(!(t<4||t>8)){t===6&&hx(n,e,s,r,a,i);for(let l of[-1,1]){for(let f=0;f<8;f++){let u=e+i(0,Ut),d=i(43,133),m=Ce(u)+d*l;f<5?fd(n,i,m,-u,i(29.1,61.2),i(.946,2.169),f%2===1):dd(n,i,m,-u,i(12,33),i(19.52,36),-l*i(.176,.751)),f===4&&(yield)}let c=e+i(9,37),h=Ce(c);if(l===1&&t%2===0||l===-1&&t%2===1){let f=l*i(34.111,44.713);cx(n,i,h+f,-c,i(32,45),i(8.14,12.62),o)}else{dd(n,i,h+l*i(24,34)*mt(c),-c,i(12,19),i(15,25),-l*.733);for(let f=0;f<2;f++)fd(n,i,h+l*(41+f*6),-c+8,i(27.33,45.392),i(1.16,2.16),f===1)}if(t!==6||l===1)for(let f=0;f<6;f++){let u=Je(e+8*f),d=Je(e+8*(f+1));for(let m=0;m<2;m++){let x=l*(6.056+m*1.36),g=-.021-m*.26;n.beam(u.at(x,g),d.at(x,g),.597,m?uo:th,2.133,9),n.beam(u.at(x,g,-.134),u.at(x,g,.147),.759,P,0,10),f%2===0&&n.beam(u.at(x,g,.142),u.at(x,g,.266),.75,Te,11,10),n.beam(u.at(x,g-.22),u.at(x,-6),.363,Q)}}yield}t===7&&Zc(n,e+19,14,13.219,vr)}}var nh=16728356,gd=16752161,fo=10248447;function _r(n,e,t,i,s,r,a=2,o=64,l=0,c=De){let h=(f,u,d)=>{let m=l+(c-l)*f/o;return[u*J(m),u*N(m),t+d]};for(let f=0;f<o;f++){let u=f+1,d=s/2;n.quad(h(f,e,d),h(f,e-i,d),h(u,e-i,d),h(u,e,d),r,a,[0,0,1]),n.quad(h(f,e,d),h(f,e,-d),h(u,e,-d),h(u,e,d),r,a),n.quad(h(f,e-i,-d),h(f,e-i,d),h(u,e-i,d),h(u,e-i,-d),r,a)}}function ih(n,e,t,i=!1){let s=new ke;_r(s,e,0,e*.075,e*.089,Q),_r(s,e*.941,0,e*.021,e*.094,i?nh:Te,11),wt(s,0,0,e*.051,e*.995,e*.012,Xt,1,64);for(let a=0;a<t;a++){let o=a*De/t;if(s.push(0,0,0,0,0,o),a%4===0){s.box(0,e*.942,0,e*.154,e*.163,e*.143,Z,2),s.box(0,e*.936,e*.082,e*.128,e*.141,e*.024,P);for(let l=-1;l<=1;l++)s.box(l*e*.033,e*.939,e*.098,e*.018,e*.089,e*.011,i?ie:At,11);s.box(0,e*.863,0,e*.109,e*.032,e*.154,i?ie:Te,11)}else s.box(0,e*.968,e*.046,e*.069,e*.062,e*.028,a%2?ee:Z),s.box(0,e*.944,e*.067,e*.04,e*.023,e*.024,a%2?nh:fo,11),i&&s.tri([-.161,e*.921,0],[0,e*.827,0],[.161,e*.921,0],Te,11,[0,0,1]);s.pop()}let r=s.mesh(n);return r.layers.set(2),r}function ux(n,e,t,i){let s=t+18,r=Je(s),a=new ke;_r(a,14.38,0,1.246,2.147,Z),_r(a,14.054,0,.723,2.244,P),_r(a,15.793,-.689,.196,.893,Te,11),_r(a,18.211,-1.012,.123,.211,ot,11,96);for(let h=0;h<12;h++){a.push(0,0,0,0,0,h*pe/6);let f=h%3===0,u=f?4.91:2.996,d=f?14.674:14.341,m=f?gd:fo;a.box(0,d,0,2.917,u,3.071,Q),a.box(0,d,1.481,2.412,u-.36,.618,ee,2),a.box(0,d,1.861,2.168,u-.769,.306,P),f&&(a.box(0,16.296,-1.419,1.736,5.263,1.819,Ot,2),a.box(0,18.161,-.781,1.831,.307,1.413,nh,11),$t(a,0,13.134,2.041,1.681,.384,5,Te,11),$t(a,0,16.184,2.041,1.681,.384,5,Te,11)),ce(a,0,d,2.112,1.046,.351,Z,2,10),ce(a,0,d,2.358,.926,.194,P,1,10),ce(a,0,d,2.489,.723,.165,m,11,10),ce(a,0,d,2.613,.457,.089,At,11,10);for(let x of[-1,1])a.box(1.351*x,d,1.723,.178,u*.72,.231,m,11),a.box(x*2.677,13.448,1.186,1.613,.16,.097,ot,11),a.beam([x*1.631,13.434,-.543],[x*3.127,15.442,-.536],.217,Q,0,5);a.pop()}for(let h of[-1,1]){a.box(17.836*h,-11.99,-.68,2.824,23.08,3.826,Q),a.box(17.836*h,-12.14,1.378,1.841,22.914,.629,Z),a.box(17.836*h,-11.99,1.761,.207,21.841,.159,Te,11),mn(a,[17.733*h,-3.991,0],[12.834*h,-19.819,0],[0,-16.641,0],.361,P);for(let f=0;f<6;f++)a.box(17.836*h,-2.7*f-2.16,-.37,3.17,.621,4.592,ee)}let o=a.mesh(e);o.layers.set(2),o.position.set(r.x,r.y+5.87,t-s),o.rotation.y=-r.t,n.add(o);let l=ih(e,12.577,32,!0),c=ih(e,17.516,40);l.position.z=-.044,c.position.z=-1.244,o.add(l,c),i.push(h=>{l.rotation.z=.157*h,c.rotation.z=-.101*h})}function xd(n,e,t,i,s,r,a){n.push(t,0,i),n.cyl(0,s*.266,0,r*.68,s*.549,Q,8,0,r*.441,1,!0),n.cyl(0,s*.547,0,r*.484,s*.061,ee,8,2,void 0,1,!0),n.box(0,s*.684,0,r*.511,s*.393,r*.481,Z),n.box(0,s*.681,r*.244,r*.11,s*.346,r*.071,a,11);for(let o=0;o<5;o++){let l=s*(.014*o+.313);n.cyl(0,l,0,r*.588,s*.007,o%2?P:a,8,o%2?0:11)}qt(n,0,s*.881,0,e(.148,.371)*s,ie),n.pop()}function fx(n,e,t,i){n.lathe(0,0,0,[[0,t*.689],[t*.739,t*.566],[t*.751,t*.706],[t*.94,t*.687]],Z,10,20,1,!0),n.cyl(0,t*.934,0,t*.706,t*.116,P,10,2),n.cyl(0,t*.951,0,t*.717,t*.026,i,10,11),n.cyl(0,t*1.052,0,t*.49,t*.168,Q,10,2),n.oval(0,t*1.147,0,t*.326,t*.209,t*.327,nn,12,5,2);for(let r=0;r<10;r++){let a=r%3===0&&r!==0;n.push(0,0,0,r*De/10);let o=a?e(1.19,1.872)*t:t*e(.219,.736);n.box(0,o*.5,t*.627,t*.289,o,t*.324,a?Z:nn,21),n.box(0,o,t*.623,t*.328,.426,t*.351,P),n.box(0,o-.381,t*.623,t*.331,.263,t*.346,a?ie:i,11),a?(qt(n,0,o,t*.628,o*.371,i),n.box(0,o*.658,t*.798,t*.086,o*.589,t*.036,P),n.box(0,o*.628,t*.827,t*.026,o*.52,t*.027,i,11)):r===2||r===7?is(n,0,o+.257,t*.653,t*.221,1.148,fo):r||(ce(n,0,.417*t,t*.809,t*.243,.563,Q,2,12),wt(n,0,.417*t,t*.846,t*.189,t*.028,i,11,20),Ui(n,0,.417*t,t*.856,t*.172,t*.243,At)),n.pop()}xd(n,e,0,-t*.312,t*2.23,t*.346,Te)}function dx(n,e,t,i,s,r,a,o,l,c,h,f,u){let d=e(-.471,.476),m=a?gd:fo;n.push(t,i,s,d);let x=[[-.899,.198,P],[-.659,.341,Z],[-.362,.716,ee],[-.217,.81,Q],[-.136,1,Z],[-.039,1,Z],[0,.972,ee],[0,0,Z]];n.lathe(0,0,0,x.map(([p,T,b])=>[p*r,T*r,b]),Z,12,0,1,!0);for(let p=0;p<12;p++){n.push(0,0,0,p*pe/6);let T=r*e(.234,.534);n.box(0,-T*.5,r*.721,r*.207,T,r*.223,Z,2),n.box(0,-T,r*.733,r*.206,.221,r*.201,m,11),n.box(0,-T*.566,r*.848,r*.123,T*.627,r*.103,P),n.box(0,-T*.59,r*.904,r*.039,T*.458,.059,m,11),n.box(0,-r*.092,r*.978,r*.451,r*.04,.341,p%3?m:At,11),n.beam([0,-.073*r,.947*r],[0,-.049*r,.46*r],.142,Q),n.pop()}if(n.cyl(0,-r*.829,0,r*.366,r*.221,Q,12,2),n.cyl(0,-r*.914,0,r*.384,r*.049,m,12,11),n.cyl(0,-r*.996,0,r*.273,r*.129,P,12,2),n.cyl(0,-r*1.07,0,r*.246,r*.046,At,12,11),u(t,i-r*1.082,s,r*.985,m,.918),a){fx(n,e,r,m);let p=i+2.46,T=r*1.011;o.pour(n.m,-r*.017,-r*.083,T,r*.152,p,r*.318,-r*.063,r*.183),o.pour(n.m,r*.083,-r*.139,T+.064,r*.052,p,r*.256,r*.023,r*.217),o.pour(n.m,-r*.124,-r*.131,T,r*.032,p,r*.217,-r*.062,r*.245)}else xd(n,e,0,0,r*1.71,r*.811,m),is(n,r*.461,.031,r*.42,r*.407,-.682,Te);n.pop();let g=ih(c,r*1.267,24);g.position.set(t,i-r*.276,h+s),g.rotation.order="YXZ",g.rotation.x=zt-.059,g.rotation.y=d,l.add(g),f.push(p=>{g.rotation.z=(a?-.174:.34)*p})}function px(n,e,t,i,s,r){n.push(t,i,s,e(-.482,.486),e(-.234,.29),e(-.297,.241)),n.lathe(0,0,0,[[-r*1.137,.019,P],[-r*.219,r*.494,Z],[0,.481*r,Q],[r*.102,r*.492,ee],[1.341*r,r*.157,nn],[1.816*r,.036,Z]],Z,6,.141,1,!0),n.cyl(0,r*.013,0,r*.534,r*.063,fo,6,11),n.cyl(0,r*1.013,0,.296*r,.042*r,Te,6,11);for(let a=0;a<3;a++)n.push(0,0,0,a*De/3),n.box(0,0,.481*r,.152*r,r*e(.476,1.272),r*.163,Q),n.box(0,.213*r,.575*r,.045*r,.17*r,.073*r,Te,11),n.pop();n.pop()}function mx(n,e,t,i,s,r){n.oval(t,i,s,r,r*.34,r*.77,9918110,11,6,27);for(let a=0;a<7;a++){let o=De*a/7,l=e(.223,.536)*r;n.oval(t+r*.694*J(o),i+r*e(-.118,.208),s+r*.524*N(o),l*1.227,l*.756,l,15363461,9,5,27)}}function*vd(n,e,t,i,s,r,a,o,l){if(!(t<40||t>45)){t===43&&ux(s,r,e,a);for(let c of[-1,1]){let h=c===(t%2?1:-1),f=e+i(8,36),u=h?i(10.71,13.413):i(5.16,7.698),d=h?i(12.6,17.31):i(11.67,22.78),m=Ce(f)+c*(h?i(34,44):i(24.8,31.8))*mt(f);dx(n,i,m,d,-f,u,h,o,s,r,e,a,l),yield;for(let x=0;x<3;x++){let g=f+15*x,p=i(61,124);px(n,i,Ce(g)+p*c,i(13.63,44.29),-g,i(3.629,8.77))}yield;for(let x=0;x<7;x++){let g=e+7*x,p=i(17,87),T=i(-5.511,1.554),b=lt(i(9,22.189),(p/mt(g)-5.456)*.611);mx(n,i,Ce(g)+p*c,T,-g,b)}yield}}}var Md=16660375,Tl=16719205,Sd=13852156,gx=1476494,xx=4456386,Ps=603477,bd=1332842,Td=16773035,ki=7536631;function Ed(n,e,t,i){function s(r,a,o,l,c,h,f){let u=r+J(h)*c,d=a+N(h)*c,m=o+e(-.136,.136)*c;n.beam([r,a,o],[u,d,m],l,i,.55,5,l*.697),f?(s(u,d,m,l*.758,c*e(.67,.966),h+e(.193,.854),f-1),s(u,d,m,l*.699,c*e(.651,.947),h-e(.194,.85),f-1)):n.oval(u,d,m,l*.94,l*1.72,l*.89,st(i,Td,.434),5,3,.769)}s(0,0,0,t*.082,t*.326,pe*.5+e(-.18,.18),3)}function vx(n,e,t,i){let s=t*e(.141,.229);n.lathe(0,0,0,[[0,s*1.39,6235257],[t*.777,s,i],[t*.933,s*1.247,i],[t,s*1.166,Td],[t,s*.874,Sd],[t*.583,s*.73,Ps],[t*.58,0,Ps]],i,9,.492)}function Ad(n,e,t){let i=e()>.5?gx:xx;for(let s=0;s<9;s++){n.push(0,0,0,e(0,De),0,e(-.568,.601));let r=e(0,De),a=e(.49,1.22),o=(l,c)=>[t*(.121*l*N(r+5*l)+c*.061*(1-l*l)),l*t*a,l*l*t*.169];for(let l=0;l<5;l++){let c=l/5,h=c+.2;n.quad(o(c,-1),o(c,1),o(h,1),o(h,-1),st(607319,i,c),14,[.311,.443,.654],st(i,12123956,.392*h))}n.pop()}}function _d(n,e,t,i,s,r,a,o){let l=r*e(.362,a?.546:.572);n.push(t,i,s,e(0,De)),n.lathe(0,0,0,[[-9,l*1.4,Ps],[0,l,2057589],[r*.532,l*1.083,1468278],[r*.889,l*.923,2785406],[r,l*.661,3062177],[r,.01,4365182]],Ps,8,.017,.886,!0);for(let c=0;c<5;c++){let h=e(.237,.85)*r,f=l*e(.529,1.062),u=e()>.5?16728215:9382078;n.lathe(l*.482*J(c*2),h,l*.541*N(c*2),[[0,0],[.196,f,u],[.343,f*.91,5308401],[.347,0,u]],12602443,10,.367,.78)}if(!a){n.push(0,r-.056,0),Ed(n,e,e(1.94,4.862),e()>.5?Tl:Md),n.pop();for(let c=0;c<4;c++){if(n.push(l*.457*J(c*1.574),r-.18,l*.472*N(c*1.574),c),c===0)Ad(n,e,e(1.98,4.571));else for(let h=-1;h<=1;h++)n.push(h*.436,0,0,0,0,-h*.317),vx(n,e,e(1.06,2.547),c%2?10704620:Tl),n.pop();n.pop()}o(t,i+r+.191,s,3.8,3801031,.442)}n.pop()}function yd(n,e,t,i){let s=t?12.738:11.982;n.push(e.x,e.y,-e.s,-e.t);let r=(a,o,l=0)=>[a*J(o),2.214+a*N(o),l];for(let a=-2;a<34;a++){let o=a*pe/32,l=(a+1)*pe/32,c=(o+l)/2,h=a%8<4?ki:5346815,f=t?.729:.333;if(n.beam(r(s,o),r(s,l),f,Z,2.096,8),n.beam(r(s-f,o),r(s-f,l),t?.161:.092,h,11,5),t&&(n.beam(r(s+1.471,o),r(s+1.471,l),.241,Q,2,5),n.beam(r(s+1.471,o),r(s,l),.149,ee,2,5)),a%4===0){let u=t?s+.469:s+.163;if(n.push(...r(u,c),0,0,c),n.box(0,0,0,t?2.719:1.156,t?1.931:.912,t?2.369:1.063,Q),n.box(0,0,t?1.254:.614,t?2.453:1.113,t?1.72:.846,.242,ee,2),t){ce(n,0,0,1.517,.828,.373,P,2,12),ce(n,0,0,1.748,.631,.111,a===16?16717921:ki,11,12),ce(n,0,0,1.825,.393,.067,1193081,2,12),ce(n,0,0,1.872,.169,.062,ki,11,8);for(let d of[-1,1])n.box(1.022*d,0,1.396,.193,1.519,.119,h,11)}else n.box(0,0,.791,1.016,.741,.232,P),n.box(0,0,.967,.835,.28,.166,h,11);n.pop(),i(...e.at(u*J(c),2.214+u*N(c),t?2.16:1.186),t?3.443:1.842,h,.837)}}for(let a of[-1,1]){n.push(a*s,0,0),n.cyl(0,-4.89,0,t?1.644:.81,12.215,Z,10,2.16,t?.916:.376);for(let o=-1;o<=1;o++)n.cyl(0,1+o*1.212,0,t?1.272:.683,.366,Q,10,2.335),n.cyl(0,1+o*1.212,0,t?1.288:.711,.116,ki,10,11);if(t)for(let o=0;o<6;o++){n.push(a*(1.41+1.362*o),-2.236,0,-.123,0,-a*.121);let l=7.791-4.776*J(o*.789);n.cyl(0,l*.5,0,.511,l,bd,10,2.186),n.cyl(0,l,0,.623,.722,ee,10,2.185),n.cyl(0,l+.451,0,.501,.557,ki,10,11),n.cyl(0,l+.813,0,.678,.255,Q,10,2),n.pop()}n.pop()}n.pop()}function _x(n,e,t,i,s,r,a){let o=e()>.546?16720243:8405759,l=o===16720243?16739760:ki,c=16,h=16.25,f=16.75;n.push(t,i,s),n.lathe(0,0,0,[[0,0],[0,r*.992],[r*.332,r*.92],[r*.784,r*.617],[r*.988,.01]],ee,12,c,1,!0),n.lathe(0,0,0,[[.268*r,r*.981,o],[r*.607,r*.832,o],[r*.83,r*.556,l],[r*.994,r*.201,l],[r*.994,0,l]],o,12,h,1,!0),n.lathe(0,0,0,[[-.051*r,r*.95],[.056*r,1.014*r]],l,12,f),n.lathe(0,0,0,[[.061*r,1.036*r],[.291*r,r*.99]],P,12,c),n.oval(0,-.035*r,0,.618*r,.373*r,.618*r,l,8,4,f);for(let u=0;u<6;u++)n.push(0,0,0,De*u/6),n.box(0,r*.183,r*1.022,r*.511,r*.073,r*.055,l,f),n.beam([0,.262*r,r],[0,.811*r,.62*r],.066*r,Z,c,4),n.beam([0,.811*r,.62*r],[0,1.013*r,.22*r],.062*r,Q,c,4),n.pop();n.cyl(0,r,0,r*.318,r*.119,P,10,c),n.cyl(0,1.072*r,0,r*.229,r*.071,l,10,f);for(let u=0;u<8;u++){let d=u*De/8,m=e(.41,.871)*r,x=e(1.53,3.619)*r,g=p=>[J(d+p*1.054)*m+p*N(10*p+d)*.247*r,-x*p+.057*r,N(d+p)*m];for(let p=0;p<8;p++){let T=p===3&&u%2===0||u%3===1&&p>4;n.beam(g(p/8),g((p+1)/8),.043*r,T?l:p%2?Z:Ps,T?f:c,4,.033*r)}u%2&&n.oval(...g(1),r*.074,r*.179,r*.077,l,5,3,f)}n.pop(),a(t,i+.21*r,s,3.639*r,o,.823)}function yx(n,e,t,i){let s=t*.422,r=t*.249,a=[-t,0,0],o=[-.438*t,s,0],l=[.513*t,.676*s,0],c=[.915*t,0,0];for(let h of[-1,1]){let f=[-.287*t,s*.037,h*r],u=[.51*t,.014*s,h*r*.66],d=[0,.491,h];n.tri(a,o,f,ee,15,d),n.quad(o,l,u,f,e()>.46?Ps:nn,15,d),n.tri(u,l,c,Z,15,d),n.quad(a,f,[.046*t,-.77*s,0],[-.573*t,-.618*s,0],P,15,d),n.quad(f,u,c,[.046*t,-.77*s,0],bd,15,d),n.tri([-.43*t,s*.13,r*1.08*h],[.848*t,s*.039,r*.196*h],[.064*t,-.323*s,r*1.02*h],i,15.5,d),n.tri([-.348*t,.711*s,0],[.39*t,.414*s,0],[.633*t,1.73*s,0],i,15.5,d),n.tri([.69*t,0,0],[1.443*t,h*1.246*s,0],[1.194*t,.004*s*h,0],i,15.5,d),n.oval(-t*.639,s*.114,r*.512*h,t*.141,t*.125,t*.051,P,6,3,15),n.oval(-t*.667,s*.182,r*.631*h,t*.067,t*.059,t*.037,ki,6,3,15.5),n.tri([-.23*t,-.082*s,r*h],[.307*t,-1.036*s,r*1.629*h],[.26*t,-s*.196,r*h],nn,15,d)}}function Mx(n,e,t,i,s,r){n.push(t,-4,i,-s*e(.385,.821),e(-.183,.274),-s*e(.128,.402)),n.box(0,r*.486,0,10.17,r,9.973,Ps,21),n.box(0,r-.59,0,11.127,.88,10.644,Q),n.box(.841,r+.979,-1,6.94,2.369,7.634,Z);for(let a=0;a<4;a++){let o=r*(.499+.117*a);n.box(0,o,0,11.14,.576,10.71,P),n.box(0,o+.266,0,11.348,.147,10.956,a===3?ki:nn,a===3?11:2)}for(let a=0;a<8;a++){let o=e(-4.7,4.7),l=e(-4,4),c=e(1.549,9.676);n.box(o,r+c*.5,l,.354,c,.417,Z),n.box(o,r+c,l,.533,.367,.536,a%3===0?Tl:ee,a%3===0?10:2)}n.push(0,r*.721,5.481),ce(n,0,0,.211,3.374,.587,Z,2,12),ce(n,0,0,.546,2.921,.181,P,0,12),wt(n,0,0,.682,2.717,.231,ki,10,20,0,5.301),ce(n,0,0,.687,1.21,.051,1262442,2,10),ce(n,0,0,.769,.567,.079,Tl,11,10),n.pop(),n.pop()}function Sx(n,e,t){let i=new ke,s=$e(e),r=[5177343,16266391,2553310,16733327];for(let o=0;o<t;o++){let l=o/t;i.push(s(-3,3)+l*8,N(l*5.91)*1.26+s(-1.718,1.729),s(-3.92,3.92),s(-.254,.274),s(-.191,.191),s(-.2,.2)),yx(i,s,s(.447,.978),r[(e+o%2)%4]),i.pop()}let a=i.mesh(n);return a.layers.set(3),a}function wd(n,e){let t=[];for(let l=0;l<5;l++){let c=Sx(e,116+l,l<3?14:8);n.add(c),t.push(c)}let i=$e(4967),s=[];for(let l=0;l<781;l++)s.push(i(),i(),i(),i());let r=new Dt;r.setAttribute("position",new Et(new Float32Array(s.length*.75),3)),r.setAttribute("data",new Et(s,4));let a=new it({uniforms:{...e.uniforms,along:{value:new F}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 data;
      uniform vec3 along;
      uniform vec2 res;
      uniform float clock;
      uniform vec2 magic;
      varying float a;
      void main(){
        vec3 cell=vec3(63.,39.,88.);
        vec3 v=data.xyz*cell+vec3(.512*cos(clock*2.71+data.z*17.),clock*(1.781+data.w*3.231),0.);
        vec3 pos=mod(v-vec3(along.x,0.,along.z),cell)+vec3(along.x-31.5,1.,along.y-76.);
        vec4 vx=viewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*vx;
        gl_PointSize=clamp(res.y*(.045+.44*pow(data.w,5.))/max(1.,-vx.z),1.,74.);
        a=.69*magic.x*smoothstep(3.,13.,-vx.z)*(1.-smoothstep(42.,76.,-vx.z));
      }`,fragmentShader:`
      varying float a;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        float d=length(uv);
        float edge=smoothstep(.28,.481,d)*(1.-smoothstep(.437,.5,d));
        float spec=1.-smoothstep(.042,.127,length(uv+vec2(.184,.217)));
        gl_FragColor=vec4(.767,.988,1.,a*(edge+spec+.032));
      }`}),o=new dn(r,a);return o.layers.set(3),o.frustumCulled=!1,n.add(o),(l,c,h,f)=>{o.visible=f>.003,a.uniforms.along.value.set(Ce(l),h-l,-l),t.forEach((u,d)=>{if(u.visible=o.visible,!o.visible)return;let m=.27*c+d*5.51,x=l+12.72+13.437*d+N(m*.813)*6.228,g=d===0?17:21+d*1.716,p=Ce(x)+(d===0?-14:d===1?18:0)+(d<2?4.56:36.876)*N(m);u.position.set(p,g+2.734*J(m*1.523),h-x),u.rotation.set(.112,J(m)*1.399-1.575,.184*J(m*2),"YXZ"),u.scale.setScalar(f)})}}function*Cd(n,e,t,i,s){if(t<34||t>40)return;let r=t===34||t===40;if(r&&yd(n,Je(e),!0,s),t!==40){!r&&t!==37&&yd(n,Je(e),!1,s);for(let a of[-1,1]){let o=$e(t*198+a),l=e+o(4,42);Mx(n,o,Ce(l)+a*o(34,49),-l,a,o(24,44));for(let c=0;c<8;c++){let h=e+6*c,f=Je(h),u=Ce(h)+a*i(a>0?23.36:18.637,28);c%2===0&&_d(n,i,u,f.y-7.43,-h,i(3.12,10.02),!1,s),c%3===0&&_d(n,i,Ce(h)+a*i(49,73),0,-h,i(14,35),!0,s),c%2!==0&&_x(n,i,Ce(h)+a*i(a>0?21.5:12.3,31),i(16,32),-h,i(1.09,3.012),s),c%2===1&&(yield);let d=Ce(h)+a*i(6.26,10.432);n.push(d,f.y-7.72,-h,i(-1.31,1.31)),i()>.392?Ad(n,i,i(3.9,8.153)):Ed(n,i,i(3.16,7.931),c%2?Md:Sd),n.pop()}yield}}}function bx(n,e,t,i,s,r){let a=r*.069,o=st(1140825,8759894,e());n.push(t,i-.235,s,e(-1.3,1.3)),n.lathe(0,0,0,[[0,a*1.1,2512717],[r*.837,a,o],[r*.94,a*.877,o],[r,.014,11912542]],o,8,0,1,!0);for(let l of[-1,1]){let c=e(.29,.59)*r,h=l*r*e(.158,.239);n.beam([0,c,0],[h,c+.07*r,0],a*.755,o,0,7),n.lathe(h,0,0,[[c+.031*r,a*.64],[c+.08*r,a*.782],[c+.23*r,a*.74],[c+.288*r,.012]],o,8,0,1,!0),e()>.55&&n.oval(h,c+.287*r,0,a*.696,a*.608,a*.669,16726057,7,4,.33)}n.pop()}function Tx(n,e,t,i,s,r,a){let o=e(.74,1.142);n.push(t,0,i,e(-.526,.526));let l=[[0,0,s,a],[s*.63,0,s*.615,a*e(.497,.815)],[-s*.551,r*.044,s*.51,a*e(.647,1.152)]];for(let[c,h,f,u]of l){let p=[[-2,1.48,9123114],[.32,1.247,12405036],[.364,.933,16032093],[.41,.886,12405036],[.74,.741,14904383],[.758,.782,16032093],[.79,.788,16032093],[.799,.688,9123114],[.847,.664,12405036],[.965,.63,15299653],[.973,.674,14904383],[.999,.656,16032093],[1,.019,16032093]];n.lathe(c,0,h,p.map(([T,b,v])=>[T*u,b*f,Ft(v,o)]),14904383,8,0,r/s,!0)}n.pop()}function Ex(n,e,t){let i=Je(e);n.push(i.x,i.y,-e,-i.t);let s=18;function r(a,o,l){let c=a*pe/s,h=o?N(13*c)*1.3+N(6*c)*.85:.41*N(13*c);return[(o?24.5+h:11.92+h)*J(c),.46+(o?23.2+h:16.5+h)*N(c),l*(3.58+N(4.62*c)*.829+h*.52)]}for(let a=0;a<s;a++){let o=r(a,!1,-1),l=r(a,!1,1),c=r(a+1,!1,1),h=r(a+1,!1,-1),f=(a+.5)*pe/s;n.quad(o,l,c,h,10039591,0,[-J(f),-N(f),0]),n.quad(r(a,!0,-1),r(a,!0,1),r(a+1,!0,1),r(a+1,!0,-1),15831883,0,[J(f),N(f),0]);for(let u of[-1,1]){let d=r(a,!1,u),m=r(a+1,!1,u),x=r(a,!0,u),g=r(a+1,!0,u),p=[.3*J(f),.183,u];n.quad(d,m,g,x,Ft(13258538,t(.88,1.094)),0,p,15766867);for(let T of[.278,.797]){let b=(v,_,M)=>[v[0]*(1-M)+_[0]*M,v[1]*(1-M)+_[1]*M,v[2]*(1-M)+_[2]*M+.13*u];n.quad(b(d,x,T),b(m,g,T),b(m,g,T+.031),b(d,x,T+.049),15832150,0,p)}}}for(let a of[-1,1])n.lathe(18*a,0,0,[[-11,12],[6.4,8.21],[7.1,8.521],[8.49,8.55],[8.82,6.86],[13.32,4.75],[13.34,0]],12143664,9,0,1,!0);n.pop()}function Rd(n,e,t,i,s,r,a){let o=Wt(t-Ce(-s))/mt(-s);r=lt(r,Qe(.445,(o-2.781)*.748)),n.push(t,i,s,e(-pe,pe));for(let l=-1;l<=1;l++){let c=r*e(.633,1.267),h=c*e(.113,.226),f=a?8576255:e()>.5?5170390:13075967;n.push(l*h*.97,-.272,0,0,0,-l*.413),n.lathe(0,0,0,[[0,h,3486075],[c*.73,h*.91,f],[c,0,15072511]],f,5,.53,1,!0),n.tri([0,.23*c,h],[0,c,.013],[h*.228,c*.711,h*.768],12582909,.86),n.pop()}n.pop()}function Id(n,e,t,i,s,r,a){let o=r*e(.321,.576),l=e()>.5?1753017:10696331,c=l===1753017?5636068:16750047;n.push(t,i-.238,s,e(-pe,pe),e(-.065,.065),e(-.172,.172)),n.lathe(0,0,0,[[0,r*.151,3027328],[.18*r,r*.084,8217518],[.631*r,r*.061,12229325],[.786*r,.111*r,c]],12034241,9,.21),n.lathe(0,0,0,[[.856*r,0],[.683*r,o*.76],[.717*r,o*.999]],c,14,.84),n.lathe(0,0,0,[[.713*r,o,7617154],[.776*r,.966*o,l],[.91*r,o*.719,l],[.988*r,o*.371,st(l,16166845,.295)],[r,0,l]],l,14,.51),n.lathe(0,0,0,[[.709*r,o*1.014],[.764*r,o*.998]],c,14,1);for(let h=0;h<9;h++){let f=h*De/9,u=e(.779,.915),d=(u>.903?.715:.972-(u-.779)*1.89)*o,m=e(.026,.087)*o;n.push(d*J(f),u*r,d*N(f),pe*.5-f,-.78);for(let x=0;x<6;x++)n.tri([0,0,.017],[m*N(x*pe/3),m*J(x*pe/3),.012],[m*N((x+1)*pe/3),m*J((x+1)*pe/3),.012],16765695,.91,[0,0,1]);n.pop()}if(a){for(let h=0;h<3;h++){let f=e(0,De);n.push(o*.79*J(f),r*.695,o*.79*N(f)),n.beam([0,0,0],[0,-r*.15,0],.026,9371595,.61,4),n.oval(0,-.15*r,0,.028*r,.044*r,.028*r,c,5,3,1),n.pop()}a(t,i+r*.691,s,1.35*o,c,.52)}n.pop()}function Pd(n,e,t,i,s,r,a,o,l){if(t.desert>.41){if(i<45&&i>6.81&&e()<(i>13?.115:.071))bx(n,e,s,r,a,e(1.29,i<11?3.241:6.29));else if(i<32&&e()>.63){let c=e(.214,1.126);if(n.lathe(s,r-.22,a,[[0,c],[c*.79,c*.637],[c*.93,c*.391],[c*.938,0]],e()>.55?11293238:15765845,6,0,1.31,!0),e()<.51)for(let h=0;h<8;h++){let f=pe*h/4;n.tri([s-.1,r,a],[s+.1,r,a+.21],[s+.69*N(f),r+e(.258,.979),a+.68*J(f)],15645269,.29,[0,1,0])}}return!0}if(t.grove>.331){if(i>11&&i<48&&e()<.107+.149*o){let c=(s-Ce(-a))/mt(-a),h=c>0?Qe(4.13,(c-8.36)*1.16):15.749;Id(n,e,s,r,a,e(4.13,lt(h,i>17?15.749:7.18)),l)}else if(i<19&&e()<.259)e()>.502?Rd(n,e,s,r,a,e(.73,3.91),!1):Id(n,e,s,r,a,e(.76,3.669),null);else if(i>=32&&i<97&&e()<.164){let c=e(11,29);n.lathe(s,r-3,a,[[0,c*.114],[c*.713,c*.05],[c,.061]],2232383,6,.087,.89,!0)}return!0}if(t.field>.29){if(Wt(s-Ce(-a))/mt(-a)<8.7)return!0;if(i>9&&i<33&&e()<.086)Jc(n,e,s,r,a,e(1.151,i<17?4.9:8.41));else if(i<24&&e()<.274){let c=e(.241,1.017);n.push(s,r-.06,a,e(-.942,1.112),e(-.417,.197),e(-.248,.367)),n.box(0,0,0,c,c*.637,c*.853,e()>.5?6434867:3879483),n.box(0,.34*c,0,c*.581,.121,c*.512,2168618),n.pop()}return!0}return t.snow>.59&&i<28&&e()<.079?(Rd(n,e,s,r,a,e(1.056,5.57),!0),!0):!1}function*Ld(n,e,t,i,s,r,a,o){let l=(e%gi+gi)%gi,c=l/Ut;yield*Cd(n,e,c,t,i),yield*vd(n,e,c,t,s,r,a,o,i),yield*ed(n,e,c,t),yield*nd(n,e,c,t),yield*md(n,e,c,t,s,r,a,i),(c===26||c===42||c===45)&&id(s,r,e,a,c!==26),yield;let h=gt(e+24);if(h.desert>.198){yield*ld(n,e,c,t,i);for(let f of[-1,1]){for(let u=0;u<4;u++){let d=e+12*u,m=u%2===0;if(!m&&t()<.31||!m&&(c===10&&f<0||c===11&&f>0||c===12&&f<0)||m&&f===-1&&c===11&&u===2)continue;let x=m?t(12,21):t(5,11),g=m?t(27,57):t(14,33),p=Ce(d)+f*(m?t(61,107):t(32,45)*mt(d));Tx(n,t,p,-d,x,x*t(.74,1.07),g*h.desert)}yield}c===10&&Ex(n,e+27,t)}h.bloom>.45&&(yield*$f(n,e,c,i))}var po=[0,2.85,4.5,6.8,9.8,13.6,17.8,22.9,29,36,44,54,66,80,97,117,141,168,202,246,298,362];function Ax(n,e,t,i){let{field:s,gorge:r,snow:a,bloom:o,coast:l,desert:c,grove:h,reef:f,clouds:u}=i,d=n*t,m=N(e*.041+d*.051)+.54*J(e*.098-d*.089)+.27*N(e*.19+d*.133),x=N(e*.015+t*1.91)+.47*J(d*.135+e*.059),g=de(2.8,16,n),p=s+a+o,T=-5.7*l+s*(tn(e)-1.12+g*(m*1.79+x*1.08))+r*(-2.45+g*.74*m)+a*(tn(e)-1.66+g*(m*2.98+x*1.49))+o*(tn(e)-2.17+g*(m*1.92+x*1.764))+h*(tn(e)-2.817+g*(m*2.61+x*1.354)+de(14,41,n)*6)+u*(-24+g*m*6)+f*(tn(e)-7.146+g*(m*1.86+x*1.487)+de(14,47,n)*(11.73+5.913*x))+c*(tn(e)-3.14+g*(m*2.546+x*2.752)-de(39,67,n)*3);if(T+=de(7,38,n)*(s*4+a*8+o*3),T+=de(16+x*6,39+x*5,n)*r*(25+m*3.99+x*8.19),n>37){let b=de(37,123,n),v=N(.016*e+.018*d)+.42*J(.029*d-.061*e)+.227*N(.079*d-.078*e);T+=b*(18.7+13.6*v+4.1*m)*(1+r*.63+a*1.02-c*.706),T+=b*(l*6.6*x+s*5.2)}return i.gorge>0?Zf(T,e,n,t,i.p):T}function wx(n,e,t,i,s,r){let a=N(n*.121+s*e*.37)+N(n*.038-e*.172)*.78+.4*N(n*.213+e*.13),o=st(2439757,4809318,ti(.51+a*.27));i.field>.02&&(o=st(o,st(4334403,11953208,ti(.467+a*.274)),i.field)),i.gorge>.01&&(o=st(o,st(1392455,4818762,ti(a*.32+.55)),i.gorge)),i.bloom>.01&&(o=st(o,st(2365753,8266294,ti(.44+.4*a)),i.bloom));let l=st(5337976,9151893,ti(.32+.31*a));i.coast>.1&&(l=st(l,5806985,i.coast),o=st(o,3503724,i.coast*.75)),o=st(o,l,de(24,42,t));let c=st(10732510,14608107,ti(.66+.235*a));return o=st(o,c,Qe(de(.22,.76,i.snow+.096*a),de(53,68,t))),i.desert>.01&&(o=st(o,st(13128754,16759656,ti(.53+.297*a)),i.desert)),i.reef>.01&&(o=st(o,st(1198439,7394238,ti(.36+.36*a)),i.reef)),i.grove>.01&&(o=st(o,st(1581134,6828905,ti(.41+.392*a)),i.grove)),Ft(o,r(.954,1.041))}function*Cx(n,e,t,i,s,r,a,o,l,c){let h=[];for(let d=-1;d<=17;d++){let m=t+d*3,x=gt(m),g=$e(m*7+i*499);h[d]=po.map((p,T)=>{let b=p>5?g(-.21,.21)*lt(3,p-po[T-1]):0,v=m+(p>5?g(-.65,.65):0),_=[Ce(v)+(p+b)*i,Ax(p+b,v,i,gt(v)),-v];return _.color=wx(v,p,_[1],x,i,g),_})}for(let d=0;d<=16;d++)for(let m=1;m<po.length-1;m++){let x=h[d][m],g=h[d][m-1],p=h[d][m+1],T=h[d-1][m],b=h[d+1][m],v=(g[1]-p[1])/(g[0]-p[0]),_=(T[1]-b[1]-v*(T[0]-b[0]))/(T[2]-b[2]),M=1/Bn(1+v*v+_*_);x.n=[-v*M,M,-_*M]}yield;for(let d=1;d<po.length;d++)for(let m=0;m<16;m++){let E=function(j,H,re){let ae=i===1?Qi(j,H,re):Qi(j,re,H),xe=n.v.length/10,Ne=s(.978,1.026),me=.54+.36*de(13,83,g);for(let X of[j,H,re]){let se=X.n||ae,le=Ft(X.color,Ne);ae[1]<.66&&(le=st(le,ae[1]<.4?4678001:7440777,de(.66,.25,ae[1])*.68)),n.vertex(...X,_t(ae[0],se[0],me),_t(ae[1],se[1],me),_t(ae[2],se[2],me),le,6.65)}n.ix.push(xe,xe+1,xe+2)},w=function(j,H){let re=1-Qe(j,H),ae=lt(j,H),xe=Wt(j-H),Ne=j>H?b:_;return[0,1,2].map(me=>T[me]*re+v[me]*ae+Ne[me]*xe)};m%8===0&&(yield);let x=t+m*3,g=po[d],p=gt(x+1.5),[T,b,v,_]=[h[m][d-1],h[m][d],h[m+1][d],h[m+1][d-1]],M=(T[1]+b[1]+v[1]+_[1])*.25;if(Qe(T[1],b[1],v[1],_[1])<-.1||(E(T,b,v),E(T,v,_),d<3||g>130||M<.55))continue;let[y,S,R]=w(s(.15,.85),s(.1,.9)),D=g<13,U=g>44,B=p.snow+p.gorge,G=s(),z=.5+.28*N(y*.108+x*.141)+.25*J(x*.083-y*.33);if(!(i===-1&&gt(x).p>329&&gt(x).p<398&&g<16)&&!(p.reef>.289||p.clouds>.412||p.coast>.64)&&!Pd(g<10?e:n,s,p,g,y,S,R,z,l)){if(g>7.5&&(!U||g<117)&&G<(.046+(B*.295+p.coast*.368+p.bloom*.257+p.field*.118)*z)*(D?.35:1)&&S>.53){let j=s(D?2.1:3.66,D?4.3:U?12.9:9.68),H=B>.39?p.snow>.27&&s()>.85?4:1:p.bloom>.37?3:p.field>.42&&s()>.491?2:0;if(g>53)for(let re=0;re<4;re++){let[ae,xe,Ne]=w(s(.1,.88),s(.1,.93)),me=j*s(.52,1.08);n.lathe(ae,xe-1.5,Ne,[[0,me*.27,1328198],[me*.47,me*.21,2120023],[me+1,.032,p.snow>.5?15398911:5347674]],3570788,5,0,1,!0)}else{let re=(y-Ce(-R))/mt(-R),ae=i>0&&re<14.621?lt(j,Qe(2.624,3.1+(re-8.3)*1.13)):j;gl(g>29?n:e,s,y,S-.347,R,ae,H,p.snow)}}else g>4&&g<28&&s()<.148&&S>.33&&pr(e,s,y,S,R,s(.37,1.18),p.snow>.49?15662079:p.bloom>.4?15565969:p.field>.3?9874481:4554056);if(g<15&&p.snow+p.bloom>.42){let j=p.snow>.57?11587544:p.field>.4?9546033:10576997,H=p.snow>.7?1:Mn(s(1,7));for(let re=0;re<H;re++){let[ae,xe,Ne]=w(s(.068,.94),s(.057,.95)),me=s(.15,.59),X=s(.038,.089);for(let se=-2;se<=2;se++){let le=ae+se*.102,he=Ne+s(-.16,.16),we=xe+me*s(.612,1.214);if(e.tri([le-.084,xe-.166,he],[le+.084,xe-.166,he],[le+se*.123,we,he],Ft(j,s(.686,1.14)),.19,[0,1,0]),p.snow<.46&&s()>.62){le+=se*.123;let qe=p.bloom>.35?16768449:s()>.45?16776667:16140325;e.quad([le-X,we,he],[le,we-X,he],[le+X,we,he],[le,we+X*1.24,he],qe,.44,[0,.73,.69])}}}}}}let f=t+22;gt(f).gorge>.61&&Math.abs(t/Ut)%2===(i>0?1:0)&&(yield*Jf(n,t,i,c))}function*Dd(n,e,t,i){let s=n*Ut,r=new ln,a=$e(18431+n*1627),o=new ke,l=new ke,c=[],h=[],f=new _l(s),u=(T,b,v,_,M,E)=>h.push(T,b,v+s,_,(M>>16)/255,(M>>8&255)/255,(M&255)/255,E);for(let T of[o,l])T.push(0,0,s);yield*Wf(o,a,s,r,e,c,u),yield;for(let T of[-1,1])yield*Cx(o,l,s,T,a,r,e,c,u,f);if(yield*Ld(o,s,$e(772+n*1701),u,r,e,c,f),f.attach(r,i),h.length){let T=new Dt,b=new ai(new Float32Array(h),8);T.setAttribute("position",new Fn(b,3,0)),T.setAttribute("radius",new Fn(b,1,3)),T.setAttribute("hue",new Fn(b,4,4));let v=new dn(T,t);v.layers.set(3),r.add(v)}yield;let d=o.mesh(e),m=gt(s+24),x=m.grove+m.reef+m.clouds<.299;r.add(d),yield;let g=l.v.length?l.mesh(e):null;g&&(g.layers.set(4),r.add(g));let p=yield*qf(s,e);return r.add(p),yield,{group:r,start:s,animate(T,b,v){r.position.z=b-s;let _=s-v;d.visible=_>-239;let M=_<(m.desert>.3?203:137)&&_>-106;d.layers.set(x?M?0:2:M?4:5),g&&(g.visible=s-v<160&&s-v>-87),p.visible=_<286&&_>-226,p.layers.set(M?0:2);for(let E of c)E(T)},dispose(){r.removeFromParent(),r.traverse(T=>{T.isSprite?(T.material.map?.dispose(),T.material.dispose()):T.geometry?.dispose(),T.userData.ownMaterial&&T.material.dispose()})}}}function Ud(n,e){let t=new Map,i=Yf(e.uniforms),s=new it({uniforms:e.uniforms,transparent:!0,depthWrite:!1,blending:Kt,vertexShader:`
      attribute vec4 hue;
      attribute float radius;
      varying vec4 tint;
      uniform vec2 res;
      uniform float clock;
      void main(){
        vec3 pos=position;
        if(hue.a<0.){
          pos.y+=1.696*sin(clock*.525+position.z*.116);
          pos.x+=2.1*sin(clock*.426+position.z*.062);
        }
        vec4 p=modelViewMatrix*vec4(pos,1.);
        float d=length(p.xyz);
        p.z+=radius*.67;
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(radius*res.y*1.78/max(1.,d),1.,312.);
        tint=abs(hue)*(1.-smoothstep(61.,142.,d))*(.924+.076*sin(clock*2.6+position.x));
      }`,fragmentShader:`
      varying vec4 tint;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(tint.rgb,tint.a*pow(max(0.,1.-r),2.51));
      }`}),r;return function(o,l,c,h=!1){let f=Mn(o/Ut),u=h?4:2;for(let[m,x]of t)(m<f-u||m>f+7)&&(x.dispose(),t.delete(m));for(let m=f-u;m<=f+7;m++){let x=t.get(m);if(!x){let g=r?.id===m?r:{build:Dd(m,e,s,i)};for(;!g.result;){let p=g.build.next();p.done&&(g.result=p.value)}x=g.result,r?.id===m&&(r=null),t.set(m,x),n.add(x.group)}x.animate(c,l,o)}let d=f+8;if(r?.id!==d&&(r={id:d,build:Dd(d,e,s,i)}),!r.result){let m=performance.now()+1.18;do{let x=r.build.next();x.done&&(r.result=x.value)}while(!r.result&&performance.now()<m)}}}function Nd(n,e,t){let i=[],s=$e(57051);for(let a=0;a<16;a++){let o=new ke;o.oval(0,0,0,1,.913,.969,1447217,14,9,24);for(let c=0;c<5;c++){let h=c*De/5+a,f=s(.46,.83);o.oval(.764*J(h),s(-.431,.559),.788*N(h),f,f*.911,f,3485772,11,7,24)}for(let c=0;c<3;c++){let h=c*De/3+a,f=s(.124,.361);o.oval(1.66*J(h),s(-.731,.81),1.64*N(h),f,f,f,2892101,8,4,24)}let l=o.mesh(e);l.layers.set(3),n.add(l),i.push(l)}let r=new F;return function(o,l,c,h){r.set(0,4.915,-3.63).applyQuaternion(t.quaternion).add(t.position);let f=gt(o),u=f.snow+.593*f.clouds+.186*f.coast;for(let d=0;d<i.length;d++){let m=(l*.431+(d+.121*N(d*41.36))/i.length)%1,x=i[d],g=Je(Rn(o,-2.107-m*23.9)),p=d*1.841,T=m*(1.32*N(p)+.987*N(8.52*m-1.348*l)),b=-m*(2.31+6.59*m)+T;x.position.set(...g.at(b,4.886+m*(11.09+1.24*J(p))+N(5.56*m)*.656,0)),x.position.z+=c;let v=x.position.y;x.position.lerp(r,1-de(0,.147,m)),x.position.y=v+.376*(1-de(0,.116,m));let _=(.521+1.633*Bn(m))*(.883+.187*N(d*9.452))*de(0,.042,m);_*=(1-de(.529-.312*u,1-.389*u,m))*(1-de(.06,.91,h))*(1-.33*u),x.scale.set(_*(1.119-.14*h),_*.947,_),x.rotation.y=l*.358+p,x.visible=_>.028}}}function sh(n,e,t=!1){let i=$e(5381),s=[];for(let l=0;l<(t?157:124);l++)s.push(i(),i(),i(),i(0,t?1:.617));let r=new Dt;r.setAttribute("position",new Et(new Float32Array(s.length/4*3),3)),r.setAttribute("seed",new Et(s,4));let a=new it({uniforms:e.uniforms,transparent:!0,depthWrite:!1,blending:Kt,vertexShader:`
      attribute vec4 seed;
      uniform vec2 res;
      uniform float clock;
      uniform vec2 magic;
      varying float fade;
      varying vec3 color;
      void main(){
        float side=seed.x<.5?-1.:1.;
        float time=clock*(.713+seed.y*.972)+seed.z*8.;
        float age=fract(time);
        float bright=step(.633,.5+.5*sin(floor(time)*4.37+seed.w*2.15));
        float smoke=step(.62,seed.w);
        vec3 p=vec3(side*(1.04+age*seed.y*2.41),.139+age*(seed.w*1.612-age),3.532+4.269*age);
        if(smoke>.5){
          p=vec3(-2.413*age+side*age*seed.x*3.34,4.98+age*(4.386+seed.y*4.99),-3.58+age*10.69);
          bright=.93;
        }
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(res.y*(.084+.161*seed.w)/max(.22,-v.z),1.,18.);
        color=mix(vec3(1.,.166,.041),vec3(1.,.851,.317),seed.x);
        fade=(1.-magic.x)*(1.-age)*bright*smoothstep(.014,.141,age);
      }`,fragmentShader:`
      varying float fade;
      varying vec3 color;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        float blade=length(vec2((uv.x+.267*uv.y)*4.,uv.y));
        gl_FragColor=vec4(color,fade*(1.-smoothstep(.026,.472,blade)+.27*(1.-smoothstep(.062,.49,length(uv)))));
      }`}),o=new dn(r,a);o.frustumCulled=!1,o.layers.set(3),n.add(o)}function Rx(n){let e=new ke;e.oval(0,0,0,.101,.083,.399,1513263,8,5,.19,.53),e.oval(0,.056,-.33,.088,.088,.112,1841975,7,4),e.tri([-.059,.071,-.4],[0,.05,-.588],[.059,.06,-.4],15095611);for(let t of[-1,1]){e.tri([0,0,.148],[t*.188,.056,.5],[0,.025,.442],1052968,.25,[0,1,0]);let i=[[0,0,-.19,.136],[.346,.128,-.148,.154],[.69,.156,-.062,.19],[.938,.063,.062,.261],[1.223,-.062,.384,.384]];for(let s=1;s<i.length;s++){let[r,a,o,l]=i[s-1],[c,h,f,u]=i[s];e.quad([t*r,a,o],[t*r,a,l],[t*c,h,u],[t*c,h,f],s<4?723741:12198966,.182,[0,1,0])}}for(let t=9;t<e.v.length;t+=10)e.v[t]+=7;return e.mesh(n)}function Fd(n,e){let t=Rx(e),i=[],s=$e(5553);for(let r=0;r<6;r++){let a=t.clone();a.scale.setScalar(s(.787,1.29)),a.layers.set(3),i.push(a),n.add(a)}return(r,a,o,l)=>{let c=gt(r),h=a*.206-.71;for(let f=0;f<i.length;f++){let u=i[f],d=f*.142;if(u.visible=l<.94,!u.visible)continue;u.scale.setScalar((1-l)*(.886+.176*N(f*57.3)));let m=r+45+19.5*N(a*.132+d)+N(f*41.1)*6.65,x=Ce(m)+J(h+d+pe*.5)*31.22;u.position.set(x,24+3.66*N(a*.647+2.35*f)+c.gorge*9+c.snow*7,o-m),u.rotation.set(.154*J(a*.647+2.35*f),.61*J(h+d),.247*N(h+d)-.104*N(f+a*1.01),"YXZ")}}}function Od(n,e){let t=$e(93232),i=[];for(let o=0;o<1280;o++)i.push(t(-26,26),t(0,28),t(-52,11),t(.16,1));let s=new Dt;s.setAttribute("seed",new Et(i,4)),s.setAttribute("position",new Et(new Float32Array(i.length*.75),3));let r=new it({uniforms:{...e.uniforms,origin:{value:new F}},vertexShader:`
      attribute vec4 seed;
      uniform float clock;
      uniform vec4 regions,ranges;
      uniform vec3 origin;
      uniform vec2 res;
      varying float opacity;
      varying vec3 pigment;
      varying vec3 brush;
      void main(){
        float rain=regions.x+.74*ranges.y;
        float ash=regions.y;
        float sand=regions.z;
        float spores=regions.w;
        float snow=ranges.x;
        float petals=ranges.z;
        float night=ranges.w;
        float speed=.597+.686*seed.w;
        float phi=clock*speed+seed.y;
        float drift=cos(phi)*1.31+1.371*clock;
        vec3 v=seed.xyz+vec3(drift,-clock*(1.562+seed.w),sin(seed.x+clock)*.65);
        if(spores>.346||night>.346){
          v=seed.xyz+vec3(1.39*cos(phi*.855+seed.z),1.69*sin(clock*.52+seed.x),1.37*cos(clock*.51+seed.y));
        }else if(rain>.21){
          v=seed.xyz+vec3(-4.19,-19.3,2.39)*speed*clock;
        }else if(ash>.34){
          v=seed.xyz+vec3(1.291*drift,clock*speed*2.31,cos(phi)*1.441);
        }else if(sand>.34){
          v=seed.xyz+vec3(clock*speed*17.53,cos(phi*.84)*2.77,sin(phi*.16)*6.64);
        }
        vec3 h=mod(v-vec3(origin.x,0.,origin.z),vec3(52.,28.,63.));
        vec3 pos=h+vec3(-26.,3.,-51.)+vec3(origin.x,0.,origin.y);
        vec4 p=viewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*p;
        float small=.102*snow+.221*petals+.071*ash;
        float size=small+.721*rain+.647*sand+.711*spores+.446*night;
        gl_PointSize=clamp(res.y*size*seed.w/max(1.9,-p.z),1.,53.);
        float twinkle=.613+.367*sin(clock*2.15+seed.y*2.89);
        float strength=.647*snow+petals+.409*rain+.421*sand+twinkle*(spores+.469*night+ash);
        opacity=smoothstep(6.,13.,-p.z)*(1.-smoothstep(31.,51.,-p.z))*strength;
        vec3 amber=mix(vec3(1.,.179,.063),vec3(1.,.931,.371),seed.w);
        pigment=vec3(.922,1.,1.)*snow+vec3(.627,.914,1.)*regions.x+vec3(.793,1.,.247)*ranges.y;
        pigment+=mix(vec3(.46,1.,.926),vec3(1.,.416,.793),seed.w)*(spores+night);
        pigment+=mix(vec3(1.,.21,.374),vec3(1.,.887,.762),seed.w)*petals+amber*(ash+sand);
        brush=vec3(sin(phi*1.714)*.843*petals-.29*rain+1.454*sand,gl_PointSize,spores+night);
      }`,fragmentShader:`
      uniform vec4 regions,ranges;
      varying float opacity;
      varying vec3 pigment;
      varying vec3 brush;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        float a=cos(brush.x),b=sin(brush.x);
        vec2 q=mat2(a,b,-b,a)*uv;
        float d=length(uv),edge=clamp(.72/brush.y,.033,.34);
        float shape=1.-smoothstep(.3-edge,.33+edge,d);
        if(brush.z>.346){
          shape=(1.-smoothstep(.025,.103,d))+.449*pow(max(0.,1.-d*2.),2.);
        }else if(regions.x+.74*ranges.y>.21||regions.z>.34){
          float w=.014+edge;
          shape=(1.-smoothstep(.0,w,abs(q.x)))*(1.-smoothstep(.114,.53,abs(q.y)));
        }else if(ranges.z>.3){
          float petal=abs(q.x*1.871)+abs(q.y);
          shape=1.-smoothstep(.409-edge,.449+edge,petal);
        }
        gl_FragColor=vec4(pigment,opacity*shape);
      }`,transparent:!0,depthWrite:!1}),a=new dn(s,r);return a.frustumCulled=!1,a.layers.set(3),n.add(a),(o,l)=>{a.visible=gt(o).reef<.999,r.uniforms.origin.value.set(Ce(o),l-o,-o)}}function Ix(n){let e,t,i,s,r=0,a=-1,o=-80,l=0,c=-1,h=[];function f(){e=n.createGain(),e.gain.value=0,e.connect(n.destination),t=n.createBiquadFilter(),t.type="lowpass",t.frequency.value=14500,t.Q.value=.17,t.connect(e);let v=n.sampleRate;function _(y,S){let R=n.createBuffer(1,Math.ceil(v*y),v),D=R.getChannelData(0);return S(D),R}function M(y,S,R,D="lowpass",U=.71,B=0){let G=n.createBufferSource(),z=n.createBiquadFilter(),j=n.createStereoPanner(),H=n.createGain();return G.buffer=y,G.loop=!0,z.type=D,z.frequency.value=S,z.Q.value=U,H.gain.value=R,j.pan.value=B,G.connect(z).connect(j).connect(H).connect(t),G.start(),{gain:H.gain,frequency:z.frequency}}function E(y,S,R){let D=n.createOscillator(),U=n.createGain();U.gain.value=S,D.frequency.value=R,D.connect(U).connect(y),D.start()}for(let y of[-1,1]){let S=_(6.43+y*.4,G=>{for(let z=0;z<G.length;z++)G[z]=Math.random()*2-1}),R=M(S,474,.123,"lowpass",.55,y*.87);E(R.frequency,182,.093+y*.02),E(R.gain,.041,.125-y*.01);let D=M(S,119,.437,"lowpass",1.26,y*.37);E(D.frequency,12,.85);let U=M(S,1780,.021,"bandpass",.62,y*.61);E(U.gain,.0081,1.7),E(U.frequency,370,.086),h.push({breeze:R,hiss:U,side:y,previous:0});let B=M(S,349,.081,"bandpass",2.43,y*.22);E(B.frequency,59,.117)}let w=_(8*.96,y=>{for(let S=0;S<8;S++)for(let[R,D]of[[0,1],[.123,.83],[.438,.65],[.56,.53],[.68,.31],[.789,.24]]){let U=Math.floor((.96*S+R)*v),B=D*(.67+.25*Math.random());for(let G=0;G<v*.284;G++){let z=G/v,j=2*Math.PI*z,H=.181*Math.sin(j*(113+97*Math.exp(-z*67)))+.083*Math.sin(167*j+.2),re=.061*Math.sin(j*497)+.042*Math.sin(j*813)+.017*Math.sin(j*1573);y[(U+G)%y.length]+=B*Math.min(1,G/45)*((H+.13*(Math.random()-.5))*Math.exp(-z*22)+re*Math.exp(-z*38))}}});i=n.currentTime,M(w,2250,.91,"lowpass",.78,.087)}function u(v,_,M,E,w,y,S=1,R=t){let D=s+v+.012,U=n.createOscillator(),B=n.createGain(),G=n.createStereoPanner();G.pan.value=y,U.frequency.setValueAtTime(_,D),U.frequency.exponentialRampToValueAtTime(_*S,D+E+w*.253),U.frequency.exponentialRampToValueAtTime(_*S*.974,D+E+w),B.gain.setValueAtTime(1e-5,D),B.gain.exponentialRampToValueAtTime(M,D+E),B.gain.exponentialRampToValueAtTime(1e-5,D+E+w),U.connect(B).connect(G).connect(R),U.start(D),U.stop(D+E+w+.021)}function d(v,_,M,E){for(let[w,y]of[[1,1],[1.997,.341],[4.12,.124],[6.646,.052]])u(v,_*w,M*y,.012,4.12/w,E),u(v+.36,_*w,M*y*.237,.049,4.088/w,-E)}function m(){for(let[v,_]of[[146.83,.027],[219.71,.019],[293.66,.014],[349.23,.009],[439.99,.006],[587.33,.0037]])for(let M=0;M<2;M++){let E=s+.051+M*.389,w=n.createOscillator(),y=n.createGain(),S=1.74*_*(M?.219:1),R=n.createStereoPanner();R.pan.value=M?-.47:.22,w.frequency.setValueAtTime(v*.904,E),w.frequency.exponentialRampToValueAtTime(v,E+.178),w.frequency.linearRampToValueAtTime(v*1.006,E+1.07),w.frequency.exponentialRampToValueAtTime(v*.928,E+2.01),y.gain.setValueAtTime(0,E),y.gain.linearRampToValueAtTime(S,E+.233),y.gain.linearRampToValueAtTime(S*.79,E+1.061),y.gain.exponentialRampToValueAtTime(1e-5,E+(M?3.28:2.236)),w.connect(y).connect(R).connect(t),w.start(E),w.stop(E+3.3)}}function x(v,_=n.currentTime){s=_;for(let M of[0,1,2]){let E=[880,659.26,587.33][M],w=.081+M*.143;u(w,E,.047,.013,.759,M===1?.43:-.37,.997),u(w+.002,E*1.997,.008,.011,.311,-.13),u(w+.373,E*.997,.01,.037,1.428,M===1?-.647:.511)}v&&m()}let g=[0,0,-2,-5,0,3,-2,-4,0,0,3,5,0,-2,-4,-5];function p(v,_,M,E,w,y,S,R="sine"){let D=n.createOscillator(),U=n.createGain(),B=n.createStereoPanner();D.type=R,D.frequency.value=_;let G=U.gain;G.setValueAtTime(1e-5,v),G.linearRampToValueAtTime(M,v+E),G.linearRampToValueAtTime(M*.82,v+E+w),G.exponentialRampToValueAtTime(1e-5,v+E+w+y),B.pan.value=S,D.connect(U).connect(B).connect(t),D.start(v),D.stop(v+E+w+y+.041)}function T(v,_){for(i+r*.48<s-.1&&(r=Math.ceil((s-i)/.48));i+r*.48<s+.189;){let E=Math.max(s,i+r*.48)+.021,w=Math.floor(r/8)%g.length,y=r%8,S=73.416*2**(g[w]/12),R=v<681||v>1953,D=R?1:.749;if(y%2===0||R&&y===7){let U=S*(y===7?1.498:1);p(E,U,.078*D,.014,.085,.809,.021,"triangle"),p(E,U*.501,.054*D,.066,.126,1.001,-.076),p(E,U*2,.036,.015,.031,.294,.151)}if(y===0&&(p(E,S*1.998,.024,.866,1.251,4.713,-.446),p(E,S*3.002,.024,.941,1.326,4.894,.479),p(E,293.66,.016,.984,1.173,4.243,.12)),_<.73&&(y===3||y===6||y===7&&w%2===0)){let U=S*[4,5.993,8][y===3?0:y===6?1:2],B=y===6?.49:-.423;p(E,U,.023,.011,.062,.899,B,"triangle"),p(E+.36,U*1.003,.0096,.021,.081,1.614,-B)}r++}}function b(v,_,M,E=n.currentTime){s=E,T(_,M);for(let w of h){let y=de(36,1,Kc(_+1.7,w.side));if(y===w.previous||y>0&&Math.abs(y-w.previous)<.018)continue;w.previous=y;let S=s;w.breeze.gain.setTargetAtTime(.123+.139*y,S,.126),w.breeze.frequency.setTargetAtTime(474+787*y,S,.123),w.hiss.gain.setTargetAtTime(.021+.043*y,S,.145),w.hiss.frequency.setTargetAtTime(1780+773*y,S,.134)}if(Math.abs(M-c)>.002&&(t.frequency.setTargetAtTime(14500*Math.pow(.037,M),s,.153),c=M),a>=0&&_>=a&&_-a<12){for(let w of[144,1001,1777])if(a<w&&_>=w)for(let y=0;y<2;y++){let S=y?220:146.833;for(let R of[1,2,3])u(y*1.943,S*R,.041/(R*R),.548,4.7,y?.56:-.433,y?.783:1.501,e),u(y*1.943+.621,S*R,.012/(R*R),.878,5.43,y?-.74:.615,y?.778:1.486,e)}for(let[w,y]of[[311,293.66],[324,349.23],[355,220],[1998,293.66],[2072,440],[2119,220],[2125,329.63],[2131,293.66]])a<w&&_>=w&&d(0,y,.042,-.497)}if(a=_,M>.288&&v-o>.287){let w=350+Math.random()*479;u(.01,w,.011,.016,.28,Math.random()*1.6-.8,1.51,e),o=v+Math.random()*.422}else if((_>686&&_<1150||_>1382&&_<1652||_>2013&&_<2260)&&v-o>2.636){let w=[0,3,7,5,0,-2,-5,0,7,3][l%10],y=293.66*Math.pow(2,w/12);_<897&&(y*=2),d(0,y,.016,Math.sin(l*1.98)*.79),l%3===1&&d(.557,y*1.497,.009,-.56),l++,o=v}}return f(),{master:e,dispatch:x,scenery:b,reset(){a=-1}}}function Bd(n){let e,t,i=!1,s=!1,r,a=n.querySelector("span");function o(){if(clearTimeout(r),!e)return;let l=t.master;i&&!document.hidden&&!s?(e.resume().catch(()=>{i=!1,o()}),l.gain.setTargetAtTime(.784,e.currentTime,.083)):document.hidden||s?e.suspend():(l.gain.setTargetAtTime(0,e.currentTime,.019),r=setTimeout(()=>e.suspend(),151)),n.setAttribute("aria-pressed",String(i)),a.textContent=i?"Sound on":"Sound off"}return n.hidden=!window.AudioContext,n.addEventListener("click",()=>{e||(e=new AudioContext({latencyHint:"playback"}),t=Ix(e)),i=!i,o()}),document.addEventListener("visibilitychange",o),{dispatch(l){i&&!s&&t.dispatch(l)},scenery(l,c,h){i&&!s&&!document.hidden&&t.scenery(l,c,h)},hold(l){s=l,o()},reset(){t?.reset()}}}function kd(n,e){let t=$e(22118),i=[],s=[];for(let l=0;l<102;l++){let c=l<32,h=c?l*pe/16:t(0,De),f=c?0:t(-.97,.97),u=(c?1.163:t(.432,1.074))*Bn(1-f*f),d=[J(h)*u,N(h)*u,f],m=t(.79,1.084),x=t(0,De);for(let g=0;g<13;g++)i.push(...d),s.push(g/12,m,x,c?1:0)}for(let l=0;l<71;l++)i.push(t(-.16,.16),0,t(-.16,.16)),s.push(l/71,1,0,2);let r=new Dt;r.setAttribute("position",new Et(i,3)),r.setAttribute("seed",new Et(s,4));let a=[[1,.285,.217],[.322,.92,1],[1,.721,.196],[.884,.393,1],[.997,.34,.59]],o=[];for(let l=0;l<5;l++){let c=new it({uniforms:{age:{value:0},res:e.uniforms.res,base:{value:new F(...a[l])}},depthWrite:!1,transparent:!0,blending:Kt,vertexShader:`
        uniform float age;
        uniform vec2 res;
        uniform vec3 base;
        attribute vec4 seed;
        varying vec3 col;
        varying float alpha;
        void main(){
          vec3 pos=position;
          float size;
          if(seed.w>1.5){
            float q=age-seed.x*.681;
            pos.y=q*32.-q*q*5.;
            pos.x+=q*3.9;
            size=.55+.813*pow(1.-seed.x,9.);
            col=vec3(1.,.713,.262);
            alpha=(1.-seed.x)*(1.-smoothstep(-.048,.025,q))*smoothstep(-1.06,-.72,q);
          }else{
            float t=max(0.,age-seed.x*.361);
            float bloom=1.-exp(-t*1.657);
            pos=position*bloom*13.941;
            pos.y+=t*3.6-4.788*t*t;
            pos.x+=t*1.136;
            col=mix(base,vec3(1.,.636,.125),smoothstep(.493,1.723,t)*.793);
            col=mix(col,vec3(1.,.94,.821),.235*seed.w+.635*(1.-bloom));
            size=(.526+.274*seed.w)*(1.-seed.x*.58);
            alpha=pow(1.-seed.x,1.384)*smoothstep(-.033,.131,t)*(1.-smoothstep(.923,2.091,t/seed.y));
            alpha*=.754+.246*cos(seed.z+t*17.);
            if(age<0.)alpha=0.;
          }
          vec4 v=modelViewMatrix*vec4(pos,1.);
          gl_Position=projectionMatrix*v;
          gl_PointSize=clamp(1.787*size*res.y/max(1.,-v.z),1.,43.);
        }`,fragmentShader:`
        varying float alpha;
        varying vec3 col;
        void main(){
          float d=length(gl_PointCoord-.5);
          float g=1.-smoothstep(.046,.164,d)+.61*pow(1.-smoothstep(0.,.5,d),2.);
          gl_FragColor=vec4(col,g*alpha);
        }`}),h=new dn(r,c);h.layers.set(3),h.frustumCulled=!1,n.add(h),o.push(h)}return(l,c)=>{let h=gt(l),f=h.p-48,u=Mn((f-1345)/14);for(let d=0;d<5;d++){let m=u+1-d,x=1345+14*m,g=m%2?1:-1,p=o[(m+505)%5],T=(f-x)/11.614;if(p.visible=m>=0&&m<17&&T>=-1.1&&T<2.531,!p.visible)continue;let b=x+h.cycle*gi,v=ol((Ce(b+12)-Ce(b))/12)-.265,_=82.61+11.48*N(m*31.4174),M=Ce(b)+g*(15+10.772*J(m*1.138));p.position.set(M+_*N(v),32.82+4.821*N(m*2.66),c-b-_*J(v)),p.rotation.y=-v,p.material.uniforms.age.value=T}}}var zd=8833005,rs=6619129,Vd=1714521,Hd=2712730,Px=3569319,Ls=16733500;function Lx(n){let e=new ke,t=$e(5590),i=[[-23,.034,.03,.13],[-22.45,2.18,1.556,.164],[-21.15,3.36,2.995,.14],[-18,4.728,4.881,.25],[-14,5.55,5.83,.37],[-9,5.943,6.218,.453],[-4,5.818,5.971,.53],[1,5.34,5.41,.581],[6,4.453,4.522,.57],[10,3.42,3.55,.423],[14,2.36,2.61,.213],[18,1.561,1.749,-.098],[21,.933,1.269,-.357],[23,.674,.742,-.338],[24.8,.271,.301,-.164],[25,.055,.015,-.138]];function s(o){let l=0;for(;l<i.length-2&&i[l+1][0]<o;)l++;let[c,h,f,u]=i[l],[d,m,x,g]=i[l+1],p=(o-c)/(d-c);return[_t(h,m,p),_t(f,x,p),_t(u,g,p),(x-f)/(d-c)]}let r=(o,l,c=0)=>{let[h,f,u]=s(o);return[o,u+(f+c)*N(l),(h+c)*J(l)]};for(let o=0;o<i.length-1;o++){let l=i[o][0],c=i[o+1][0];for(let h=0;h<48;h++){let f=h*De/48,u=(h+1)*De/48,d=e.v.length/10;for(let[m,x]of[[l,f],[c,f],[c,u],[l,u]]){let g=N(x),p=g+.36*de(-22,-8,m)+.266*de(-9,16,m),T=p<-.034?st(zd,7978456,de(-.66,-.046,p)*.624):p<.049?Vd:st(Px,Vd,de(-.39,.847,g)),b=.5*(s(Qe(-23,m-.02))[3]+s(lt(25,m+.02))[3]);e.vertex(...r(m,x),-b,N(x),J(x),T,.496)}e.ix.push(d,d+1,d+2,d,d+2,d+3)}}for(let o of[-1,1]){let l=f=>o>0?f:pe-f,c=(f,u=0)=>r(f,l(-.34*de(-22,-8,f)-.271*de(-9,16,f)+u),.071);for(let f=0;f<42;f++){let u=f-22.98,d=u+1;e.beam(c(u),c(d),f<14?.167:.15,f<14?Ls:rs,f<14?.97:.961,5),f>14&&f<40&&e.beam(c(u,.118),c(d,.118),.042,rs,.77,5)}for(let f=0;f<8;f++){let u=-1.473+f*.132;for(let d=0;d<26;d++){let m=-21.998+d,x=g=>r(g,l(u-.054*de(-16,2,g)),.049);e.beam(x(m),x(m+1),.042,2045530,.551,4)}}for(let f=0;f<8;f++){let u=-8.6+3.772*f,d=f===0?1.073:.691,m=(x,g,p)=>r(x+.73*N(p*2.31)+g,l(p),.174);for(let x=0;x<16;x++){let g=x*.152-.696,p=g+.152,T=[.14,N(g),o*J(g)];e.quad(m(u,0,g),m(u,d,g),m(u,d,p),m(u,0,p),f%2?Z:Q,.29,T),x>3&&x<11&&e.quad(m(u,d,g),m(u,d+.342,g),m(u,d+.342,p),m(u,d,p),f<4?rs:Ls,.991,T),(x===4||x===9||x===12)&&e.oval(...m(u,.46,g),.189,.141,.116,rs,7,4,1)}}for(let f=0;f<18;f++){let u=-9.713+f*1.621;e.beam(r(u,l(.314),.37),r(u+1.066,l(.314),.37),.071,f%5?rs:Ls,.97,4)}let h=r(-13.143,l(-.063),.151);e.push(...h,o===1?0:pe),ce(e,0,0,0,1.394,.461,P,.821,12),wt(e,0,0,.246,1.262,.187,Ls,1,16),ce(e,0,0,.356,.814,.346,Z,.374,10),ce(e,0,0,.562,.673,.241,rs,1,12),e.box(0,.017,.704,3.883,.146,.073,rs,1),e.pop();for(let f=0;f<3;f++){let u=-18.786+f*1.211;e.beam(r(u,l(.432),.152),r(u-.618,l(.067),.227),.176,Ls,.844,5,.086)}for(let f=0;f<6;f++){let u=-11.42+f*4.516,d=r(u,l(1.437),.023),m=r(u+2.176,l(1.437),.013),x=1.121+(6-f)*.231,g=[d[0]+1.924,d[1]+x,d[2]+o*.469];e.tri(d,m,g,Z,.22,[.28,.61,o]),e.beam(d,g,.086,f%2?rs:ie,.947,5)}for(let f=0;f<2;f++){let u=f===0?[[3.8,-1.36,-6.7,2.84],[6.3,-2.02,-6.26,2.644],[8.65,-2.71,-4.527,2.339],[11.85,-3.49,-1.095,1.865],[13.77,-3.613,1.21,1.133],[14.49,-3.478,3.44,.063]]:[[0,-.364,23.471,1.521],[2,-.191,24.142,2.031],[4.58,.11,24.527,2.143],[7.38,.717,25.17,1.676],[9.59,1.741,26.181,1.224],[11.18,2.536,28.311,.046]],d=(m,x,g)=>{let[p,T,b,v]=u[m];return[b+x*v,T+g*.211*v*Bn(1-x*x),o*p]};for(let m=1;m<u.length;m++)for(let x of[-1,1])for(let g=0;g<6;g++){let p=(g-3)/3,T=(g-2)/3,b=m===u.length-1||g===0?Ls:x===-1?zd:Hd;e.quad(d(m-1,p,x),d(m-1,T,x),d(m,T,x),d(m,p,x),b,.346,[.43*p,x,.122*o])}}}for(let o of[-1,1])e.tri([7.09,4.27,.05],[14.61,2.149,.08],[12.39,7.09,.048],Hd,.16,[0,.1,o]),e.beam([7.09,4.27,.05],[12.39,7.09,.048],.094,Ls,.67,6);for(let o=9;o<e.v.length;o+=10)e.v[o]+=30;let a=e.mesh(n);return a.layers.set(2),a.frustumCulled=!1,a}function Gd(n,e){let t=Lx(e),i=t.clone();n.add(t,i);let s=$e(65),r=[];for(let l=0;l<216;l++)r.push(s(),s(-1,1),s(),s(-1,1));let a=new Dt;a.setAttribute("position",new Et(new Float32Array(r.length*.75),3)),a.setAttribute("seed",new Et(r,4));let o=new dn(a,new it({transparent:!0,depthWrite:!1,blending:Kt,uniforms:e.uniforms,vertexShader:`
      uniform float clock;
      uniform vec2 res;
      attribute vec4 seed;
      varying float a;
      void main(){
        float f=fract(seed.x+.397*clock);
        float side=sign(seed.y);
        vec3 pos=vec3(26.+f*41.,2.+sin((clock-2.521*f)*2.018-3.523)*5.,side*10.);
        pos.yz+=seed.zw*(.433+f*5.);
        pos.z+=side*f*5.;
        vec4 q=modelViewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*q;
        gl_PointSize=clamp(res.y*(.24+.44*seed.z)/max(1.,-q.z),1.,18.);
        a=(1.-f)*(1.-f)*(.673+.327*sin(clock*4.+seed.z*43.));
      }`,fragmentShader:`varying float a;
      void main(){
        vec2 p=abs(gl_PointCoord-.5);
        float d=length(p);
        float ray=min(p.x,p.y)*8.+max(p.x,p.y);
        gl_FragColor=vec4(vec3(.627,.958,1.),a*(1.-smoothstep(.0,.5,ray)+.517*(1.-smoothstep(.0,.45,d))));
      }`}));return o.frustumCulled=!1,o.layers.set(3),t.add(o),(l,c,h)=>{let{cycle:f,p:u}=gt(l),d=u-48,m,x,g,p,T;if(d<246)m=127,x=251,g=1.814,p=46.76,T=1.16;else if(d>811&&d<1076)m=960,x=1047,g=1.246,p=39.17,T=.937;else if(d>1597&&d<1891)m=1756,x=1847,g=1.28,p=34.6,T=.867;else{t.visible=i.visible=!1;return}let b=d-m,v=f*gi,M=(m===127?-22:m===960?-24:7)+Ce(m+v)-Ce(m)-b*g,E=de(-118,-66,b)*(1-de(71,103,b));t.visible=i.visible=E>.001;for(let w=0;w<2;w++){let y=w?i:t,S=c*.826+w*2.4,R=p+N(b*.046)*2.81+6.716*w+.906*N(S);y.scale.setScalar(T*(w?.513:1)*E),y.position.set(M+w*27.1,R,h-(x+b*.445+v)+w*8.46),y.rotation.set(.161*N(S)+.373,-.272+.129*N(S*.62),-.155*J(b*.046)+.086*J(S),"YXZ")}}}function Wd(n,e,t,i,s,r){let a=new ke,o=new ke;rn(a,[[-.337,.072],[-.173,-.169],[.173,-.169],[.337,.072],[.207,.207],[-.213,.207]],.073,.424,Z,2.11,P),a.box(0,.053,.093,.574,.16,.084,P),a.box(0,.048,.151,.379,.05,.046,ge,11),ce(a,0,.046,.157,.079,.039,ge,11,10);for(let _ of[-1,1])a.box(.23*_,.204,-.112,.093,.08,.317,ie,.9),a.box(_*.127,-.136,-.166,.081,.123,.136,ee,2);a.beam([0,.172,-.217],[-.113,.366,-.306],.026,P,0,5),a.oval(-.113,.366,-.306,.041,.04,.04,ot,8,4,11);for(let _=0;_<2;_++){let M=.079-_*.098,E=.571-_*.152;o.quad([0,M-.093,0],[E-.176,M+.025,.042],[E,M+.258,0],[0,M,0],_===0?ie:ee,.821,[0,.2,1]),o.beam([0,M,0],[E,M+.251,0],.034,P,.71,5),_===0&&o.beam([0,M+.003,.021],[E,M+.257,.027],.016,ge,11,5)}let l=a.mesh(e),c=o.mesh(e),h=[];for(let _=0;_<7;_++){let M=l.clone();M.layers.set(3);for(let E of[-1,1]){let w=c.clone();w.position.x=.308*E,w.scale.x=E,w.layers.set(3),M.add(w)}n[0].add(M),h.push(M)}let f=$e(948),u=[];for(let _=0;_<196;_++)u.push(f(),f(),f(),f());let d=new Dt;d.setAttribute("seed",new Et(u,4)),d.setAttribute("position",new Et(new Float32Array(u.length/4*3),3));let m=new it({uniforms:{age:{value:0},scale:{value:1},time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 seed;
      uniform float age;
      uniform float scale;
      uniform float time;
      varying float a;
      varying float mist;
      void main(){
        vec3 pos;
        float size;
        float side=seed.x<.5?-1.:1.;
        mist=step(.633,seed.w);
        if(mist>.5){
          float v=(age-seed.z*.95)/1.23;
          a=.38*smoothstep(0.,.145,v)*(1.-smoothstep(.21,1.,v));
          pos=vec3(.873*side,5.16,-1.819)+vec3((v*(.96+seed.y))*side,v*(2.45+seed.z),v*v*4.44);
          size=(.278+max(v,0.)*1.15);
        }else{
          float shortHop=step(.49,seed.w);
          float v=mix((age-seed.z*1.52)/2.79,fract(.85*time+seed.z),shortHop);
          a=smoothstep(0.,.07,v)*(1.-smoothstep(.47,1.,v));
          pos=vec3(0.,5.31,1.)+vec3(side*v*8.*(.24+seed.y),v*(2.1+6.9*seed.z-3.*v),v*v*10.4);
          pos=mix(pos,vec3(cos(6.*v+seed.x*6.)*(.85+v*.74),4.57+v*(1.8+seed.y),1.+sin(seed.y*6.)+.72*v),shortHop);
          size=.114+.081*sin(19.3*v+seed.z*5.);
        }
        vec4 q=modelViewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*q;
        gl_PointSize=clamp(size*scale/max(1.,-q.z),1.,92.);
      }`,fragmentShader:`
      varying float a; varying float mist;
      void main(){
        vec2 uv=abs(gl_PointCoord-.5)*2.;
        float d=length(uv);
        float star=1.-smoothstep(.0,1.,min(uv.x,uv.y)*6.1+max(uv.x,uv.y));
        if(mist>.5)gl_FragColor=vec4(.471,.648,.79,a*(1.-smoothstep(.11,1.,d)));
        else gl_FragColor=vec4(.287,1.,1.,a*(star+.43*(1.-smoothstep(.04,1.,d))));
      }`}),x=new dn(d,m);x.layers.set(3),x.frustumCulled=!1,n[0].add(x);let g=-23,p=3.8,T=!1,b=0,v=23;if(!s){let _=new Hr,M=new Ze;_.layers.set(4);let E=w=>{M.set(w.clientX/innerWidth*2-1,1-w.clientY/innerHeight*2),_.setFromCamera(M,i);let y=_.intersectObjects(n,!0)[0],S=r.nearest(_.ray,y?y.distance:1/0);return{guest:S,over:!!(y||S)}};t.tabIndex=0,t.setAttribute("role","button"),t.setAttribute("aria-label","Blackout Express. Tap the train to launch the courier drones"),t.addEventListener("pointermove",w=>{if(w.pointerType!=="mouse")return;let{over:y,guest:S}=E(w),R=S?.kind==="panda"?"red panda":S?.kind,D=S?"Signal the "+R+" and launch the drones":y?"Launch courier drones":"";t.title!==D&&(t.style.cursor=y?"pointer":"",t.title=D)}),t.addEventListener("click",w=>{let{guest:y,over:S}=E(w);y&&r.greet(y),S&&(T=!0)}),t.addEventListener("keydown",w=>{(w.key===" "||w.key==="Enter")&&(w.preventDefault(),w.repeat||(T=!0))})}return(_,M)=>{(T&&v>1.43||_>=p)&&(g=_,p=_+[14.66,18.35,12.43,17.19][b%4],M?.dispatch(T||b%2===0),b++),T=!1,v=_-g;for(let E=0;E<h.length;E++){let w=(v-.21-E*.229)/3.08,y=h[E],S=E%2?-1:1;if(y.visible=w>0&&w<1,!y.visible)continue;y.scale.setScalar(de(0,.124,w)*(1-de(.658,1,w))*(.924+.192*N(E*23)));let R=w*(4.211+N(E*3.66)*1.49)+N(w*9+E)*w*.629;y.position.set(S*(.666+7.282*w+.671*N(w*8.43+E)*w),5.21+R,1.06+6.5*w*w),y.rotation.set(-.234+.182*N(w*10+E),.234+S*.421*N(7.31*w),S*(.326*N(8.43*w)+.115),"YXZ"),y.children.forEach((D,U)=>D.rotation.z=(U===0?-1:1)*(.08+.28*N(w*29+E)))}return m.uniforms.scale.value=e.uniforms.res.value.y,m.uniforms.age.value=v,m.uniforms.time.value=_,v}}var Xd=new URLSearchParams(location.search),yr=Xd.get("preview")==="1",mo=document.querySelector("canvas"),qd=mo.getContext("webgl2",{antialias:!0,alpha:!1,depth:!0,powerPreference:"low-power"});qd?Dx():document.getElementById("notice").hidden=!1;function Dx(){let n=bf(Xd),e=document.getElementById("opening"),{scene:t,camera:i,material:s,trainMat:r,glow:a,renderer:o,resize:l,render:c}=yf(mo,qd,yr),h=kf(t,r,a),f=Ud(t,s),u=yr?null:Bd(document.getElementById("sound")),d=Wd(h.cars,r,mo,i,yr,h.cabins),m=wd(t,s),x=Gd(t,s),g=kd(t,s);sh(h.cars[0],r),sh(h.cars[3],r,!0);let p=Nd(t,s,h.cars[3]),T=Fd(t,s),b=Od(t,s),v=Af(i,h.cars),_=0,M=0,E=1;function w(){_=Math.max(1,innerWidth),M=Math.max(1,innerHeight),E=lt(devicePixelRatio||1,yr?1.16:1.78),l(_,M,E),v.fit(_/M)}w();let y=0,S,R,D=!1,U=!1,B=!1,G,z=yr?null:Tf(re,j,H,Ef);z?.(n);function j(me){U=me,u?.hold(U||B),Ne()}function H(me){v.set(me),B||ae()}function re(me){n=me,S=null,u?.reset(),B||ae()}function ae(){let me=Mn(n/Ut)*Ut;(_!==innerWidth||M!==innerHeight)&&w();let X=cf(n);u?.scenery(y,gt(n).p,X.reef),G=d(y,u);let se=h.move(n,y,me,G,X.night||0,i,le=>v.place(n,le,y,me));f(n,me,y,v.view===2),p(se,y,me,X.reef),T(n,y,me,X.reef),m(n,y,me,X.reef),x(n,y,me),g(n,me),b(n,me),c(y,X,me,h.cars[3],h.cars[0]),z?.(n),e&&(e.remove(),e=null)}function xe(me){if(document.hidden||D||U||B||(R=requestAnimationFrame(xe),S!=null&&me-S<(yr?31:12.5)))return;let X=S==null?0:Qe(0,lt(.119,(me-S)*.001));S=me,y+=X,n=Rn(n,X*lf),ae()}function Ne(){cancelAnimationFrame(R),S=null,!document.hidden&&!D&&!U&&!B&&(R=requestAnimationFrame(xe))}mo.addEventListener("webglcontextlost",me=>{me.preventDefault(),B=!0,u?.hold(!0),Ne()}),mo.addEventListener("webglcontextrestored",()=>{B=!1,w(),u?.hold(U),U&&ae(),Ne()}),window.addEventListener("resize",()=>{U&&!B&&ae()}),document.addEventListener("visibilitychange",Ne),window.addEventListener("pageshow",Ne),Ne()}})();

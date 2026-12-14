/* Sunbell Express | Includes Three.js, Copyright 2010-2025 three.js authors. MIT license in three-license.txt */
(()=>{var kh=0,nc=1,Vh=2;var ic=1,Hh=2,Kn=3,_i=0,rn=1,Dt=2,Ei=0,as=1,Yt=2,sc=3,rc=4,Gh=5,ki=100,Wh=101,Xh=102,qh=103,Yh=104,Zh=200,Jh=201,$h=202,Kh=203,Vo=204,Ho=205,jh=206,Qh=207,eu=208,tu=209,nu=210,iu=211,su=212,ru=213,ou=214,ua=0,fa=1,da=2,ls=3,pa=4,ma=5,ga=6,xa=7,oc=0,au=1,lu=2,Ai=0,cu=1,hu=2,uu=3,fu=4,du=5,pu=6,mu=7;var ac=300,ds=301,ps=302,va=303,_a=304,Yr=306,Vi=1e3,Bi=1001,Go=1002,cn=1003,gu=1004;var Zr=1005;var hn=1006,ya=1007;var jn=1008;var Qn=1009,lc=1010,cc=1011,rr=1012,Ma=1013,Cn=1014,ei=1015,or=1016,Sa=1017,ba=1018,ar=1020,hc=35902,uc=1021,fc=1022,Rn=1023,dc=1024,pc=1025,Ks=1026,lr=1027,ms=1028,Ta=1029,mc=1030,Ea=1031;var Aa=1033,Jr=33776,$r=33777,Kr=33778,jr=33779,wa=35840,Ca=35841,Ra=35842,Pa=35843,Ia=36196,Da=37492,La=37496,Ua=37808,Na=37809,Fa=37810,Oa=37811,Ba=37812,za=37813,ka=37814,Va=37815,Ha=37816,Ga=37817,Wa=37818,Xa=37819,qa=37820,Ya=37821,Qr=36492,Za=36494,Ja=36495,gc=36283,$a=36284,Ka=36285,ja=36286;var Nr=2300,Wo=2301,ko=2302,Jl=2400,$l=2401,Kl=2402;var xu=3200,vu=3201;var _u=0,yu=1,wi="",xn="srgb",cs="srgb-linear",Fr="linear",gt="srgb";var os=7680;var jl=519,Mu=512,Su=513,bu=514,eo=515,Tu=516,Eu=517,Au=518,wu=519,Xo=35044;var xc="300 es",Zn=2e3,Or=2001;var yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Al=Math.PI/180,qo=180/Math.PI;function zi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Pd(n,e){return(n%e+e)%e}function wl(n,e,t){return(1-t)*n+t*e}function Yn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var He=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],M=s[1],y=s[4],v=s[7],A=s[2],b=s[5],T=s[8];return r[0]=o*x+a*M+l*A,r[3]=o*g+a*y+l*b,r[6]=o*p+a*v+l*T,r[1]=c*x+h*M+u*A,r[4]=c*g+h*y+u*b,r[7]=c*p+h*v+u*T,r[2]=f*x+d*M+m*A,r[5]=f*g+d*y+m*b,r[8]=f*p+d*v+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new Ge;function vc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cu(){let n=Br("canvas");return n.style.display="block",n}var xh={};function to(n){n in xh||(xh[n]=!0,console.warn(n))}function Ru(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Pu(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Iu(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vh=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){let n={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Fr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cs]:{primaries:e,whitePoint:i,transfer:Fr,toXYZ:vh,fromXYZ:_h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:vh,fromXYZ:_h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}var tt=Id();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Us,Yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Us===void 0&&(Us=Br("canvas")),Us.width=e.width,Us.height=e.height;let s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Us}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vi(t[i]/255)*255):t[i]=vi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dd=0,js=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rl(s[o].image)):r.push(Rl(s[o]))}else r=Rl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ld=0,nn=class n extends yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=hn,o=jn,a=Rn,l=Qn,c=n.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=zi(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=ac;nn.DEFAULT_ANISOTROPY=1;var yt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(d+1)/2,A=(p+1)/2,b=(h+f)/4,T=(u+x)/4,R=(m+g)/4;return y>v&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=T/i):v>A?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=R/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=T/r,s=R/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends yi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new js(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends Zo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zr=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jo=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),b=Math.atan2(A,p*M);g=Math.sin(g*b)/A,a=Math.sin(a*b)/A}let v=a*M;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new F,yh=new kn,Hi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),vo.subVectors(this.max,Cr),Ns.subVectors(e.a,Cr),Fs.subVectors(e.b,Cr),Os.subVectors(e.c,Cr),Di.subVectors(Fs,Ns),Li.subVectors(Os,Fs),ns.subVectors(Ns,Os);let t=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-ns.z,ns.y,Di.z,0,-Di.x,Li.z,0,-Li.x,ns.z,0,-ns.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-ns.y,ns.x,0];return!Il(t,Ns,Fs,Os,vo)||(t=[1,0,0,0,1,0,0,0,1],!Il(t,Ns,Fs,Os,vo))?!1:(_o.crossVectors(Di,Li),t=[_o.x,_o.y,_o.z],Il(t,Ns,Fs,Os,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fi=[new F,new F,new F,new F,new F,new F,new F,new F],On=new F,xo=new Hi,Ns=new F,Fs=new F,Os=new F,Di=new F,Li=new F,ns=new F,Cr=new F,vo=new F,_o=new F,is=new F;function Il(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){is.fromArray(n,r);let a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=e.dot(is),c=t.dot(is),h=i.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ud=new Hi,Rr=new F,Dl=new F,Mi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ud.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Rr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(Dl)),this.expandByPoint(Rr.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new F,Ll=new F,yo=new F,Ui=new F,Ul=new F,Mo=new F,Nl=new F,Qs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ll.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(Ll);let r=e.distanceTo(t)*.5,o=-this.direction.dot(yo),a=Ui.dot(this.direction),l=-Ui.dot(yo),c=Ui.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ll).addScaledVector(yo,f),d}intersectSphere(e,t){di.subVectors(e.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,s,r){Ul.subVectors(t,e),Mo.subVectors(i,e),Nl.crossVectors(Ul,Mo);let o=this.direction.dot(Nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,e);let l=a*this.direction.dot(Mo.crossVectors(Ui,Mo));if(l<0)return null;let c=a*this.direction.dot(Ul.cross(Ui));if(c<0||l+c>o)return null;let h=-a*Ui.dot(Nl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nd,e,Fd)}lookAt(e,t,i){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ni.crossVectors(i,mn),Ni.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ni.crossVectors(i,mn)),Ni.normalize(),So.crossVectors(mn,Ni),s[0]=Ni.x,s[4]=So.x,s[8]=mn.x,s[1]=Ni.y,s[5]=So.y,s[9]=mn.y,s[2]=Ni.z,s[6]=So.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],M=i[3],y=i[7],v=i[11],A=i[15],b=s[0],T=s[4],R=s[8],S=s[12],_=s[1],C=s[5],N=s[9],L=s[13],z=s[2],B=s[6],V=s[10],Z=s[14],H=s[3],ee=s[7],re=s[11],ce=s[15];return r[0]=o*b+a*_+l*z+c*H,r[4]=o*T+a*C+l*B+c*ee,r[8]=o*R+a*N+l*V+c*re,r[12]=o*S+a*L+l*Z+c*ce,r[1]=h*b+u*_+f*z+d*H,r[5]=h*T+u*C+f*B+d*ee,r[9]=h*R+u*N+f*V+d*re,r[13]=h*S+u*L+f*Z+d*ce,r[2]=m*b+x*_+g*z+p*H,r[6]=m*T+x*C+g*B+p*ee,r[10]=m*R+x*N+g*V+p*re,r[14]=m*S+x*L+g*Z+p*ce,r[3]=M*b+y*_+v*z+A*H,r[7]=M*T+y*C+v*B+A*ee,r[11]=M*R+y*N+v*V+A*re,r[15]=M*S+y*L+v*Z+A*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],M=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,y=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,A=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,b=t*M+i*y+s*v+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=M*T,e[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*p-i*f*p)*T,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*T,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*T,e[4]=y*T,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*T,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*T,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*T,e[8]=v*T,e[9]=(m*u*r-h*x*r-m*i*d+t*x*d+h*i*p-t*u*p)*T,e[10]=(o*x*r-m*a*r+m*i*c-t*x*c-o*i*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*d-t*a*d)*T,e[12]=A*T,e[13]=(h*x*s-m*u*s+m*i*f-t*x*f-h*i*g+t*u*g)*T,e[14]=(m*a*s-o*x*s-m*i*l+t*x*l+o*i*g-t*a*g)*T,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,M=l*c,y=l*h,v=l*u,A=i.x,b=i.y,T=i.z;return s[0]=(1-(x+p))*A,s[1]=(d+v)*A,s[2]=(m-y)*A,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+p))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(m+y)*T,s[9]=(g-M)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);let c=1/r,h=1/o,u=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Zn){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,m;if(a===Zn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Or)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Zn){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),f=(t+e)*c,d=(i+s)*h,m,x;if(a===Zn)m=(o+r)*u,x=-2*u;else if(a===Or)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bs=new F,Bn=new at,Nd=new F(0,0,0),Fd=new F(1,1,1),Ni=new F,So=new F,mn=new F,Mh=new at,Sh=new kn,un=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Od=0,bh=new F,zs=new kn,pi=new at,bo=new F,Pr=new F,Bd=new F,zd=new kn,Th=new F(1,0,0),Eh=new F(0,1,0),Ah=new F(0,0,1),wh={type:"added"},kd={type:"removed"},ks={type:"childadded",child:null},Fl={type:"childremoved",child:null},fn=class n extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new un,i=new kn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Ge}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Th,e)}rotateY(e){return this.rotateOnAxis(Eh,e)}rotateZ(e){return this.rotateOnAxis(Ah,e)}translateOnAxis(e,t){return bh.copy(e).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Th,e)}translateY(e){return this.translateOnAxis(Eh,e)}translateZ(e){return this.translateOnAxis(Ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bo.copy(e):bo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Pr,bo,this.up):pi.lookAt(bo,Pr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(pi),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wh),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kd),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wh),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,Bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};fn.DEFAULT_UP=new F(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new F,mi=new F,Ol=new F,gi=new F,Vs=new F,Hs=new F,Ch=new F,Bl=new F,zl=new F,kl=new F,Vl=new yt,Hl=new yt,Gl=new yt,xi=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){zn.subVectors(s,t),mi.subVectors(i,t),Ol.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(mi),l=zn.dot(Ol),c=mi.dot(mi),h=mi.dot(Ol),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Vl.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),Vl.fromBufferAttribute(e,t),Hl.fromBufferAttribute(e,i),Gl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Vl,r.x),o.addScaledVector(Hl,r.y),o.addScaledVector(Gl,r.z),o}static isFrontFacing(e,t,i,s){return zn.subVectors(i,t),mi.subVectors(e,t),zn.cross(mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),zn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,i),Hs.subVectors(r,i),Bl.subVectors(e,i);let l=Vs.dot(Bl),c=Hs.dot(Bl);if(l<=0&&c<=0)return t.copy(i);zl.subVectors(e,s);let h=Vs.dot(zl),u=Hs.dot(zl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Vs,o);kl.subVectors(e,r);let d=Vs.dot(kl),m=Hs.dot(kl);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Hs,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Ch.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Ch,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Vs,o).addScaledVector(Hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},To={h:0,s:0,l:0};function Wl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=Pd(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Wl(o,r,e+1/3),this.g=Wl(o,r,e),this.b=Wl(o,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=xn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let i=Du[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return tt.fromWorkingColorSpace(Kt.copy(this),e),Math.round($e(Kt.r*255,0,255))*65536+Math.round($e(Kt.g*255,0,255))*256+Math.round($e(Kt.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Kt.copy(this),t);let i=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=xn){tt.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,s=Kt.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(To);let i=wl(Fi.h,To.h,t),s=wl(Fi.s,To.s,t),r=wl(Fi.l,To.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new nt;nt.NAMES=Du;var Vd=0,Si=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=as,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Ho,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vo&&(i.blendSrc=this.blendSrc),this.blendDst!==Ho&&(i.blendDst=this.blendDst),this.blendEquation!==ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},kr=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new F,Eo=new He,Hd=0,ln=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xo,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix3(e),this.setXY(t,Eo.x,Eo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xo&&(e.usage=this.usage),e}};var Vr=class extends ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Hr=class extends ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends ln{constructor(e,t,i){super(new Float32Array(e),t,i)}},Gd=0,An=new at,Xl=new fn,Gs=new F,gn=new Hi,Ir=new Hi,kt=new F,St=class n extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vc(e)?Hr:Vr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,i){return An.makeTranslation(e,t,i),this.applyMatrix4(An),this}scale(e,t,i){return An.makeScale(e,t,i),this.applyMatrix4(An),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(gn.min,Ir.min),gn.expandByPoint(kt),kt.addVectors(gn.max,Ir.max),gn.expandByPoint(kt)):(gn.expandByPoint(Ir.min),gn.expandByPoint(Ir.max))}gn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)kt.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(e,c),kt.add(Gs)),s=Math.max(s,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new F,l[R]=new F;let c=new F,h=new F,u=new F,f=new He,d=new He,m=new He,x=new F,g=new F;function p(R,S,_){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,_),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,_),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[R].add(x),a[S].add(x),a[_].add(x),l[R].add(g),l[S].add(g),l[_].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,S=M.length;R<S;++R){let _=M[R],C=_.start,N=_.count;for(let L=C,z=C+N;L<z;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new F,v=new F,A=new F,b=new F;function T(R){A.fromBufferAttribute(s,R),b.copy(A);let S=a[R];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),v.crossVectors(b,S);let C=v.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,S=M.length;R<S;++R){let _=M[R],C=_.start,N=_.count;for(let L=C,z=C+N;L<z;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new ln(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rh=new at,ss=new Qs,Ao=new Mi,Ph=new F,wo=new F,Co=new F,Ro=new F,ql=new F,Po=new F,Ih=new F,Io=new F,It=class extends fn{constructor(e=new St,t=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ql.fromBufferAttribute(u,e),o?Po.addScaledVector(ql,h):Po.addScaledVector(ql.sub(t),h))}t.add(Po)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(Ao.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ao,Ph)===null||ss.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Rh.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Rh),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,A=y;v<A;v+=3){let b=a.getX(v),T=a.getX(v+1),R=a.getX(v+2);s=Do(this,p,e,i,c,h,u,b,T,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let M=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Do(this,o,e,i,c,h,u,M,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,A=y;v<A;v+=3){let b=v,T=v+1,R=v+2;s=Do(this,p,e,i,c,h,u,b,T,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let M=g,y=g+1,v=g+2;s=Do(this,o,e,i,c,h,u,M,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Wd(n,e,t,i,s,r,o,a){let l;if(e.side===rn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===_i,a),l===null)return null;Io.copy(a),Io.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:n}}function Do(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,wo),n.getVertexPosition(l,Co),n.getVertexPosition(c,Ro);let h=Wd(n,e,t,i,wo,Co,Ro,Ih);if(h){let u=new F;xi.getBarycoord(Ih,wo,Co,Ro,u),s&&(h.uv=xi.getInterpolatedAttribute(s,a,l,c,u,new He)),r&&(h.uv1=xi.getInterpolatedAttribute(r,a,l,c,u,new He)),o&&(h.normal=xi.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};xi.getNormal(wo,Co,Ro,f.normal),h.face=f,h.barycoord=u}return h}var tr=class n extends St{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2));function m(x,g,p,M,y,v,A,b,T,R,S){let _=v/T,C=A/R,N=v/2,L=A/2,z=b/2,B=T+1,V=R+1,Z=0,H=0,ee=new F;for(let re=0;re<V;re++){let ce=re*C-L;for(let be=0;be<B;be++){let Ce=be*_-N;ee[x]=Ce*M,ee[g]=ce*y,ee[p]=z,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[g]=0,ee[p]=b>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(be/T),u.push(1-re/R),Z+=1}}for(let re=0;re<R;re++)for(let ce=0;ce<T;ce++){let be=f+ce+B*re,Ce=f+ce+B*(re+1),X=f+(ce+1)+B*(re+1),Q=f+(ce+1)+B*re;l.push(be,Ce,Q),l.push(Ce,X,Q),H+=6}a.addGroup(d,H,S),d+=H,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function gs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function jt(n){let e={};for(let t=0;t<n.length;t++){let i=gs(n[t]);for(let s in i)e[s]=i[s]}return e}function Xd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _c(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Lu={clone:gs,merge:jt},qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=Xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},hs=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new F,Dh=new He,Lh=new He,Xt=class extends hs{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,Lh),t.subVectors(Lh,Dh)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Al*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ws=-90,Xs=1,$o=class extends fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let r=new Xt(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let o=new Xt(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let a=new Xt(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let l=new Xt(Ws,Xs,e,t);l.layers=this.layers,this.add(l);let c=new Xt(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Gr=class extends nn{constructor(e=[],t=ds,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Gr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tr(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Ei});r.uniforms.tEquirect.value=t;let o=new It(s,r),a=t.minFilter;return t.minFilter===jn&&(t.minFilter=hn),new $o(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},an=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zd={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new an;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var us=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xo,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new F,vn=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Yn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wn=class extends Si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qs,Dr=new F,Ys=new F,Zs=new F,Js=new He,Lr=new He,Uu=new at,Lo=new F,Ur=new F,Uo=new F,Uh=new He,Yl=new He,Nh=new He,Vn=class extends fn{constructor(e=new wn){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jn(t,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new vn(i,3,0,!1)),qs.setAttribute("uv",new vn(i,2,3,!1))}this.geometry=qs,this.material=e,this.center=new He(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),Uu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-Zs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;No(Lo.set(-.5,-.5,0),Zs,o,Ys,s,r),No(Ur.set(.5,-.5,0),Zs,o,Ys,s,r),No(Uo.set(.5,.5,0),Zs,o,Ys,s,r),Uh.set(0,0),Yl.set(1,0),Nh.set(1,1);let a=e.ray.intersectTriangle(Lo,Ur,Uo,!1,Dr);if(a===null&&(No(Ur.set(-.5,.5,0),Zs,o,Ys,s,r),Yl.set(0,1),a=e.ray.intersectTriangle(Lo,Uo,Ur,!1,Dr),a===null))return;let l=e.ray.origin.distanceTo(Dr);l<e.near||l>e.far||t.push({distance:l,point:Dr.clone(),uv:xi.getInterpolation(Dr,Lo,Ur,Uo,Uh,Yl,Nh,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function No(n,e,t,i,s,r){Js.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Lr.x=r*Js.x-s*Js.y,Lr.y=s*Js.x+r*Js.y):Lr.copy(Js),n.copy(e),n.x+=Lr.x,n.y+=Lr.y,n.applyMatrix4(Uu)}var Wr=class extends nn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=cn,h=cn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zl=new F,Jd=new F,$d=new Ge,qn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Zl.subVectors(i,t).cross(Jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$d.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new Mi,Fo=new F,Xr=class{constructor(e=new qn,t=new qn,i=new qn,s=new qn,r=new qn,o=new qn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],M=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,g-d,v-p).normalize(),i[1].setComponents(l+r,f+c,g+d,v+p).normalize(),i[2].setComponents(l+o,f+h,g+m,v+M).normalize(),i[3].setComponents(l-o,f-h,g-m,v-M).normalize(),i[4].setComponents(l-a,f-u,g-x,v-y).normalize(),t===Zn)i[5].setComponents(l+a,f+u,g+x,v+y).normalize();else if(t===Or)i[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Fo.x=s.normal.x>0?e.max.x:e.min.x,Fo.y=s.normal.y>0?e.max.y:e.min.y,Fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jo=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fh=new at,Ql=new Qs,Oo=new Mi,Bo=new F,sn=class extends fn{constructor(e=new St,t=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;Fh.copy(s).invert(),Ql.copy(e.ray).applyMatrix4(Fh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);Bo.fromBufferAttribute(u,g),Oh(Bo,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Bo.fromBufferAttribute(u,m),Oh(Bo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oh(n,e,t,i,s,r,o){let a=Ql.distanceSqToPoint(n);if(a<t){let l=new F;Ql.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var bi=class extends nn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ti=class extends nn{constructor(e,t,i=Cn,s,r,o,a=cn,l=cn,c,h=Ks){if(h!==Ks&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var $n=class n extends St{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let M=p*f-o;for(let y=0;y<c;y++){let v=y*u-r;m.push(v,-M,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let y=M+c*p,v=M+c*(p+1),A=M+1+c*(p+1),b=M+1+c*p;d.push(y,v,b),d.push(v,A,b)}this.setIndex(d),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qo=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ea=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Kd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ta=class extends fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $l:r=e,a=2*t-i;break;case Kl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:o=e,l=2*i-t;break;case Kl:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+M*o[c+A]+y*o[l+A]+v*o[u+A];return r}},na=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ia=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zo(t,this.TimeBufferType),this.values=zo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zo(e.times,Array),values:zo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ta(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Nr:t=this.InterpolantFactoryMethodDiscrete;break;case Wo:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Kd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Wo;var Gi=class extends _n{constructor(e,t,i){super(e,t,i)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Nr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};sa.prototype.ValueTypeName="color";var ra=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};ra.prototype.ValueTypeName="number";var oa=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},qr=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends _n{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Nr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends _n{constructor(e,t,i,s){super(e,t,i,s)}};aa.prototype.ValueTypeName="vector";var la=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Nu=new la,ca=class{constructor(e){this.manager=e!==void 0?e:Nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=class extends hs{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ha=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var yc="\\[\\]\\.:\\/",jd=new RegExp("["+yc+"]","g"),Mc="[^"+yc+"]",Qd="[^"+yc.replace("\\.","")+"]",ep=/((?:WC+[\/:])*)/.source.replace("WC",Mc),tp=/(WCOD+)?/.source.replace("WCOD",Qd),np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),sp=new RegExp("^"+ep+tp+np+ip+"$"),rp=["material","materials","bones","map"],ec=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(e){let t=sp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);rp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=ec;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);var Bh=new at,sr=class{constructor(e,t,i=0,s=1/0){this.ray=new Qs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bh),this}intersectObject(e,t=!0,i=[]){return tc(e,this,i,t),i.sort(zh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)tc(e[s],this,i,t);return i.sort(zh),i}};function zh(n,e){return n.distance-e.distance}function tc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)tc(r[o],e,t,!0)}}function Sc(n,e,t,i){let s=op(i);switch(t){case uc:return n*e;case dc:return n*e;case pc:return n*e*2;case ms:return n*e/s.components*s.byteLength;case Ta:return n*e/s.components*s.byteLength;case mc:return n*e*2/s.components*s.byteLength;case Ea:return n*e*2/s.components*s.byteLength;case fc:return n*e*3/s.components*s.byteLength;case Rn:return n*e*4/s.components*s.byteLength;case Aa:return n*e*4/s.components*s.byteLength;case Jr:case $r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kr:case jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ca:case Pa:return Math.max(n,16)*Math.max(e,8)/4;case wa:case Ra:return Math.max(n,8)*Math.max(e,8)/2;case Ia:case Da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case za:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ka:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Va:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case qa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qr:case Za:case Ja:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gc:case $a:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ka:case ja:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function op(n){switch(n){case Qn:case lc:return{byteLength:1,components:1};case rr:case cc:case or:return{byteLength:2,components:1};case Sa:case ba:return{byteLength:2,components:4};case Cn:case Ma:case ei:return{byteLength:4,components:1};case hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function of(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function lp(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hp=`#ifdef USE_ALPHAHASH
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
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mp=`#ifdef USE_AOMAP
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
#endif`,gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
#endif`,vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,bp=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dp=`#define PI 3.141592653589793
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
} // validated`,Lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Up=`vec3 transformedNormal = objectNormal;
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
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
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
}`,Kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,a0=`struct PhysicalMaterial {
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
}`,l0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cm=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`#include <common>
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
}`,mm=`#if DEPTH_PACKING == 3200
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
}`,gm=`#define DISTANCE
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
}`,xm=`#define DISTANCE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`uniform float scale;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,bm=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,Am=`#define MATCAP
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
}`,wm=`#define MATCAP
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
}`,Cm=`#define NORMAL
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
}`,Rm=`#define NORMAL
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
}`,Pm=`#define PHONG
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
}`,Im=`#define PHONG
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
}`,Dm=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Um=`#define TOON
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
}`,Nm=`#define TOON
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
}`,Fm=`uniform float size;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,zm=`uniform vec3 color;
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
}`,km=`uniform float rotation;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:cp,alphahash_pars_fragment:hp,alphamap_fragment:up,alphamap_pars_fragment:fp,alphatest_fragment:dp,alphatest_pars_fragment:pp,aomap_fragment:mp,aomap_pars_fragment:gp,batching_pars_vertex:xp,batching_vertex:vp,begin_vertex:_p,beginnormal_vertex:yp,bsdfs:Mp,iridescence_fragment:Sp,bumpmap_pars_fragment:bp,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:wp,color_fragment:Cp,color_pars_fragment:Rp,color_pars_vertex:Pp,color_vertex:Ip,common:Dp,cube_uv_reflection_fragment:Lp,defaultnormal_vertex:Up,displacementmap_pars_vertex:Np,displacementmap_vertex:Fp,emissivemap_fragment:Op,emissivemap_pars_fragment:Bp,colorspace_fragment:zp,colorspace_pars_fragment:kp,envmap_fragment:Vp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Gp,envmap_pars_vertex:Wp,envmap_physical_pars_fragment:t0,envmap_vertex:Xp,fog_vertex:qp,fog_pars_vertex:Yp,fog_fragment:Zp,fog_pars_fragment:Jp,gradientmap_pars_fragment:$p,lightmap_pars_fragment:Kp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:Qp,lights_pars_begin:e0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:o0,lights_physical_pars_fragment:a0,lights_fragment_begin:l0,lights_fragment_maps:c0,lights_fragment_end:h0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:x0,map_particle_pars_fragment:v0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:y0,morphinstance_vertex:M0,morphcolor_vertex:S0,morphnormal_vertex:b0,morphtarget_pars_vertex:T0,morphtarget_vertex:E0,normal_fragment_begin:A0,normal_fragment_maps:w0,normal_pars_fragment:C0,normal_pars_vertex:R0,normal_vertex:P0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:N0,opaque_fragment:F0,packing:O0,premultiplied_alpha_fragment:B0,project_vertex:z0,dithering_fragment:k0,dithering_pars_fragment:V0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:W0,shadowmap_pars_vertex:X0,shadowmap_vertex:q0,shadowmask_pars_fragment:Y0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:$0,skinnormal_vertex:K0,specularmap_fragment:j0,specularmap_pars_fragment:Q0,tonemapping_fragment:em,tonemapping_pars_fragment:tm,transmission_fragment:nm,transmission_pars_fragment:im,uv_pars_fragment:sm,uv_pars_vertex:rm,uv_vertex:om,worldpos_vertex:am,background_vert:lm,background_frag:cm,backgroundCube_vert:hm,backgroundCube_frag:um,cube_vert:fm,cube_frag:dm,depth_vert:pm,depth_frag:mm,distanceRGBA_vert:gm,distanceRGBA_frag:xm,equirect_vert:vm,equirect_frag:_m,linedashed_vert:ym,linedashed_frag:Mm,meshbasic_vert:Sm,meshbasic_frag:bm,meshlambert_vert:Tm,meshlambert_frag:Em,meshmatcap_vert:Am,meshmatcap_frag:wm,meshnormal_vert:Cm,meshnormal_frag:Rm,meshphong_vert:Pm,meshphong_frag:Im,meshphysical_vert:Dm,meshphysical_frag:Lm,meshtoon_vert:Um,meshtoon_frag:Nm,points_vert:Fm,points_frag:Om,shadow_vert:Bm,shadow_frag:zm,sprite_vert:km,sprite_frag:Vm},he={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},ti={basic:{uniforms:jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:jt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:jt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:jt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:jt([he.points,he.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:jt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:jt([he.common,he.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:jt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:jt([he.sprite,he.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:jt([he.common,he.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:jt([he.lights,he.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ti.physical={uniforms:jt([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Qa={r:0,b:0,g:0},xs=new un,Hm=new at;function Gm(n,e,t,i,s,r,o){let a=new nt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,A=m(y);A===null?p(a,l):A&&A.isColor&&(p(A,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let A=m(v);A&&(A.isCubeTexture||A.mapping===Yr)?(h===void 0&&(h=new It(new tr(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:gs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xs.copy(v.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(xs)),h.material.toneMapped=tt.getTransfer(A.colorSpace)!==gt,(u!==A||f!==A.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new It(new $n(2,2),new Ze({name:"BackgroundMaterial",uniforms:gs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=tt.getTransfer(A.colorSpace)!==gt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(Qa,_c(n)),i.buffers.color.setClear(Qa.r,Qa.g,Qa.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:M}}function Wm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(_,C,N,L,z){let B=!1,V=u(L,N,C);r!==V&&(r=V,c(r.object)),B=d(_,L,N,z),B&&m(_,L,N,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(_,C,N,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,C,N){let L=N.wireframe===!0,z=i[_.id];z===void 0&&(z={},i[_.id]=z);let B=z[C.id];B===void 0&&(B={},z[C.id]=B);let V=B[L];return V===void 0&&(V=f(l()),B[L]=V),V}function f(_){let C=[],N=[],L=[];for(let z=0;z<t;z++)C[z]=0,N[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:L,object:_,attributes:{},index:null}}function d(_,C,N,L){let z=r.attributes,B=C.attributes,V=0,Z=N.getAttributes();for(let H in Z)if(Z[H].location>=0){let re=z[H],ce=B[H];if(ce===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor)),re===void 0||re.attribute!==ce||ce&&re.data!==ce.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function m(_,C,N,L){let z={},B=C.attributes,V=0,Z=N.getAttributes();for(let H in Z)if(Z[H].location>=0){let re=B[H];re===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(re=_.instanceColor));let ce={};ce.attribute=re,re&&re.data&&(ce.data=re.data),z[H]=ce,V++}r.attributes=z,r.attributesNum=V,r.index=L}function x(){let _=r.newAttributes;for(let C=0,N=_.length;C<N;C++)_[C]=0}function g(_){p(_,0)}function p(_,C){let N=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;N[_]=1,L[_]===0&&(n.enableVertexAttribArray(_),L[_]=1),z[_]!==C&&(n.vertexAttribDivisor(_,C),z[_]=C)}function M(){let _=r.newAttributes,C=r.enabledAttributes;for(let N=0,L=C.length;N<L;N++)C[N]!==_[N]&&(n.disableVertexAttribArray(N),C[N]=0)}function y(_,C,N,L,z,B,V){V===!0?n.vertexAttribIPointer(_,C,N,z,B):n.vertexAttribPointer(_,C,N,L,z,B)}function v(_,C,N,L){x();let z=L.attributes,B=N.getAttributes(),V=C.defaultAttributeValues;for(let Z in B){let H=B[Z];if(H.location>=0){let ee=z[Z];if(ee===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){let re=ee.normalized,ce=ee.itemSize,be=e.get(ee);if(be===void 0)continue;let Ce=be.buffer,X=be.type,Q=be.bytesPerElement,ie=X===n.INT||X===n.UNSIGNED_INT||ee.gpuType===Ma;if(ee.isInterleavedBufferAttribute){let se=ee.data,xe=se.stride,Ne=ee.offset;if(se.isInstancedInterleavedBuffer){for(let Ee=0;Ee<H.locationSize;Ee++)p(H.location+Ee,se.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ee=0;Ee<H.locationSize;Ee++)g(H.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let Ee=0;Ee<H.locationSize;Ee++)y(H.location+Ee,ce/H.locationSize,X,re,xe*Q,(Ne+ce/H.locationSize*Ee)*Q,ie)}else{if(ee.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)p(H.location+se,ee.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let se=0;se<H.locationSize;se++)g(H.location+se);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let se=0;se<H.locationSize;se++)y(H.location+se,ce/H.locationSize,X,re,ce*Q,ce/H.locationSize*se*Q,ie)}}else if(V!==void 0){let re=V[Z];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(H.location,re);break;case 3:n.vertexAttrib3fv(H.location,re);break;case 4:n.vertexAttrib4fv(H.location,re);break;default:n.vertexAttrib1fv(H.location,re)}}}}M()}function A(){R();for(let _ in i){let C=i[_];for(let N in C){let L=C[N];for(let z in L)h(L[z].object),delete L[z];delete C[N]}delete i[_]}}function b(_){if(i[_.id]===void 0)return;let C=i[_.id];for(let N in C){let L=C[N];for(let z in L)h(L[z].object),delete L[z];delete C[N]}delete i[_.id]}function T(_){for(let C in i){let N=i[C];if(N[_.id]===void 0)continue;let L=N[_.id];for(let z in L)h(L[z].object),delete L[z];delete N[_.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Xm(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Rn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Qn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ei&&!R)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:b}}function Ym(n){let e=this,t=null,i=0,s=!1,r=!1,o=new qn,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:i,y=M*4,v=p.clippingState||null;l.value=v,v=h(m,f,y,d);for(let A=0;A!==y;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Zm(n){let e=new WeakMap;function t(o,a){return a===va?o.mapping=ds:a===_a&&(o.mapping=ps),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===va||a===_a)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ko(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var hr=4,Fu=[.125,.215,.35,.446,.526,.582],ys=20,bc=new ir,Ou=new nt,Tc=null,Ec=0,Ac=0,wc=!1,_s=(1+Math.sqrt(5))/2,cr=1/_s,Bu=[new F(-_s,cr,0),new F(_s,cr,0),new F(-cr,0,_s),new F(cr,0,_s),new F(0,_s,-cr),new F(0,_s,cr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Jm=new F,nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Jm}=r;Tc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tc,Ec,Ac),this._renderer.xr.enabled=wc,e.scissorTest=!1,el(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:or,format:Rn,colorSpace:cs,depthBuffer:!1},s=zu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$m(r)),this._blurMaterial=Km(r,e,t)}return s}_compileMaterial(e){let t=new It(this._lodPlanes[0],e);this._renderer.compile(t,bc)}_sceneToCubeUV(e,t,i,s,r){let l=new Xt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ou),u.toneMapping=Ai,u.autoClear=!1;let m=new kr({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),x=new It(new tr,m),g=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(Ou),g=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let v=this._cubeSize;el(s,y*v,M>2?v:0,v,v),u.setRenderTarget(s),g&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ds||e.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;el(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,bc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bu[(s-r-1)%Bu.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new It(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ys-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ys;g>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ys}`);let p=[],M=0;for(let T=0;T<ys;++T){let R=T/x,S=Math.exp(-R*R/2);p.push(S),T===0?M+=S:T<g&&(M+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-i;let v=this._sizeLods[s],A=3*v*(s>y-hr?s-y+hr:0),b=4*(this._cubeSize-v);el(t,A,b,3*v,2*v),l.setRenderTarget(t),l.render(u,bc)}};function $m(n){let e=[],t=[],i=[],s=n,r=n-hr+1+Fu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-hr?l=Fu[o-n+hr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*d),y=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let b=0;b<d;b++){let T=b%3*2/3-1,R=b>2?0:-1,S=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];M.set(S,x*m*b),y.set(f,g*m*b);let _=[b,b,b,b,b,b];v.set(_,p*m*b)}let A=new St;A.setAttribute("position",new ln(M,x)),A.setAttribute("uv",new ln(y,g)),A.setAttribute("faceIndex",new ln(v,p)),e.push(A),s>hr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function zu(n,e,t){let i=new qt(n,e,t);return i.texture.mapping=Yr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function el(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Km(n,e,t){let i=new Float32Array(ys),s=new F(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function ku(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Vu(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function jm(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===va||l===_a,h=l===ds||l===ps;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new nl(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new nl(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Qm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&to("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function e1(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let y=0,v=M.length;y<v;y+=3){let A=M[y+0],b=M[y+1],T=M[y+2];f.push(A,b,b,T,T,A)}}else if(m!==void 0){let M=m.array;x=m.version;for(let y=0,v=M.length/3-1;y<v;y+=3){let A=y+0,b=y+1,T=y+2;f.push(A,b,b,T,T,A)}}else return;let g=new(vc(f)?Hr:Vr)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function t1(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*x[M];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function i1(n,e,t){let i=new WeakMap,s=new yt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*A*4*u),T=new zr(b,v,A,u);T.type=ei,T.needsUpdate=!0;let R=y*4;for(let _=0;_<u;_++){let C=g[_],N=p[_],L=M[_],z=v*A*4*_;for(let B=0;B<C.count;B++){let V=B*R;d===!0&&(s.fromBufferAttribute(C,B),b[z+V+0]=s.x,b[z+V+1]=s.y,b[z+V+2]=s.z,b[z+V+3]=0),m===!0&&(s.fromBufferAttribute(N,B),b[z+V+4]=s.x,b[z+V+5]=s.y,b[z+V+6]=s.z,b[z+V+7]=0),x===!0&&(s.fromBufferAttribute(L,B),b[z+V+8]=s.x,b[z+V+9]=s.y,b[z+V+10]=s.z,b[z+V+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new He(v,A)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function s1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var af=new nn,Hu=new Ti(1,1),lf=new zr,cf=new Jo,hf=new Gr,Gu=[],Wu=[],Xu=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function fr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sl(n,e){let t=Wu[e];t===void 0&&(t=new Int32Array(e),Wu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function o1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function a1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function l1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function c1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Yu.set(i),n.uniformMatrix2fv(this.addr,!1,Yu),Bt(t,i)}}function h1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;qu.set(i),n.uniformMatrix3fv(this.addr,!1,qu),Bt(t,i)}}function u1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;Xu.set(i),n.uniformMatrix4fv(this.addr,!1,Xu),Bt(t,i)}}function f1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function d1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function g1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function x1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function v1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function _1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function y1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hu.compareFunction=eo,r=Hu):r=af,t.setTexture2D(e||r,s)}function M1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cf,s)}function S1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||hf,s)}function b1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lf,s)}function T1(n){switch(n){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return x1;case 36295:return v1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return b1}}function E1(n,e){n.uniform1fv(this.addr,e)}function A1(n,e){let t=fr(e,this.size,2);n.uniform2fv(this.addr,t)}function w1(n,e){let t=fr(e,this.size,3);n.uniform3fv(this.addr,t)}function C1(n,e){let t=fr(e,this.size,4);n.uniform4fv(this.addr,t)}function R1(n,e){let t=fr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function P1(n,e){let t=fr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function I1(n,e){let t=fr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function D1(n,e){n.uniform1iv(this.addr,e)}function L1(n,e){n.uniform2iv(this.addr,e)}function U1(n,e){n.uniform3iv(this.addr,e)}function N1(n,e){n.uniform4iv(this.addr,e)}function F1(n,e){n.uniform1uiv(this.addr,e)}function O1(n,e){n.uniform2uiv(this.addr,e)}function B1(n,e){n.uniform3uiv(this.addr,e)}function z1(n,e){n.uniform4uiv(this.addr,e)}function k1(n,e,t){let i=this.cache,s=e.length,r=sl(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||af,r[o])}function V1(n,e,t){let i=this.cache,s=e.length,r=sl(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cf,r[o])}function H1(n,e,t){let i=this.cache,s=e.length,r=sl(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||hf,r[o])}function G1(n,e,t){let i=this.cache,s=e.length,r=sl(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lf,r[o])}function W1(n){switch(n){case 5126:return E1;case 35664:return A1;case 35665:return w1;case 35666:return C1;case 35674:return R1;case 35675:return P1;case 35676:return I1;case 5124:case 35670:return D1;case 35667:case 35671:return L1;case 35668:case 35672:return U1;case 35669:case 35673:return N1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return G1}}var Rc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=T1(t.type)}},Pc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W1(t.type)}},Ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Cc=/(\w+)(\])?(\[|\.)?/g;function Zu(n,e){n.seq.push(e),n.map[e.id]=e}function X1(n,e,t){let i=n.name,s=i.length;for(Cc.lastIndex=0;;){let r=Cc.exec(i),o=Cc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zu(t,c===void 0?new Rc(a,n,e):new Pc(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Ic(a),Zu(t,u)),t=u}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);X1(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ju(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var q1=37297,Y1=0;function Z1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var $u=new Ge;function J1(n){tt._getMatrix($u,tt.workingColorSpace,n);let e=`mat3( ${$u.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Fr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ku(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Z1(n.getShaderSource(e),o)}else return s}function $1(n,e){let t=J1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function K1(n,e){let t;switch(e){case cu:t="Linear";break;case hu:t="Reinhard";break;case uu:t="Cineon";break;case fu:t="ACESFilmic";break;case pu:t="AgX";break;case mu:t="Neutral";break;case du:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tl=new F;function j1(){tt.getLuminanceCoefficients(tl);let n=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function eg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function no(n){return n!==""}function ju(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(n){return n.replace(ng,sg)}var ig=new Map;function sg(n,e){let t=Ye[e];if(t===void 0){let i=ig.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Dc(t)}var rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(n){return n.replace(rg,og)}function og(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ag(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ic?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function lg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ds:case ps:e="ENVMAP_TYPE_CUBE";break;case Yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cg(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ps&&(e="ENVMAP_MODE_REFRACTION"),e}function hg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case oc:e="ENVMAP_BLENDING_MULTIPLY";break;case au:e="ENVMAP_BLENDING_MIX";break;case lu:e="ENVMAP_BLENDING_ADD";break}return e}function ug(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function fg(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ag(t),c=lg(t),h=cg(t),u=hg(t),f=ug(t),d=Q1(t),m=eg(r),x=s.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(no).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(no).join(`
`),p.length>0&&(p+=`
`)):(g=[tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),p=[tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ai?K1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,$1("linearToOutputTexel",t.outputColorSpace),j1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=Dc(o),o=ju(o,t),o=Qu(o,t),a=Dc(a),a=ju(a,t),a=Qu(a,t),o=ef(o),a=ef(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+g+o,v=M+p+a,A=Ju(s,s.VERTEX_SHADER,y),b=Ju(s,s.FRAGMENT_SHADER,v);s.attachShader(x,A),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(C){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x).trim(),L=s.getShaderInfoLog(A).trim(),z=s.getShaderInfoLog(b).trim(),B=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,b);else{let Z=Ku(s,A,"vertex"),H=Ku(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+Z+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(L===""||z==="")&&(V=!1);V&&(C.diagnostics={runnable:B,programLog:N,vertexShader:{log:L,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(A),s.deleteShader(b),R=new ur(s,x),S=tg(s,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,q1)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=b,this}var dg=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Uc(e),t.set(e,i)),i}},Uc=class{constructor(e){this.id=dg++,this.code=e,this.usedTimes=0}};function pg(n,e,t,i,s,r,o){let a=new er,l=new Lc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,_,C,N,L){let z=N.fog,B=L.geometry,V=S.isMeshStandardMaterial?N.environment:null,Z=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),H=Z&&Z.mapping===Yr?Z.image.height:null,ee=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let re=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ce=re!==void 0?re.length:0,be=0;B.morphAttributes.position!==void 0&&(be=1),B.morphAttributes.normal!==void 0&&(be=2),B.morphAttributes.color!==void 0&&(be=3);let Ce,X,Q,ie;if(ee){let mt=ti[ee];Ce=mt.vertexShader,X=mt.fragmentShader}else Ce=S.vertexShader,X=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),ie=l.getFragmentShaderID(S);let se=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Ne=L.isInstancedMesh===!0,Ee=L.isBatchedMesh===!0,st=!!S.map,rt=!!S.matcap,ke=!!Z,I=!!S.aoMap,ct=!!S.lightMap,De=!!S.bumpMap,Ve=!!S.normalMap,Ae=!!S.displacementMap,pt=!!S.emissiveMap,Te=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,G=S.clearcoat>0,K=S.dispersion>0,te=S.iridescence>0,$=S.sheen>0,Re=S.transmission>0,de=E&&!!S.anisotropyMap,_e=G&&!!S.clearcoatMap,Qe=G&&!!S.clearcoatNormalMap,ae=G&&!!S.clearcoatRoughnessMap,ye=te&&!!S.iridescenceMap,Le=te&&!!S.iridescenceThicknessMap,Be=$&&!!S.sheenColorMap,Me=$&&!!S.sheenRoughnessMap,je=!!S.specularMap,qe=!!S.specularColorMap,Mt=!!S.specularIntensityMap,U=Re&&!!S.transmissionMap,pe=Re&&!!S.thicknessMap,J=!!S.gradientMap,j=!!S.alphaMap,ge=S.alphaTest>0,me=!!S.alphaHash,We=!!S.extensions,Rt=Ai;S.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Rt=n.toneMapping);let Jt={shaderID:ee,shaderType:S.type,shaderName:S.name,vertexShader:Ce,fragmentShader:X,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:ie,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ee,batchingColor:Ee&&L._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&L.instanceColor!==null,instancingMorph:Ne&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:cs,alphaToCoverage:!!S.alphaToCoverage,map:st,matcap:rt,envMap:ke,envMapMode:ke&&Z.mapping,envMapCubeUVHeight:H,aoMap:I,lightMap:ct,bumpMap:De,normalMap:Ve,displacementMap:f&&Ae,emissiveMap:pt,normalMapObjectSpace:Ve&&S.normalMapType===yu,normalMapTangentSpace:Ve&&S.normalMapType===_u,metalnessMap:Te,roughnessMap:P,anisotropy:E,anisotropyMap:de,clearcoat:G,clearcoatMap:_e,clearcoatNormalMap:Qe,clearcoatRoughnessMap:ae,dispersion:K,iridescence:te,iridescenceMap:ye,iridescenceThicknessMap:Le,sheen:$,sheenColorMap:Be,sheenRoughnessMap:Me,specularMap:je,specularColorMap:qe,specularIntensityMap:Mt,transmission:Re,transmissionMap:U,thicknessMap:pe,gradientMap:J,opaque:S.transparent===!1&&S.blending===as&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:ge,alphaHash:me,combine:S.combine,mapUv:st&&x(S.map.channel),aoMapUv:I&&x(S.aoMap.channel),lightMapUv:ct&&x(S.lightMap.channel),bumpMapUv:De&&x(S.bumpMap.channel),normalMapUv:Ve&&x(S.normalMap.channel),displacementMapUv:Ae&&x(S.displacementMap.channel),emissiveMapUv:pt&&x(S.emissiveMap.channel),metalnessMapUv:Te&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:de&&x(S.anisotropyMap.channel),clearcoatMapUv:_e&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Me&&x(S.sheenRoughnessMap.channel),specularMapUv:je&&x(S.specularMap.channel),specularColorMapUv:qe&&x(S.specularColorMap.channel),specularIntensityMapUv:Mt&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:pe&&x(S.thicknessMap.channel),alphaMapUv:j&&x(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ve||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(st||j),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:xe,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:be,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Rt,decodeVideoTexture:st&&S.map.isVideoTexture===!0&&tt.getTransfer(S.map.colorSpace)===gt,decodeVideoTextureEmissive:pt&&S.emissiveMap.isVideoTexture===!0&&tt.getTransfer(S.emissiveMap.colorSpace)===gt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Dt,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:We&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&S.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function p(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)_.push(C),_.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(_,S),y(_,S),_.push(n.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function M(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function y(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let _=m[S.type],C;if(_){let N=ti[_];C=Lu.clone(N.uniforms)}else C=S.uniforms;return C}function A(S,_){let C;for(let N=0,L=h.length;N<L;N++){let z=h[N];if(z.cacheKey===_){C=z,++C.usedTimes;break}}return C===void 0&&(C=new fg(n,_,S,r),h.push(C)),C}function b(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:R}}function mg(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function gg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function nf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function sf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,m,x,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||gg),i.length>1&&i.sort(f||nf),s.length>1&&s.sort(f||nf)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function xg(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new sf,n.set(i,[o])):s>=r.length?(o=new sf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function vg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new nt};break;case"SpotLight":t={position:new F,direction:new F,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function _g(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yg=0;function Mg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Sg(n){let e=new vg,t=_g(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new at,o=new at;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,M=0,y=0,v=0,A=0,b=0,T=0;c.sort(Mg);for(let S=0,_=c.length;S<_;S++){let C=c[S],N=C.color,L=C.intensity,z=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*L,u+=N.g*L,f+=N.b*L;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],L);T++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,H=t.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=C.shadow.matrix,M++}i.directional[d]=V,d++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(N).multiplyScalar(L),V.distance=z,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[x]=V;let Z=C.shadow;if(C.map&&(i.spotLightMap[A]=C.map,A++,Z.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[x]=Z.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=B,v++}x++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(N).multiplyScalar(L),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=V,g++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let Z=C.shadow,H=t.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=C.shadow.matrix,y++}i.point[m]=V,m++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(L),V.groundColor.copy(C.groundColor).multiplyScalar(L),i.hemi[p]=V,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==A||R.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+A-b,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=A,R.numLightProbes=T,i.version=yg++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let y=c[p];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function rf(n){let e=new Sg(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function bg(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new rf(n),e.set(s,[a])):r>=o.length?(a=new rf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eg=`uniform sampler2D shadow_pass;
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
}`;function Ag(n,e,t){let i=new Xr,s=new He,r=new He,o=new yt,a=new Qo({depthPacking:vu}),l=new ea,c={},h=t.maxTextureSize,u={[_i]:rn,[rn]:_i,[Dt]:Dt},f=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Tg,fragmentShader:Eg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new St;m.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new It(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ic;let p=this.type;this.render=function(b,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let S=n.getRenderTarget(),_=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ei),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==Kn&&this.type===Kn,z=p===Kn&&this.type!==Kn;for(let B=0,V=b.length;B<V;B++){let Z=b[B],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ee=H.getFrameExtents();if(s.multiply(ee),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y)),H.map===null||L===!0||z===!0){let ce=this.type!==Kn?{minFilter:cn,magFilter:cn}:{};H.map!==null&&H.map.dispose(),H.map=new qt(s.x,s.y,ce),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let re=H.getViewportCount();for(let ce=0;ce<re;ce++){let be=H.getViewport(ce);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),N.viewport(o),H.updateMatrices(Z,ce),i=H.getFrustum(),v(T,R,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Kn&&M(H,R),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,_,C)};function M(b,T){let R=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new qt(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(T,null,R,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(T,null,R,d,x,null)}function y(b,T,R,S){let _=null,C=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)_=C;else if(_=R.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=_.uuid,L=T.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let B=z[L];B===void 0&&(B=_.clone(),z[L]=B,T.addEventListener("dispose",A)),_=B}if(_.visible=T.visible,_.wireframe=T.wireframe,S===Kn?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:u[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=n.properties.get(_);N.light=R}return _}function v(b,T,R,S,_){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===Kn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let L=e.update(b),z=b.material;if(Array.isArray(z)){let B=L.groups;for(let V=0,Z=B.length;V<Z;V++){let H=B[V],ee=z[H.materialIndex];if(ee&&ee.visible){let re=y(b,ee,S,_);b.onBeforeShadow(n,b,T,R,L,re,H),n.renderBufferDirect(R,null,L,re,b,H),b.onAfterShadow(n,b,T,R,L,re,H)}}}else if(z.visible){let B=y(b,z,S,_);b.onBeforeShadow(n,b,T,R,L,B,null),n.renderBufferDirect(R,null,L,B,b,null),b.onAfterShadow(n,b,T,R,L,B,null)}}let N=b.children;for(let L=0,z=N.length;L<z;L++)v(N[L],T,R,S,_)}function A(b){b.target.removeEventListener("dispose",A);for(let R in c){let S=c[R],_=b.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var wg={[ua]:fa,[da]:ga,[pa]:xa,[ls]:ma,[fa]:ua,[ga]:da,[xa]:pa,[ma]:ls};function Cg(n,e){function t(){let U=!1,pe=new yt,J=null,j=new yt(0,0,0,0);return{setMask:function(ge){J!==ge&&!U&&(n.colorMask(ge,ge,ge,ge),J=ge)},setLocked:function(ge){U=ge},setClear:function(ge,me,We,Rt,Jt){Jt===!0&&(ge*=Rt,me*=Rt,We*=Rt),pe.set(ge,me,We,Rt),j.equals(pe)===!1&&(n.clearColor(ge,me,We,Rt),j.copy(pe))},reset:function(){U=!1,J=null,j.set(-1,0,0,0)}}}function i(){let U=!1,pe=!1,J=null,j=null,ge=null;return{setReversed:function(me){if(pe!==me){let We=e.get("EXT_clip_control");me?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),pe=me;let Rt=ge;ge=null,this.setClear(Rt)}},getReversed:function(){return pe},setTest:function(me){me?se(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(me){J!==me&&!U&&(n.depthMask(me),J=me)},setFunc:function(me){if(pe&&(me=wg[me]),j!==me){switch(me){case ua:n.depthFunc(n.NEVER);break;case fa:n.depthFunc(n.ALWAYS);break;case da:n.depthFunc(n.LESS);break;case ls:n.depthFunc(n.LEQUAL);break;case pa:n.depthFunc(n.EQUAL);break;case ma:n.depthFunc(n.GEQUAL);break;case ga:n.depthFunc(n.GREATER);break;case xa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=me}},setLocked:function(me){U=me},setClear:function(me){ge!==me&&(pe&&(me=1-me),n.clearDepth(me),ge=me)},reset:function(){U=!1,J=null,j=null,ge=null,pe=!1}}}function s(){let U=!1,pe=null,J=null,j=null,ge=null,me=null,We=null,Rt=null,Jt=null;return{setTest:function(mt){U||(mt?se(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(mt){pe!==mt&&!U&&(n.stencilMask(mt),pe=mt)},setFunc:function(mt,Nn,ui){(J!==mt||j!==Nn||ge!==ui)&&(n.stencilFunc(mt,Nn,ui),J=mt,j=Nn,ge=ui)},setOp:function(mt,Nn,ui){(me!==mt||We!==Nn||Rt!==ui)&&(n.stencilOp(mt,Nn,ui),me=mt,We=Nn,Rt=ui)},setLocked:function(mt){U=mt},setClear:function(mt){Jt!==mt&&(n.clearStencil(mt),Jt=mt)},reset:function(){U=!1,pe=null,J=null,j=null,ge=null,me=null,We=null,Rt=null,Jt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,y=null,v=null,A=null,b=null,T=new nt(0,0,0),R=0,S=!1,_=null,C=null,N=null,L=null,z=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=Z>=2);let ee=null,re={},ce=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),Ce=new yt().fromArray(ce),X=new yt().fromArray(be);function Q(U,pe,J,j){let ge=new Uint8Array(4),me=n.createTexture();n.bindTexture(U,me),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<J;We++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(pe+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return me}let ie={};ie[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),ie[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ie[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(ls),De(!1),Ve(nc),se(n.CULL_FACE),I(Ei);function se(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function xe(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ne(U,pe){return u[U]!==pe?(n.bindFramebuffer(U,pe),u[U]=pe,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pe),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ee(U,pe){let J=d,j=!1;if(U){J=f.get(pe),J===void 0&&(J=[],f.set(pe,J));let ge=U.textures;if(J.length!==ge.length||J[0]!==n.COLOR_ATTACHMENT0){for(let me=0,We=ge.length;me<We;me++)J[me]=n.COLOR_ATTACHMENT0+me;J.length=ge.length,j=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,j=!0);j&&n.drawBuffers(J)}function st(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let rt={[ki]:n.FUNC_ADD,[Wh]:n.FUNC_SUBTRACT,[Xh]:n.FUNC_REVERSE_SUBTRACT};rt[qh]=n.MIN,rt[Yh]=n.MAX;let ke={[Zh]:n.ZERO,[Jh]:n.ONE,[$h]:n.SRC_COLOR,[Vo]:n.SRC_ALPHA,[nu]:n.SRC_ALPHA_SATURATE,[eu]:n.DST_COLOR,[jh]:n.DST_ALPHA,[Kh]:n.ONE_MINUS_SRC_COLOR,[Ho]:n.ONE_MINUS_SRC_ALPHA,[tu]:n.ONE_MINUS_DST_COLOR,[Qh]:n.ONE_MINUS_DST_ALPHA,[iu]:n.CONSTANT_COLOR,[su]:n.ONE_MINUS_CONSTANT_COLOR,[ru]:n.CONSTANT_ALPHA,[ou]:n.ONE_MINUS_CONSTANT_ALPHA};function I(U,pe,J,j,ge,me,We,Rt,Jt,mt){if(U===Ei){x===!0&&(xe(n.BLEND),x=!1);return}if(x===!1&&(se(n.BLEND),x=!0),U!==Gh){if(U!==g||mt!==S){if((p!==ki||v!==ki)&&(n.blendEquation(n.FUNC_ADD),p=ki,v=ki),mt)switch(U){case as:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yt:n.blendFunc(n.ONE,n.ONE);break;case sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case as:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,y=null,A=null,b=null,T.set(0,0,0),R=0,g=U,S=mt}return}ge=ge||pe,me=me||J,We=We||j,(pe!==p||ge!==v)&&(n.blendEquationSeparate(rt[pe],rt[ge]),p=pe,v=ge),(J!==M||j!==y||me!==A||We!==b)&&(n.blendFuncSeparate(ke[J],ke[j],ke[me],ke[We]),M=J,y=j,A=me,b=We),(Rt.equals(T)===!1||Jt!==R)&&(n.blendColor(Rt.r,Rt.g,Rt.b,Jt),T.copy(Rt),R=Jt),g=U,S=!1}function ct(U,pe){U.side===Dt?xe(n.CULL_FACE):se(n.CULL_FACE);let J=U.side===rn;pe&&(J=!J),De(J),U.blending===as&&U.transparent===!1?I(Ei):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let j=U.stencilWrite;a.setTest(j),j&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),pt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(U){_!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),_=U)}function Ve(U){U!==kh?(se(n.CULL_FACE),U!==C&&(U===nc?n.cullFace(n.BACK):U===Vh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),C=U}function Ae(U){U!==N&&(V&&n.lineWidth(U),N=U)}function pt(U,pe,J){U?(se(n.POLYGON_OFFSET_FILL),(L!==pe||z!==J)&&(n.polygonOffset(pe,J),L=pe,z=J)):xe(n.POLYGON_OFFSET_FILL)}function Te(U){U?se(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function P(U){U===void 0&&(U=n.TEXTURE0+B-1),ee!==U&&(n.activeTexture(U),ee=U)}function E(U,pe,J){J===void 0&&(ee===null?J=n.TEXTURE0+B-1:J=ee);let j=re[J];j===void 0&&(j={type:void 0,texture:void 0},re[J]=j),(j.type!==U||j.texture!==pe)&&(ee!==J&&(n.activeTexture(J),ee=J),n.bindTexture(U,pe||ie[U]),j.type=U,j.texture=pe)}function G(){let U=re[ee];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Qe(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(U){Ce.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ce.copy(U))}function Me(U){X.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),X.copy(U))}function je(U,pe){let J=c.get(pe);J===void 0&&(J=new WeakMap,c.set(pe,J));let j=J.get(U);j===void 0&&(j=n.getUniformBlockIndex(pe,U.name),J.set(U,j))}function qe(U,pe){let j=c.get(pe).get(U);l.get(pe)!==j&&(n.uniformBlockBinding(pe,j,U.__bindingPointIndex),l.set(pe,j))}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ee=null,re={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,y=null,v=null,A=null,b=null,T=new nt(0,0,0),R=0,S=!1,_=null,C=null,N=null,L=null,z=null,Ce.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:xe,bindFramebuffer:Ne,drawBuffers:Ee,useProgram:st,setBlending:I,setMaterial:ct,setFlipSided:De,setCullFace:Ve,setLineWidth:Ae,setPolygonOffset:pt,setScissorTest:Te,activeTexture:P,bindTexture:E,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:te,texImage2D:ye,texImage3D:Le,updateUBOMapping:je,uniformBlockBinding:qe,texStorage2D:Qe,texStorage3D:ae,texSubImage2D:$,texSubImage3D:Re,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:Be,viewport:Me,reset:Mt}}function Rg(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return d?new OffscreenCanvas(P,E):Br("canvas")}function x(P,E,G){let K=1,te=Te(P);if((te.width>G||te.height>G)&&(K=G/Math.max(te.width,te.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(K*te.width),Re=Math.floor(K*te.height);u===void 0&&(u=m($,Re));let de=E?m($,Re):u;return de.width=$,de.height=Re,de.getContext("2d").drawImage(P,0,0,$,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+$+"x"+Re+")."),de}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,E,G,K,te=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=E;if(E===n.RED&&(G===n.FLOAT&&($=n.R32F),G===n.HALF_FLOAT&&($=n.R16F),G===n.UNSIGNED_BYTE&&($=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.R8UI),G===n.UNSIGNED_SHORT&&($=n.R16UI),G===n.UNSIGNED_INT&&($=n.R32UI),G===n.BYTE&&($=n.R8I),G===n.SHORT&&($=n.R16I),G===n.INT&&($=n.R32I)),E===n.RG&&(G===n.FLOAT&&($=n.RG32F),G===n.HALF_FLOAT&&($=n.RG16F),G===n.UNSIGNED_BYTE&&($=n.RG8)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RG8UI),G===n.UNSIGNED_SHORT&&($=n.RG16UI),G===n.UNSIGNED_INT&&($=n.RG32UI),G===n.BYTE&&($=n.RG8I),G===n.SHORT&&($=n.RG16I),G===n.INT&&($=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGB8UI),G===n.UNSIGNED_SHORT&&($=n.RGB16UI),G===n.UNSIGNED_INT&&($=n.RGB32UI),G===n.BYTE&&($=n.RGB8I),G===n.SHORT&&($=n.RGB16I),G===n.INT&&($=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGBA8UI),G===n.UNSIGNED_SHORT&&($=n.RGBA16UI),G===n.UNSIGNED_INT&&($=n.RGBA32UI),G===n.BYTE&&($=n.RGBA8I),G===n.SHORT&&($=n.RGBA16I),G===n.INT&&($=n.RGBA32I)),E===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),E===n.RGBA){let Re=te?Fr:tt.getTransfer(K);G===n.FLOAT&&($=n.RGBA32F),G===n.HALF_FLOAT&&($=n.RGBA16F),G===n.UNSIGNED_BYTE&&($=Re===gt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(P,E){let G;return P?E===null||E===Cn||E===ar?G=n.DEPTH24_STENCIL8:E===ei?G=n.DEPTH32F_STENCIL8:E===rr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Cn||E===ar?G=n.DEPTH_COMPONENT24:E===ei?G=n.DEPTH_COMPONENT32F:E===rr&&(G=n.DEPTH_COMPONENT16),G}function A(P,E){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==hn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function b(P){let E=P.target;E.removeEventListener("dispose",b),R(E),E.isVideoTexture&&h.delete(E)}function T(P){let E=P.target;E.removeEventListener("dispose",T),_(E)}function R(P){let E=i.get(P);if(E.__webglInit===void 0)return;let G=P.source,K=f.get(G);if(K){let te=K[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(P),Object.keys(K).length===0&&f.delete(G)}i.remove(P)}function S(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let G=P.source,K=f.get(G);delete K[E.__cacheKey],o.memory.textures--}function _(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let te=0;te<E.__webglFramebuffer[K].length;te++)n.deleteFramebuffer(E.__webglFramebuffer[K][te]);else n.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)n.deleteFramebuffer(E.__webglFramebuffer[K]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=P.textures;for(let K=0,te=G.length;K<te;K++){let $=i.get(G[K]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(G[K])}i.remove(P)}let C=0;function N(){C=0}function L(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function z(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function B(P,E){let G=i.get(P);if(P.isVideoTexture&&Ae(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,P,E);return}}t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function V(P,E){let G=i.get(P);if(P.version>0&&G.__version!==P.version){X(G,P,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function Z(P,E){let G=i.get(P);if(P.version>0&&G.__version!==P.version){X(G,P,E);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function H(P,E){let G=i.get(P);if(P.version>0&&G.__version!==P.version){Q(G,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let ee={[Vi]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[Go]:n.MIRRORED_REPEAT},re={[cn]:n.NEAREST,[gu]:n.NEAREST_MIPMAP_NEAREST,[Zr]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[ya]:n.LINEAR_MIPMAP_NEAREST,[jn]:n.LINEAR_MIPMAP_LINEAR},ce={[Mu]:n.NEVER,[wu]:n.ALWAYS,[Su]:n.LESS,[eo]:n.LEQUAL,[bu]:n.EQUAL,[Au]:n.GEQUAL,[Tu]:n.GREATER,[Eu]:n.NOTEQUAL};function be(P,E){if(E.type===ei&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===hn||E.magFilter===ya||E.magFilter===Zr||E.magFilter===jn||E.minFilter===hn||E.minFilter===ya||E.minFilter===Zr||E.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ee[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ee[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ee[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,re[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,re[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===cn||E.minFilter!==Zr&&E.minFilter!==jn||E.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ce(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",b));let K=E.source,te=f.get(K);te===void 0&&(te={},f.set(K,te));let $=z(E);if($!==P.__cacheKey){te[$]===void 0&&(te[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),te[$].usedTimes++;let Re=te[P.__cacheKey];Re!==void 0&&(te[P.__cacheKey].usedTimes--,Re.usedTimes===0&&S(E)),P.__cacheKey=$,P.__webglTexture=te[$].texture}return G}function X(P,E,G){let K=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=n.TEXTURE_3D);let te=Ce(P,E),$=E.source;t.bindTexture(K,P.__webglTexture,n.TEXTURE0+G);let Re=i.get($);if($.version!==Re.__version||te===!0){t.activeTexture(n.TEXTURE0+G);let de=tt.getPrimaries(tt.workingColorSpace),_e=E.colorSpace===wi?null:tt.getPrimaries(E.colorSpace),Qe=E.colorSpace===wi||de===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let ae=x(E.image,!1,s.maxTextureSize);ae=pt(E,ae);let ye=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),Be=y(E.internalFormat,ye,Le,E.colorSpace,E.isVideoTexture);be(K,E);let Me,je=E.mipmaps,qe=E.isVideoTexture!==!0,Mt=Re.__version===void 0||te===!0,U=$.dataReady,pe=A(E,ae);if(E.isDepthTexture)Be=v(E.format===lr,E.type),Mt&&(qe?t.texStorage2D(n.TEXTURE_2D,1,Be,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Be,ae.width,ae.height,0,ye,Le,null));else if(E.isDataTexture)if(je.length>0){qe&&Mt&&t.texStorage2D(n.TEXTURE_2D,pe,Be,je[0].width,je[0].height);for(let J=0,j=je.length;J<j;J++)Me=je[J],qe?U&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Me.width,Me.height,ye,Le,Me.data):t.texImage2D(n.TEXTURE_2D,J,Be,Me.width,Me.height,0,ye,Le,Me.data);E.generateMipmaps=!1}else qe?(Mt&&t.texStorage2D(n.TEXTURE_2D,pe,Be,ae.width,ae.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae.width,ae.height,ye,Le,ae.data)):t.texImage2D(n.TEXTURE_2D,0,Be,ae.width,ae.height,0,ye,Le,ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){qe&&Mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Be,je[0].width,je[0].height,ae.depth);for(let J=0,j=je.length;J<j;J++)if(Me=je[J],E.format!==Rn)if(ye!==null)if(qe){if(U)if(E.layerUpdates.size>0){let ge=Sc(Me.width,Me.height,E.format,E.type);for(let me of E.layerUpdates){let We=Me.data.subarray(me*ge/Me.data.BYTES_PER_ELEMENT,(me+1)*ge/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,me,Me.width,Me.height,1,ye,We)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Me.width,Me.height,ae.depth,ye,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Be,Me.width,Me.height,ae.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Me.width,Me.height,ae.depth,ye,Le,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,Be,Me.width,Me.height,ae.depth,0,ye,Le,Me.data)}else{qe&&Mt&&t.texStorage2D(n.TEXTURE_2D,pe,Be,je[0].width,je[0].height);for(let J=0,j=je.length;J<j;J++)Me=je[J],E.format!==Rn?ye!==null?qe?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,J,Be,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?U&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Me.width,Me.height,ye,Le,Me.data):t.texImage2D(n.TEXTURE_2D,J,Be,Me.width,Me.height,0,ye,Le,Me.data)}else if(E.isDataArrayTexture)if(qe){if(Mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Be,ae.width,ae.height,ae.depth),U)if(E.layerUpdates.size>0){let J=Sc(ae.width,ae.height,E.format,E.type);for(let j of E.layerUpdates){let ge=ae.data.subarray(j*J/ae.data.BYTES_PER_ELEMENT,(j+1)*J/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ae.width,ae.height,1,ye,Le,ge)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,Le,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,ae.width,ae.height,ae.depth,0,ye,Le,ae.data);else if(E.isData3DTexture)qe?(Mt&&t.texStorage3D(n.TEXTURE_3D,pe,Be,ae.width,ae.height,ae.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,Le,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Be,ae.width,ae.height,ae.depth,0,ye,Le,ae.data);else if(E.isFramebufferTexture){if(Mt)if(qe)t.texStorage2D(n.TEXTURE_2D,pe,Be,ae.width,ae.height);else{let J=ae.width,j=ae.height;for(let ge=0;ge<pe;ge++)t.texImage2D(n.TEXTURE_2D,ge,Be,J,j,0,ye,Le,null),J>>=1,j>>=1}}else if(je.length>0){if(qe&&Mt){let J=Te(je[0]);t.texStorage2D(n.TEXTURE_2D,pe,Be,J.width,J.height)}for(let J=0,j=je.length;J<j;J++)Me=je[J],qe?U&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ye,Le,Me):t.texImage2D(n.TEXTURE_2D,J,Be,ye,Le,Me);E.generateMipmaps=!1}else if(qe){if(Mt){let J=Te(ae);t.texStorage2D(n.TEXTURE_2D,pe,Be,J.width,J.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Le,ae)}else t.texImage2D(n.TEXTURE_2D,0,Be,ye,Le,ae);g(E)&&p(K),Re.__version=$.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Q(P,E,G){if(E.image.length!==6)return;let K=Ce(P,E),te=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+G);let $=i.get(te);if(te.version!==$.__version||K===!0){t.activeTexture(n.TEXTURE0+G);let Re=tt.getPrimaries(tt.workingColorSpace),de=E.colorSpace===wi?null:tt.getPrimaries(E.colorSpace),_e=E.colorSpace===wi||Re===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Qe=E.isCompressedTexture||E.image[0].isCompressedTexture,ae=E.image[0]&&E.image[0].isDataTexture,ye=[];for(let j=0;j<6;j++)!Qe&&!ae?ye[j]=x(E.image[j],!0,s.maxCubemapSize):ye[j]=ae?E.image[j].image:E.image[j],ye[j]=pt(E,ye[j]);let Le=ye[0],Be=r.convert(E.format,E.colorSpace),Me=r.convert(E.type),je=y(E.internalFormat,Be,Me,E.colorSpace),qe=E.isVideoTexture!==!0,Mt=$.__version===void 0||K===!0,U=te.dataReady,pe=A(E,Le);be(n.TEXTURE_CUBE_MAP,E);let J;if(Qe){qe&&Mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,je,Le.width,Le.height);for(let j=0;j<6;j++){J=ye[j].mipmaps;for(let ge=0;ge<J.length;ge++){let me=J[ge];E.format!==Rn?Be!==null?qe?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,0,0,me.width,me.height,Be,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,je,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,0,0,me.width,me.height,Be,Me,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,je,me.width,me.height,0,Be,Me,me.data)}}}else{if(J=E.mipmaps,qe&&Mt){J.length>0&&pe++;let j=Te(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,je,j.width,j.height)}for(let j=0;j<6;j++)if(ae){qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ye[j].width,ye[j].height,Be,Me,ye[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,je,ye[j].width,ye[j].height,0,Be,Me,ye[j].data);for(let ge=0;ge<J.length;ge++){let We=J[ge].image[j].image;qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,0,0,We.width,We.height,Be,Me,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,je,We.width,We.height,0,Be,Me,We.data)}}else{qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Be,Me,ye[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,je,Be,Me,ye[j]);for(let ge=0;ge<J.length;ge++){let me=J[ge];qe?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,0,0,Be,Me,me.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,je,Be,Me,me.image[j])}}}g(E)&&p(n.TEXTURE_CUBE_MAP),$.__version=te.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ie(P,E,G,K,te,$){let Re=r.convert(G.format,G.colorSpace),de=r.convert(G.type),_e=y(G.internalFormat,Re,de,G.colorSpace),Qe=i.get(E),ae=i.get(G);if(ae.__renderTarget=E,!Qe.__hasExternalTextures){let ye=Math.max(1,E.width>>$),Le=Math.max(1,E.height>>$);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,$,_e,ye,Le,E.depth,0,Re,de,null):t.texImage2D(te,$,_e,ye,Le,0,Re,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Ve(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,te,ae.__webglTexture,0,De(E)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,te,ae.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(P,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let K=E.depthTexture,te=K&&K.isDepthTexture?K.type:null,$=v(E.stencilBuffer,te),Re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=De(E);Ve(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,$,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,$,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,$,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,P)}else{let K=E.textures;for(let te=0;te<K.length;te++){let $=K[te],Re=r.convert($.format,$.colorSpace),de=r.convert($.type),_e=y($.internalFormat,Re,de,$.colorSpace),Qe=De(E);G&&Ve(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,_e,E.width,E.height):Ve(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,_e,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,_e,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xe(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);let te=K.__webglTexture,$=De(E);if(E.depthTexture.format===Ks)Ve(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(E.depthTexture.format===lr)Ve(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ne(P){let E=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",te)};K.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=K}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");xe(E.__webglFramebuffer,P)}else if(G){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=n.createRenderbuffer(),se(E.__webglDepthbuffer[K],P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),se(E.__webglDepthbuffer,P,!1);else{let K=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(P,E,G){let K=i.get(P);E!==void 0&&ie(K.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ne(P)}function st(P){let E=P.texture,G=i.get(P),K=i.get(E);P.addEventListener("dispose",T);let te=P.textures,$=P.isWebGLCubeRenderTarget===!0,Re=te.length>1;if(Re||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=E.version,o.memory.textures++),$){G.__webglFramebuffer=[];for(let de=0;de<6;de++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[de]=[];for(let _e=0;_e<E.mipmaps.length;_e++)G.__webglFramebuffer[de][_e]=n.createFramebuffer()}else G.__webglFramebuffer[de]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let de=0;de<E.mipmaps.length;de++)G.__webglFramebuffer[de]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Re)for(let de=0,_e=te.length;de<_e;de++){let Qe=i.get(te[de]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ve(P)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let de=0;de<te.length;de++){let _e=te[de];G.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[de]);let Qe=r.convert(_e.format,_e.colorSpace),ae=r.convert(_e.type),ye=y(_e.internalFormat,Qe,ae,_e.colorSpace,P.isXRRenderTarget===!0),Le=De(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,ye,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,G.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),se(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),be(n.TEXTURE_CUBE_MAP,E);for(let de=0;de<6;de++)if(E.mipmaps&&E.mipmaps.length>0)for(let _e=0;_e<E.mipmaps.length;_e++)ie(G.__webglFramebuffer[de][_e],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else ie(G.__webglFramebuffer[de],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let de=0,_e=te.length;de<_e;de++){let Qe=te[de],ae=i.get(Qe);t.bindTexture(n.TEXTURE_2D,ae.__webglTexture),be(n.TEXTURE_2D,Qe),ie(G.__webglFramebuffer,P,Qe,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),g(Qe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,K.__webglTexture),be(de,E),E.mipmaps&&E.mipmaps.length>0)for(let _e=0;_e<E.mipmaps.length;_e++)ie(G.__webglFramebuffer[_e],P,E,n.COLOR_ATTACHMENT0,de,_e);else ie(G.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,de,0);g(E)&&p(de),t.unbindTexture()}P.depthBuffer&&Ne(P)}function rt(P){let E=P.textures;for(let G=0,K=E.length;G<K;G++){let te=E[G];if(g(te)){let $=M(P),Re=i.get(te).__webglTexture;t.bindTexture($,Re),p($),t.unbindTexture()}}}let ke=[],I=[];function ct(P){if(P.samples>0){if(Ve(P)===!1){let E=P.textures,G=P.width,K=P.height,te=n.COLOR_BUFFER_BIT,$=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(P),de=E.length>1;if(de)for(let _e=0;_e<E.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let _e=0;_e<E.length;_e++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[_e]);let Qe=i.get(E[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,G,K,0,0,G,K,te,n.NEAREST),l===!0&&(ke.length=0,I.length=0,ke.push(n.COLOR_ATTACHMENT0+_e),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ke.push($),I.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let _e=0;_e<E.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Re.__webglColorRenderbuffer[_e]);let Qe=i.get(E[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function De(P){return Math.min(s.maxSamples,P.samples)}function Ve(P){let E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ae(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function pt(P,E){let G=P.colorSpace,K=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==cs&&G!==wi&&(tt.getTransfer(G)===gt?(K!==Rn||te!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Te(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=N,this.setTexture2D=B,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Ee,this.setupRenderTarget=st,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Ve}function Pg(n,e){function t(i,s=wi){let r,o=tt.getTransfer(s);if(i===Qn)return n.UNSIGNED_BYTE;if(i===Sa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ba)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lc)return n.BYTE;if(i===cc)return n.SHORT;if(i===rr)return n.UNSIGNED_SHORT;if(i===Ma)return n.INT;if(i===Cn)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===or)return n.HALF_FLOAT;if(i===uc)return n.ALPHA;if(i===fc)return n.RGB;if(i===Rn)return n.RGBA;if(i===dc)return n.LUMINANCE;if(i===pc)return n.LUMINANCE_ALPHA;if(i===Ks)return n.DEPTH_COMPONENT;if(i===lr)return n.DEPTH_STENCIL;if(i===ms)return n.RED;if(i===Ta)return n.RED_INTEGER;if(i===mc)return n.RG;if(i===Ea)return n.RG_INTEGER;if(i===Aa)return n.RGBA_INTEGER;if(i===Jr||i===$r||i===Kr||i===jr)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wa||i===Ca||i===Ra||i===Pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ia||i===Da||i===La)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ia||i===Da)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===La)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ua||i===Na||i===Fa||i===Oa||i===Ba||i===za||i===ka||i===Va||i===Ha||i===Ga||i===Wa||i===Xa||i===qa||i===Ya)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ua)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Na)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ba)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===za)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ka)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Va)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ha)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ga)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ya)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qr||i===Za||i===Ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Qr)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Za)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===$a||i===Ka||i===ja)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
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

}`,Nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new nn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ze({vertexShader:Ig,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends yi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=new Nc,g=t.getContextAttributes(),p=null,M=null,y=[],v=[],A=new He,b=null,T=new Xt;T.viewport=new yt;let R=new Xt;R.viewport=new yt;let S=[T,R],_=new ha,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=y[X];return Q===void 0&&(Q=new nr,y[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=y[X];return Q===void 0&&(Q=new nr,y[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=y[X];return Q===void 0&&(Q=new nr,y[X]=Q),Q.getHandSpace()};function L(X){let Q=v.indexOf(X.inputSource);if(Q===-1)return;let ie=y[Q];ie!==void 0&&(ie.update(X.inputSource,X.frame,c||o),ie.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",B);for(let X=0;X<y.length;X++){let Q=v[X];Q!==null&&(v[X]=null,y[X].disconnect(Q))}C=null,N=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",z),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,se=null,xe=null;g.depth&&(xe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=g.stencil?lr:Ks,se=g.stencil?ar:Cn);let Ne={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new qt(f.textureWidth,f.textureHeight,{format:Rn,type:Qn,depthTexture:new Ti(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new qt(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ce.setContext(s),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(X){for(let Q=0;Q<X.removed.length;Q++){let ie=X.removed[Q],se=v.indexOf(ie);se>=0&&(v[se]=null,y[se].disconnect(ie))}for(let Q=0;Q<X.added.length;Q++){let ie=X.added[Q],se=v.indexOf(ie);if(se===-1){for(let Ne=0;Ne<y.length;Ne++)if(Ne>=v.length){v.push(ie),se=Ne;break}else if(v[Ne]===null){v[Ne]=ie,se=Ne;break}if(se===-1)break}let xe=y[se];xe&&xe.connect(ie)}}let V=new F,Z=new F;function H(X,Q,ie){V.setFromMatrixPosition(Q.matrixWorld),Z.setFromMatrixPosition(ie.matrixWorld);let se=V.distanceTo(Z),xe=Q.projectionMatrix.elements,Ne=ie.projectionMatrix.elements,Ee=xe[14]/(xe[10]-1),st=xe[14]/(xe[10]+1),rt=(xe[9]+1)/xe[5],ke=(xe[9]-1)/xe[5],I=(xe[8]-1)/xe[0],ct=(Ne[8]+1)/Ne[0],De=Ee*I,Ve=Ee*ct,Ae=se/(-I+ct),pt=Ae*-I;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(pt),X.translateZ(Ae),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),xe[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Te=Ee+Ae,P=st+Ae,E=De-pt,G=Ve+(se-pt),K=rt*st/P*Te,te=ke*st/P*Te;X.projectionMatrix.makePerspective(E,G,K,te,Te,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ee(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,ie=X.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(ie=x.depthFar)),_.near=R.near=T.near=Q,_.far=R.far=T.far=ie,(C!==_.near||N!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,N=_.far),T.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,_.layers.mask=T.layers.mask|R.layers.mask;let se=X.parent,xe=_.cameras;ee(_,se);for(let Ne=0;Ne<xe.length;Ne++)ee(xe[Ne],se);xe.length===2?H(_,T,R):_.projectionMatrix.copy(T.projectionMatrix),re(X,_,se)};function re(X,Q,ie){ie===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(ie.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=qo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let ce=null;function be(X,Q){if(h=Q.getViewerPose(c||o),m=Q,h!==null){let ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let se=!1;ie.length!==_.cameras.length&&(_.cameras.length=0,se=!0);for(let Ee=0;Ee<ie.length;Ee++){let st=ie[Ee],rt=null;if(d!==null)rt=d.getViewport(st);else{let I=u.getViewSubImage(f,st);rt=I.viewport,Ee===0&&(e.setRenderTargetTextures(M,I.colorTexture,I.depthStencilTexture),e.setRenderTarget(M))}let ke=S[Ee];ke===void 0&&(ke=new Xt,ke.layers.enable(Ee),ke.viewport=new yt,S[Ee]=ke),ke.matrix.fromArray(st.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(st.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(rt.x,rt.y,rt.width,rt.height),Ee===0&&(_.matrix.copy(ke.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),se===!0&&_.cameras.push(ke)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let Ee=u.getDepthInformation(ie[0]);Ee&&Ee.isValid&&Ee.texture&&x.init(e,Ee,s.renderState)}}for(let ie=0;ie<y.length;ie++){let se=v[ie],xe=y[ie];se!==null&&xe!==void 0&&xe.update(se,Q,c||o)}ce&&ce(X,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}let Ce=new of;Ce.setAnimationLoop(be),this.setAnimationLoop=function(X){ce=X},this.dispose=function(){}}},vs=new un,Lg=new at;function Ug(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,_c(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,M,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),y=M.envMap,v=M.envMapRotation;y&&(g.envMap.value=y,vs.copy(v),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),g.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(vs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ng(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let v=y.program;i.uniformBlockBinding(M,v)}function c(M,y){let v=s[M.id];v===void 0&&(m(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",g));let A=y.program;i.updateUBOMapping(M,A);let b=e.render.frame;r[M.id]!==b&&(f(M),r[M.id]=b)}function h(M){let y=u();M.__bindingPointIndex=y;let v=n.createBuffer(),A=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let y=s[M.id],v=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,T=v.length;b<T;b++){let R=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,_=R.length;S<_;S++){let C=R[S];if(d(C,b,S,A)===!0){let N=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],z=0;for(let B=0;B<L.length;B++){let V=L[B],Z=x(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,N+z,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,z),z+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,y,v,A){let b=M.value,T=y+"_"+v;if(A[T]===void 0)return typeof b=="number"||typeof b=="boolean"?A[T]=b:A[T]=b.clone(),!0;{let R=A[T];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return A[T]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function m(M){let y=M.uniforms,v=0,A=16;for(let T=0,R=y.length;T<R;T++){let S=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,C=S.length;_<C;_++){let N=S[_],L=Array.isArray(N.value)?N.value:[N.value];for(let z=0,B=L.length;z<B;z++){let V=L[z],Z=x(V),H=v%A,ee=H%Z.boundary,re=H+ee;v+=ee,re!==0&&A-re<Z.storage&&(v+=A-re),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=Z.storage}}}let b=v%A;return b>0&&(v+=A-b),M.__size=v,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){let y=M.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var il=class{constructor(e={}){let{canvas:t=Cu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=xn;let b=0,T=0,R=null,S=-1,_=null,C=new yt,N=new yt,L=null,z=new nt(0),B=0,V=t.width,Z=t.height,H=1,ee=null,re=null,ce=new yt(0,0,V,Z),be=new yt(0,0,V,Z),Ce=!1,X=new Xr,Q=!1,ie=!1,se=new at,xe=new at,Ne=new F,Ee=new yt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ke(){return R===null?H:1}let I=i;function ct(w,O){return t.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",me,!1),I===null){let O="webgl2";if(I=ct(O,w),I===null)throw ct(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let De,Ve,Ae,pt,Te,P,E,G,K,te,$,Re,de,_e,Qe,ae,ye,Le,Be,Me,je,qe,Mt,U;function pe(){De=new Qm(I),De.init(),qe=new Pg(I,De),Ve=new qm(I,De,e,qe),Ae=new Cg(I,De),Ve.reverseDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),pt=new n1(I),Te=new mg,P=new Rg(I,De,Ae,Te,Ve,qe,pt),E=new Zm(v),G=new jm(v),K=new lp(I),Mt=new Wm(I,K),te=new e1(I,K,pt,Mt),$=new s1(I,te,K,pt),Be=new i1(I,Ve,P),ae=new Ym(Te),Re=new pg(v,E,G,De,Ve,Mt,ae),de=new Ug(v,Te),_e=new xg,Qe=new bg(De),Le=new Gm(v,E,G,Ae,$,d,l),ye=new Ag(v,$,Ve),U=new Ng(I,pt,Ve,Ae),Me=new Xm(I,De,pt),je=new t1(I,De,pt),pt.programs=Re.programs,v.capabilities=Ve,v.extensions=De,v.properties=Te,v.renderLists=_e,v.shadowMap=ye,v.state=Ae,v.info=pt}pe();let J=new Fc(v,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=De.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=De.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(V,Z,!1))},this.getSize=function(w){return w.set(V,Z)},this.setSize=function(w,O,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,Z=O,t.width=Math.floor(w*H),t.height=Math.floor(O*H),q===!0&&(t.style.width=w+"px",t.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(V*H,Z*H).floor()},this.setDrawingBufferSize=function(w,O,q){V=w,Z=O,H=q,t.width=Math.floor(w*q),t.height=Math.floor(O*q),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(ce)},this.setViewport=function(w,O,q,Y){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,O,q,Y),Ae.viewport(C.copy(ce).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(be)},this.setScissor=function(w,O,q,Y){w.isVector4?be.set(w.x,w.y,w.z,w.w):be.set(w,O,q,Y),Ae.scissor(N.copy(be).multiplyScalar(H).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(w){Ae.setScissorTest(Ce=w)},this.setOpaqueSort=function(w){ee=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,q=!0){let Y=0;if(w){let k=!1;if(R!==null){let oe=R.texture.format;k=oe===Aa||oe===Ea||oe===Ta}if(k){let oe=R.texture.type,fe=oe===Qn||oe===Cn||oe===rr||oe===ar||oe===Sa||oe===ba,ve=Le.getClearColor(),Se=Le.getClearAlpha(),ze=ve.r,Fe=ve.g,Pe=ve.b;fe?(m[0]=ze,m[1]=Fe,m[2]=Pe,m[3]=Se,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=ze,x[1]=Fe,x[2]=Pe,x[3]=Se,I.clearBufferiv(I.COLOR,0,x))}else Y|=I.COLOR_BUFFER_BIT}O&&(Y|=I.DEPTH_BUFFER_BIT),q&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Le.dispose(),_e.dispose(),Qe.dispose(),Te.dispose(),E.dispose(),G.dispose(),$.dispose(),Mt.dispose(),U.dispose(),Re.dispose(),J.dispose(),J.removeEventListener("sessionstart",hh),J.removeEventListener("sessionend",uh),es.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let w=pt.autoReset,O=ye.enabled,q=ye.autoUpdate,Y=ye.needsUpdate,k=ye.type;pe(),pt.autoReset=w,ye.enabled=O,ye.autoUpdate=q,ye.needsUpdate=Y,ye.type=k}function me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function We(w){let O=w.target;O.removeEventListener("dispose",We),Rt(O)}function Rt(w){Jt(w),Te.remove(w)}function Jt(w){let O=Te.get(w).programs;O!==void 0&&(O.forEach(function(q){Re.releaseProgram(q)}),w.isShaderMaterial&&Re.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,q,Y,k,oe){O===null&&(O=st);let fe=k.isMesh&&k.matrixWorld.determinant()<0,ve=Td(w,O,q,Y,k);Ae.setMaterial(Y,fe);let Se=q.index,ze=1;if(Y.wireframe===!0){if(Se=te.getWireframeAttribute(q),Se===void 0)return;ze=2}let Fe=q.drawRange,Pe=q.attributes.position,et=Fe.start*ze,ht=(Fe.start+Fe.count)*ze;oe!==null&&(et=Math.max(et,oe.start*ze),ht=Math.min(ht,(oe.start+oe.count)*ze)),Se!==null?(et=Math.max(et,0),ht=Math.min(ht,Se.count)):Pe!=null&&(et=Math.max(et,0),ht=Math.min(ht,Pe.count));let Ut=ht-et;if(Ut<0||Ut===1/0)return;Mt.setup(k,Y,ve,q,Se);let Pt,ot=Me;if(Se!==null&&(Pt=K.get(Se),ot=je,ot.setIndex(Pt)),k.isMesh)Y.wireframe===!0?(Ae.setLineWidth(Y.wireframeLinewidth*ke()),ot.setMode(I.LINES)):ot.setMode(I.TRIANGLES);else if(k.isLine){let Ie=Y.linewidth;Ie===void 0&&(Ie=1),Ae.setLineWidth(Ie*ke()),k.isLineSegments?ot.setMode(I.LINES):k.isLineLoop?ot.setMode(I.LINE_LOOP):ot.setMode(I.LINE_STRIP)}else k.isPoints?ot.setMode(I.POINTS):k.isSprite&&ot.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)to("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))ot.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ie=k._multiDrawStarts,Wt=k._multiDrawCounts,ut=k._multiDrawCount,Fn=Se?K.get(Se).bytesPerElement:1,Ls=Te.get(Y).currentProgram.getUniforms();for(let pn=0;pn<ut;pn++)Ls.setValue(I,"_gl_DrawID",pn),ot.render(Ie[pn]/Fn,Wt[pn])}else if(k.isInstancedMesh)ot.renderInstances(et,Ut,k.count);else if(q.isInstancedBufferGeometry){let Ie=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Wt=Math.min(q.instanceCount,Ie);ot.renderInstances(et,Ut,Wt)}else ot.render(et,Ut)};function mt(w,O,q){w.transparent===!0&&w.side===Dt&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,go(w,O,q),w.side=_i,w.needsUpdate=!0,go(w,O,q),w.side=Dt):go(w,O,q)}this.compile=function(w,O,q=null){q===null&&(q=w),p=Qe.get(q),p.init(O),y.push(p),q.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==q&&w.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Y=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let oe=k.material;if(oe)if(Array.isArray(oe))for(let fe=0;fe<oe.length;fe++){let ve=oe[fe];mt(ve,q,k),Y.add(ve)}else mt(oe,q,k),Y.add(oe)}),p=y.pop(),Y},this.compileAsync=function(w,O,q=null){let Y=this.compile(w,O,q);return new Promise(k=>{function oe(){if(Y.forEach(function(fe){Te.get(fe).currentProgram.isReady()&&Y.delete(fe)}),Y.size===0){k(w);return}setTimeout(oe,10)}De.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Nn=null;function ui(w){Nn&&Nn(w)}function hh(){es.stop()}function uh(){es.start()}let es=new of;es.setAnimationLoop(ui),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(w){Nn=w,J.setAnimationLoop(w),w===null?es.stop():es.start()},J.addEventListener("sessionstart",hh),J.addEventListener("sessionend",uh),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,O,R),p=Qe.get(w,y.length),p.init(O),y.push(p),xe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X.setFromProjectionMatrix(xe),ie=this.localClippingEnabled,Q=ae.init(this.clippingPlanes,ie),g=_e.get(w,M.length),g.init(),M.push(g),J.enabled===!0&&J.isPresenting===!0){let oe=v.xr.getDepthSensingMesh();oe!==null&&Tl(oe,O,-1/0,v.sortObjects)}Tl(w,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ee,re),rt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,rt&&Le.addToRenderList(g,w),this.info.render.frame++,Q===!0&&ae.beginShadows();let q=p.state.shadowsArray;ye.render(q,w,O),Q===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,k=g.transmissive;if(p.setupLights(),O.isArrayCamera){let oe=O.cameras;if(k.length>0)for(let fe=0,ve=oe.length;fe<ve;fe++){let Se=oe[fe];dh(Y,k,w,Se)}rt&&Le.render(w);for(let fe=0,ve=oe.length;fe<ve;fe++){let Se=oe[fe];fh(g,w,Se,Se.viewport)}}else k.length>0&&dh(Y,k,w,O),rt&&Le.render(w),fh(g,w,O);R!==null&&T===0&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(v,w,O),Mt.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],Q===!0&&ae.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Tl(w,O,q,Y){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){Y&&Ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xe);let fe=$.update(w),ve=w.material;ve.visible&&g.push(w,fe,ve,q,Ee.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){let fe=$.update(w),ve=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ee.copy(w.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ee.copy(fe.boundingSphere.center)),Ee.applyMatrix4(w.matrixWorld).applyMatrix4(xe)),Array.isArray(ve)){let Se=fe.groups;for(let ze=0,Fe=Se.length;ze<Fe;ze++){let Pe=Se[ze],et=ve[Pe.materialIndex];et&&et.visible&&g.push(w,fe,et,q,Ee.z,Pe)}}else ve.visible&&g.push(w,fe,ve,q,Ee.z,null)}}let oe=w.children;for(let fe=0,ve=oe.length;fe<ve;fe++)Tl(oe[fe],O,q,Y)}function fh(w,O,q,Y){let k=w.opaque,oe=w.transmissive,fe=w.transparent;p.setupLightsView(q),Q===!0&&ae.setGlobalState(v.clippingPlanes,q),Y&&Ae.viewport(C.copy(Y)),k.length>0&&mo(k,O,q),oe.length>0&&mo(oe,O,q),fe.length>0&&mo(fe,O,q),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function dh(w,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new qt(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?or:Qn,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let oe=p.state.transmissionRenderTarget[Y.id],fe=Y.viewport||C;oe.setSize(fe.z*v.transmissionResolutionScale,fe.w*v.transmissionResolutionScale);let ve=v.getRenderTarget();v.setRenderTarget(oe),v.getClearColor(z),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),rt&&Le.render(q);let Se=v.toneMapping;v.toneMapping=Ai;let ze=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Q===!0&&ae.setGlobalState(v.clippingPlanes,Y),mo(w,q,Y),P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe),De.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Pe=0,et=O.length;Pe<et;Pe++){let ht=O[Pe],Ut=ht.object,Pt=ht.geometry,ot=ht.material,Ie=ht.group;if(ot.side===Dt&&Ut.layers.test(Y.layers)){let Wt=ot.side;ot.side=rn,ot.needsUpdate=!0,ph(Ut,q,Y,Pt,ot,Ie),ot.side=Wt,ot.needsUpdate=!0,Fe=!0}}Fe===!0&&(P.updateMultisampleRenderTarget(oe),P.updateRenderTargetMipmap(oe))}v.setRenderTarget(ve),v.setClearColor(z,B),ze!==void 0&&(Y.viewport=ze),v.toneMapping=Se}function mo(w,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let k=0,oe=w.length;k<oe;k++){let fe=w[k],ve=fe.object,Se=fe.geometry,ze=fe.group,Fe=fe.material;Fe.allowOverride===!0&&Y!==null&&(Fe=Y),ve.layers.test(q.layers)&&ph(ve,O,q,Se,Fe,ze)}}function ph(w,O,q,Y,k,oe){w.onBeforeRender(v,O,q,Y,k,oe),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(v,O,q,Y,w,oe),k.transparent===!0&&k.side===Dt&&k.forceSinglePass===!1?(k.side=rn,k.needsUpdate=!0,v.renderBufferDirect(q,O,Y,k,w,oe),k.side=_i,k.needsUpdate=!0,v.renderBufferDirect(q,O,Y,k,w,oe),k.side=Dt):v.renderBufferDirect(q,O,Y,k,w,oe),w.onAfterRender(v,O,q,Y,k,oe)}function go(w,O,q){O.isScene!==!0&&(O=st);let Y=Te.get(w),k=p.state.lights,oe=p.state.shadowsArray,fe=k.state.version,ve=Re.getParameters(w,k.state,oe,O,q),Se=Re.getProgramCacheKey(ve),ze=Y.programs;Y.environment=w.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(w.isMeshStandardMaterial?G:E).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",We),ze=new Map,Y.programs=ze);let Fe=ze.get(Se);if(Fe!==void 0){if(Y.currentProgram===Fe&&Y.lightsStateVersion===fe)return gh(w,ve),Fe}else ve.uniforms=Re.getUniforms(w),w.onBeforeCompile(ve,v),Fe=Re.acquireProgram(ve,Se),ze.set(Se,Fe),Y.uniforms=ve.uniforms;let Pe=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=ae.uniform),gh(w,ve),Y.needsLights=Ad(w),Y.lightsStateVersion=fe,Y.needsLights&&(Pe.ambientLightColor.value=k.state.ambient,Pe.lightProbe.value=k.state.probe,Pe.directionalLights.value=k.state.directional,Pe.directionalLightShadows.value=k.state.directionalShadow,Pe.spotLights.value=k.state.spot,Pe.spotLightShadows.value=k.state.spotShadow,Pe.rectAreaLights.value=k.state.rectArea,Pe.ltc_1.value=k.state.rectAreaLTC1,Pe.ltc_2.value=k.state.rectAreaLTC2,Pe.pointLights.value=k.state.point,Pe.pointLightShadows.value=k.state.pointShadow,Pe.hemisphereLights.value=k.state.hemi,Pe.directionalShadowMap.value=k.state.directionalShadowMap,Pe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Pe.spotShadowMap.value=k.state.spotShadowMap,Pe.spotLightMatrix.value=k.state.spotLightMatrix,Pe.spotLightMap.value=k.state.spotLightMap,Pe.pointShadowMap.value=k.state.pointShadowMap,Pe.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Fe,Y.uniformsList=null,Fe}function mh(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=ur.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function gh(w,O){let q=Te.get(w);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Td(w,O,q,Y,k){O.isScene!==!0&&(O=st),P.resetTextureUnits();let oe=O.fog,fe=Y.isMeshStandardMaterial?O.environment:null,ve=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:cs,Se=(Y.isMeshStandardMaterial?G:E).get(Y.envMap||fe),ze=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Fe=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Pe=!!q.morphAttributes.position,et=!!q.morphAttributes.normal,ht=!!q.morphAttributes.color,Ut=Ai;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ut=v.toneMapping);let Pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ot=Pt!==void 0?Pt.length:0,Ie=Te.get(Y),Wt=p.state.lights;if(Q===!0&&(ie===!0||w!==_)){let en=w===_&&Y.id===S;ae.setState(Y,w,en)}let ut=!1;Y.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Wt.state.version||Ie.outputColorSpace!==ve||k.isBatchedMesh&&Ie.batching===!1||!k.isBatchedMesh&&Ie.batching===!0||k.isBatchedMesh&&Ie.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ie.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ie.instancing===!1||!k.isInstancedMesh&&Ie.instancing===!0||k.isSkinnedMesh&&Ie.skinning===!1||!k.isSkinnedMesh&&Ie.skinning===!0||k.isInstancedMesh&&Ie.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ie.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ie.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ie.instancingMorph===!1&&k.morphTexture!==null||Ie.envMap!==Se||Y.fog===!0&&Ie.fog!==oe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ae.numPlanes||Ie.numIntersection!==ae.numIntersection)||Ie.vertexAlphas!==ze||Ie.vertexTangents!==Fe||Ie.morphTargets!==Pe||Ie.morphNormals!==et||Ie.morphColors!==ht||Ie.toneMapping!==Ut||Ie.morphTargetsCount!==ot)&&(ut=!0):(ut=!0,Ie.__version=Y.version);let Fn=Ie.currentProgram;ut===!0&&(Fn=go(Y,O,k));let Ls=!1,pn=!1,wr=!1,wt=Fn.getUniforms(),Tn=Ie.uniforms;if(Ae.useProgram(Fn.program)&&(Ls=!0,pn=!0,wr=!0),Y.id!==S&&(S=Y.id,pn=!0),Ls||_!==w){Ae.buffers.depth.getReversed()?(se.copy(w.projectionMatrix),Pu(se),Iu(se),wt.setValue(I,"projectionMatrix",se)):wt.setValue(I,"projectionMatrix",w.projectionMatrix),wt.setValue(I,"viewMatrix",w.matrixWorldInverse);let on=wt.map.cameraPosition;on!==void 0&&on.setValue(I,Ne.setFromMatrixPosition(w.matrixWorld)),Ve.logarithmicDepthBuffer&&wt.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&wt.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,pn=!0,wr=!0)}if(k.isSkinnedMesh){wt.setOptional(I,k,"bindMatrix"),wt.setOptional(I,k,"bindMatrixInverse");let en=k.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),wt.setValue(I,"boneTexture",en.boneTexture,P))}k.isBatchedMesh&&(wt.setOptional(I,k,"batchingTexture"),wt.setValue(I,"batchingTexture",k._matricesTexture,P),wt.setOptional(I,k,"batchingIdTexture"),wt.setValue(I,"batchingIdTexture",k._indirectTexture,P),wt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&wt.setValue(I,"batchingColorTexture",k._colorsTexture,P));let En=q.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&Be.update(k,q,Fn),(pn||Ie.receiveShadow!==k.receiveShadow)&&(Ie.receiveShadow=k.receiveShadow,wt.setValue(I,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Tn.envMap.value=Se,Tn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(Tn.envMapIntensity.value=O.environmentIntensity),pn&&(wt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ie.needsLights&&Ed(Tn,wr),oe&&Y.fog===!0&&de.refreshFogUniforms(Tn,oe),de.refreshMaterialUniforms(Tn,Y,H,Z,p.state.transmissionRenderTarget[w.id]),ur.upload(I,mh(Ie),Tn,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ur.upload(I,mh(Ie),Tn,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&wt.setValue(I,"center",k.center),wt.setValue(I,"modelViewMatrix",k.modelViewMatrix),wt.setValue(I,"normalMatrix",k.normalMatrix),wt.setValue(I,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let en=Y.uniformsGroups;for(let on=0,El=en.length;on<El;on++){let ts=en[on];U.update(ts,Fn),U.bind(ts,Fn)}}return Fn}function Ed(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Ad(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,O,q){let Y=Te.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Te.get(w.texture).__webglTexture=O,Te.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let q=Te.get(w);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};let wd=I.createFramebuffer();this.setRenderTarget=function(w,O=0,q=0){R=w,b=O,T=q;let Y=!0,k=null,oe=!1,fe=!1;if(w){let Se=Te.get(w);if(Se.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(Se.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(Se.__hasExternalTextures)P.rebindTextures(w,Te.get(w.texture).__webglTexture,Te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Pe=w.depthTexture;if(Se.__boundDepthTexture!==Pe){if(Pe!==null&&Te.has(Pe)&&(w.width!==Pe.image.width||w.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}let ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(fe=!0);let Fe=Te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Fe[O])?k=Fe[O][q]:k=Fe[O],oe=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?k=Te.get(w).__webglMultisampledFramebuffer:Array.isArray(Fe)?k=Fe[q]:k=Fe,C.copy(w.viewport),N.copy(w.scissor),L=w.scissorTest}else C.copy(ce).multiplyScalar(H).floor(),N.copy(be).multiplyScalar(H).floor(),L=Ce;if(q!==0&&(k=wd),Ae.bindFramebuffer(I.FRAMEBUFFER,k)&&Y&&Ae.drawBuffers(w,k),Ae.viewport(C),Ae.scissor(N),Ae.setScissorTest(L),oe){let Se=Te.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,q)}else if(fe){let Se=Te.get(w.texture),ze=O;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.__webglTexture,q,ze)}else if(w!==null&&q!==0){let Se=Te.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Se.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(w,O,q,Y,k,oe,fe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(ve=ve[fe]),ve){Ae.bindFramebuffer(I.FRAMEBUFFER,ve);try{let Se=w.texture,ze=Se.format,Fe=Se.type;if(!Ve.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-Y&&q>=0&&q<=w.height-k&&I.readPixels(O,q,Y,k,qe.convert(ze),qe.convert(Fe),oe)}finally{let Se=R!==null?Te.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(w,O,q,Y,k,oe,fe){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&fe!==void 0&&(ve=ve[fe]),ve)if(O>=0&&O<=w.width-Y&&q>=0&&q<=w.height-k){Ae.bindFramebuffer(I.FRAMEBUFFER,ve);let Se=w.texture,ze=Se.format,Fe=Se.type;if(!Ve.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Pe),I.bufferData(I.PIXEL_PACK_BUFFER,oe.byteLength,I.STREAM_READ),I.readPixels(O,q,Y,k,qe.convert(ze),qe.convert(Fe),0);let et=R!==null?Te.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(I.FRAMEBUFFER,et);let ht=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ru(I,ht,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Pe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,oe),I.deleteBuffer(Pe),I.deleteSync(ht),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,q=0){let Y=Math.pow(2,-q),k=Math.floor(w.image.width*Y),oe=Math.floor(w.image.height*Y),fe=O!==null?O.x:0,ve=O!==null?O.y:0;P.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,fe,ve,k,oe),Ae.unbindTexture()};let Cd=I.createFramebuffer(),Rd=I.createFramebuffer();this.copyTextureToTexture=function(w,O,q=null,Y=null,k=0,oe=null){oe===null&&(k!==0?(to("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=k,k=0):oe=0);let fe,ve,Se,ze,Fe,Pe,et,ht,Ut,Pt=w.isCompressedTexture?w.mipmaps[oe]:w.image;if(q!==null)fe=q.max.x-q.min.x,ve=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,ze=q.min.x,Fe=q.min.y,Pe=q.isBox3?q.min.z:0;else{let En=Math.pow(2,-k);fe=Math.floor(Pt.width*En),ve=Math.floor(Pt.height*En),w.isDataArrayTexture?Se=Pt.depth:w.isData3DTexture?Se=Math.floor(Pt.depth*En):Se=1,ze=0,Fe=0,Pe=0}Y!==null?(et=Y.x,ht=Y.y,Ut=Y.z):(et=0,ht=0,Ut=0);let ot=qe.convert(O.format),Ie=qe.convert(O.type),Wt;O.isData3DTexture?(P.setTexture3D(O,0),Wt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),Wt=I.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),Wt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let ut=I.getParameter(I.UNPACK_ROW_LENGTH),Fn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ls=I.getParameter(I.UNPACK_SKIP_PIXELS),pn=I.getParameter(I.UNPACK_SKIP_ROWS),wr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Pt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ze),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pe);let wt=w.isDataArrayTexture||w.isData3DTexture,Tn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let En=Te.get(w),en=Te.get(O),on=Te.get(En.__renderTarget),El=Te.get(en.__renderTarget);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,on.__webglFramebuffer),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,El.__webglFramebuffer);for(let ts=0;ts<Se;ts++)wt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(w).__webglTexture,k,Pe+ts),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.get(O).__webglTexture,oe,Ut+ts)),I.blitFramebuffer(ze,Fe,fe,ve,et,ht,fe,ve,I.DEPTH_BUFFER_BIT,I.NEAREST);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||Te.has(w)){let En=Te.get(w),en=Te.get(O);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,Cd),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,Rd);for(let on=0;on<Se;on++)wt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,En.__webglTexture,k,Pe+on):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,En.__webglTexture,k),Tn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,en.__webglTexture,oe,Ut+on):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,en.__webglTexture,oe),k!==0?I.blitFramebuffer(ze,Fe,fe,ve,et,ht,fe,ve,I.COLOR_BUFFER_BIT,I.NEAREST):Tn?I.copyTexSubImage3D(Wt,oe,et,ht,Ut+on,ze,Fe,fe,ve):I.copyTexSubImage2D(Wt,oe,et,ht,ze,Fe,fe,ve);Ae.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Tn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Wt,oe,et,ht,Ut,fe,ve,Se,ot,Ie,Pt.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Wt,oe,et,ht,Ut,fe,ve,Se,ot,Pt.data):I.texSubImage3D(Wt,oe,et,ht,Ut,fe,ve,Se,ot,Ie,Pt):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,oe,et,ht,fe,ve,ot,Ie,Pt.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,oe,et,ht,Pt.width,Pt.height,ot,Pt.data):I.texSubImage2D(I.TEXTURE_2D,oe,et,ht,fe,ve,ot,Ie,Pt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ut),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Fn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ls),I.pixelStorei(I.UNPACK_SKIP_ROWS,pn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,wr),oe===0&&O.generateMipmaps&&I.generateMipmap(Wt),Ae.unbindTexture()},this.copyTextureToTexture3D=function(w,O,q=null,Y=null,k=0){return to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,q,Y,k)},this.initRenderTarget=function(w){Te.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Ae.unbindTexture()},this.resetState=function(){b=0,T=0,R=null,Ae.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var ne=Math.PI,ue=2*ne,{sin:D,cos:W,abs:Ct,min:it,max:Xe,sqrt:Mn,pow:Fy,atan:rl,atan2:Ms,floor:Pn,round:yn}=Math,bt=(n,e,t)=>n+(e-n)*t,Hn=n=>Xe(0,it(1,n)),Fg=n=>n*n*(3-2*n),le=(n,e,t)=>Fg(Hn((t-n)/(e-n))),xt=(n,e)=>it(255,yn((n>>16)*e))*65536+it(255,yn((n>>8&255)*e))*256+it(255,yn((n&255)*e)),Ue=(n,e,t)=>yn(bt(n>>16,e>>16,t))*65536+yn(bt(n>>8&255,e>>8&255,t))*256+yn(bt(n&255,e&255,t));function Je(n){let e=Math.imul(n,1540483477)+17484833|0;return(t=0,i=1)=>{e=e+1831565813|0;let s=e;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),bt(t,i,((s^s>>>14)>>>0)/4294967296)}}var ff=([n,e,t])=>{let i=1/(Math.hypot(n,e,t)||1);return[n*i,e*i,t*i]},zc=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Og=([n,e,t],[i,s,r])=>[e*r-t*s,t*i-n*r,n*s-e*i];function Xi(n,e,t){return ff(Og(zc(e,n),zc(t,n)))}var Bc=[];function uf(n){return Bc[n]||(Bc[n]=Array.from({length:n},(e,t)=>[D(ue*t/n),W(ue*t/n)])),Bc[n]}var we=class{constructor(){this.v=[],this.ix=[],this.m=new at,this.stack=[]}push(e=0,t=0,i=0,s=0,r=0,o=0){this.stack.push(this.m),this.m=new at().makeRotationFromEuler(new un(r,s,o,"YXZ")).setPosition(e,t,i).premultiply(this.m)}pop(){this.m=this.stack.pop()}vertex(e,t,i,s,r,o,a,l=0){let c=this.m.elements,h=this.v.length/10;return this.v.push(c[0]*e+c[4]*t+c[8]*i+c[12],c[1]*e+c[5]*t+c[9]*i+c[13],c[2]*e+c[6]*t+c[10]*i+c[14],c[0]*s+c[4]*r+c[8]*o,c[1]*s+c[5]*r+c[9]*o,c[2]*s+c[6]*r+c[10]*o,(a>>16)/255,(a>>8&255)/255,(a&255)/255,l),h}tri(e,t,i,s,r=0,o=Xi(e,t,i)){let a=this.vertex(...e,...o,s,r);this.vertex(...t,...o,s,r),this.vertex(...i,...o,s,r),this.ix.push(a,a+1,a+2)}quad(e,t,i,s,r,o=0,a=Xi(e,t,i),l=r){let c=this.vertex(...e,...a,r,o);this.vertex(...t,...a,r,o),this.vertex(...i,...a,l,o),this.vertex(...s,...a,l,o),this.ix.push(c,c+1,c+2,c,c+2,c+3)}box(e,t,i,s,r,o,a,l=0){let c=e-s*.5,h=e+s*.5,u=t-r*.5,f=t+r*.5,d=i-o*.5,m=i+o*.5,x=[c,u,d],g=[c,u,m],p=[h,u,m],M=[h,u,d],y=[c,f,d],v=[c,f,m],A=[h,f,m],b=[h,f,d];this.quad(g,p,A,v,a,l,[0,0,1]),this.quad(M,x,y,b,a,l,[0,0,-1]),this.quad(p,M,b,A,a,l,[1,0,0]),this.quad(x,g,v,y,a,l,[-1,0,0]),this.quad(v,A,b,y,a,l,[0,1,0]),this.quad(x,M,p,g,a,l,[0,-1,0])}lathe(e,t,i,s,r,o=12,a=0,l=1,c=!1){let h=uf(o);for(let u=1;u<s.length;u++){let[f,d,m=r]=s[u-1],[x,g,p=m]=s[u],M=Math.hypot(d-g,x-f)||1,y=(d-g)/M,v=(x-f)/M,A=this.v.length/10;for(let b=0;b<o;b++){let[T,R]=h[b],[S,_]=h[(b+1)%o];if(c)this.quad([e+d*T,t+f,i+d*R*l],[e+d*S,t+f,i+d*_*l],[e+g*S,t+x,i+g*_*l],[e+g*T,t+x,i+g*R*l],m,a,ff([(T+S)*v*.5,y,(R+_)*v*.5/l]),p);else{let C=this.vertex(e+d*T,t+f,i+d*R*l,T*v,y,R*v/l,m,a);this.vertex(e+g*T,t+x,i+g*R*l,T*v,y,R*v/l,p,a);let N=b===o-1?A:C+2;this.ix.push(C,N,N+1,C,N+1,C+1)}}}}cyl(e,t,i,s,r,o,a=12,l=0,c=s,h=1,u=!1){this.lathe(e,t,i,[[-r*.5,0],[-r*.5,s],[r*.5,c],[r*.5,0]],o,a,l,h,u)}oval(e,t,i,s,r,o,a,l=9,c=5,h=0,u=1){let f=uf(l);for(let d=0;d<=c;d++){let m=ne*(d/c-.5),x=W(m),g=D(m),p=u===1?a:xt(a,bt(u,1,d/c));for(let M=0;M<l;M++){let y=x*f[M][0],v=x*f[M][1],A=this.vertex(e+s*y,t+r*g,i+o*v,y,g,v,p,h);if(d){let b=M===l-1?A-l+1:A+1;this.ix.push(A-l,b-l,b,A-l,b,A)}}}}beam(e,t,i,s,r=0,o=6,a=i){let l=zc(t,e),c=Math.hypot(...l);this.push((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,Ms(l[0],l[2]),Math.acos(Xe(-1,it(1,l[1]/(c||1))))),this.lathe(0,0,0,[[-c/2,i],[c/2,a]],s,o,r),this.pop()}strip(e,t,i,s=0,r=[0,1,0]){let o=this.v.length/10;for(let a=0;a<e.length;a++){let l=typeof i=="number"?i:i[a],c=typeof r[0]=="number"?r:r[a],h=this.vertex(...e[a],...c,l,s);this.vertex(...t[a],...c,l,s),h>o&&this.ix.push(h-2,h-1,h,h,h-1,h+1)}}mesh(e){let t=new St,i=new Jn(new Float32Array(this.v),10);for(let[s,r,o]of[["position",3,0],["normal",3,3],["ink",4,6]])t.setAttribute(s,new vn(i,r,o));return t.setIndex(this.ix),t.computeBoundingSphere(),this.v=null,this.ix=null,new It(t,e)}};var Ft=48,pf=12.5,Oe=n=>-22*W((n-16)/43)-4.5*W((n-12)/23.5)+20*D((n-6)/86)+21*W((n+31)/133),ol=n=>22/43*D((n-16)/43)+4.5/23.5*D((n-12)/23.5)+20/86*W((n-6)/86)-21/133*D((n+31)/133),In=n=>9.6+1.56*D((n+41)/78)+.68*W((n+2)/36)+.9*D(n/143),dn=n=>Mn(1+ol(n)**2);function Dn(n,e){let t=e/dn(n);return n+e/dn(n+t*.5)}function ft(n){let e=rl(ol(n)),t=Oe(n),i=In(n),s=W(e),r=D(e);return{s:n,t:e,x:t,y:i,r:s,v:r,at:(o,a=0,l=0)=>[t+o*s-l*r,i+a,-n+o*r+l*s]}}var ni=50*Ft,df=Object.values({coast:-.95,field:262,desert:461,grove:709,snow:940,gorge:1151,bloom:1423,reef:1707,clouds:1967});function mf(){return df[Pn(Math.random()*df.length)]}function dt(n){let e=Pn((n+48)/ni),t=n+48-ni*e,i=(d,m)=>le(d-53,d+53,t)*(1-le(m-53,m+53,t)),s=i(247,465),r=i(465,721),o=i(721,945),a=i(945,1197),l=i(1197,1407),c=i(1407,1674),h=i(1674,1988),u=i(1988,2258),f=Xe(0,1-s-l-a-c-o-r-h-u);return{field:s,gorge:l,snow:a,bloom:c,coast:f,desert:r,grove:o,reef:h,clouds:u,cycle:e,p:t}}function gf(n){let{p:e}=dt(n),t=(d,m,x,g)=>le(d,m,e)*(1-le(x,g,e)),i=t(92,260,381,580),s=t(1070,1205,1264,1427),r=t(1253,1464,1608,1771),o=t(335,489,585,754),a=t(574,744,990,1230)+t(1418,1573,1590,1738)*.731,l=t(759,930,1082,1180),c=a*.91+r*.19+o*.14,h=t(158,191,199,248),u=t(1630,1705,1943,2012),f=t(1925,2017,2171,2296);return{eve:r,morning:s,warm:i,copper:o,night:a,aurora:l,dark:c+u*.681,dusk:h,reef:u,clouds:f}}var Bg=`
  varying vec2 at;
  void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`,al=`
  varying vec2 at;
  uniform sampler2D image;
  uniform vec2 stepUV;
  uniform float night;
  uniform float late;
`,zg=al+`
  vec3 spark(vec2 offset){
    vec3 a=texture2D(image,at+stepUV*offset).rgb;
    float hi=dot(a,vec3(.32,.57,.11));
    float h=hi*.67+max(a.r,max(a.g,a.b))*.33;
    return a*smoothstep(.694-.101*late-.091*night,.984-.044*night,h);
  }
  void main(){
    vec3 a=spark(vec2(-1.,-1.))+spark(vec2(-1.,1.))+spark(vec2(1.,1.))+spark(vec2(1.,-1.));
    gl_FragColor=vec4(a*.25,1.);
  }`,kg=al+`
  void main(){
    vec3 sum=texture2D(image,at).rgb*.152;
    for(int i=0;i<2;i++){
      vec2 d=stepUV*(2.*float(i)-1.);
      sum+=.264*texture2D(image,at+d*1.447).rgb;
      sum+=.124*texture2D(image,at+d*3.374).rgb;
      sum+=.036*texture2D(image,at+d*5.261).rgb;
    }
    gl_FragColor=vec4(sum,1.);
  }`,Vg=al+`
  uniform sampler2D lightMap;
  uniform highp sampler2D zBuffer;
  uniform float widthAtOne;
  uniform float water;
  float depthAt(vec2 uv){
    float z=textureLod(zBuffer,uv,0.).x;
    return 168./(560.-559.7*z);
  }
  float cavity(vec2 v,float d,float r){
    vec2 delta=vec2(d-depthAt(at+v),d-depthAt(at-v))/r;
    vec2 g=delta*inversesqrt(1.+delta*delta);
    float edge=max(abs(delta.x),abs(delta.y));
    return max(0.,(g.x+g.y)*.5-.051)*(1.-smoothstep(3.,8.5,edge));
  }
  float shade(){
    float d=depthAt(at);
    if(d>103.)return 0.;
    float texel=widthAtOne*d;
    float occ=0.;
    const int taps=TAP_COUNT;
    float angle=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))*3.14159;
    vec2 axis=vec2(cos(angle),sin(angle));
    for(int i=0;i<taps;i++){
      float portion=(float(i)+.62)/float(taps);
      float r=(.056+.89*portion*portion)*min(1.55,.809+d*.013);
      float span=max(1.3,r/texel);
      occ+=cavity(axis*stepUV*span,d,span*texel);
      axis=mat2(.34202,.93969,-.93969,.34202)*axis;
    }
    return min(.45,occ*(1.29/float(taps)))*(1.-smoothstep(45.,103.,d));
  }
  void main(){
    gl_FragColor=vec4(shade(),0.,0.,1.);
  }`,Hg=al+`
  uniform sampler2D contact;
  uniform highp sampler2D zBuffer;
  uniform float drift;
  uniform sampler2D lightMap;
  uniform float water;
  void main(){
    vec3 c=texture2D(image,at).rgb;
    vec3 glint=texture2D(lightMap,at).rgb;
    vec2 s=stepUV*1.41;
    float occ=texture2D(contact,at).r*.4+.15*(texture2D(contact,at+vec2(s.x,0.)).r+
      texture2D(contact,at-vec2(s.x,0.)).r+texture2D(contact,at+vec2(0.,s.y)).r+
      texture2D(contact,at-vec2(0.,s.y)).r);
    c*=1.-vec3(1.01,.91,.81)*occ;
    vec3 curve=c*c*(3.-2.*c);
    c=mix(c,curve,.258-.077*night);
    float luma=dot(c,vec3(.27,.647,.083));
    c=mix(vec3(luma),c,1.078);
    c+=vec3(.026,.018,.054)*pow(1.-luma,2.)+vec3(.01,.001,-.028)*luma;
    c+=glint*(.258+.415*night+.157*late+.085*water)*(1.06-.796*c);
    if(water>.002){
      float z=168./(560.-559.7*texture2D(zBuffer,at).x);
      float a=(at.x-1.461)/(2.293-at.y)+drift*.092;
      float bands=.50+.19*sin(a*32.+drift*.478)+.19*sin(a*81.+drift*.364)+.133*sin(a*114.-drift*.466);
      float ray=.219*bands*bands+.092*smoothstep(.61,.996,bands);
      c+=vec3(.409,1.,.901)*water*(ray+.051)*(.246+.754*at.y)*smoothstep(8.,91.,z);
    }
    float r=length((at-vec2(.49,.51))*vec2(1.,.91));
    c*=1.-.15*smoothstep(.315,.751,r);
    c+=(fract(45.39*fract(dot(gl_FragCoord.xy,vec2(.593,.01534))))-.5)*.006;
    gl_FragColor=vec4(c,1.);
  }`;function xf(n,e){let t=new qt(1,1,{depthTexture:new Ti(1,1,Cn),samples:Math.min(n.capabilities.maxSamples,4)}),i=new qt(1,1,{depthBuffer:!1}),s=i.clone(),r=new qt(1,1,{format:ms,depthBuffer:!1}),o={drift:{value:0},contact:{value:r.texture},image:{value:null},lightMap:{value:i.texture},zBuffer:{value:t.depthTexture},stepUV:{value:new He},widthAtOne:{value:0},night:{value:0},late:{value:0},water:{value:0}},a=new us,l=new hs,c=M=>new Ze({defines:{TAP_COUNT:e?5:9},vertexShader:Bg,fragmentShader:M,uniforms:o,depthTest:!1,depthWrite:!1}),h=c(Vg),u=c(zg),f=c(kg),d=c(Hg),m=new It(new $n(2,2),u);m.frustumCulled=!1,a.add(m);function x(M,y,v,A,b){m.material=M,o.image.value=y.texture,o.stepUV.value.set(A/y.width,b/y.height),n.setRenderTarget(v),n.render(a,l)}function g(M,y){t.setSize(M,y),r.setSize(Math.ceil(M*.5),Math.ceil(y*.5)),i.setSize(Math.ceil(M/4),Math.ceil(y/4)),s.setSize(i.width,i.height)}function p(M,y,v){n.setRenderTarget(t),n.render(M,y),o.night.value=v.night,o.late.value=v.eve+v.copper,o.water.value=v.reef||0,o.drift.value=y.rotation.y+v.scroll,o.widthAtOne.value=2/(y.projectionMatrix.elements[5]*t.height),x(h,t,r,1,1),x(u,t,i,1,1);let A=Math.max(.74,t.height*.00152);x(f,i,s,A,0),x(f,s,i,0,A),x(d,t,null,1,1)}return{size:g,show:p}}var ll=n=>"#"+n.toString(16).padStart(6,"0");function vf(n){let e=document.createElement("canvas");e.width=n?4096:6144,e.height=e.width*3/16;let t=e.getContext("2d",{alpha:!1}),i=Je(16803);t.scale(e.width/6144,e.width/6144);let s=6144,r=920;function o(m,x){t.beginPath();for(let[g,p]of m)t.lineTo(g,p);t.closePath(),t.fillStyle=x,t.fill()}function a(m,x,g){let p=t.createLinearGradient(0,m,0,x);for(let[M,y]of g)p.addColorStop(M,y);return p}t.fillStyle=a(50,965,[[0,"#17458e"],[.46,"#2376c1"],[.71,"#45acdf"],[.875,"#9bdeed"],[.97,"#ffe6be"],[1,"#fff1cf"]]),t.fillRect(0,0,s,1152);function l(m,x,g,p,M){t.beginPath(),t.ellipse(m,x,g,p,0,0,ue),t.fillStyle=M,t.fill()}function c(m,x,g,p,M){t.beginPath(),t.moveTo(m,x),t.bezierCurveTo(m+g*.26,x-p*.45,m+g*.47,x-p*1.35,m+g,x-p),t.bezierCurveTo(m+g*.71,x-p*.8,m+g*.21,x+p*.11,m,x),t.fillStyle=M,t.fill()}for(let m=0;m<250;m++){let x=i(-300,s),g=i(220,890);c(x,g,i(60,440),i(2,21),"rgba(254,255,235,"+i(.04,.32)+")")}function h(m,x,g){t.save(),t.translate(m,x),t.scale(g,g);let p=[];for(let M=0;M<18;M++){let y=M/17,v=-179+348*y,A=(.22+.78*D(y*ne))*i(34,79);p.push([v,i(.52,.84)*A+64*Math.exp(-(((y-.56)*5)**2)),A])}for(let M=0;M<2;M++)for(let[y,v,A]of p)if(M===0){for(let b=0;b<5;b++){let T=ne*b/5,R=A*i(.31,.51);l(y+W(T)*A*.72,-v-D(T)*A*.68,R,R*.97,"#fffde8")}l(y,-v,A,A,"#fffef0")}else l(y-.13*A,-v+.49*A,A*1.01,A*.94,a(-v-A*.5,-v+A*1.35,[[0,"#fffcec"],[.45,"#fff2dc"],[1,"#c0def0"]]));for(let M=0;M<20;M++){let y=M/19,v=-189+y*378,A=i(.54,1)*(.33+.67*D(y*ne))*65;l(v,-A*.56,1.5*A,A*.8,a(-A*1.43,.08,[[0,"#f5f6ee"],[1,"#bddff2"]]))}t.fillStyle=a(-42,5,[[0,"#ddeaf200"],[.89,"#c1dff0"],[1,"#d0e6f3"]]),t.fillRect(-168,-42,338,44),l(-5,0,218,7,"#d0e6f3");for(let M=0;M<18;M++){let y=i(-230,230),v=i(-25,16);c(y,v,i(28,135),i(1,6),M%3?"#edf4eeee":"#b6d7f0aa")}t.restore()}for(let m=0;m<53;m++)h(i(-70,s+70),i(813,886),i(.13,.47));for(let m=0;m<17;m++){let x=170+m*364+i(-66,56);x>2360&&x<3670||h(x,i(716,859),i(.51,1.4))}h(2450,775,1.49),h(2704,808,.94),h(2906,788,.36),h(3218,775,.24),h(3435,817,1.19),h(3624,761,1.37);for(let m=0;m<95;m++){let x=i(0,s),g=i(600,890);c(x,g,i(53,224),i(2,9),"#fff9e482")}function u(m,x,g,p,M,y,v){if(y<=0){v.push([m,x]);return}let A=(m+g)/2+i(-M,M)*.27,b=(x+p)/2+i(-M,M);u(m,x,A,b,M*.54,y-1,v),u(A,b,g,p,M*.54,y-1,v)}function f(m,x,g,p,M,y,v,A){let b=[],T=[],R=[];u(m-g,M,m,x,g*.089,6,b),u(m,x,m+p,M,p*.066,6,T);let S=m-p*.24;u(m,x,S,M,36,5,R),R.push([S,M]),o([...b,...T,[m+p,M],[m+p,1080],[m-g,1080]],ll(v)),o([...R,...T.reverse()],ll(y)),T.reverse();for(let _ of[1,-1]){let C=_===1?T:b.reverse();for(let N=0;N<C.length-8;){let L=N+Math.floor(i(2,8)),[z,B]=C[N],V=[z-i(23,120),it(972,B+i(34,152))];if(o([...C.slice(N,L+1),V],ll(Ue(v,y,_===1?i(.36,1):i(0,.32)))),A&&B-x<.23*(M-x)){let Z=1-(B-x)/(.23*(M-x)),H=_===1?16775652:12967661;o([...C.slice(N,L+1),[z-Z*i(3,35),B+Z*i(25,76)],[z-Z*7,B+Z*i(6,18)]],ll(H))}N=L}}}for(let m=0;m<35;m++){let x=m*183+i(-42,37),g=i(705,854);x>2820&&x<3220&&(g=i(765,853)),f(x,g,i(180,350),i(214,416),974,11590122,8565974,g<784)}for(let m=0;m<41;m++){let x=m*159;f(x,i(808,892),i(159,294),i(140,262),986,8241107,5607606,!1)}t.fillStyle=a(789,950,[[0,"#fbefd300"],[.62,"#e6efe644"],[.9,"#f5eed4a0"],[1,"#b2dfeefa"]]),t.fillRect(0,789,6144,376);let d=new bi(e);return d.wrapS=Vi,d.anisotropy=2,d}var _f=`
varying vec3 ray;
void main(){
  ray = (vec4(position.xy / vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.,0.) * viewMatrix).xyz;
  gl_Position=vec4(position.xy,1.,1.);
}`,yf=`
uniform sampler2D panorama;
uniform vec3 weather;
uniform vec2 magic;
uniform vec4 phases;
uniform float clock;
varying vec3 ray;
vec2 hash(vec2 p){
  vec3 d=fract(vec3(p.xyx)*vec3(.1231,.1277,.1114));
  d+=dot(d,d.yzx+19.19);
  return fract((d.xx+d.yz)*d.zy);
}
float stars(vec2 p,float freq,float t) {
  vec2 cell=floor(p*freq);
  vec2 sub=fract(p*freq);
  vec2 id=hash(cell);
  float r=length(sub-.8*id-.1);
  float size=.019+.066*pow(id.x,6.);
  float flicker=.68+.32*sin(t*2.7+id.y*210.);
  return (1.-smoothstep(.2*size,size+.023,r))*flicker;
}
vec3 curtains(float a,float h,float t){
  float band=0.;
  vec3 col=vec3(0.);
  for(int j=0;j<3;j++){
    float n=float(j);
    float u=a*4.1+t*.138+n*7.6;
    float fold=sin(u+sin(u*1.46-t*.25))*.052+.017*sin(2.2*u+t*.31);
    float base=.097+.064*n+fold+.008*sin(u*5.64);
    float y=h-base;
    float filament=.65+.19*sin(u*27.1+fold*173.+t*.46)+.11*sin(u*45.+n+t*.63);
    float glow=exp(-max(0.,y)*12.)*smoothstep(-.026,.012,y);
    float v=.37+.47*sin(u*1.54+.6*t);
    col+=mix(vec3(.08,.96,.71),vec3(.54,.34,.93),clamp(n*.244+y*2.,0.,1.))
            *glow*filament*(.44+.66*v);
  }
  return col;
}
void main(){
  vec3 d=normalize(ray);
  float alt=asin(d.y);
  float angle=atan(d.x,-d.z);
  vec2 p=vec2(.5+angle/6.2831853,.20138889+alt*0.84882636);
  p.y+=phases.x*.068+phases.y*.034;
  vec3 sky=texture2D(panorama,p).rgb;
  float fog=1.-smoothstep(-.05,.066,alt);
  sky=mix(sky,vec3(.67,.841,.876),fog);
  float sun=pow(max(0.,dot(d,normalize(vec3(.56,.29,-1.)))),9.);
  sky+=sun*vec3(.14,.056,.025);
  sky=mix(sky,sky*vec3(1.025,.94,.91)+vec3(.095,.056,.025),weather.x);
  sky=mix(sky,sky*vec3(.96,.97,1.)+vec3(.075,.055,.054),weather.y);
  float h=smoothstep(.01,.42,alt);
  vec3 late=mix(vec3(.96,.48,.37),vec3(.182,.16,.41),h);
  vec3 sunset=late*(.42+.69*sky.r)+sky*vec3(.25,.15,.32)+vec3(.09,.08,.14)*sun;
  vec3 color=mix(sky,sunset,weather.z);
  if(phases.x>0.){
    vec3 red=mix(vec3(1.,.744,.381),vec3(.916,.321,.211),smoothstep(.01,.288,alt));
    red=mix(red,vec3(.28,.169,.437),smoothstep(.19,.546,alt));
    red=red*(.641+.46*sky.r)+vec3(.066,.101,.101)*sky.r;
    float r=length(vec2(angle+.117,alt-.157));
    red+=vec3(.53,.376,.172)*exp(-r*8.);
    red=mix(red,vec3(1.,.985,.727),1.-smoothstep(.092,.094,r));
    color=mix(color,red,phases.x);
  }
  if(phases.y>0.){
    float winter=phases.z;
    vec3 low=mix(vec3(.264,.124,.439),vec3(.043,.289,.466),winter);
    vec3 night=mix(low,vec3(.019,.035,.127),smoothstep(-.027,.33,alt));
    night+=vec3(.031,.047,.089)*sky.r;
    vec2 coord=vec2(angle,alt);
    float sparkle=stars(coord,31.,clock)+.625*stars(coord,61.,clock*.829);
    night+=sparkle*vec3(.821,.939,1.)*smoothstep(.025,.158,alt);
    if(winter>.001)night+=curtains(angle,alt,clock)*winter;
    vec2 m=coord-vec2(-.474,.196);
    float r=length(m);
    float moon=(1.-smoothstep(.059,.061,r))*smoothstep(.052,.054,length(m-vec2(.022,.017)));
    night+=vec3(.436,.543,.767)*exp(-r*14.);
    night+=vec3(1.,.985,.839)*moon;
    float phase=mod(clock+4.,9.);
    vec2 star=coord-vec2(.623-phase*.85,.374-.242*phase);
    float bead=length(vec2(star.x*.032,star.y-.285*star.x));
    night+=vec3(.651,.9,1.)*exp(-bead*412.)*smoothstep(-.004,.003,star.x)*(1.-smoothstep(.58,1.21,phase));
    color=mix(color,night,phases.y);
  }
  if(magic.x>.001){
    float h=smoothstep(.035,.46,alt);
    float mesh=sin(d.x*38.+clock*.542+sin(alt*105.+d.x*24.))*.5+.5;
    vec3 roof=mix(vec3(.019,.314,.566),vec3(.201,.709,.777),h);
    roof+=h*(.083*mesh+.061*sin(alt*112.+clock*.875+d.x*14.));
    color=mix(color,roof,magic.x);
  }
  if(magic.y>.001){
    vec3 peach=mix(vec3(1.,.794,.548),vec3(.329,.319,.775),smoothstep(.06,.362,alt));
    vec3 pink=peach*.743+vec3(.377,.324,.219)*sky.r;
    float delta=length(vec2(angle+.349,alt-.146));
    pink+=vec3(.471,.415,.201)*exp(-delta*6.);
    pink=mix(pink,vec3(1.,.985,.832),1.-smoothstep(.081,.084,delta));
    color=mix(color,pink,magic.y);
  }
  gl_FragColor=vec4(color,1.);
}`;var io=`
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
  vec3 fog=mix(vec3(.65,.83,.874),vec3(.904,.713,.708),weather.z);
  fog+=vec3(.045,.028,.017)*weather.y+vec3(.064,.025,-.012)*weather.x;
  float nearFog=1.-exp(-max(dist-15.,0.)*.0051);
  vec3 blue=mix(vec3(.265,.644,.797),vec3(.493,.374,.62),weather.z);
  fog=mix(fog,vec3(1.,.677,.438),phases.x);
  blue=mix(blue,vec3(.898,.371,.248),phases.x);
  fog=mix(fog,mix(vec3(.175,.113,.305),vec3(.071,.229,.367),phases.z),phases.y);
  blue=mix(blue,mix(vec3(.224,.103,.363),vec3(.066,.234,.391),phases.z),phases.y);
  vec3 col=mix(rgb,blue,nearFog*.76);
  col=mix(col,fog,smoothstep(74.,340.,dist));
  if(magic.x>.001){
    vec3 water=mix(vec3(.016,.213,.391),vec3(.037,.576,.713),smoothstep(2.,36.,world.y));
    float deep=1.-exp(-max(0.,dist-13.)*.0114);
    col=mix(col,mix(col,water,deep),magic.x);
  }
  if(magic.y>.001){
    float mist=(1.-smoothstep(-5.,21.,world.y))*(.26+.74*smoothstep(8.,124.,dist));
    col=mix(col,vec3(1.,.846,.795),magic.y*(mist+(1.-mist)*smoothstep(24.,213.,dist)*.361));
  }
  return col;
}
float grain(){
  return (fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*.009;
}
`,Gg=`
attribute vec4 ink;
varying vec3 world;
varying vec3 n;
varying vec4 color;
uniform float tailZ;
uniform float clock;
void main(){
  vec4 v = modelMatrix*vec4(position,1.);
  vec3 nn=mat3(modelMatrix)*normal;
  float k=ink.a;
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
  if(k==15.){
    v.y+=.334*sin(clock*2.84+position.x*.992+position.z*.45);
    v.x+=.255*cos(clock*5.71+position.x*1.831);
    k=.569;
  }
  if(k==16.){
    v.y+=1.36*sin(clock*1.324+position.z*.083);
    v.x+=.421*cos(position.y*1.089+position.z*.54-clock*2.094);
    k=.823;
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
}`,Wg=io+`
varying vec3 n;
varying vec4 color;
uniform vec3 sun;
uniform sampler2D noiseMap;
void main(){
  if(mirror>.5 && world.y<-.015) discard;
  vec3 N=normalize(n);
  vec3 V=cameraPosition-world;
  float d=length(V);V/=d;
  float k=color.a;
  float spec=k>1.5 && k<3. ? k-1.6 : 0.;
  float unlit=k<1.5?k:0.;
  if(k>3.5&&k<4.5)unlit=.32+.66*max(weather.z,phases.y);
  float shadow=1.;
  if(d<112.&&mirror<.5&&k<9.5)
    shadow=shadowAt(world+N*.042);
  float energy=max(dot(N,sun),0.)*shadow;
  float shadowBand=world.x*.053+(world.z-base)*.068+clock*.203;
  float cloud=smoothstep(.37,.97,sin(shadowBand+.54*sin(world.x*.091+clock*.168)));
  energy*=1.-cloud*.29;
  float hemi=N.y*.5+.5;
  vec3 cool=mix(vec3(.38,.41,.54),vec3(.716,.784,.862),hemi);
  cool*=1.-weather.z*vec3(.34,.48,.4);
  vec3 lit=cool+vec3(.499,.413,.28)*energy;
  lit+=vec3(.057,.024,-.054)*weather.x;
  lit+=vec3(.119,.069,.017)*phases.w*energy;
  lit+=vec3(.129,.053,.047)*weather.y;
  lit+=vec3(.16,.045,.12)*weather.z*energy;
  vec3 lateSun=vec3(.756,.446,.438)+vec3(.664,.442,.19)*energy+vec3(.04,.025,.018)*N.y;
  lit=mix(lit,lateSun,phases.x);
  vec3 moonlight=vec3(.145,.193,.333)+vec3(.171,.17,.25)*hemi+
    vec3(.171,.312,.424)*energy+phases.z*vec3(.021,.085,.103);
  lit=mix(lit,moonlight,phases.y);
  lit=mix(lit,vec3(.332,.631,.807)+vec3(.251,.375,.319)*hemi+vec3(.196,.329,.238)*energy,magic.x);
  lit=mix(lit,vec3(.553,.41,.61)+vec3(.262,.229,.178)*hemi+vec3(.587,.376,.169)*energy,magic.y*.93);
  vec3 bounced=vec3(.034,.042,.051)*(1.32-energy);
  vec3 c=color.rgb*(lit+bounced)+vec3(.009,.021,.046)*(1.-energy);
  if(spec>0.){
    vec3 H=normalize(sun+V);
    float s=pow(max(0.,dot(H,N)),31.);
    float rim=pow(max(0.,1.-abs(dot(V,N))),3.);
    vec3 R=reflect(-V,N);
    float stripe=.38*smoothstep(-.06,.1,R.y)*(1.-smoothstep(.15,.24,R.y))+
                 .23*smoothstep(.27,.4,R.y);
    vec3 reflectedLight=mix(vec3(.36,.77,1.),vec3(.98,.64,.29),phases.x+.48*weather.z);
    reflectedLight=mix(reflectedLight,vec3(.261,.62,.831),phases.y);
    c+=stripe*spec*(.385+.51*shadow)*reflectedLight*(.73+rim);
    c+=spec*max(dot(V,N),0.)*.085*color.rgb+rim*.143*spec;
    c+=spec*(mix(vec3(.99,.8,.5),vec3(.411,.767,1.),phases.y)*s*shadow+vec3(.17,.296,.373)*rim*hemi);
  }
  if(k>6.5&&k<6.8){
    vec2 p=vec2(world.x,world.z-base);
    float flecks=texture2D(noiseMap,p*vec2(.013,.031)).r;
    float blotch=texture2D(noiseMap,p*vec2(.0019,.0041)).r;
    float brush=smoothstep(.52,.73,blotch*.72+flecks*.28);
    c*=.945+.096*flecks+.095*brush;
    float beach=1.-smoothstep(.08,2.4,world.y);
    c=mix(c,vec3(.93,.79,.57)*lit,beach);
    c=mix(c,vec3(.83,.99,.959),1.-smoothstep(.05,.32,world.y));
  }
  if(k>5.9&&k<6.1)c+=vec3(.097,.068,.035)*(sin(clock*1.85+world.z*3.)+.75);
  if(magic.x>.001&&d<104.){
    vec2 p=(world.xz-vec2(0.,base)+world.y*vec2(.478,.387))*.913;
    c+=dapple(p)*vec3(.263,.549,.457)*magic.x*max(0.,dot(N,sun))*shadow;
  }
  c=mix(c,color.rgb,unlit);
  float dark=clamp(max(phases.y,weather.z*.715)+phases.x*.371+magic.x*.748,0.,1.);
  if(k>9.8&&k<10.9){
    float glow=.849+.146*sin(clock*1.46+world.y*.62+world.x*.258);
    c=mix(c,color.rgb*glow,clamp(.275+.97*dark,0.,1.));
  }
  if(dark>.013){
    vec3 v=world-lamp;
    float forward=dot(v,aim);
    if(forward>0.&&forward<48.){
      float rad=length(v-forward*aim);
      float beam=(1.-smoothstep(.65,2.18+forward*.197,rad))*(1.-smoothstep(9.,48.,forward));
      c+=vec3(1.,.69,.236)*beam*dark*(color.rgb*.769+.155);
    }
    vec3 aura=heart-world;
    float falloff=clamp(1.-length(aura)/3.56,0.,1.);
    c+=vec3(.68,.352,.058)*dark*falloff*falloff*max(.187,dot(N,normalize(aura)));
    if(d<33.){
      float warm=1.-smoothstep(1.351,6.216,length(aura.xz));
      c+=vec3(.147,.063,.026)*dark*warm;
    }
    if(weather.z>.1)c+=color.rgb*vec3(.398,.124,.064)*weather.z*(.6+.4*sin(world.x*.416+world.y*.416+clock*.45));
  }
  c=haze(c,d);
  gl_FragColor=vec4(c+grain(),1.);
}`,Xg=`
varying vec3 world;
void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  world=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
}`,qg=io+`
uniform sampler2D noiseMap;
uniform sampler2D reflection;
uniform vec2 res;
float r(vec2 p){return texture2D(noiseMap,p*.00390625).r;}
void main(){
  vec3 V=cameraPosition-world;
  float d=length(V);
  V=V/d;
  vec2 st=vec2(world.x,world.z-base);
  vec2 uv=gl_FragCoord.xy/res;
  float t=clock;
  float a=r(st*vec2(.66,3.81)+vec2(t*.77,t*.56));
  float b=r(st*vec2(.91,6.61)-vec2(.5*t,t*1.06));
  float c=r(st*vec2(.107,.193)+t*.04);
  float chop=a*.61+b*.39;
  float s=shadowAt(world);
  vec3 shallow=mix(vec3(.055,.743,.778),vec3(.069,.477,.65),c*.92);
  vec3 deep=mix(shallow,vec3(.051,.556,.747),smoothstep(21.,103.,d));
  deep*=mix(vec3(.48,.683,.802),vec3(1.),s);
  deep=mix(deep,deep*vec3(.86,.54,.77)+vec3(.206,.064,.127),weather.z);
  deep+=weather.y*vec3(.135,.105,.072);
  deep=mix(deep,vec3(.389,.143,.135),phases.x);
  deep=mix(deep,mix(vec3(.046,.033,.181),vec3(.026,.149,.233),phases.z),phases.y);
  float bend=(chop-.5)*.064;
  vec2 distort=vec2((a-b)*.006,bend)*(1.-smoothstep(40.,310.,d));
  vec3 refl=texture2D(reflection,clamp(vec2(uv.x,1.-uv.y)+distort,.002,.998)).rgb;
  float fresnel=pow(1.-abs(V.y),3.);
  vec3 rgb=mix(deep,refl,(.288+.43*fresnel)*(.81+s*.19));
  float wave=smoothstep(.658,.697,chop);
  float flash=pow(max(0.,dot(normalize(vec2(.5,-1.)),-normalize(V.xz))),28.);
  float spark=smoothstep(.787-.134*flash,.835-.134*flash,chop);
  rgb+=(.063*(a+b-1.)+.125*wave+.69*spark)*(.25+.75*s)*(1.-smoothstep(24.,140.,d))*mix(vec3(1.,.99,.83),vec3(.152,.269,.429),phases.y);
  if(magic.x>.002)rgb=mix(rgb,vec3(.036,.31,.433)+vec3(.108,.447,.443)*dapple(st*.619),magic.x);
  if(magic.y>.002){
    float f=r(st*.129+clock*.036)+.41*r(st*.299-clock*.041)+.179*r(st*.7);
    vec3 cloud=mix(vec3(.716,.639,.804),vec3(1.,.944,.792),smoothstep(.432,1.05,f));
    rgb=mix(rgb,cloud,magic.y);
  }
  gl_FragColor=vec4(haze(rgb,d)+grain(),1.);
}`;function Yg(){let n=new Uint8Array(65536),e=Je(797);for(let i=0;i<n.length;i++)n[i]=e(0,256);let t=new Wr(n,256,256,ms);return t.needsUpdate=!0,t.wrapS=t.wrapT=Vi,t.magFilter=hn,t.minFilter=jn,t.generateMipmaps=!0,t}function Zg(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,1,64,64,64);return t.addColorStop(0,"rgba(255,205,91,.95)"),t.addColorStop(.19,"rgba(255,53,14,.61)"),t.addColorStop(.45,"rgba(255,51,8,.2)"),t.addColorStop(1,"rgba(255,10,2,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new bi(n)}function Mf(n,e,t){let i=new il({canvas:n,context:e,alpha:!1,antialias:!0,powerPreference:"low-power"});i.info.autoReset=!1,i.autoClear=!0;let s=xf(i,t),r=new us,o=new Xt(52,1,.3,560),a=new Xt,l=new qt(400,300),c=t?1024:2048,h=new Ti(c,c,Cn);h.magFilter=h.minFilter=hn,h.compareFunction=eo;let u=new qt(c,c,{depthTexture:h}),f=new ir(-52,52,52,-52,1,216);f.layers.enable(4);let d=new Ze({vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}",colorWrite:!1,side:Dt}),m=new F(.68,.94,.37).normalize(),x={shadowTex:{value:h},sun:{value:m},clock:{value:0},mirror:{value:0},pixel:{value:1/c},tailZ:{value:0},magic:{value:new He},phases:{value:new yt},lamp:{value:new F},aim:{value:new F},heart:{value:new F},sunMatrix:{value:new at},res:{value:new He},weather:{value:new F},base:{value:0},noiseMap:{value:Yg()},reflection:{value:l.texture},panorama:{value:vf(t)}},g=new Ze({vertexShader:Gg,fragmentShader:Wg,uniforms:x,side:Dt}),p=new wn({map:Zg(),depthWrite:!1,transparent:!0,blending:Yt}),M=new It(new $n(1040,1040),new Ze({vertexShader:Xg,fragmentShader:qg,uniforms:x,side:Dt}));M.rotation.x=-Math.PI/2,M.renderOrder=1,M.layers.set(1),r.add(M);let y=new It(new $n(2,2),new Ze({vertexShader:_f,fragmentShader:yf,uniforms:x,depthWrite:!1}));y.frustumCulled=!1,y.renderOrder=3,y.layers.set(2),r.add(y),o.layers.enableAll();let v=new F,A=new F,b=new F;function T(S,_,C){o.aspect=S/_;let N=it(C,Math.sqrt((t?9e5:315e4)/(S*_))),L=Xe(1,yn(S*N)),z=Xe(1,yn(_*N));i.setSize(L,z,!1),s.size(L,z),x.res.value.set(L,z),l.setSize(Xe(1,yn(L*.48)),Xe(1,yn(z*.42)))}function R(S,_,C,N,L){i.info.reset(),x.tailZ.value=L.position.z,x.clock.value=S,x.magic.value.set(_.reef,_.clouds),x.weather.value.set(_.warm,_.morning,_.eve),x.base.value=C%65536,x.phases.value.set(_.copper,_.night,_.aurora,_.dusk),x.lamp.value.set(0,2.44,-4.93).applyQuaternion(N.quaternion).add(N.position),x.heart.value.set(0,5.35,1.027).applyQuaternion(L.quaternion).add(L.position),x.aim.value.set(0,-.124,-1).normalize().applyQuaternion(N.quaternion),m.set(.683-.426*_.copper+.104*D(S*.076),.94-.482*_.copper-.27*_.eve+.151*_.night,.376-1.17*_.copper-.686*_.night).normalize(),o.getWorldDirection(b),A.copy(o.position).addScaledVector(b,34),A.y=6,f.position.copy(A).addScaledVector(m,108),f.lookAt(A),v.copy(A).applyQuaternion(f.quaternion.clone().invert());let z=104/c;v.set(yn(v.x/z)*z-v.x,yn(v.y/z)*z-v.y,0).applyQuaternion(f.quaternion),f.position.add(v),i.setRenderTarget(u),r.overrideMaterial=d,i.render(r,f),x.sunMatrix.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r.overrideMaterial=null,M.position.set(o.position.x,0,o.position.z),a.copy(o),a.layers.set(0),a.layers.enable(2),a.position.y*=-1,b.y*=-1,a.lookAt(b.add(a.position)),x.mirror.value=1,_.reef<.999&&_.clouds<.999&&(i.setRenderTarget(l),i.render(r,a)),x.mirror.value=0,_.scroll=S*.089,s.show(r,o,_)}return{scene:r,camera:o,material:g,glow:p,renderer:i,resize:T,render:R}}var Vc=16759605,Sf=16771988,bf=226432,kc=1323080;function Jg(n){let e=new we,t=4.38-n*.368,i=.399-.013*n,s=(c,h)=>{let u=i*(.27+.73*D(ne*Math.pow(c,.83))**.71)*(1-le(.726,1,c));return[c*t,.112*D(c*ne)+.26*c*c+.051*(1-Ct(h)),h*u+.458*c*c]},r=[0,.176,.375,.519,.672,.711,.769,.814,.857,.91,.965,1],o=[-1,-.852,-.096,.042,.892,1],a=16777180,l=16766340;for(let c=1;c<r.length;c++){let h=r[c-1],u=r[c];for(let f=1;f<o.length;f++){let d=o[f-1],m=o[f],x=f===1||f===5||f===3||c===5,g=x?Vc:c<4||c===7?f<3?bf:4507324:f<3?a:l,p=[-.107*u,.931,f<3?-.466:.355];e.quad(s(h,d),s(h,m),s(u,m),s(u,d),g,x?2.46:.56,p)}e.beam(s(h,-1),s(u,-1),.028,Sf,2.31,5)}return e}function Tf(n,e,t){let i=new we,s=[];for(let u of[-1,1]){let f=u*1.448;i.beam([u*.775,4.219,.393],[f,4.198,.283],.128,kc,2.21,9),i.beam([u*1.356,3.912,.17],[f,4.199,.249],.112,bf,2,10),i.cyl(f,4.137,.18,.238,.426,kc,18,2.28);for(let x of[3.977,4.296])i.cyl(f,x,.18,.275,.082,Vc,18,2.4);i.oval(f,4.368,.18,.133,.132,.133,4652999,12,7,.94);let d=new an;d.position.set(f,4.198,.18),d.scale.x=u,n.add(d);let m=new an;d.add(m),s.push({root:m,sign:u})}let r=i.mesh(e);n.add(r),r.layers.set(4);for(let u=0;u<6;u++){let f=Jg(u).mesh(e);f.layers.set(4);for(let{root:d}of s){let m=f.clone();m.position.set(u*.036,-.048*u,.054*u),d.add(m)}}let o=new we;for(let u=0;u<4;u++){let f=u*.291;o.beam([f,.18,-.08],[f+.293,.184,-.126],.083,Vc,2.46,8),u%2===0&&(o.cyl(f,.204,-.056,.142,.173,kc,12,2),o.oval(f,.297,-.058,.087,.049,.087,Sf,9,5,.82))}let a=o.mesh(e);a.layers.set(4);for(let{root:u}of s){u.add(a.clone());let f=new Vn(new wn({map:t,color:16760131,transparent:!0,blending:Yt,depthWrite:!1}));f.layers.set(3),f.position.set(4.31,.276,.462),u.children[0].add(f)}let l=0,c=0,h=0;return(u,f,d)=>{let m=dt(d),x=le(244,264,m.p)*(1-le(399,420,m.p));f<h&&(l=c),h=f;let g=Xe(bt(l,1,le(.015,.925,f))*(1-le(4.86,6.056,f)),.914*(m.reef||0));c=g,g*=1-x;for(let{root:p,sign:M}of s){let y=D(u*2.838+M*.085),v=D(u*2.84-1.309);p.rotation.set(.041+.17*g,bt(1.536,.144,g),.073+g*(.354+y*.278)+.032*v,"YXZ"),p.scale.set(.792+.208*g,.91,.651+.349*g);for(let b=0;b<6;b++)p.children[b].rotation.set(-.08-.14*g,.026-b*(.031+g*.182),.017*y+g*(W(u*2.838-.61-b*.24)*.103-b*.029),"YXZ");let A=p.children[0].children[0];A.scale.setScalar(g*(1.22+.213*v)),A.material.opacity=.853*g}}}var lt=16759874,Ke=2.44,Gn=11690021,ii=1124664,$g=1271657,pr=14826790,Kg=16772027,Hc=1644325,so=(n,e=0,t=0,i=0)=>{let s=new an;return n.add(s),s.position.set(e,t,i),s};function Ht(n,e,t,i=0,s=0,r=0,o=4){let a=e.mesh(t);return a.layers.set(o),n.add(a),a.position.set(i,s,r),a}function Ss(n,e,t,i,s,r,o,a=0,l=18){n.push(e,t,i,0,ne/2),n.cyl(0,0,0,s,r,o,l,a),n.pop()}function dr(n,e,t,i=lt,s=48){let r=n.v.length/10;for(let o=0;o<s;o++)for(let a=0;a<6;a++){let l=ue*o/s,c=ue*a/6,h=e+t*W(c),u=n.vertex(h*W(l),h*D(l),t*D(c),W(c)*W(l),W(c)*D(l),D(c),i,Ke),f=r+(o+1)%s*6+a,d=a===5?-5:1;n.ix.push(u,f,f+d,u,f+d,u+d)}}function jg(n,e,t,i){dr(n,e,.051,i,t*2);for(let s=0;s<t;s++)n.push(0,0,0,0,0,ue*s/t),n.box(0,e+.056,0,e*2.83/t,.105,.086,i,Ke),s%3===0&&n.box(0,e*.49,0,.057,e*.98,.069,i,Ke),n.pop()}function Qg(n,e,t,i,s,r,o,a){let l=new Vn(new wn({map:e,color:o,opacity:a,transparent:!0,blending:Yt,depthWrite:!1}));return n.add(l),l.position.set(t,i,s),l.scale.setScalar(r),l.layers.set(3),l}function Gc(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,.5,64,64,64);for(let[i,s]of[[0,1],[.15,.713],[.4,.19],[.74,.051],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new bi(n)}function ex(n,e){let t=so(n,0,2.386,4.237),i=so(t,0,.464,.105);t.scale.setScalar(1.196);let s=new we,r=16750898,o=12145182,a=16774094,l=1268327;s.oval(0,.139,.048,.351,.243,.192,l,16,7,.29),s.oval(0,.132,.206,.133,.159,.024,a,12,5,.47);for(let d of[-1,1])if(s.oval(d*.084,.166,.238,.095,.069,.042,pr,10,4,.48),s.tri([d*.207,.274,.217],[d*.116,.108,.247],[d*.279,.192,.246],lt,.68,[0,0,1]),d<0){s.oval(d*.355,-.008,.167,.127,.078,.122,a,12,6,.34);for(let m=-1;m<=1;m++)s.oval(d*.355+m*.062,-.029,.246,.037,.045,.041,a,8,4,.47)}s.oval(0,.17,.277,.044,.049,.038,lt,10,5,.57),Ht(t,s,e),s=new we,s.oval(0,0,0,.391,.312,.293,r,24,12,.41);for(let d of[-1,1]){let m=[.35*d,.117,.097],x=[d*.123,.215,.137],g=[d*.346,.41,.012];s.tri(m,x,g,r,.46,[.36*d,.22,.88]),s.tri([d*.314,.181,.119],[d*.193,.231,.143],[d*.321,.34,.075],16022377,.58,[0,0,1]),s.tri(g,[d*.293,.134,-.129],m,o,.38,[d,0,0]),s.oval(.125*d,-.114,.189,.204,.147,.109,a,16,7,.55),s.oval(d*.071,-.089,.288,.086,.064,.048,a,12,6,.53);for(let p=0;p<2;p++){let M=.061-.084*p;s.tri([d*.373,M+.037,.117],[d*.256,M,.232],[d*.372,M-.038,.138],o,.41,[d*.43,0,1]),s.beam([d*.224,-.078-p*.04,.258],[d*.453,-.051-.108*p,.305],.007,5648435,.54,4)}s.oval(d*.25,-.074,.268,.05,.024,.016,16484450,8,4,.61),s.beam([0,-.103,.341],[d*.042,-.139,.325],.009,Hc,.7,6),s.beam([d*.042,-.139,.325],[d*.078,-.125,.321],.008,Hc,.7,6)}s.oval(0,-.061,.34,.042,.028,.025,6895157,12,5,.53),s.push(0,.231,-.004,.03,0,-.107),s.cyl(0,.055,0,.258,.113,ii,24,.24,.267),s.cyl(0,.023,0,.264,.031,lt,24,.47),s.oval(0,.018,.202,.26,.024,.193,ii,20,6,.45),s.lathe(0,.081,0,[[0,.258],[.065,.309],[.11,.284],[.137,0]],l,24,.28),s.cyl(0,.154,0,.303,.021,lt,24,Ke),Ss(s,0,.122,.304,.066,.021,lt,.65),Ss(s,0,.122,.322,.032,.014,pr,.5),s.pop(),Ht(i,s,e),s=new we;for(let d of[-1,1])s.oval(d*.151,0,.264,.048,.068,.033,Hc,12,6,.84),s.oval(d*.151+.012,.024,.29,.014,.018,.012,16777215,8,5,1);let c=Ht(i,s,e,0,.018,0);s=new we,s.oval(0,.066,0,.068,.146,.07,r,12,6,.4),s.oval(0,.216,.014,.106,.114,.081,a,14,6,.55);for(let d=-1;d<2;d++)s.oval(d*.061,.291-.01*Ct(d),.026,.044,.052,.055,a,10,5,.54),s.oval(d*.058,.27-.01*Ct(d),.076,.017,.022,.014,15299678,8,4,.65);s.oval(0,.207,.091,.047,.041,.018,16418671,9,5,.62);let h=Ht(t,s,e,.327,.056,.306),u=[],f=t;for(let d=0;d<8;d++){let m=new we,x=d===7?a:d%2?o:r;m.oval(0,.064,0,d>5?.073:.06,.107,d>5?.079:.063,x,9,5,.46),f=Ht(f,m,e,d===0?-.309:0,d===0?.023:.117,d===0?.12:0),u.push(f)}return(d,m)=>{let x=Xe(le(.02,.3,m)*(1-le(2.55,2.94,m)),le(.05,.44,W(d*1.136+.69))*.92);u.forEach((g,p)=>{g.rotation.z=p===0?2.402:-.153-.044*W(d*4.81-.387*p)-.081*x,g.rotation.x=p===0?.462:.037*W(d*3.34-.416*p)}),t.position.z=4.247+.116*x,i.rotation.set(-.175+.082*D(d*2.42),.264+.343*D(.85*d)+.125*D(1.982*d),.096*W(d*2.14)+x*.182,"YXZ"),i.position.y=.451+.021*W(5.24*d)+.046*x,i.position.x=-.041*x+.029*D(d*1.52),c.scale.y=Xe(.042,le(.041,.139,Ct((d+.46)%3.175-1.587))),h.rotation.z=-1.565+x*(1.281+.502*D(d*10.83)),h.position.x=.125+.202*x,h.position.y=.003+.069*x,h.scale.setScalar(.739+.311*x)}}function tx(n,e,t){let i=so(n,0,4.158,1.027),s=new we;s.lathe(0,0,0,[[0,.923],[.129,.887],[.16,.858],[.19,.668],[.271,.547],[.362,.454],[.362,0]],ii,36,Ke);for(let[h,u]of[[.107,.91],[.222,.694],[.357,.464]])s.push(0,h,0,0,ne/2),dr(s,u,.039),s.pop();s.cyl(0,.794,0,.094,1.01,Gn,14,Ke);for(let h of[-1,1])s.beam([.32*h,.22,0],[h*.845,.527,0],.089,Gn,Ke),s.beam([h*.845,.527,0],[h*1.004,1.17,0],.081,lt,Ke),Ss(s,h*1.005,1.194,0,.131,.176,Gn,Ke),Ss(s,h*1.005,1.194,.091,.073,.058,3595731,1);Ht(i,s,e),s=new we,jg(s,.733,24,lt);let r=Ht(i,s,e,0,.242,0);r.rotation.order="YXZ",r.rotation.x=ne*.5;let o=so(i,0,1.195,0);s=new we,dr(s,.98,.043,lt);for(let h=0;h<24;h++)s.push(0,0,0,0,0,h*ne/12),s.box(0,.922,0,.025,h%3===0?.131:.067,.052,lt,.36),s.pop();Ht(o,s,e),s=new we,s.oval(0,0,0,.343,.343,.343,16755495,24,14,.81),s.oval(.071,.093,.174,.242,.245,.173,16773001,20,8,1);for(let h=0;h<12;h++)s.push(0,0,0,0,0,h*ne/6),s.tri([-.074,.331,0],[.074,.331,0],[0,h%3===0?.584:.478,0],16765772,.84,[0,0,1]),s.pop();let a=Ht(o,s,e),l=Qg(o,t,0,0,.367,2.13,16755749,.83),c=[];for(let h=0;h<2;h++){let u=so(o);u.rotation.set(.925-.39*h,0,h===0?.397:-.742,"ZXY"),s=new we;let f=h===0?1.159:.779;dr(s,f,.026,h===0?lt:16770469,40);let d=h===0?2738395:15746086,m=h===0?.188:.131;s.oval(f,0,0,m,m,m,d,16,9,.37),s.oval(-f,0,0,.09,.09,.09,lt,12,7,.59),s.push(f,0,0,0,1.032,0),dr(s,m*1.329,.019,lt,22),s.pop(),c.push(Ht(u,s,e))}return(h,u)=>{let f=le(0,.163,u)*(1-le(.42,2.64,u)),d=le(0,2.57,u)*ue;o.rotation.y=.183+.483*D(h*.868),o.rotation.x=-.12+.222*D(h*1.426),a.rotation.z=h*.719+d,r.rotation.z=-(h*1.32+d),c[0].rotation.z=.241+h*1.614+d,c[1].rotation.z=3.145-h*2.115-d,l.material.opacity=.79+f*.416+.08*D(h*4.6),l.scale.setScalar(1.997+.12*D(h*3.36)+f*1.21)}}function nx(n,e){let t=new we;for(let i of[-1,1]){let s=i*1.363;t.cyl(s,4.49,2.91,.035,1.179,lt,10,Ke),t.cyl(s,4.026,2.91,.101,.319,Gn,10,Ke,.068),t.oval(s,5.111,2.91,.087,.112,.087,lt,12,6,Ke);for(let o=0;o<3;o++)t.cyl(s,4.458+.237*o,2.91,.062,.068,ii,10);let r=(o,a,l=0)=>[s+i*1.212*o,4.999-.511*a-.164*o,2.91+o*1.61+l];for(let o=0;o<24;o++){let a=o/24,l=(o+1)/24;for(let[c,h]of[[0,.055],[.055,.5],[.5,.945],[.945,1]]){let u=(d,m)=>r(d*(1-.166*(1-Ct(m-.5)*2)),m),f=c===0||h===1||o===3?lt:pr;t.quad(u(a,c),u(a,h),u(l,h),u(l,c),f,12,[.343,.375,.914])}}for(let o=0;o<8;o++){let a=o*ne/4,l=(o+1)*ne/4;t.tri(r(.48,.5,.029),r(.48+.162*D(a),.5+.306*W(a),.029),r(.48+.162*D(l),.5+.306*W(l),.029),Kg,12,[.343,.375,.914])}}Ht(n,t,e)}function ix(n,e){let t=new we;for(let i of[-1,1]){let s=i*.873;for(let r=0;r<2;r++){let o=-1.819-r*.56,a=.622+r*.267;t.cyl(s,4.274,o,.208,.369,ii,12,2),t.cyl(s,4.281+a*.5,o,.135,a,lt,16,Ke),t.cyl(s,4.382+a,o,.186,.248,Gn,16,2,.24),t.cyl(s,4.502+a,o,.25,.061,lt,16,Ke),t.cyl(s,4.534+a,o,.157,.009,ii,16),t.cyl(s,4.282+a*.77,o,.171,.069,pr,16)}t.beam([s,4.182,-2.925],[s,4.193,.141],.054,lt,Ke),t.beam([s,4.193,.141],[i*.291,4.341,.551],.053,lt,Ke)}Ht(n,t,e)}function sx(n,e){let t=new we,i=new we,s=Je(3162);t.box(0,4.041,0,2.917,.216,7.41,ii);let r=(a,l,c=0)=>[(1.412+c)*W(a),4.108+(1.189+c)*D(a),l];for(let a of[-1,1])t.box(a*1.452,4.167,0,.126,.117,7.486,lt,Ke),t.box(a*1.52,3.952,0,.096,.234,7.378,$g);for(let a=0;a<=6;a++){let l=(a-3)*1.224;for(let c=0;c<18;c++){let h=ne*c/18,u=ne*(c+1)/18;t.beam(r(h,l),r(u,l),a===0||a===6?.067:.043,lt,Ke,6),a||i.quad(r(h,l),r(u,l),r(u,-l),r(h,-l),9823718,0,[W(h),D(h),0]),(a===0||a===6)&&i.tri(r(h,l),r(u,l),[0,4.08,l],8903897,.2,[0,0,Math.sign(l)])}}for(let a of[ne/4,ne/2,3*ne/4])t.beam(r(a,-3.71),r(a,3.71),.041,lt,Ke);for(let a=0;a<30;a++){let l=(a%10-4.5)*.68+s(-.165,.165),c=(Math.floor(a/10)-1)*.803+s(-.088,.088),h=4.15+s(.28,.858)*(1-.252*Ct(c)),u=a%3?5681746:10671685;if(t.beam([c,4.098,l],[c,h,l],.028,2523212,0,5),t.oval(c,h-.2,l,.341,.246,.332,u,8,4,0,.51),a%3!==1){let f=[16735787,16762158,16772794,16147347][a%4];for(let d=0;d<5;d++)t.oval(c+.146*W(d*ue/5),h+.112*D(d*ue/5),l+.047*D(d*ue/5),.099,.11,.095,f,6,4,.38);t.oval(c,h+.046,l+.068,.092,.085,.078,lt,8,4,.77)}}Ht(n,t,e);let o=new Ze({transparent:!0,side:Dt,depthWrite:!1,uniforms:e.uniforms,vertexShader:`varying vec3 viewDir;
    varying vec3 N;
    void main(){vec4 p=modelMatrix*vec4(position,1.);viewDir=cameraPosition-p.xyz;
    N=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 viewDir;varying vec3 N; uniform vec3 sun;
    void main(){vec3 v=normalize(viewDir);vec3 n=normalize(N);
    float rim=pow(1.-abs(dot(n,v)),2.);
    float glow=pow(max(0.,dot(n,normalize(v+sun))),46.);
    gl_FragColor=vec4(vec3(.42,.92,.91)+glow, .068+.215*rim+.33*glow);}`});Ht(n,i,o,0,0,0,3)}function rx(n,e){let t=new we;for(let s of[-2.067,.15]){t.box(0,4.176,s,2.506,.126,1.91,ii);for(let r of[-1,1]){t.box(r*1.22,4.339,s,.055,.319,1.957,Gn,Ke),t.push(.609*r,4.54,s,0,0,0);let o=s<0?r===1?9721649:2918014:r===1?12932648:9847858;t.box(0,0,0,1.147,.632,1.7,o),t.box(0,.214,0,1.166,.055,1.713,Gn,Ke);for(let a of[-1,1])t.box(0,0,a*.479,1.181,.675,.112,5714731),t.box(.579*r,0,a*.479,.047,.174,.164,lt,Ke);t.box(0,.344,0,.594,.072,.112,ii),t.pop()}}for(let s of[-1,1])t.beam([s*.895,4.126,2.529],[s*.542,5.417,2.529],.076,Gn,Ke),Ss(t,s*.576,5.394,2.529,.146,.162,lt,Ke);t.box(0,5.412,2.529,1.492,.129,.175,ii),t.oval(0,5.609,2.529,.133,.214,.126,lt,10,6,Ke),Ht(n,t,e),t=new we,t.lathe(0,0,0,[[-.862,0],[-.862,.542],[-.783,.542],[-.68,.393],[-.253,.294],[-.142,.19],[-.1,.072],[0,.081]],lt,24,Ke),t.cyl(0,-.777,0,.558,.059,Gn,24,Ke),t.oval(0,-.884,0,.141,.133,.141,Gn,14,7,Ke);let i=Ht(n,t,e,0,5.342,2.528);return(s,r)=>i.rotation.z=.085*D(s*2.31)+D(r*9.1)*le(0,.29,r)*(1-le(.53,2.07,r))*.855}function ox(n,e){let t=new we;for(let a of[-1,1]){for(let l=0;l<3;l++){let c=-2.46+1.67*l;t.push(a*1.163,.79,c,ne*.5),dr(t,.649,.073,pr,22),t.pop()}t.box(a*1.357,1.371,-1.65,.146,.112,5.524,lt,Ke)}Ht(n,t,e);let i=new we,s=[];for(let a=0;a<8;a++)i.push(0,0,0,0,0,ne*a/4),i.box(0,.341,0,.084,.579,.089,lt,Ke),i.pop();Ss(i,0,0,0,.138,.123,Gn,Ke),Ss(i,.311,0,0,.096,.13,lt,Ke);let r=i.mesh(e);for(let a=0;a<6;a++){let l=r.clone();l.layers.set(4),l.position.set(a<3?-1.193:1.193,.79,-2.46+1.67*(a%3)),n.add(l),s.push(l)}let o=[];for(let a of[-1,1]){let l=new we;l.box(0,0,0,.136,.151,3.51,14933456,Ke);for(let c=-1;c<=1;c++)l.push(0,0,c*1.67,0,0,ne*.5),l.cyl(0,0,0,.169,.212,pr,12,Ke),l.cyl(0,0,0,.093,.248,lt,10,Ke),l.pop();o.push(Ht(n,l,e,a*1.335,.731,-.79))}return a=>o.forEach((l,c)=>{let h=-a*15.625+c*ne/2;l.position.y=.79-D(h)*.311,l.position.z=-.79+.311*W(h);for(let u=0;u<3;u++)s[3*c+u].rotation.set(h,-ne*.5,0,"XYZ")})}function Ef(n,e){let t=Gc(),i=n[0],s=ex(i,e),r=tx(i,e,t);nx(i,e),ix(i,e),sx(n[1],e);let o=Tf(i,e,t),a=rx(n[2],e),l=ox(n[3],e);return(c,h,u)=>{s(c,h),r(c,h),a(c,h),l(c),o(c,h,u)}}var hl=1185586;var Qt=16757798,bs=16773050,si=16774875,gr=15677477,xr=16745336,cl=1576478,ax=10698265,mr=7353895,lx={bunny:[si,16014194,"letter"],owl:[9852209,291194,"book"],bear:[14318398,2324903,"tea"],panda:[14174503,1272944,"wave"],mouse:[11250642,9913452,"book"],chick:[16761386,12989465,"look"],pup:[16771516,1271929,"nap"],frog:[7979838,16031016,"bloom"],fox:[16740646,7679848,"letter"],penguin:[1651541,2328461,"flag"],driver:[5851480,13774627,"wave"]};function wf(n,e,t,i,s,r,o=.013){let a=l=>[e+s*W(l),t+s*D(l),i];for(let l=0;l<14;l++)n.beam(a(ue*l/14),a(ue*(l+1)/14),o,r,0,5)}function Cf(n,e,t,i,s,r){for(let o=0;o<6;o++){let a=o*ne/3;n.oval(e+W(a)*s*.642,t+D(a)*s*.642,i,.433*s,.433*s,.298*s,r,6,3)}n.oval(e,t,i+.264*s,s*.441,s*.441,s*.299,16757276,7,4)}function cx(n,e){let{kind:t,coat:i}=e;n.oval(0,0,0,.294,.251,.237,i,16,9,0,.891);for(let s of[-1,1]){if(t==="owl")n.tri([s*.263,.084,.076],[s*.261,.312,-.066],[s*.041,.211,.081],i,0,[0,.22,.93]),n.oval(s*.121,.019,.175,.146,.146,.078,bs,10,6),wf(n,s*.119,.023,.263,.109,Qt,.016),n.beam([s*.212,.021,.262],[s*.279,.045,.084],.012,Qt,0,4);else if(t==="bear"||t==="mouse"){let r=t==="mouse"?.148:.093;n.oval(s*.202,.178,-.024,r,r,.074,i,10,5),n.oval(s*.207,.184,.024,r*.727,r*.691,.033,t==="mouse"?xr:mr,9,4)}else t==="panda"||t==="fox"||t==="driver"?(n.tri([s*.259,.062,.09],[s*.253,.327,-.054],[s*.025,.192,.096],t==="driver"?mr:bs,0,[0,.32,.93]),n.tri([s*.236,.146,.087],[s*.231,.278,-.021],[s*.115,.201,.099],t==="fox"?mr:xr,0,[0,.361,.93]),n.oval(s*.134,-.081,.137,.151,.107,.079,si,10,5),t!=="fox"&&(n.push(s*.128,.013,.16,0,0,s*.431),n.oval(0,0,0,.108,.093,.077,t==="driver"?2564662:mr,10,5),n.pop(),n.oval(s*.111,.119,.171,.061,.03,.037,bs,7,4))):t==="penguin"?n.oval(s*.103,-.039,.128,.152,.172,.118,si,11,6):t==="frog"?(n.oval(s*.132,.143,.067,.137,.141,.137,i,10,5),n.oval(s*.127,.117,.169,.102,.109,.078,si,9,5)):t==="pup"&&(n.oval(s*.251,.027,.028,.088,.196,.109,mr,10,6),s===-1&&n.oval(s*.121,.061,.127,.109,.145,.111,13731398,10,5));if((t==="chick"||t==="penguin"||t==="driver")&&(n.push(0,.191,0,.089,0,-.062),s===1&&(n.oval(0,.03,-.046,.244,.088,.205,t==="penguin"?gr:hl,12,5),n.oval(0,.016,.141,.232,.032,.139,hl,12,4),n.cyl(0,.033,-.022,.218,.052,Qt,14),n.oval(0,.093,.143,.044,.043,.054,Qt,7,4)),n.pop()),t==="bear"||t==="panda"||t==="pup"||t==="driver"||t==="fox"?n.oval(s*.057,-.086,.197,.098,.073,.072,bs,9,5):t!=="owl"&&n.oval(s*.178,-.053,.196,.044,.024,.022,xr,8,4),!["chick","owl","penguin"].includes(t)){let r=t==="frog"?-.01:-.106,o=t==="frog"?.239:.262;n.beam([0,r,o],[s*.044,r-.018,o-.004],.008,cl,0,5),n.beam([s*.044,r-.018,o-.004],[s*.079,r+.008,o-.009],.009,cl,0,5)}}t==="chick"||t==="penguin"?(n.oval(0,-.052,.241,.083,.041,.056,16740898,9,5),n.oval(0,-.087,.234,.057,.034,.036,14831141,8,4)):t==="owl"?n.tri([-.046,-.04,.261],[.046,-.04,.261],[0,-.135,.283],Qt,0,[0,-.17,1]):t!=="frog"&&n.oval(0,-.059,.249,.044,.036,.036,t==="bunny"||t==="mouse"?14571097:cl,9,5),t==="bunny"&&Cf(n,.195,.176,.122,.072,16730471)}function hx(n,e){for(let t of[-1,1]){let i=t*.117,s=e==="owl"?.268:e==="panda"||e==="pup"||e==="driver"?.234:e==="frog"||e==="penguin"?.241:.213;n.oval(i,0,s,.042,.057,.031,cl,9,6),n.oval(i+.009,.017,s+.026,.013,.016,.008,16777215,6,4)}}function Af(n,e,t){let{action:i,coat:s}=e;if(i==="letter")n.box(0,0,0,.396,.264,.045,16563540),n.box(0,0,.026,.381,.247,.012,si),n.tri([-.193,.126,.037],[.193,.126,.037],[0,-.059,.037],ax,0,[0,0,1]),n.tri([-.179,.125,.043],[.179,.125,.043],[0,-.033,.043],bs,0,[0,0,1]),n.oval(0,-.023,.051,.046,.046,.013,gr,9,4),n.oval(0,-.022,.064,.018,.019,.007,Qt,6,4);else if(i==="book"){if(t){n.box(.107,0,0,.209,.208,.011,si);return}for(let r of[-1,1])n.push(0,0,0,-r*.478),n.box(r*.113,0,-.02,.218,.224,.045,si),n.box(r*.113,0,.01,.238,.241,.028,e.kind==="owl"?2197140:gr),n.box(r*.128,.061,.029,.122,.022,.009,Qt),n.box(r*.116,-.072,.029,.163,.015,.009,Qt),n.pop();n.box(0,0,.022,.041,.247,.056,Qt)}else if(i==="tea"){if(t){for(let r=0;r<3;r++)n.oval(.038*D(r*3.79),r*.073,0,.025+r*.006,.052,.024,16774349,7,4);return}n.cyl(0,0,0,.093,.151,gr,12,0,.117),n.cyl(0,.081,0,.122,.019,si,12),n.cyl(0,.092,0,.093,.012,mr,12),wf(n,.121,.019,0,.049,si,.018),n.oval(0,0,.108,.042,.042,.011,Qt,7,4)}else if(i==="look"){for(let r of[-1,1])n.push(r*.119,0,0,0,ne/2),n.cyl(0,0,0,.084,.143,hl,10,0,.106),n.cyl(0,.079,0,.104,.026,Qt,10),n.cyl(0,.097,0,.079,.019,2247793,10),n.oval(.023,.114,.013,.031,.011,.03,9234430,6,3),n.pop();n.box(0,0,0,.318,.079,.044,hl)}else if(i==="bloom")if(t){n.beam([0,0,0],[0,.269,0],.014,2715962,0,5);for(let r of[-1,1])n.oval(r*.059,.137,0,.08,.041,.024,7723082,7,3);Cf(n,0,.271,.018,.152,16736388)}else n.cyl(0,0,0,.084,.17,14701348,10,0,.114),n.cyl(0,.067,0,.13,.044,Qt,10);else i==="flag"&&(n.beam([0,-.113,0],[0,.506,0],.018,Qt,0,5),n.tri([0,.497,0],[0,.256,0],[.298,.379,0],gr,0,[0,.117,1]),n.oval(.099,.378,.006,.052,.046,.013,bs,7,4))}function ux(n){for(let e of[-1,1]){n.oval(e*.077,.027,0,.109,.112,.071,16722003,10,6),n.tri([0,-.187,.045],[e*.178,-.014,.032],[0,.069,.051],16722003,0,[0,0,1]),n.oval(e*.079,.077,.055,.035,.023,.011,16760995,7,4),n.push(e*.241,e*.079,0);for(let t=0;t<4;t++)n.push(0,0,0,0,0,t*ne/2),n.tri([-.023,0,0],[.023,0,0],[0,.089,0],16768849,0,[0,0,1]),n.pop();n.pop()}}function Rf(n,e,t){let[i,s,r]=lx[e.kind];Object.assign(e,{coat:i,shirt:s,action:r});let o=n.v.length+9;function a(l){for(;o<n.v.length;o+=10)n.v[o]=t*9+l}n.quad([-e.w*.5,0,0],[e.w*.5,0,0],[e.w*.5,e.h,0],[-e.w*.5,e.h,0],si),a(0),n.oval(0,.056,0,.248,.289,.166,s,10,6),n.oval(0,.084,.149,.106,.153,.026,bs,8,5),n.oval(0,.196,0,.23,.064,.189,e.kind==="bunny"?gr:Qt,10,4),a(1),cx(n,e),a(2),hx(n,e.kind),a(3);for(let l=0;l<2;l++){if(n.lathe(0,0,0,[[0,.079],[.788,.066],[.799,.066,Qt],[1,.062,Qt]],s,8),a(104+l),n.oval(0,.006,.014,.086,.089,.074,i,9,5),e.action==="wave"||e.action==="nap"){n.oval(0,.006,.086,.034,.031,.009,xr,7,4);for(let c=-1;c<2;c++)n.oval(.034*c,.044-Ct(c)*.009,.079,.013,.015,.01,xr,6,3)}a(l+4)}if(Af(n,e,!1),a(6),e.kind==="bunny")for(let l of[-1,1])n.push(l*.102,.189,-.014,0,0,-l*.171),n.oval(0,.121,0,.079,.183,.064,i,10,6),n.oval(0,.133,.048,.041,.131,.019,xr,8,5),n.pop();else["book","tea","bloom"].includes(r)&&Af(n,e,!0);a(7),ux(n),a(8)}var fx=`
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
`,dx=`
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
    float night=max(max(phases.y,weather.z*.681),magic.x*.861);
    float warm=night+phases.x*.518;
    if(q.y<0.)discard;
    if(inside.z<.061&&(abs(q.x)>hw||y>1.))discard;
    float wave=ambient.z;
    float light=ambient.y;
    float sway=sin(clock*2.52+.67*phase);
    vec3 c;
    if(paint.a<.5){
      vec2 end=abs(q-vec2(0.,detail.y*.5))-detail.xy*.5+.085;
      if(length(max(end,vec2(0.)))>.085)discard;
      float curtain=ambient.x;
      // Folds part at different speeds on either side of a lamp.
      float x=q.x/hw;
      float v=abs(x+.035*sin(y*4.62+clock*2.061+phase));
      float slit=.097+.811*curtain-.124*y+.093*sin(y*3.2);
      float pleat=.49+.19*sin(v*23.+2.489*y);
      float shine=.38+.331*night+.295*light;
      vec3 tint=mix(vec3(.131,.211,.341),vec3(.401,.203,.231),light);
      c=mix(tint,vec3(1.,.486,.164),(.191+.628*warm+.451*light)*(.964-.621*y));
      c+=vec3(.102,.174,.187)*pow(max(0.,y-.326),2.)*(1.-night);
      vec2 bulb=vec2(.176*sway,.771+.043*sin(clock*1.5+phase));
      vec2 delta=(vec2(x,y)-bulb)*vec2(hw,1.);
      float d=length(delta);
      c+=vec3(1.,.577,.199)*(.173+shine*.831)*exp(-d*5.48);
      if(abs(delta.x+.147*delta.y*sway)<.012&&delta.y>0.)c=vec3(.216,.129,.173);
      if(d<.071)c=vec3(1.,.967,.636);
      if(delta.y>=.013&&abs(delta.x)<.132-delta.y*.776)c=mix(vec3(1.,.557,.065),vec3(.954,.281,.063),delta.y*6.);
      if(v>slit){
        vec3 silk=mix(vec3(.754,.126,.105),vec3(.11,.561,.622),step(.51,fract(phase)));
        c=silk*(pleat+.151+.132*night)+vec3(.184,.067,.039);
        if(v-slit<.051||abs(y-.392)<.033)c=vec3(.997,.681,.241);
      }
      c+=vec3(1.,.628,.162)*wave*.25;
    }else if(paint.a>7.5){
      c=paint.rgb+.067;
    }else{
      vec3 N=normalize(lightNormal),V=normalize(eye);
      float key=.52+.48*dot(N,sun);
      float rim=1.-abs(dot(N,V));
      vec3 soft=mix(vec3(.619,.544,.572),vec3(.979,1.,1.),N.y*.426+.502);
      vec3 illumination=soft+vec3(.21,.159,.095)*key;
      illumination=mix(illumination,vec3(.772,.737,.799)+vec3(.246,.139,.064)*key,night*.843);
      illumination+=vec3(.091,.046,.015)*warm+vec3(.181,.131,.071)*light*rim;
      c=paint.rgb*illumination;
      c+=pow(max(rim,0.),3.)*vec3(.207,.123,.058)*(.261+light+night*.862);
      c*=.777+.223*smoothstep(0.,.12,q.y);
      c+=vec3(.055,.018,.009)*wave;
    }
    gl_FragColor=vec4(c,1.);
  }
`;function Pf(n,e,t){let i=Array.from({length:49},()=>new at),s=Array.from({length:7},()=>new yt),r={...e.uniforms,joints:{value:i},act:{value:s},seats:{value:t}},o=new Ze({vertexShader:fx,fragmentShader:dx,uniforms:r,side:Dt}),a=n.mesh(o);return a.layers.set(3),a.geometry.boundingSphere=new Mi(new F(0,.74,.212),4.754),{joints:i,act:s,bank:a}}var Wc=[["panda","mouse","chick","pup","bear","penguin","fox"],["frog","bunny","panda","mouse","frog","chick","pup"],["fox","penguin","bear","driver","chick","owl","fox"],["driver","chick","bear"]],ul=(n,e,t)=>le(0,t,n)*(1-le(e-t,e,n)),px=new un(0,0,0,"YXZ");function ri(n,e,t,i,s=0,r=0,o=0,a=null){return n.makeRotationFromEuler(px.set(r,s,o,"YXZ")).setPosition(e,t,i),a&&n.premultiply(a),n}var If=new F,Df=new at;function mx(n,e,t,i,s,r,o){let{phase:a,kind:l,action:c,side:h}=n,u=e-n.focus,f=ul(u,2.41,.33),d=ul(t-n.order*.095,2.38,.556),m=Xe(i,d),x=Xe(f,m),g=e*n.tempo+a,p=(e+n.offset)%n.period,M=ul(p,n.period*n.duty,.797),y=Xe(x,M),v=le(.06,.951,y),A=Xe(.044,le(.016,.109,Ct((e+a)%3.819-.44))),b=c==="nap"?(1-x)*le(-.31,.41,D(g*1.219)):0,T=f*Ct(D(9.6*u)),R=h?(l==="bunny"?.368:.409)+x*.059+.037*D(a*16.3):l==="bunny"?.462:.505,S=bt(-.649,R,v)+v*(.028*D(g*2.39)+.022*W(g*5.2)-.196*b+.059*T),_=Xe(x,ul((e+a)%5.44,2.16,.43)),C=(1-x)*le(-.073,.634,W(g*1.112)),N=c==="book"||c==="tea"||c==="letter"?C:0,L=v*(h?.024:.081)+.013*C+.031*f+.044*x,z=(h?.041*h:0)+.022*D(g*1.3),B=h?-h*(.813+.254*D(g*.91)):.249+.294*D(g*.817),V=B*.678,Z=h?-h*1.132:.286,H=bt(B+.176*W(g*1.631),Z,x),ee=-.224+.316*N+.312*b+.1*W(g*2.187)-.086*f,re=.113*D(g*1.819)+.357*b+.11*x*D(e*8.61+a),ce=ri(r[o],z,S-.328,L*.538,V),be=ri(r[o+1],z+.025*D(H),S,L,H,ee,re);ri(r[o+2],0,l==="frog"?.111:.018,0,0,0,0,be).scale(If.set(1,Xe(.034,A*(1-b)*(1-.72*T)),1));let Ce=r[o+5],X=r[o+6],Q=0,ie=-.311,se=h?.193:.236,xe=0,Ne=-.111,Ee=.203,st=!0;if(c==="book"?(Ee=.216,ie=-.328+.107*C,Ne=-.212-.146*C):c==="tea"?(Ee=.126,ie=-.347+.182*C,Ne=.247*C):c==="letter"?(Ee=.188,ie=-.333+.077*C,xe=.158*D(g*2.57)):c==="look"?(ie=-.327+.344*C,se=.278,Ne=-.166*C,Ee=.213):c==="bloom"?(Q=.216,ie=-.383,Ee=.115):c==="flag"?(Q=.249+.046*W(e*6.46),ie=-.249+.126*_,xe=-.441+.44*_*D(g*6.87)):st=!1,st)if(ri(Df,z,S,L,V),ri(Ce,Q,ie-.096*x,se,0,Ne,xe,Df),c==="book"){let I=le(0,1.04,(e+a)%4.342);ri(X,0,.028,-.022,.511+(ne-1.022)*I,-.083,0,Ce)}else if(c==="tea"){let I=(.727*e+a)%1,ct=(1-le(.78,1,I))*le(0,.121,I);ri(X,.041*W(g*4),.126+.328*I,0,0,0,.157*D(g*2),Ce).scale(If.setScalar(ct*.849+.004))}else c==="bloom"&&ri(X,0,.074,0,.139,0,-.39+.299*D(e*2.557+a),Ce);l==="bunny"&&ri(X,0,0,0,0,0,.109*W(g*4.96)+_*.136*D(g*8.74),be);for(let I=0;I<2;I++){let ct=I?1:-1,De=.204*ct,Ve=-.371+.009*D(g*3.24+ct),Ae=h?.127:.204;st&&(c!=="flag"&&c!=="bloom"||I===1)&&(De=Q+Ee*ct,Ve=ie-.012-.061*x+xe*Ee*ct,Ae=se+.033,c==="flag"&&(De=Q,Ve=ie-.021,Ae=se+.055));let pt=c==="wave"||c==="nap",Te=I===0||pt&&I===1&&h===-1?Xe(f,pt?_*(1-b):m):0;(c==="flag"||c==="bloom")&&(Te=I===0?x:0);let P=D(e*10.443+a);pt&&h===-1&&I===0&&(Te=0),De=bt(De,ct*(.293+.061*P),Te),Ve=bt(Ve,-.104+.083*W(e*9.533+a),Te),Ae=bt(Ae,.16,Te),ri(r[o+3+I],De,Ve+.328,Ae+.383*L,0,.173,-ct*(.14+.64*Te+.417*P*Te),ce)}let rt=1-.731*(1-y)*(1-y)*(.795+.205*W(g*2.06)),ke=.296+.326*(1-v)+.146*D(g*.647)+.167*W(g*1.121);s.set(rt,ke,x,Xe(0,it(1,(u-.156)/1.382)))}function Lf(n,e){let t=[],i=[],s=Je(17253);function r(x,g,p,M,y,v,A,b,T,R){let S=new we,_=Array.from({length:7},()=>new yt),C=[],N=t.length;M.forEach((B,V)=>{let Z=p===0&&g===0,H=(V-(M.length-1)/2)*R,ee=s(.04,6.231)+(Z?1.271:0),re=Z?13.71:s(10.14,16.158),ce=Z?V===0?1.36:7.92:re*((.237+V*.3819+g*.227)%1),be=p?g*7+(p===1?V:6-V)+1:V*.962,Ce={kind:B,phase:ee,period:re,w:v,h:A,x:H,order:be,side:p,offset:ce,focus:-8,tempo:s(.831,1.221),duty:Z?.832:s(.626,.793)};_[V].set(H,v,A,ee),Rf(S,Ce,V),C.push(Ce)});let L=Pf(S,e,_),z=L.bank;z.position.set(p*T,b,y),z.rotation.y=p*ne*.5,z.name="Window bank "+N,x.add(z),t.push({people:C,side:p,...L});for(let B=0;B<C.length;B++)i.push({row:L,seat:C[B],id:B})}for(let x of[1,-1]){for(let g=0;g<3;g++){let p=x===1?Wc[g]:Wc[g].slice().reverse();r(n[g],g,x,p,0,.882,1.014,2.342,1.626,1.116)}r(n[3],3,x,Wc[3],3.18,.709,.951,2.486,1.656,1.09)}r(n[0],0,0,["owl","bunny"],4.161,.679,1.009,2.339,0,2.081),r(n[3],3,0,["pup","driver","mouse"],4.989,.704,.861,2.541,0,.972);let o=0,a=new F,l=new kn;function c(x,g,p,M){o=x;let{p:y}=dt(p),v=le(317,335,y)*(1-le(382,393,y));for(let A of t){let b=A.bank;if(M&&A.side){a.copy(M.position).sub(b.parent.position).applyQuaternion(l.copy(b.parent.quaternion).invert());let T=A.side*a.x-A.side*b.position.x;if(b.visible=T>0,!b.visible)continue;b.scale.z=.004+.996*le(0,3.428,T)}for(let T=0;T<A.people.length;T++)mx(A.people[T],x,g,v,A.act[T],A.joints,T*7)}}let h=new F,u=new F,f=new F;function d(x,g){let p=1/0,M;for(let{row:y,seat:v,id:A}of i){if(!y.bank.visible)continue;let b=y.bank.matrixWorld;if(f.set(0,0,1).transformDirection(b),!(f.dot(x.direction)>.01))for(let T=0;T<2;T++){if(T)u.set(v.x,v.h*.47,0);else{if(u.setFromMatrixPosition(y.joints[A*7+1]),u.y<.004)continue;u.x+=v.x}if(u.applyMatrix4(b),x.closestPointToPoint(u,h),x.origin.distanceTo(h)>g+.361)continue;let S=T?.509:.369,_=h.distanceToSquared(u)/(S*S);_<1&&_<p&&(M=v,p=_)}}return M}function m(x){x.focus=o}return{move:c,nearest:d,greet:m}}var vr=14759459,Ts=9904422,gx=16603436,vt=16760141,ai=16770979,qi=12218409,li=1516345,ro=1188659,fl=1593445,_r=5469573,oo=1055017,At=2,Es=ne/2;function oi(n,e,t,i,s,r,o,a,l=0,c=o){let h=[];for(let f=0;f<4;f++){let d=f===0||f===3?1:-1,m=f<2?1:-1;for(let x=0;x<=4;x++){let g=f*Es+x*Es/4;h.push([e+(s/2-a)*d+a*W(g),t+(r/2-a)*m+a*D(g),i])}}let u=n.v.length/10;for(let f=0;f<h.length;f++){let d=h[f];n.vertex(...d,0,0,1,d[1]>t?c:o,l),f>1&&n.ix.push(u,u+f-1,u+f)}}function dl(n,e,t,i,s,r){oi(n,e,t,i,s+.107,r+.109,qi,.141,At),oi(n,e,t,i+.011,s+.062,r+.063,ai,.127,.22),oi(n,e,t,i+.021,s,r,li,.108),n.box(e,t-r/2-.018,i+.071,s+.101,.066,.141,qi,At),n.box(e,t-r/2+.013,i+.089,s+.077,.035,.171,ai,At),n.box(e,t+r/2+.013,i+.05,s+.016,.042,.061,vt,At)}function Uf(n,e,t){let i=e*.5;function s(r,o,a,l){for(let c=-15;c<15;c++){let h=c*1.51/15,u=(c+1)*1.51/15,f=(m,x)=>n.vertex((1.68+a)*D(m),3.62+(.59+a)*W(m),x,D(m)*.44,W(m),0,l,2.4),d=f(h,r);f(u,r),f(u,o),f(h,o),n.ix.push(d,d+1,d+2,d,d+2,d+3)}}s(-i,i,0,fl);for(let r of[-1,1]){let o=r*i;for(let a=0;a<24;a++){let l=ne*a/24,c=ne*(a+1)/24;n.tri([0,3.61,o],[1.68*W(l),3.62+.59*D(l),o],[1.68*W(c),3.62+.59*D(c),o],fl,.08,[0,0,r])}if(s(o-r*.085,o+r*.01,.013,_r),n.box(r*1.641,3.619,0,.082,.11,e,li),n.box(r*1.653,3.57,0,.064,.035,e,vt,At),n.box(0,3.607,o,3.31,.078,.08,li),n.box(0,3.58,o+.038*r,3.22,.033,.025,vt,At),t)for(let a of[1,2.95])s(r*a-.024,r*a+.024,.016,3761270)}if(t)for(let r of[-1,1]){n.beam([r*.91,4.148,-i+.27],[r*.91,4.148,i-.27],.023,_r,At);for(let o of[-3,0,3])n.box(.91*r,4.142,o,.102,.068,.086,qi,At)}}function Nf(n,e,t=.43){for(let i of[-1,1])n.push(i*.9,t,e,0,0,-Es*i),n.cyl(0,0,0,t,.2,oo,18),n.cyl(0,.11,0,t*.94,.04,_r,18,At),n.cyl(0,.14,0,t*.82,.028,Ts,18),n.cyl(0,.19,0,t*.38,.095,li,12),n.cyl(0,.24,0,t*.22,.12,vt,10,At),n.pop()}function xx(n,e){n.box(0,.91,0,2.97,.31,e,li);for(let t of[-1,1]){let i=t*(e*.5-1.48);for(let s of[-1,1]){let r=i+s*.76;Nf(n,r),n.box(s*1.187,.562,i,.18,.34,2.28,li),n.box(s*1.292,.59,i,.083,.074,2.18,_r,2);for(let o of[-.76,.76])n.box(s*1.288,.464,i+o,.135,.28,.36,ro)}n.box(0,.74,t*(e*.5+.24),.28,.25,.62,oo),n.box(0,.73,t*(e*.5+.563),.41,.34,.23,ro),n.box(0,.95,t*(e*.5+.02),2.9,.17,.13,Ts),n.box(t*1.434,.963,0,.1,.105,e,vt,2)}n.box(0,.58,0,1.85,.44,2.1,ro)}function zt(n,e,t,i,s,r,o,a=0,l=24){n.push(e,t,i,0,Es),n.cyl(0,0,0,s,r,o,l,a),n.pop()}function vx(n){n.push(0,1.678,4.126);for(let e of[-1,1])for(let t=0;t<3;t++){let i=.105-t*.09,s=.927-t*.155;n.quad([e*.2,i-.07,0],[e*s,i+.005,0],[e*(s+.105),i+.084,0],[e*.19,i+.007,0],vt,At,[0,0,1])}zt(n,0,0,0,.362,.061,Ts),zt(n,0,0,.037,.324,.04,vt,At),zt(n,0,0,.061,.279,.021,fl),zt(n,0,0,.092,.116,.031,vt,10),n.pop()}function _x(n){for(let t of[-1,1]){let i=t*1.186;zt(n,i,1.62,4.105+.062,.231,.167,Ts),zt(n,i,1.62,4.105+.152,.181,.056,vt,At),zt(n,i,1.62,4.105+.19,.144,.06,oo),zt(n,i,1.62,4.105+.236,.125,.04,16717332,1),n.oval(i,1.62,4.105+.266,.084,.084,.041,16767362,12,6,1),zt(n,i*.78,.954,4.105+.194,.121,.26,ro),zt(n,i*.78,.954,4.105+.34,.201,.09,_r,2.1),zt(n,i*.78,.954,4.105+.391,.169,.035,li),n.beam([t*1.51,1.23,4.105+.082],[t*1.51,2.48,4.105+.082],.025,vt,At);for(let s of[1.23,2.48])zt(n,t*1.51,s,4.105+.04,.049,.091,qi);n.box(i,.625,4.105-.18,.56,.09,.55,_r)}n.box(0,2.084,4.105+.048,2.97,.059,.066,vt,2),n.box(0,1.195,4.105+.048,2.96,.044,.066,vt,2);for(let t of[-1,1])dl(n,t*1.041,2.84,4.105+.015,.727,1.071);oi(n,0,2.84,4.105+.014,1.282,1.19,qi,.135,At),oi(n,0,2.84,4.105+.027,1.218,1.13,ai,.114,.35),oi(n,0,2.84,4.105+.039,1.153,1.065,3479857,.107,.35,1253433),n.box(0,2.317,4.105+.132,1.284,.086,.227,vt,At),vx(n);for(let t of[-1,1]){let i=s=>[t*(.234+1.256*s),1.456-.089*D(s*ne)+.121*s+.427*Math.pow(s,5),4.172000000000001];for(let s=0;s<18;s++)n.beam(i(s/18),i((s+1)/18),.017,vt,2,5);for(let s=0;s<10;s++)zt(n,t*(.148+s*.138),1.119,4.105+.021,.02,.048,vt,.46,6);for(let s of[1.247,2.025,3.483])zt(n,t*1.487,s,4.105+.069,.048,.044,vt,.62,8);n.beam([t*1.544,2.198,4.105+.07],[t*1.544,3.392,4.105+.07],.024,qi,2,6)}n.push(0,0,.052),oi(n,0,3.822,4.105+.065,1.084,.273,vt,.13,At),oi(n,0,3.822,4.105+.076,1.017,.218,li,.107);for(let t of[-1,1])zt(n,.357*t,3.825,4.105+.084,.031,.02,vt,.5,8);oi(n,-.077,3.824,4.105+.085,.098,.139,ai,.039,.52),oi(n,-.077,3.824,4.105+.09,.049,.094,li,.022),n.box(.076,3.88,4.105+.087,.105,.024,.011,ai,.44),n.beam([.118,3.876,4.105+.088],[.057,3.757,4.105+.088],.015,ai,.52),n.pop()}function Xc(n){let e=n===0,t=[vr,685937,12530727][n],i=new we;xx(i,8.26),i.box(0,1.61,0,3.15,1.13,8.2,t,2.16),i.box(0,2.829,0,3.148,1.39,8.196,16768929),i.box(0,3.492,0,3.225,.164,8.265,Ts),i.box(0,3.472,0,3.25,.061,8.29,vt,2);for(let s of[-1,1]){i.push(s*1.58,0,0,s*Es),i.box(0,2.108,.032,8.23,.124,.076,Ts),i.box(0,2.146,.052,8.23,.053,.065,vt,2),i.box(0,1.207,.018,8.225,.064,.054,vt,2),i.box(0,1.307,.018,8.225,.027,.054,gx,.18);for(let r=-3;r<=3;r++){dl(i,r*1.116,2.841,.006,.948,1.088);for(let o of[-1,1])zt(i,r*1.116+o*.279,3.475,.058,.038,.061,16768902,10,8);i.box(r*1.116,1.688,.013,.94,.58,.027,Ts),i.box(r*1.116,1.686,.029,.891,.526,.027,t,2.11),r===0&&(zt(i,0,1.694,.051,.241,.023,vt,At),zt(i,0,1.694,.072,.199,.024,fl),n===2?(i.box(0,1.689,.094,.28,.177,.024,ai,.41),i.tri([-.137,1.769,.111],[.137,1.769,.111],[0,1.655,.111],qi,At,[0,0,1])):zt(i,0,1.694,.098,.116,.034,ai,.6))}for(let r of[-1,1])i.box(r*3.994,2.787,.008,.175,1.346,.075,vr),i.box(r*4.018,2.296,.066,.047,2.417,.037,vt,At);if(i.pop(),!e||s===-1){i.box(0,2.26,s*4.221,2,2.73,.253,oo);for(let r=0;r<4;r++)i.box(0,2.28,s*(4.15+.092*r),2.26,2.8,.054,ro)}}return Uf(i,8.39,!0),e&&_x(i),i}function yx(){let n=new we;n.box(0,1.07,0,3.08,.38,9.92,vr),n.box(0,1.285,0,3.14,.096,10.08,vt,At);for(let e of[-4,-2.46,-.79,.88,2.78,4.08])Nf(n,e,e<2&&e>-4?.8:.49);n.push(0,0,3.18),n.box(0,2.48,0,3.17,2.48,3.47,vr),n.box(0,2.979,0,3.217,1.34,3.51,ai),n.box(0,2.268,0,3.236,.093,3.52,vt,At);for(let e=-1;e<=1;e++)dl(n,e*.972,2.969,1.768,.774,.921);for(let e of[-1,1]){n.push(e*1.614,0,0,e*Es);for(let t=-1;t<=1;t++)dl(n,t*1.09,2.96,0,.78,1.02);n.pop()}n.push(0,.136,0),Uf(n,3.78,!1),n.pop(),n.pop(),n.push(0,2.339,-1.564,0,Es),n.cyl(0,0,0,1.054,6.23,2111562,32,2.16);for(let e=-3;e<=3;e++)n.cyl(0,e*.942,0,1.09,.096,vt,24,At);n.pop();for(let e of[-1,1])n.beam([e*.99,2.932,-4.378],[e*.99,2.932,1.447],.061,vt,At);for(let e of[0,-1.628])n.cyl(0,3.43,e,.458,.593,vr,16,2.08),n.oval(0,3.73,e,.462,.279,.462,vt,16,5,At),n.cyl(0,3.291,e,.525,.103,qi,16,2);return n.lathe(0,3.19,-3.63,[[0,.55],[.159,.55],[.267,.36],[1.013,.429],[1.5,.691],[1.68,.691],[1.68,0]],li,24,2.2),n.cyl(0,4.796,-3.63,.712,.13,vt,24,2),n.cyl(0,4.18,-3.63,.486,.108,vr),n.cyl(0,4.87,-3.63,.595,.035,oo,24),n}function Ff(n,e,t){let i=[Xc(0),Xc(1),Xc(2),yx()].map((h,u)=>{let f=h.mesh(e);return f.layers.set(4),f.name=["Observation","Coach A","Coach B","Engine"][u],n.add(f),f}),s=Ef(i,e),r=Lf(i,e),o=[],a=new we;for(let h=0;h<12;h++){let u=h*ue/12,f=h%3===0?.279:.212;a.tri([.106*D(u-.265),.106*W(u-.265),0],[.106*D(u+.265),.106*W(u+.265),0],[f*D(u),f*W(u),0],ai,.81,[0,0,1])}let l=a.mesh(e);l.layers.set(4),l.position.set(0,1.678,4.21),i[0].add(l);for(let h of[-1,1]){let u=new Vn(t);u.layers.set(3),u.position.set(h*1.186,1.62,4.48),u.scale.setScalar(1.08),i[0].add(u),o.push(u)}function c(h,u,f,d,m,x){let g=h;for(let p=0;p<4;p++){let M=i[p],y=p===3?5.02:4.104,v=Dn(g,y),A=Dn(v,y),b=ft(Dn(v,-y*.68)),T=ft(Dn(v,y*.68)),R=-Ms(T.x-b.x,T.s-b.s);M.position.set((b.x+T.x)*.5,(b.y+T.y)*.5+.014+D(u*9+p)*.009,f-(b.s+T.s)*.5),M.rotation.set(Ms(T.y-b.y,Math.hypot(T.s-b.s,T.x-b.x)),R,.008*D(u*3.1-p*1.5)-.146*(T.t-b.t),"YXZ"),g=Dn(A,.724)}s(u,d,h),r.move(u,d,h,x),l.rotation.z=.534*u-ue*Math.exp(-d*1.628);for(let p of o)p.scale.setScalar(1.13+m*.69+.087*D(u*4)+Math.exp(-d*2.18)*.79);return g}return{move:c,cars:i,cabins:r}}var qc=16773059,Yc=15161906,Wn=2114903,Mr=1595740,Zt=8865079,Mx=3566708,yr=1913666,As=16762460,Of=14483445;function ci(n,e,t,i,s,r,o=0,a=0){if(o===0){let l=r*e(.087,.141);n.lathe(t,i,s,[[0,l*.23],[r*.39,l*.17]],Zt,5),n.lathe(t,i,s,[[.09*r,0,1194308],[.21*r,l*.88,1131337],[.41*r,l,1992019],[.76*r,l*.68,3438151],[r,.018,7185993]],Mr,7,0,.96,!0)}else if(o===1){let l=r*e(.185,.27);n.lathe(t,i,s,[[0,l*.18],[.42*r,l*.11]],Zt,5);for(let c=0;c<3;c++){let h=i+r*(.106+c*.223),u=l*(1-.214*c),f=r*(.465-.034*c);n.lathe(t,h,s,[[0,u,1458247],[f,0,6001267]],Mr,7,0,1,!0),a>.38&&n.lathe(t,h,s,[[.133*f,u*.99,10866147],[.23*f,u*.942,15005695],[f*1.075,.022,16777209]],15596031,7,0,1,!0)}}else{let l=r*e(.246,.334),c=o===3?Ue(16020865,16761777,e()):o===4?Ue(16740380,16760879,e()):Ue(4823102,11323443,e());n.lathe(t,i,s,[[0,l*.203],[r*.77,l*.109]],Zt,5),n.oval(t,i+r*.72,s,l,r*.313,l,c,7,4,0,.57);for(let h=0;h<3;h++){let u=ue*h/3+e(-.24,.24);n.oval(t+W(u)*l*.714,i+r*e(.54,.71),s+D(u)*l*.71,l*.7,l*.77,l*.699,xt(c,e(.86,1.045)),6,4,0,.5)}}}function Ci(n,e,t,i,s,r,o=7974726){n.oval(t,i,s,r,.846*r,r*.86,o,7,4,0,.48),n.oval(t+r*.71,i-r*.1,s+r*.18,r*.61,r*.69,r*.66,xt(o,.88),6,4,0,.59)}function ao(n,e,t,i,s,r,o,a=0,l=0){let c=r*e(.54,1.12),h=r*e(.61,.94),u=r*.58,f=h*.61,d=l||Ue(16766360,16775643,e()),m=a>.65?16121855:Ue(12205354,16017201,e());n.push(t,i,s,o),n.box(0,c*.5-.46,0,r,c+.92,h,d),n.box(0,.01,0,r*1.036,.33,h*1.038,10647125);for(let x of[-1,1]){n.tri([-r/2,c,h*.5*x],[r/2,c,h*.5*x],[0,c+r*.358,h*.5*x],d,0,[0,0,x]),n.quad([u*x,c-.005,-f],[u*x,c-.005,f],[0,c+.398*r,f],[0,c+.398*r,-f],m,0,[.59*x,.81,0]),n.box(x*u,c-.052,0,.055,.127,f*2.013,Zt),n.beam([u*x,c-.011,f],[0,c+.395*r,f],.059,Zt,0,4);for(let g=0;g<2;g++)n.box(x*r*.507,c*.6,(g-.5)*h*.524,.037,r*.247,r*.128,Mx),n.box(x*r*.511,c*.6,(g-.5)*h*.524,.05,r*.197,r*.097,As,4);for(let g of[-1,1])if(n.box(g*r*.289,c*.62,x*(h*.5+.029),r*.163,r*.232,.075,Wn),n.box(g*r*.289,c*.62,x*(h*.5+.08),r*.118,r*.18,.038,As,4),x===1){for(let p of[-1,1])n.box(g*r*.289+p*r*.111,c*.62,h*.5+.064,r*.061,r*.244,.064,Mr);n.box(g*r*.289,c*.62-r*.125,h*.5+.127,r*.206,.103,.184,Zt),n.box(g*r*.289,c*.62,h*.5+.115,.046,r*.19,.026,Zt)}n.box(0,c*.276,x*(h*.5+.045),r*.171,c*.537,.094,Mr),n.box(0,c*.305,x*(h*.5+.113),r*.113,c*.416,.077,Wn),n.box(0,c*.559,x*(h*.5+.12),r*.223,.123,.267,Zt),r>3.1&&n.oval(0,c+r*.121,x*(h*.5+.013),r*.065,r*.065,.04,Mr,7,4)}n.box(-r*.23,c+.323*r,-h*.167,r*.141,r*.407,r*.167,d),n.box(-r*.23,c+.54*r,-h*.167,r*.184,r*.068,r*.209,m),n.pop()}function Sx(n,e,t,i,s,r){n.push(t,i,s);let o=r*.154;n.cyl(0,r*.385,0,o,r*.77,qc,18,0,o*.637);for(let a of[.19,.488])n.cyl(0,r*(a+.056),0,o*(1.024-a*.472),r*.12,14959405,18,0,o*(.97-a*.472));n.cyl(0,r*.03,0,o*1.116,r*.084,Wn,18);for(let a=0;a<3;a++){let l=r*(.128+a*.231);n.box(0,l,o*(.96-.107*a),o*.268,o*.541,o*.147,Wn),n.box(o*(.96-.107*a),l-.05,0,o*.135,o*.561,o*.28,Wn),n.box(0,l,o*(1.054-.107*a),o*.161,o*.411,.035,As,4),n.box(o*(1.045-.107*a),l-.05,0,.031,o*.422,o*.157,As,4)}n.cyl(0,.761*r,0,o*.729,.058*r,Wn,18,0,o*.986),n.cyl(0,.8*r,0,o*1.05,.035*r,yr,20),n.cyl(0,.832*r,0,o*.671,.044*r,Yc,16),n.cyl(0,.9*r,0,o*.578,.124*r,16764759,16,1);for(let a=0;a<10;a++){let l=W(a*ue/10),c=D(a*ue/10);n.beam([l*o*.61,r*.853,c*o*.61],[l*o*.61,r*.965,c*o*.61],o*.034,yr,0,5),n.beam([l*o,r*.816,c*o],[l*o,r*.88,c*o],o*.028,yr,0,5),n.beam([l*o,r*.88,c*o],[W((a+1)*ue/10)*o,r*.88,D((a+1)*ue/10)*o],o*.026,yr,0,5)}n.cyl(0,.956*r,0,o*.766,.022*r,Wn,16),n.lathe(0,.966*r,0,[[0,o*.785],[.032*r,o*.713],[.081*r,o*.232],[.093*r,0]],15350052,16),n.beam([0,r,0],[0,1.157*r,0],o*.036,yr),n.oval(0,1.067*r,0,o*.117,o*.131,o*.117,As,8,5,2),n.pop()}function bx(n,e,t,i,s,r=0){n.push(e,0,t,r);for(let o=0;o<4;o++)for(let a of[-1,1]){let l=i*(1+o*.22),c=o*s*.032;n.quad([a*i*.12,.072,-s*.78+c],[a*l*.99,.072,-s*.079+c],[a*l*1.19,.072,s*.72+c],[a*l*.868,.072,-s*.087+c],o%2===0?Of:8117726,.97)}n.pop()}function Bf(n,e,t,i,s,r,o=16749355){bx(n,t,i,s*.269,s*.86,r),n.push(t,0,i,r),n.lathe(0,0,0,[[-s*.045,s*.139],[s*.112,s*.202],[s*.141,s*.208],[s*.141,0]],Wn,9,0,2.56),n.lathe(0,0,0,[[s*.052,s*.19],[s*.087,s*.205]],qc,9,0,2.56),n.cyl(0,s*.687,0,s*.012,s*1.21,Zt,6);for(let a of[-1,1]){let l=a===1?1.236:.949,c=u=>[D(u*ne)*s*.133,(.22+u*(l-.22))*s,a*.02*s],h=u=>[D(u*ne)*s*.11,(.22+u*(l-.22))*s,a*(.47-.45*u)*s];for(let u=0;u<8;u++)n.quad(c(u/8),h(u/8),h((u+1)/8),c((u+1)/8),a===1&&(u===3||u===4)?o:a===1?16777189:16772545,.26,[1,.08*u,.27])}n.tri([0,s*1.339,0],[0,s*1.21,0],[s*.249,s*1.275,s*.065],Yc,.5),n.pop()}function Sn(n,e,t,i,s,r,o,a){let c=Array.from({length:16},()=>e(.849,1.105));n.push(t,0,i,e(-.37,.37));let h=(u,f,d)=>[c[u%16]*s*f*W(u*ue/16),d,c[u%16]*r*f*D(u*ue/16)];for(let u=0;u<16;u++){let f=h(u,1,-.21),d=h(u+1,1,-.21),m=h(u+1,.921,o*.68),x=h(u,.921,o*.68),g=h(u+1,.752,o),p=h(u,.752,o),M=[W((u+.5)*ue/16),.12,D((u+.5)*ue/16)],y=Ue(11438196,16766866,e());n.quad(f,d,m,x,xt(y,.62),0,M,y),n.tri(x,m,g,y,0,[M[0],.33,M[2]]),n.tri(x,g,p,xt(y,1.065),0,[M[0],.56,M[2]]),n.quad(h(u,.82,o*.932),h(u+1,.82,o*.932),g,p,8889409,0,[M[0],.73,M[2]]);let v=.31+.076*D(u*2.65),A=.31+.076*D((u+1)%16*2.65);if(n.quad(h(u,1.014-v*.118,v*o),h(u+1,1.014-A*.118,A*o),h(u+1,1.009-A*.118,(A+.066)*o),h(u,1.009-v*.118,(v+.053)*o),xt(y,.934),0,M),n.tri(p,g,[0,o,0],u%2?9748293:10339910,0,[0,1,0]),n.quad(h(u,.974,.056),h(u+1,.974,.056),h(u+1,1.129,.056),h(u,1.129,.056),7528152,.86),n.quad(h(u,.985,.082),h(u+1,.997,.082),h(u+1,1.028,.082),h(u,e(1.032,1.096),.082),Of,.965),e()<.74){let[b,,T]=h(u,e(.878,1.138),0),R=o*e(.17,.495);n.lathe(b,0,T,[[-.45,s*.166],[R,s*e(.069,.142)],[R*1.104,s*.061],[R*1.119,0]],xt(y,.789),6,0,1,!0),n.lathe(b,0,T,[[.037,s*.182],[.041,s*.146]],11005162,8,.87)}e()>.18&&Ci(n,e,...h(u,.656,o*.979),e(.043,.104)*s,e()>.49?5279042:2451276)}if(a==="light"){Sx(n,e,0,o,0,19.1),ao(n,e,-.32*s,o,-.08*r,4.18,.29,0,16768925),ao(n,e,s*.268,o,r*.202,3.58,-.31);for(let u=0;u<14;u++){let f=ue*u/14;ci(n,e,s*.52*W(f),o-.21,r*.49*D(f),e(2.2,6.78),u%4?0:2)}}else if(a==="town"){for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){let d=u*s*.328,m=f*r*.341;e()>.28?ao(n,e,d,o,m,it(s,r)*e(.167,.27),e(-.63,.77)):ci(n,e,d,o,m,e(4,8))}for(let u=0;u<8;u++)ci(n,e,s*.556*W(u*ue/8),o,r*.531*D(u*ue/8),e(3,7))}else for(let u=0;u<s*.41;u++)ci(n,e,s*e(-.48,.48),o,r*e(-.36,.36),e(1.76,5.3),u%3?0:2);n.pop()}function zf(n,e,t,i,s,r,o){n.push(t,i,s,o),n.cyl(0,.409*r,0,r*.284,r*.842,qc,12,0,r*.178),n.cyl(0,.469*r,0,r*.265,r*.069,Yc,12),n.cyl(0,.922*r,0,r*.262,r*.296,11810340,14,0,.034),n.box(0,.128*r,r*.272,r*.126,r*.266,.28,Mr),n.box(0,.652*r,r*.209,r*.099,r*.14,.183,Wn),n.cyl(0,.807*r,0,r*.222,r*.029,Zt,14),n.cyl(0,.434*r,0,r*.277,r*.023,Zt,14);for(let l=0;l<8;l++){let c=l*ue/8;n.push(0,0,0,c),l!==0&&n.box(0,r*.666,r*.204,r*.086,r*.112,.175,Wn),n.beam([0,.44*r,r*.27],[0,.54*r,r*.27],.053,Zt,0,5),n.beam([0,.54*r,r*.27],[.191*r,.54*r,.191*r],.055,Zt,0,5),n.pop()}n.pop();let a=new we;for(let l=0;l<4;l++){a.push(0,0,0,0,0,l*ne/2),a.box(0,.347*r,0,.026*r,r*.715,.036*r,Zt),a.box(.062*r,.457*r,0,.125*r,.461*r,.019*r,16770474);for(let c=0;c<6;c++)a.box(.061*r,r*(.23+c*.093),.017*r,.142*r,.011*r,.016*r,Zt);a.box(.127*r,.454*r,0,.012*r,.487*r,.022*r,Zt),a.pop()}return a.oval(0,0,.06*r,.061*r,.061*r,.083*r,As,9,5,2),a}function kf(n,e,t,i,s,r,o){let a=[[15481382,16751136,16773308],[1339786,16157481,16772524],[15424553,1597557,16769668],[11872825,15757905,16764499]][r],l=[[-1.214,.189],[-1.14,.237],[-1.026,.317],[-.775,.548],[-.452,.807],[-.289,.898],[-.08,.971],[.149,1],[.372,.963],[.58,.887],[.78,.733],[.94,.518],[1.028,.314],[1.058,.22],[1.08,0]];n.push(e,t,i,o);for(let c=0;c<16;c++){let h=c*ue/16,u=(c+1)*ue/16,f=n.v.length/10;for(let d=0;d<l.length;d++){let[m,x]=l[d],[g,p]=l[Xe(0,d-1)],[M,y]=l[it(l.length-1,d+1)],v=(p-y)/(M-g),A=c%2===0?a[0]:a[2];(d<=1||d>=13)&&(A=a[1]),(d===2||d===12)&&(A=a[0]),c%4===1&&(r===1||r===3)&&(A=a[1]);for(let b=0;b<=3;b++){let T=bt(h,u,b/3),R=D(ne*b/3)*.021,S=s*(x+R*x),_=T+(b/3-.5)*.301,C=n.vertex(S*D(T),s*m,S*W(T),D(_),v,W(_),xt(A,b===0||b===3?.922:1),.108);b&&d&&n.ix.push(C-5,C-4,C,C-5,C,C-1)}}}n.cyl(0,-1.193*s,0,.192*s,.096*s,Wn,16),n.cyl(0,-1.253*s,0,.129*s,.135*s,16754203,10,1);for(let c=0;c<4;c++){let h=ue*(c+.5)/4;n.beam([D(h)*.219*s,-1.17*s,W(h)*.219*s],[D(h)*s*.163,-1.632*s,W(h)*s*.163],s*.008,yr,0,4)}n.box(0,-1.694*s,0,.244*s,.218*s,.243*s,Zt),n.box(0,-1.594*s,0,.269*s,.053*s,.27*s,As),n.pop()}var pl=1259090,Ri=15283495,ml=16760371,Yi=16773051,Kc=752247,Sr=8731945;function Zc(n,e,t,i,s,r){n.push(t,0,i,s),n.box(0,.903,0,r,.265,2.425,Sr);for(let o=0;o<28;o++){let a=(o/28-.5)*r+.018*r;n.box(a,1.083,0,r/28-.034,.206,2.483,xt(15048787,e(.736,1.147)))}for(let o=0;o<5;o++){let a=(o/4-.5)*r;for(let l of[-1,1]){if(n.cyl(a,.901,l*1.171,.176,2.3,Sr,8),n.cyl(a,1.924,l*1.171,.189,.177,Yi,8),n.lathe(a,.036,l*1.171,[[0,.63],[.01,.34]],13238271,8,.931),!o)continue;let c=h=>[a+r*.25*(h-1),1.931-.413*D(h*ne),1.171*l];for(let h=1;h<=5;h++)n.beam(c((h-1)*.2),c(h*.2),.031,Yi,.14,5)}o%2!==0&&(n.box(a,1.628,0,.92,.881,1.02,10574126),n.box(a,1.841,0,.95,.148,1.058,ml,2.18),n.cyl(a+.812,1.821,.357,.319,1.27,Kc,9),n.cyl(a+.812,2.476,.357,.343,.153,ml,9))}for(let o=0;o<2;o++)n.push((o===0?1:-1)*.231*r,0,2.539,.17*o),n.lathe(0,0,0,[[-.18,1.537,pl],[.36,1.881,pl],[.56,1.986,o?Ri:Kc],[.636,1.985,Yi],[.648,1.701,Yi],[.224,1.456,Sr],[.213,0,Sr]],Ri,12,0,.409),n.box(0,.612,0,.347,.083,1.424,Yi),n.pop();n.pop()}function Jc(n,e,t,i){n.push(e,0,t,i);for(let s=0;s<3;s++){let r=s*6;if(n.cyl(r,2,0,.114,4.361,Sr,8),n.oval(r,4.28,0,.199,.298,.197,ml,8,5,.72),n.cyl(r,1.052,0,.145,2.108,pl,8),!s)continue;let o=a=>[r-6*a,4.037-1.068*D(a*ne),0];for(let a=0;a<9;a++){let l=o(a/9),c=o((a+1)/9),h=o((a+.5)/9);h[1]-=.67,n.beam(l,c,.031,Sr,.17,4),n.tri(l,c,h,[Ri,Yi,Kc,ml][(s+a)%4],.384,[0,.12,1])}}n.pop()}function Vf(n,e,t,i,s){let r=Je(e+837),o=e/48;if(o===1){Zc(n,r,-32.051,-40,.246,14.27),Jc(n,-37.61,-39.9,.213);let a=new Vn(new wn({map:Gc(),depthWrite:!1,transparent:!0,color:16757557,blending:Yt}));a.layers.set(3),t.add(a),s.push(l=>{let c=l*1.694+.664,h=.59+.41*W(c-.543);a.position.set(-31.5+D(c)*1.987,25.584,-6+W(c)*1.991),a.scale.setScalar(3.46+h**5*8.35),a.material.opacity=.228+.783*h})}o===2&&(Zc(n,r,-11.237,-116,.913,18.98),Jc(n,-14.047,-111.533,.93),Zc(n,r,60.87,-118.465,-1.216,17.241),Jc(n,58.386,-123.066,-1.195)),o===3&&$c(n,28.2,-152.51),o===0&&($c(n,-23,-33),$c(n,19.8,-42))}function $c(n,e,t){n.lathe(e,0,t,[[.037,1.225],[.05,1.618]],11862004,10,.862),n.lathe(e,0,t,[[-.197,.642,Ri],[.365,.714,Ri],[.516,.619,Yi],[.968,.42,Yi],[1.197,.276,Ri],[1.228,0,Ri]],Ri,12,.26),n.cyl(e,1.956,t,.068,1.714,pl,8),n.tri([e,2.871,t],[e,2.195,t],[e+1.073,2.505,t-.106],Ri,.497,[0,0,1])}function Hf(n,e,t,i,s,r,o,a,l,c){let h=new we;Bf(h,n,0,0,a,0,c);let u=h.mesh(i);t.add(u),u.position.set(r,0,o+e),u.layers.set(2),u.rotation.order="YXZ",s.push(f=>{let d=2.489*D(f*.213+r*.028);u.position.x=r-d*D(l),u.position.z=o+e-d*W(l),u.rotation.set(.028*D(f*1.624+r),l+.083*W(f*.519+o),.073*W(f*1.311+r),"YXZ")})}var hi=2307909,lo=3563626,jc=15114314,gl=12425595,Qc=16767648;function Tx(n,e,t){let s=e(-6),r=e(6),o=(a,l,c)=>e(a).at(l,c);n.push(s.x,s.y,-s.s,-s.t),n.box(0,-10,0,4.36,16,2.38,gl),n.box(0,-5.68,0,4.76,.53,2.98,Qc),n.box(0,-6.08,0,4.6,.26,2.75,10050628),n.box(0,-10.76,0,4.81,3.73,3.08,9466980),n.box(0,-8.86,0,4.97,.26,3.23,12754557),n.pop();for(let a=0;a<12;a++){let l=ne*a/12,c=ne*(a+1)/12,h=-4.84*W(l),u=-4.84*W(c),f=-5.83+4.18*D(l),d=-5.83+4.18*D(c),m=e(h),x=e(u);n.quad(m.at(-2.16,f),m.at(2.16,f),x.at(2.16,d),x.at(-2.16,d),8413785,0,[0,-1,0]);for(let g of[-1,1]){let p=2.179*g,M=[g*m.r,0,g*m.v];n.quad(m.at(p,f),x.at(p,d),x.at(p,-.91),m.at(p,-.91),gl,0,M),n.quad(m.at(p*1.017,f),x.at(p*1.017,d),o(-5.35*W(c),p*1.017,d+.57*D(c)),o(-5.35*W(l),p*1.017,f+.57*D(l)),a%2?16171648:16765845,0,M)}}for(let a of[-1,1])n.quad(s.at(a*2.175,-5.78),o(-4.8,a*2.175,-5.78),o(-4.8,a*2.175,-1.04),s.at(a*2.175,-1.04),gl,0,[a*s.r,0,a*s.v]),n.quad(r.at(a*2.175,-5.78),o(4.8,a*2.175,-5.78),o(4.8,a*2.175,-1.04),r.at(a*2.175,-1.04),gl,0,[a*r.r,0,a*r.v])}function Ex(n,e,t){n.push(...e.at(2.36*t,-.676),-e.t),n.box(0,.164,0,.46,.41,.48,hi),n.cyl(0,1.926,0,.088,3.57,lo,9,2,.072);for(let i=0;i<5;i++)n.cyl(0,1.04+i*.285,0,.095,.139,Qc,9);n.box(0,3.241,0,.498,1.196,.362,hi),n.oval(0,3.86,0,.25,.202,.18,hi,9,4);for(let i=0;i<3;i++)n.push(0,3.665-.383*i,.211,0,ne/2),n.cyl(0,0,0,.166,.096,1123641),n.cyl(0,.063,0,.12,.04,i===0?16723985:i===2?4718502:2634817,12,i===1?.05:17+i),n.pop();n.pop()}function Gf(n,e,t){n.push(...e.at(2.381*t,-.759),-e.t),n.cyl(0,1.59,0,.085,3.25,hi,8,0,.056),n.lathe(0,0,0,[[0,.207],[.36,.21],[.57,.099],[.81,.088]],lo,8),n.cyl(0,2.919,0,.1,.086,jc,10,2),n.cyl(0,3.044,0,.152,.21,hi,8),n.cyl(0,3.427,0,.199,.555,16770706,6,4,.284),n.cyl(0,3.829,0,.4,.278,hi,6,2,.085),n.oval(0,4.019,0,.091,.135,.091,jc,8,5,2);for(let i=0;i<6;i++){let s=W(i*ne/3),r=D(i*ne/3);n.beam([.2*s,3.145,.2*r],[.289*s,3.72,.289*r],.024,lo,0,4)}n.pop()}function*Wf(n,e){let t=new we,i=Je(9593+n),s=Array.from({length:65},(c,h)=>ft(n+h*Ft/64)),r=dt(n+24);t.push(0,0,n);for(let c=0;c<4;c++)Tx(t,h=>ft(n+6+c*12+h),r.snow);yield;let o=(c,h,u,f,d,m=0,x=0)=>{t.strip(s.map(g=>g.at(c,h)),s.map(g=>g.at(u,f)),d,m,x?s.map(g=>[x*g.r,0,x*g.v]):[0,1,0])};o(-2.576,-.442,2.576,-.442,9666153),o(-1.54,-.388,1.54,-.388,6708822);for(let c of[-1,1]){let h=c*2.46;o(h,-1.24,h,-.502,10711633,0,c),o(c*2.577,-.654,c*2.577,-.333,Qc,0,c),o(c*1.557,-.246,c*2.577,-.246,r.snow>.69?16773079:13873291),o(c*1.557,-.435,c*1.557,-.246,9531223,0,-c);for(let f of[.145,.511]){let d=2.439*c;o(d-.045,f,d+.045,f,f>.3?lo:5464155,2),o(d-.048*c,f-.067,d-.048*c,f,hi,0,-c),o(d+.048*c,f-.067,d+.048*c,f,hi,0,c)}let u=.89*c;o(u-.137,-.177,u+.137,-.177,5520693),o(u-.078,0,u+.078,0,13945268,2.57);for(let f of[-1,1])o(u+.073*f,-.182,u+.073*f,0,7165769,2,f)}for(let c=0;c<16;c++){c===0&&(yield);let h=ft(n+3*c);t.push(h.x,h.y,-h.s,-h.t);for(let u of[-1,1]){let f=2.433*u;t.box(f,.124,0,.135,.772,.131,lo),t.box(f,.539,0,.154,.089,.149,jc,2),t.box(f,-.152,0,.245,.21,.25,hi)}t.pop()}let a=Math.round(Ft*dn(n+24)/.79);for(let c=0;c<a;c++){c%16===0&&(yield);let h=ft(n+(c+.5)*Ft/a);t.push(h.x,h.y,-h.s,-h.t),t.box(0,-.281,0,2.84,.194,.33,xt(9658695,i(.78,1.07)));for(let u of[-1,1])t.box(u*.907,-.174,0,.464,.046,.314,hi),t.box(u*1.075,-.126,0,.074,.08,.098,12229243);t.pop()}for(let c=0;c<12;c++){let h=ft(n+c*4+2);t.push(h.x,h.y,-h.s,-h.t);for(let u of[-1,1])t.box(u*2.03,-.241,0,.898,.028,.034,8741971);t.pop()}let l=n/Ft;return l%3===1?Ex(t,ft(n+30),-1):l%2===0&&Gf(t,ft(n+33),-1),(r.bloom>.3||r.field>.61)&&Gf(t,ft(n+9),-1),t.pop(),yield,t.mesh(e)}var Ax=`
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
  }`,wx=io+`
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
    vec3 c=haze(water,d);
    gl_FragColor=vec4(c+grain(),1.);
  }`,Cx=`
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
  }`,Rx=io+`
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
    gl_FragColor=vec4(haze(white,d),alpha*(1.-smoothstep(102.,221.,d)));
  }`;function Xf(n){return[new Ze({vertexShader:Ax,fragmentShader:wx,uniforms:n,side:Dt}),new Ze({vertexShader:Cx,fragmentShader:Rx,uniforms:n,side:Dt,depthWrite:!1,transparent:!0,forceSinglePass:!0})]}var Zi=new F,xl=new F,vl=class{constructor(){this.data=[],this.index=[]}add(e,t,i,s){if(!this.data.length)return;let r=new St,o=i.reduce((h,[,u])=>h+u,0),a=new Jn(new Float32Array(this.data),o),l=0;for(let[h,u]of i)r.setAttribute(h,new vn(a,u,l)),l+=u;r.setIndex(this.index),r.computeBoundingSphere(),r.boundingSphere.radius+=s;let c=new It(r,t);c.layers.set(2),e.add(c)}},_l=class{constructor(e){this.flow=new vl,this.spray=new vl,this.r=Je(e*59+4871),this.drops=Je(e*431+71)}attach(e,[t,i]){this.flow.add(e,t,[["position",3],["normal",3],["flow",4]],.21),this.spray.add(e,i,[["position",3],["corner",2],["launch",4],["size",3]],14)}pour(e,t,i,s,r,o,a,l=0,c=3){let{r:h,flow:u}=this,f=h(1,118),d=r<.66,m=it(.517,r*.197),x=d?18:28,g=d?6:r<2?10:18,p=Mn(2*o/10.6),M=le(.23,1.06,r)*.64+.36,y=h(.127,.316),v=h(-.103,.103),A=a*1.24,b=Math.hypot(A,l),T=A/b,R=-l/b;for(let S=-4;S<=x;S++){let _=S<0?S*c/(4*A):S/x,C=Xe(0,_),N=le(-.34,0,_),L=o*C*C,z=s+a*_*(1.24-.24*C),B=i-L-.11*_,V=t+l*_,Z=2*o*C+.11,H=a*(1.24-.48*C),ee=1/Math.hypot(Z,H),re=H*ee,ce=Z*ee,be=1-.166*le(0,.46,C)+y*le(.32,1,C),Ce=u.data.length/10;for(let X=0;X<g;X++){let Q=ue*X/g,ie=D(Q),se=W(Q),xe=ie*r*.5*be,Ne=D(f+ie*5.76+C*1.41)+.47*W(ie*11.2-1.67*C+f),Ee=m*(1-.527*le(.08,.631,C)+.433*C*C),st=m*(Ne*.237+v*ie*3.3)*N,rt=Ee*se+st+(.29*Ne+.48*v*ie)*C*M,ke=z+R*xe+ce*rt+N*.151*Ne*M;Zi.set(V+xe*T,B+re*rt,ke).applyMatrix4(e);let I=ie*(it(.96,Ee*2/r)+.035)+.126*W(f+ie*5.76)*se*M;if(xl.set(I*T,re*se,ce*se+I*R).transformDirection(e),u.data.push(Zi.x,Zi.y,Zi.z,xl.x,xl.y,xl.z,f+ie*r*.523+se*.179,_*p+f*.253,_,M),S>-4){let ct=Ce+X,De=Ce+(X+1)%g;u.index.push(ct-g,De-g,ct,ct,De-g,De)}}}if(r>1){let S=this.drops;for(let _=0;_<r*6;_++){let C=_%2===0?1:-1,N=_%3?S(.36,.51)*C:S(-.46,.46);this.quad(e,t+N*r,i,s+.129,l+C*S(.067,.988),o,a*S(.925,1.127)+.264,S(.022,.081),S(.927,1.083)/p,3,S)}}}quad(e,t,i,s,r,o,a,l,c,h,u=this.r){let{spray:f}=this,d=u(0,52);Zi.set(t,i,s).applyMatrix4(e);let m=e.elements,x=m[0]*r+m[8]*a,g=m[2]*r+m[10]*a,p=f.data.length/12;for(let M of[-1,1])for(let y of[-1,1])f.data.push(Zi.x,Zi.y,Zi.z,M,y,x,o,g,d,l,c,h);f.index.push(p,p+1,p+2,p+2,p+1,p+3)}sprayPool(e,t,i,s,r,o=1,a=!0){let l=this.r,c=o;if(a){let h=r*.687+3.11*c;this.quad(e,t,i+.082,s,h,0,0,(4.87*c+.168*r)/h,0,0)}for(let h=0;h<r*1.5+9;h++){let u=h%2===0;this.quad(e,t+r*l(-.53,.53),i+l(-.37,.29)*c,s+l(-.59,.81)*c,l(-1.7,1.7)*c,l(.855,u?5.82:1.872)*c,l(.81,u?4.16:2.31)*c,l(1.19,u?3.44:1.83)*c,l(.34,.871)*(u?1:1.76),1)}for(let h=0;h<r*6+31;h++){let u=l(-1.87,1.87),f=l(.945,4.9)*c,d=l(1.7,8.81)*c;this.quad(e,t+r*l(-.54,.54),i+.197*c,s+l(-.39,.51)*c,D(u)*f,d,W(u)*f,l(.041,.141)*c,Mn(5.58/d),2)}}};var eh=[{station:1181,offset:21.8,angle:.38,top:19.8,span:9.2},{station:1222,offset:20.6,angle:.49,top:29.5,span:11.4},{station:1270,offset:24.5,angle:.32,top:26.9,span:9.6},{station:1315,offset:22.6,angle:.75,top:17.6,span:10.2}];function nh(n,e){let t=e===1?1:0;return it(Ct(n-48-eh[t].station),Ct(n-48-eh[t+2].station))}function qf(n,e,t,i,s){let r=nh(s,i),o=le(42,19,r)*le(32,19.5,t/dn(e));return bt(n,it(n,-2.63),o)}function Ln(n,e,t,i,s,r,o,a,l=!0,c=null){let h=r>4,u=h?11:8,f=Ue(3691626,6981760,e(.09,.953)),d=Ue(4485707,9616977,e(.09,.922)),m=xt(f,.677),x=xt(f,1.16),g=h?[[0,1.21,m],[.239,1.067,f],[.462,.937,xt(f,.937)],[.521,.905,x],[.744,.898,f],[.892,.773,x],[.963,.694,l?3433812:x],[.995,.587,l?d:x]]:[[0,.983,m],[.459,1,f],[.844,.714,x],[.991,.472,l?d:x]],p=e(0,ue),M=e(-.197,.174),y=Array.from({length:u},(A,b)=>{let T=(b+e(-.204,.204))*ue/u+p;return[W(T)*e(.837,1.142),D(T)*e(.863,1.12),e(.886,1.047),e(-1,1)]}),v;for(let A=0;A<g.length;A++){let[b,T,R]=g[A],S=y.map(([_,C,N,L],z)=>{let B=it(b,1-b),V=T+e(-.075,.091)*B*2,Z=c===null?i+a*(C*V+(h?.086:.217)*(1-b)+L*B*.097):c+a*(C*(.745+.15*(1-b))-.8)+1.569*(1-b);return[t+o*(_*V+M*(1-b)+L*B*.136),s+r*(b+B*(L*.11+e(-.067,.067))-.015*Ct(L)*b),Z]});if(v)for(let _=0;_<u;_++){let C=(_+1)%u,N=v[C],L=v[_],z=S[_],B=S[C],V=y[_][2],Z=xt(g[A-1][2],V),H=xt(R,V);n.quad(N,L,z,B,Z,.054,Xi(N,L,z),H)}v=S}for(let A=0;A<u;A++)n.tri(v[(A+1)%u],v[A],[t,s+r,i],xt(g[g.length-1][2],e(.912,1.067)),.049)}function ws(n,e,t,i,s,r,o){for(let a=0;a<o;a++){let l=(a?1:-1)*e(.12,.68)*r;ci(n,e,t+l,i-.41,s+e(-.376,.377)*r,e(2.61,5.46)*(a?.859:1.126),1)}for(let a=0;a<4;a++){let l=e(.185,.46)*r;Ci(n,e,t+e(-.725,.725)*r,i+e(-.35,.08),s+e(-.478,.731)*r,l,a%2?6527029:3569748)}}function th(n,e,t,i,s,r){let o=Ue(2453588,9550148,e(.26,.778));for(let a=0;a<6;a++){let l=t+r*e(-1,1),c=s+e(-.287,.347),h=e(.713,3.716),u=e(-.357,.493),f=e(.04,.497);n.beam([l,i,c],[l+u,i-h,c+f],.033,3562290,0,4,.011);for(let d=0;d<7;d++){let m=d/7,x=d%2===1?-1:1,g=(1-m*.723)*.33,p=l+m*u,M=i-m*h,y=c+m*f;n.tri([p,M,y],[p+x*g,M-.167,y+.174],[p+x*g*.51,M-.481,y+.069],xt(o,e(.69,1.229)),.231,[x*.467,.367,.812])}}}function yl(n,e,t,i,s,r,o){let a=Ue(4809591,5535347,e(.11,.869)),l=Ue(4817740,8890935,e()),c=xt(a,1.239),h=t<0?-1:1;n.push(t,i,s,e(-.1,.12),0,e(-.231,.176));let u=[[-1,-.973,.857,a],[-.433,-.273,1.418,c],[-.123,0,1.471,a],[-.054,-.043,1.42,3831630],[0,-.113,1.383,l]],f,d=[.02,-.127,.147,.019,-.041,.156,-.057,.246];for(let[m,x,g,p]of u){let M=d.map((y,v)=>{let A=v*ue/8,b=D(A);return[h*r*(.585+.721*Ct(m))+r*(b+(b*h<0?-.231*b:0))*g,o*(m+y*.242),r*(x+W(A)*(.988+y)+y*m)]});if(f)for(let y=0;y<8;y++){let v=(y+1)%8;n.quad(f[y],f[v],M[v],M[y],f.col,.086,Xi(f[y],f[v],M[v]),p)}M.col=p,f=M}for(let m=0;m<8;m++)n.tri(f[m],f[(m+1)%8],[h*r*.557,.072,-.11],l,.073);for(let m=0;m<4;m++){let x=r*e(.139,.389);n.oval(h*e(.07,1.317)*r,0,e(-.05,.519)*r,x,.856*x,x*.87,m===2?4164449:l,7,4,.119,.431)}th(n,e,h*r*.532,-.08,r*.977,r*.842);for(let m=0;m<14;m++){let x=h*e(-.291,1.338)*r,g=e(.083,.223)*r,p=e(.421,.811)*r;n.tri([x-.233,0,p],[x+.221,0,p],[x+e(-.41,.53),g+.194,p+.081],m%2===0?11322691:6073412,.141,[0,.862,.51]),m%3===0&&n.oval(x,g+.086,p+.062,.102,.118,.11,m%2?16763444:16746102,5,3,.67)}n.pop()}function Px(n,e,t,i,s,r){let o=Je(e);for(let a of[-1,1]){let l=a===r,c=a*(s*.47+.494);yl(n,o,c,i+o(.293,1.26),-.718,o(1.526,2.212),o(4.469,6.297));let h=o(.715,.849)*i;if(yl(n,o,c*o(1.269,1.606),h,l?.131:1.377,o(1.824,2.918),o(5.178,7.24)),t!==2&&!(t===1&&a===-1)&&t!==3){let u=o(.242,.523)*i;yl(n,o,c*1.321,u,l?1.399:2.111,o(1.564,2.458),o(3.158,6.013))}for(let u=0;u<4;u++){let f=a*(s*.611+u*1.689),d=o(.352,1.176),m=(t===2?9.73:7.137)-u*o(.052,.857);Ln(n,o,f,m,-.618,d+.657,o(.969,1.944),o(1.133,1.961),u>0),u>0&&Ci(n,o,f,d,m,o(.444,1.197),u===1?5608784:7907388)}}t===1&&yl(n,o,-3.118,i*.659+.547,.891,1.135,3.71)}function*Yf(n,e,t,i){let s=(e/Ft%50+50)%50-24,r=eh[s],o=e+r.station%48,a=Je(e*971+371),l=r.top+a(-.75,.84),c=r.span,h=r.angle-Math.atan(ol(o))*t,u=Oe(o)+r.offset*dn(o)*t;n.push(u,0,-o,t*(h-ne*.5)),Ln(n,a,0,-9.78,-2,l+1.73,c*1.549,11.41,!1,0),Ln(n,a,t*2,-15.4,-2,l+5.6,c*1.77,10.267),ws(n,a,1,l+3.6,-12.8,4.887,3);for(let m of[-1,1]){let x=m*t,g=l+a(1.11,5.86),p=m*c*.897,M=x>0?-5.561:-4.168;Ln(n,a,p,M,-2.7,g+2.7,5.899,7.652),ws(n,a,p,g,M+.624,3.66,3);let y=l*a(.671,.881);Ln(n,a,p*1.67,-8.75,-2,y+2,8.48,8.911),ws(n,a,p*1.67,y,-8.31,3.723,2),yield;let v=l*a(.393,.693)*(x>0?.783:1),A=m*c*a(.798,.926),b=x>0?-.392:.815;Ln(n,a,A,b,-1.9,v+1.9,4.879,4.813),ws(n,a,A,v,b+.597,2.97,2),th(n,a,A,v-.524,b+3.476,1.279);for(let T=0;T<6;T++){let R=m*(c*.672+T*1.423+a(-.466,.614)),S=a(1.439,5.883)*(T===2||T===4?1.51:.747),_=a(1.694,3.179)-T*(x===1?.42:.613);Ln(n,a,R,_,-1.6,1.6+S,a(2.173,4.313),a(2.13,4.49),T!==0),T%2===1&&ws(n,a,R,S,_,1.733,T===1?0:1)}for(let T=0;T<12;T++){let R=a(.329,1.647);Ln(n,a,m*a(c*.514,c*.915),a(5.58,8.91),-.84,.83+R*a(.275,1),R*1.31,R,!1)}yield}Px(n,e+9135,s,l,c,t),yield;let f=n.m;function d(m,x,g,p,M,y,v,A=5){let b=x-M;if(i.pour(f,m,x,g,p,b+.24,y,v,A),!(p<1.33))for(let T of[-1,1])i.pour(f,m+T*.49*p,x-.016,g+a(-.17,.141),a(.18,.418),b+.25,y*a(.756,.913),v+T*a(.236,.627),A*.68)}if(s===0)d(-1.77,l,0,4.91,0,8.882,-.976),d(2.38,l-.094,.037,2.96,0,7.109,.43),d(4.165,l-.227,.24,.437,0,6.294,1.179),i.sprayPool(f,-.646,0,8.218,10.7,1.14);else if(s===1){d(.31,l,.103,6.891,0,9.687,-.492),d(4.253,l-.056,-.319,2.573,0,8.243,.448),d(5.47,l-.159,-.14,.287,0,7.639,.91),i.sprayPool(f,.52,0,9.128,10.119,1.226),yield;let m=l*.659;Ln(n,a,-5.427,-2.27,-1,m+.81,3.826,6.821,!0,2.11),ws(n,a,-6.723,m,-.02,1.454,0),d(-4.459,m,2.023,2.114,0,5.03,-.627),d(-5.881,m-.067,1.924,.534,0,3.94,-.176),i.sprayPool(f,-5.037,0,7.053,3.023,.863)}else if(s===2){let m=l*.396;Ln(n,a,0,.528,-1.6,m+1.389,8.98,7.34,!1,6.473);for(let x of[-1,1])Ln(n,a,x*5.927,2.471,-.971,m+1.671,3.501,4.351),ws(n,a,x*5.776,m+.712,3.741,2.09,1),th(n,a,x*5.59,m+.39,6.032,.941);d(-.784,l,.137,5.03,m,4.57,.886),d(2.827,l-.146,-.377,1.496,m,4.891,-.12),i.sprayPool(f,.25,m,4.378,7.87,.826,!1),yield,Ln(n,a,.607,6.55,m-3.38,4.451,1.258,1.613),Ci(n,a,.591,m+.918,6.485,.678,7647031),d(-1.848,m,6.236,4.023,0,5.538,-1.137,4.453),d(2.18,m-.056,6.387,2.638,0,4.186,.933,4.61),d(3.811,m-.1,6.094,.44,0,3.399,1.234,4.181),i.sprayPool(f,-.49,0,11.291,10.22,1.157)}else d(1.531,l,.129,5.907,0,8.96,1.487),d(-2.724,l-.08,-.015,2.261,0,7.178,-.575),d(-4.634,l-.146,-.32,.762,0,5.978,-1.325),i.sprayPool(f,.104,0,8.186,10.478,1.083);n.pop(),yield}var Cs=1259090,Rs=15283495,br=16760371,Jf=16773051,Ix=752247,Zf=1971746;function Dx(n,e,t,i){let s=[15090988,2382744,16759607,102773,8337771][e%5],r=e%4,o=[15309639,16776173,10048055,15955254][r],a=r===1?16748970:16777163;for(let c of[-1,1]){n.oval(t*c*.153,t*.112,t*.033,t*.158,t*.138,t*.23,Cs,7,4,.196);let h=r===1;n.push(t*c*.239,t*1.335,0,0,0,-c*.286),r===3||r===0?(n.lathe(0,0,0,[[-.104*t,.193*t],[t*.339,.006]],o,6,.342),n.tri([-.136*t,0,.152*t],[.136*t,0,.152*t],[0,.276*t,.038*t],16755602,.474,[0,0,1])):(n.oval(0,h?t*.112:0,0,t*.144,(h?.414:.179)*t,t*.105,o,8,4,.344),n.oval(0,h?t*.147:0,t*.049,t*.086,(h?.324:.107)*t,t*.077,16221825,7,4,.47)),n.pop()}n.oval(0,t*.537,0,t*.411,t*.488,t*.327,s,10,5,.319,.776),n.cyl(0,.837*t,0,t*.331,.121*t,r%2?Rs:br,10,.438),n.oval(0,1.148*t,0,t*.475,t*.403,t*.376,o,12,7,.442,.736);for(let c of[-1,1])n.oval(c*.179*t,t*1.154,t*.351,t*.051,.073*t,.032*t,Zf,7,4,.683),n.oval(c*.18*t+.011*t,t*1.173,t*.38,t*.016,.019*t,.013*t,16777208,5,3,.9),n.oval(c*.257*t,t*1.067,t*.313,t*.075,.047*t,.025*t,16750713,7,4,.514),r!==1&&n.oval(c*.081*t,t*1.038,t*.327,t*.149,t*.114,.099*t,Jf,8,5,.453),c<0&&n.beam([.124*t*c,t*.344,t*.38],[.365*t*c,.711*t,.012*t],.087*t,s,.37,7,.121*t);n.oval(0,t*1.074,t*.42,t*.062,t*.044,t*.041,r===1?Rs:Zf,8,5,.431);let l=new we;if(l.oval(0,.144*t,0,.113*t,.237*t,.104*t,s,9,4,.413),l.oval(0,.343*t,0,.111*t,.131*t,.128*t,o,9,4,.461),e%3){l.beam([0,t*.312,-.021],[0,t*.784,-.021],.016*t,Cs,.521,4);let c=e%2===1?br:Rs;l.tri([0,t*.809,-.018],[0,t*.537,-.018],[t*.442,t*.703,-.018],c,.623,[0,0,1])}return n.box(0,.414*t,.321*t,.539*t,.397*t,.302*t,e%2?Ix:16765029),n.box(0,.414*t,.321*t,.062*t,.413*t,.318*t,e%2?br:Rs),n.box(0,.434*t,.321*t,.554*t,.071*t,.311*t,e%2?br:Rs),l}function $f(n,e,t,i,s,r){for(let o=0;o<12;o++){let a=e+o*4+1.904,l=ft(a);if(n.push(...l.at(-3.974,.361),-l.t+1.071),o===3||o===9){n.cyl(0,.177,0,.576,.356,Cs,14),n.cyl(0,1.133,0,.503,1.808,Rs,16);for(let c of[.413,1.421,2.166])n.cyl(0,c,0,.526,.065,br,16,2.15);n.oval(0,2.14,0,.568,.339,.571,Rs,14,7),n.box(0,1.815,.499,.661,.18,.121,Cs),n.box(0,1.015,.512,.541,.414,.047,Jf,.334),n.tri([-.259,1.211,.547],[.259,1.211,.547],[0,.919,.547],br,.467,[0,0,1])}else{let c=o%3===1?2:1;for(let h=0;h<c;h++){let u=c===1?0:h?-.741:.616,f=t(.963,1.28);n.push(u,0,0);let d=Dx(n,o+h,f,t).mesh(s);d.position.set(.39*f,.656*f,.147*f).applyMatrix4(n.m),d.rotation.order="YXZ",d.rotation.y=-l.t+1.071,d.layers.set(4),i.add(d),r.push(m=>{d.rotation.z=-.837+.582*D(m*(7.147+.089*o)+o*2.322+h)}),n.pop()}}if(n.pop(),o%2===0){n.push(...l.at(-6.049,.351),-l.t);for(let c=-1;c<=1;c++)n.box(.234*c,.573,0,.201,.1,2.816,11226665),n.box(-.397,.961+.211*c,0,.099,.174,2.816,13263148);for(let c of[-.976,.976])n.box(-.459,.616,c,.092,1.23,.087,Cs),n.box(.254,.276,c,.089,.566,.087,Cs),n.box(0,.468,c,.81,.118,.12,Cs);n.pop()}}}var bn=16623406,$i=16764772,Xn=16773055,co=2309752,rh=3181466,Lx=14172210,Un=11024433,Pi=2893389,Kf=4887122;function Ji(n,e,t,i,s,r,o=48){let a=(l,c)=>[W(l)*c,D(l)*c,i];for(let l=0;l<o;l++){let c=ue*l/o,h=ue*(l+1)/o;n.quad(a(c,e),a(c,t),a(h,t),a(h,e),s,r,[0,0,1])}}function ih(n,e,t,i=!1){let s=new we;Ji(s,e*.816,e,0,i?co:bn,2.159),Ji(s,e*.812,e*.836,.047,$i,.782),Ji(s,e*.937,e*.959,.026,i?bn:Un,.46);for(let o=0;o<t;o++){if(s.push(0,0,0,0,0,o*ue/t),s.box(0,e,0,e*2.782/t,e*.178,.382,i?$i:bn,2.258),o%3===0&&(s.oval(0,e*.883,.146,e*.031,e*.031,.107,Xn,7,4,1),i||s.box(0,e*.413,0,.064*e,e*.854,.144,bn,2.27)),i){let a=e*(o%4?.016:.049),l=e*(o%4?.112:.271);s.tri([-a,e*.832,.041],[0,e*.832-l,.04],[a,e*.832,.041],o%4?$i:Xn,.77,[0,0,1])}s.pop()}i||Ji(s,0,.181*e,.16,co,2.381);let r=s.mesh(n);return r.layers.set(2),r}function Ux(n,e,t,i){let s=t+18,r=ft(s),o=new we;Ji(o,12.128,12.844,0,Pi,2.29,72),Ji(o,12.083,12.327,.045,$i,.869,72),Ji(o,12.954,13.12,.056,Xn,.812,72),Ji(o,13.623,13.931,-.614,bn,2.196,72);for(let c=0;c<12;c++){let h=ue*c/12;o.push(0,0,0,0,0,h),o.box(0,12.802,0,.41,1.872,.439,Un),o.push(0,12.682,.683,0,ne/2),o.cyl(0,0,0,.827,.892,bn,12,2.216),o.cyl(0,.502,0,.658,.163,Pi,16,.368),o.oval(0,.599,0,.443,.321,.447,c%3===0?16755499:7663103,13,7,.97),o.pop(),o.pop()}for(let c of[-1,1]){o.box(15.321*c,-8,0,2.23,16,2.06,Xn);for(let h=0;h<6;h++)o.box(15.321*c,-2.7*h,0,2.71,.268,2.53,Un)}let a=o.mesh(e);a.layers.set(2),a.position.set(r.x,r.y+5.62,t-s),a.rotation.y=-r.t,n.add(a);let l=ih(e,15.121,60,!0);l.position.z=-.791,a.add(l),i.push(c=>l.rotation.z=.094*c);for(let c of[-1,1]){let h=ih(e,5.501,21);h.position.set(c*20.721,3.713,-.732),a.add(h),i.push(u=>h.rotation.z=.243-u*.2647)}}function sh(n,e,t,i,s,r,o,a,l,c){n.push(e,t,i,c(-.162,.162));let h=s*.708,u=r>2.5?10:8;n.lathe(0,0,0,[[-.956,r*1.034,Un],[.26,r,o],[h*.951,r*.988,o],[h,r*1.098,o]],o,u,0,1,!0);for(let m of[.085,.495,.961])n.cyl(0,h*m,0,r*1.053,r*.111,m===.495?Un:bn,u,2,.927*r);for(let m=0;m<u;m++){n.push(0,0,0,(m+.5)*ue/u);let x=r*W(ne/u);for(let g=0;g<2;g++){let p=h*(.303+g*.43);n.box(0,p,x,r*.286,h*.202,r*.056,Pi),n.oval(0,p+h*.107,x,r*.142,r*.157,r*.044,Pi,7,4),n.box(0,p,x+r*.031,r*.156,h*.157,r*.033,16764770,10),n.box(0,p-h*.119,x,r*.392,r*.061,r*.191,bn,2.192)}n.pop()}let f=s-h,d=[[0,1.258,Un],[.044,1.239,bn],[.079,1.188,a],[.216,.934,a],[.61,.396,a],[1,.037,a]];l===2&&(d=[[0,1.141,bn],[.121,1.193,a],[.351,1.104,a],[.598,.816,a],[.847,.381,a],[1,.088,a]]),n.lathe(0,h,0,d.map(([m,x,g])=>[f*m,x*r,g]),a,u,0,1,!0);for(let m=0;m<u;m+=2){let x=m*ue/u,g=p=>[W(x)*r*d[p][1],d[p][0]*f+h,D(x)*r*d[p][1]];for(let p=2;p<d.length;p++)n.beam(g(p-1),g(p),r*.014,$i,.535,4)}n.oval(0,s,0,r*.139,r*.188,r*.139,$i,8,5,.767),l&&(n.cyl(0,s+.473*r,0,.059,.918*r,bn,6,2.23),n.tri([0,s+r,0],[r*1.186,s+r*.662,0],[0,s+r*.462,0],Lx,.38,[0,0,1])),n.pop()}function Nx(n,e,t,i,s,r){n.push(t,i,s,e(-.446,.644)),n.box(0,1.922,0,r*1.15,4.313,r*.705,Xn),n.box(0,4.221,0,r*1.247,.569,r*.758,Un);for(let o=-3;o<=3;o++)n.box(o*r*.129,2.259,r*.369,r*.081,3,.129,co),n.box(o*r*.129,2.259,r*.376,r*.047,2.356,.172,$i,10);sh(n,0,4.42,-r*.063,r*e(1.413,1.81),r*.227,Xn,co,2,e);for(let o=0;o<5;o++){let a=o*ue/5+.361;sh(n,r*.484*W(a),0,r*.358*D(a),r*e(.751,1.412),r*e(.107,.144),o%2?Xn:16764572,o%2?Un:rh,o%3?0:1,e)}n.pop()}function Fx(n,e,t,i,s,r,o,a){n.push(t,i,s,e(-.483,.431));let l=[[-1.413,.028,Pi],[-.85,.417,7885174],[-.58,.697,9661561],[-.23,.872,11436133],[-.094,1,8996951],[-.034,.961,4756048],[0,.91,10208320],[0,0,9093445]];n.lathe(0,0,0,l.map(([c,h,u])=>[c*r,h*r,u]),Un,11,0,.938,!0);for(let c=0;c<15;c++){let h=c*ue/15,u=r*e(.664,.931),f=W(h)*u,d=D(h)*u*.886;if(o&&d>.46*r&&Ct(f)<.237*r&&(f=(f<0?-1:1)*.254*r),n.lathe(f,-.214*r,d,[[-e(.342,.721)*r,.018,Pi],[0,r*.181,9849410],[.14*r,r*.112,11760999]],Un,5,0,1,!0),e()>.51?ci(n,e,f,-.38,d,r*e(.237,.497),0):Ci(n,e,f,-.163,d,r*e(.078,.129),e()>.51?16739413:5740598),c%3===0)for(let m=0;m<3;m++){let x=r*e(.42,.97);n.beam([f,-.056*r,d],[f,-x,d+.224],r*.024,2192478,.16,4,.036),n.oval(f,-x,d+.216,r*.062,r*.092,r*.061,c%2?bn:6815707,7,4,.923),f+=r*.034}}if(o?Nx(n,e,0,0,0,r*1.052):sh(n,0,0,0,r*e(1.08,1.769),r*.321,Xn,e()>.5?Un:rh,1,e),o){let c=i+.3,h=r*.876;a.pour(n.m,-r*.048,.11,h,r*.181,c,r*.458,-r*.073,r*.31),a.pour(n.m,r*.071,.086,h+.048,r*.092,c,r*.384,r*.033,r*.26),a.pour(n.m,r*.134,.079,h-.073,r*.028,c,r*.318,r*.047,r*.21),a.pour(n.m,-r*.147,.053,h,r*.018,c,r*.272,-r*.086,r*.23),a.sprayPool(n.m,-r*.06,-i+1.25,h+.367*r,.421*r,.923,!1)}n.pop()}function Ox(n,e,t,i,s,r){n.lathe(t,i,s,[[-r*1.616,.02,Pi],[-r*.277,r*.936,9589097],[-.1,r,Kf],[0,r*.88,Kf],[.02,.015,9162813]],Pi,8,0,.814,!0);let o=e(.96,1.56)*r;n.lathe(t,i,s,[[0,r*.404,Un],[o*.226,r*.376,Xn],[o*.712,r*.353,Xn],[o*.721,r*.493,co],[o*1.163,r*.021,rh]],Xn,7,0,1,!0);for(let a=0;a<7;a++)n.push(t,i,s,a*ue/7),n.quad([-.06*r,.427*o,.361*r],[.06*r,.427*o,.361*r],[.06*r,.643*o,.361*r],[-.06*r,.643*o,.361*r],Pi,0,[0,0,1]),n.pop();n.beam([t,i+o,s],[t,i+o*1.39,s],.098,bn,.548,4),n.oval(t,i+o*1.384,s,.337,.345,.337,$i,6,4,.919)}function jf(n,e,t,i,s,r){n.oval(t,i,s,r,r*.34,r*.77,16771279,11,6,.556,.647);for(let o=0;o<7;o++){let a=ue*o/7,l=e(.223,.536)*r;n.oval(t+r*.694*W(a),i+r*e(-.118,.208),s+r*.524*D(a),l*1.227,l*.756,l,16774365,9,5,.564,.728)}}function*Qf(n,e,t,i,s,r,o,a){if(!(t<40||t>45)){t===43&&Ux(s,r,e,o);for(let l of[-1,1]){let c=e+i(7,38),h=l===(t%2?1:-1),u=h?i(10.97,14.2):i(5.326,8.313),f=l*(h?i(36,48):i(24.8,31.8)),d=h?i(12.6,18.553):i(11.16,27.1),m=Oe(c)+f;Fx(n,i,m,d,-c,u,h,a),yield;for(let g=0;g<3;g++){let p=c+15*g,M=i(61,123);Ox(n,i,Oe(p)+M*l,i(13.55,44.29),-p,i(4.127,12.5))}yield;let x=ih(r,u*.367,21);x.position.set(m-l*u*.464,d-u*.43,e-c+u*.655),x.rotation.order="YXZ",x.rotation.y=-l*.713,s.add(x),o.push(g=>{x.rotation.z=g*.421*l});for(let g=0;g<6;g++){let p=e+8*g,M=i(17,81),y=i(-6.55,1.439),v=Math.min(i(7,19.847),(M/dn(p)-5.456)*.596);jf(n,i,Oe(p)+M*l,y,-p,v)}l===1&&jf(n,i,Oe(c)+l*52,i(23,39),-c,i(6,12)),yield}}}var id=16740422,ed=16735857,Ml=16751034,Bx=1543541,zx=5823344,Ds=603477,oh=1332842,Is=16773035,Tr=16753457,Ps=7536631;function sd(n,e,t,i){function s(r,o,a,l,c,h,u){let f=r+W(h)*c,d=o+D(h)*c,m=a+e(-.136,.136)*c;n.beam([r,o,a],[f,d,m],l,i,.55,5,l*.697),u?(s(f,d,m,l*.758,c*e(.67,.966),h+e(.193,.854),u-1),s(f,d,m,l*.699,c*e(.651,.947),h-e(.194,.85),u-1)):n.oval(f,d,m,l*.94,l*1.72,l*.89,Ue(i,Is,.434),5,3,.769)}s(0,0,0,t*.082,t*.326,ne*.5+e(-.18,.18),3)}function kx(n,e,t,i){let s=t*e(.141,.229);n.lathe(0,0,0,[[0,s*1.39,6235257],[t*.777,s,i],[t*.933,s*1.247,i],[t,s*1.166,Is],[t,s*.874,Ml],[t*.583,s*.73,Ds],[t*.58,0,Ds]],i,9,.492)}function rd(n,e,t){let i=e()>.5?Bx:zx;for(let s=0;s<9;s++){n.push(0,0,0,e(0,ue),0,e(-.568,.601));let r=e(0,ue),o=e(.49,1.22),a=(l,c)=>[t*(.121*l*D(r+5*l)+c*.061*(1-l*l)),l*t*o,l*l*t*.169];for(let l=0;l<5;l++){let c=l/5,h=c+.2;n.quad(a(c,-1),a(c,1),a(h,1),a(h,-1),Ue(607319,i,c),14,[.311,.443,.654],Ue(i,12123956,.392*h))}n.pop()}}function td(n,e,t,i,s,r,o,a){let l=r*e(.362,o?.546:.572);n.push(t,i,s,e(0,ue)),n.lathe(0,0,0,[[-9,l*1.4,Ds],[0,l,2057589],[r*.532,l*1.083,1468278],[r*.889,l*.923,2785406],[r,l*.661,3062177],[r,.01,4365182]],Ds,8,.017,.886,!0);for(let c=0;c<5;c++){let h=e(.237,.85)*r,u=l*e(.529,1.062),f=e()>.5?14971472:15506984;n.lathe(l*.482*W(c*2),h,l*.541*D(c*2),[[0,0],[.196,u,f],[.343,u*.91,16765566],[.347,0,f]],12602443,10,.367,.78)}if(!o){n.push(0,r-.056,0),sd(n,e,e(1.94,4.862),e()>.5?ed:id),n.pop();for(let c=0;c<4;c++){if(n.push(l*.457*W(c*1.574),r-.18,l*.472*D(c*1.574),c),c===0)rd(n,e,e(1.98,4.571));else for(let h=-1;h<=1;h++)n.push(h*.436,0,0,0,0,-h*.317),kx(n,e,e(1.06,2.547),c%2?10704620:ed),n.pop();n.pop()}a(t,i+r+.191,s,3.8,3801031,.442)}n.pop()}function nd(n,e,t,i){let s=t?12.21:11.62;n.push(e.x,e.y,-e.s,-e.t);let r=(o,a,l=0)=>[o*W(a),2.214+o*D(a),l];for(let o=-2;o<34;o++){let a=o*ne/32,l=(o+1)*ne/32;n.beam(r(s,a),r(s,l),t?.347:.111,oh,2.421,8),n.beam(r(s-.23,a),r(s-.23,l),t?.147:.052,t?Tr:Ps,t?2.24:.681,6),t&&(n.beam(r(s+1.017,a),r(s+1.017,l),.121,Tr,2.28,6),n.beam(r(s+.937,a),r(s,l),.064,oh,2.215,6),o%4===0&&(n.push(...r(s+.538,a),0,0,a),n.box(0,0,0,1.886,.236,.422,Tr,2.29),n.push(0,0,0,0,ne/2),n.cyl(0,0,0,.676,.784,Ds,16,2.483),n.cyl(0,.44,0,.535,.141,Tr,16,2.357),n.oval(0,.531,0,.407,.357,.42,Ps,12,6,.93),n.pop(),n.pop(),i(...e.at((s+.538)*W(a),2.214+(s+.538)*D(a),.766),2.387,Ps,.977)))}for(let o of[-1,1]){n.push(o*s,0,0),n.cyl(0,-4.89,0,t?1.644:.81,12.215,Ds,10,2.16,t?.916:.376);for(let a=-1;a<=1;a++)n.cyl(0,1+a*1.212,0,t?.972:.52,.234,Tr,10,2.335);if(t)for(let a=0;a<8;a++){n.push(o*(1.41+.722*a),-1,0,-.123,0,-o*.121);let l=6.921-3.889*W(a*.646);n.cyl(0,l*.5,0,.316,l,oh,10,2.186),n.cyl(0,l,0,.426,.49,Tr,12,2.185),n.oval(0,l+.26,0,.326,.455,.33,Ps,9,6,.951),n.pop()}n.pop()}n.pop()}function Vx(n,e,t,i,s,r,o){let a=e()>.546?16741534:10050045;n.push(t,i,s),n.lathe(0,0,0,[[.035*r,.01],[0,r*.992,Ps],[r*.213,r*.966,a],[r*.54,r*.878,a],[r*.816,r*.595,Ml],[r*.963,.01,Is]],a,16,16),n.lathe(0,0,0,[[0,r,Is],[.084*r,1.02*r,Ps]],Is,16,16);for(let l=0;l<9;l++){let c=l*ue/9,h=e(.39,.901)*r,u=e(1.48,3.478)*r;for(let f=0;f<7;f++){let d=m=>[W(c+m*1.054)*h+m*D(11*m+c)*.164*r,-u*m+.06*r,D(c+m)*h];n.beam(d(f/7),d((f+1)/7),.024*r,Ue(Ml,Ps,f/6),16,3,.019*r)}}n.pop(),o(t,i+.231*r,s,2.989*r,a,.763)}function Hx(n,e,t,i){let s=t*.549,r=t*.233;n.oval(0,0,0,t,s,r,i,14,6,15,.68);for(let o of[-1,1]){n.tri([-t*.117,.35*s*o,0],[t*.4,.32*s*o,0],[t*.932,1.452*s*o,0],i,15,[0,.212,1]),n.tri([.668*t,0,0],[1.477*t,o*.872*s,0],[1.301*t,-.23*s*o,0],i,15,[0,.13,1]),n.oval(-t*.584,s*.149,r*.83*o,t*.103,t*.119,t*.054,Ds,7,4,15),n.oval(-t*.614,s*.19,r*.947*o,t*.038,t*.037,t*.029,Is,6,4,15);for(let a=0;a<2;a++){let l=a*.581-.213;for(let c=-3;c<3;c++){let h=(u,f)=>{let d=u*ne/6,m=l+.177*f,x=Math.sqrt(1-m*m);return[m*t,D(d)*s*x*1.023,o*W(d)*r*x*1.038]};n.quad(h(c,0),h(c+1,0),h(c+1,1),h(c,1),a===1?Is:16773032,15,[0,.12,o])}}n.tri([-.23*t,-.082*s,r*o],[.307*t,-1.036*s,r*1.629*o],[.24*t,-s*.196,r*o],i,15,[0,.541,o])}}function Gx(n,e,t){let i=new we,s=Je(e),r=[16737600,16761907,3077596,16736905];for(let a=0;a<t;a++){let l=a/t;i.push(s(-3,3)+l*8,D(l*5.91)*1.26+s(-1.718,1.729),s(-3.92,3.92),s(-.254,.274),s(-.191,.191),s(-.2,.2)),Hx(i,s,s(.447,.978),r[(e+a%2)%4]),i.pop()}let o=i.mesh(n);return o.layers.set(3),o}function od(n,e){let t=[];for(let l=0;l<5;l++){let c=Gx(e,116+l,l<3?14:8);n.add(c),t.push(c)}let i=Je(4967),s=[];for(let l=0;l<781;l++)s.push(i(),i(),i(),i());let r=new St;r.setAttribute("position",new Et(new Float32Array(s.length*.75),3)),r.setAttribute("data",new Et(s,4));let o=new Ze({uniforms:{...e.uniforms,along:{value:new F}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),a=new sn(r,o);return a.layers.set(3),a.frustumCulled=!1,n.add(a),(l,c,h,u)=>{a.visible=u>.003,o.uniforms.along.value.set(Oe(l),h-l,-l),t.forEach((f,d)=>{if(f.visible=a.visible,!a.visible)return;let m=.27*c+d*5.51,x=l+12.72+13.437*d+D(m*.813)*6.228,g=d===0?17:21+d*1.716,p=Oe(x)+(d===0?-14:d===1?18:0)+(d<2?4.56:36.876)*D(m);f.position.set(p,g+2.734*W(m*1.523),h-x),f.rotation.set(.112,W(m)*1.399-1.575,.184*W(m*2),"YXZ"),f.scale.setScalar(u)})}}function*ad(n,e,t,i,s){if(t<34||t>40)return;let r=t===34||t===40;if(r&&nd(n,ft(e),!0,s),t!==40){!r&&t!==37&&nd(n,ft(e),!1,s);for(let o of[-1,1]){for(let a=0;a<8;a++){let l=e+6*a,c=ft(l),h=Oe(l)+o*i(o>0?23.36:18.637,28);a%2===0&&td(n,i,h,c.y-7.43,-l,i(3.12,10.02),!1,s),a%3===0&&td(n,i,Oe(l)+o*i(49,73),0,-l,i(14,35),!0,s),a%2!==0&&Vx(n,i,Oe(l)+o*i(o>0?21.5:12.3,31),i(16,32),-l,i(1.09,3.012),s),a%2===1&&(yield);let u=Oe(l)+o*i(6.26,10.432);n.push(u,c.y-7.72,-l,i(-1.31,1.31)),i()>.392?rd(n,i,i(3.9,8.153)):sd(n,i,i(3.16,7.931),a%2?id:Ml),n.pop()}yield}}}var ho=1598303,Er=16772025,Lt=16757806,Gt=1783113,Ki=12403760,Ii=15616040,ah=2117473,ji=9191730,Sl=16768132;function Wx(n,e,t,i,s,r){let o=r*.069,a=Ue(1140825,8759894,e());n.push(t,i-.235,s,e(-1.3,1.3)),n.lathe(0,0,0,[[0,o*1.1,2512717],[r*.837,o,a],[r*.94,o*.877,a],[r,.014,11912542]],a,8,0,1,!0);for(let l of[-1,1]){let c=e(.29,.59)*r,h=l*r*e(.158,.239);n.beam([0,c,0],[h,c+.07*r,0],o*.755,a,0,7),n.lathe(h,0,0,[[c+.031*r,o*.64],[c+.08*r,o*.782],[c+.23*r,o*.74],[c+.288*r,.012]],a,8,0,1,!0),e()>.55&&n.oval(h,c+.287*r,0,o*.696,o*.608,o*.669,16726057,7,4,.33)}n.pop()}function Xx(n,e,t,i,s,r,o){let a=e(.74,1.142);n.push(t,0,i,e(-.526,.526));let l=[[0,0,s,o],[s*.63,0,s*.615,o*e(.497,.815)],[-s*.551,r*.044,s*.51,o*e(.647,1.152)]];for(let[c,h,u,f]of l){let p=[[-2,1.48,9123114],[.32,1.247,12405036],[.364,.933,16032093],[.41,.886,12405036],[.74,.741,14904383],[.758,.782,16032093],[.79,.788,16032093],[.799,.688,9123114],[.847,.664,12405036],[.965,.63,15299653],[.973,.674,14904383],[.999,.656,16032093],[1,.019,16032093]];n.lathe(c,0,h,p.map(([M,y,v])=>[M*f,y*u,xt(v,a)]),14904383,8,0,r/s,!0)}n.pop()}function qx(n,e,t){let i=ft(e);n.push(i.x,i.y,-e,-i.t);let s=18;function r(o,a,l){let c=o*ne/s,h=a?D(13*c)*1.3+D(6*c)*.85:.41*D(13*c);return[(a?24.5+h:11.92+h)*W(c),.46+(a?23.2+h:16.5+h)*D(c),l*(3.58+D(4.62*c)*.829+h*.52)]}for(let o=0;o<s;o++){let a=r(o,!1,-1),l=r(o,!1,1),c=r(o+1,!1,1),h=r(o+1,!1,-1),u=(o+.5)*ne/s;n.quad(a,l,c,h,10039591,0,[-W(u),-D(u),0]),n.quad(r(o,!0,-1),r(o,!0,1),r(o+1,!0,1),r(o+1,!0,-1),15831883,0,[W(u),D(u),0]);for(let f of[-1,1]){let d=r(o,!1,f),m=r(o+1,!1,f),x=r(o,!0,f),g=r(o+1,!0,f),p=[.3*W(u),.183,f];n.quad(d,m,g,x,xt(13258538,t(.88,1.094)),0,p,15766867);for(let M of[.278,.797]){let y=(v,A,b)=>[v[0]*(1-b)+A[0]*b,v[1]*(1-b)+A[1]*b,v[2]*(1-b)+A[2]*b+.13*f];n.quad(y(d,x,M),y(m,g,M),y(m,g,M+.031),y(d,x,M+.049),15832150,0,p)}}}for(let o of[-1,1])n.lathe(18*o,0,0,[[-11,12],[6.4,8.21],[7.1,8.521],[8.49,8.55],[8.82,6.86],[13.32,4.75],[13.34,0]],12143664,9,0,1,!0);n.pop()}function ld(n,e,t,i,s,r,o){let a=Ct(t-Oe(-s))/dn(-s);r=it(r,Xe(.445,(a-2.781)*.748)),n.push(t,i,s,e(-ne,ne));for(let l=-1;l<=1;l++){let c=r*e(.633,1.267),h=c*e(.113,.226),u=o?8576255:e()>.5?5170390:13075967;n.push(l*h*.97,-.272,0,0,0,-l*.413),n.lathe(0,0,0,[[0,h,3486075],[c*.73,h*.91,u],[c,0,15072511]],u,5,.53,1,!0),n.tri([0,.23*c,h],[0,c,.013],[h*.228,c*.711,h*.768],12582909,.86),n.pop()}n.pop()}function cd(n,e,t,i,s,r,o){let a=r*e(.321,.576),l=e()>.5?1753017:10696331,c=l===1753017?5636068:16750047;n.push(t,i-.238,s,e(-ne,ne),e(-.065,.065),e(-.172,.172)),n.lathe(0,0,0,[[0,r*.151,3027328],[.18*r,r*.084,8217518],[.631*r,r*.061,12229325],[.786*r,.111*r,c]],12034241,9,.21),n.lathe(0,0,0,[[.856*r,0],[.683*r,a*.76],[.717*r,a*.999]],c,14,.84),n.lathe(0,0,0,[[.713*r,a,7617154],[.776*r,.966*a,l],[.91*r,a*.719,l],[.988*r,a*.371,Ue(l,16166845,.295)],[r,0,l]],l,14,.51),n.lathe(0,0,0,[[.709*r,a*1.014],[.764*r,a*.998]],c,14,1);for(let h=0;h<9;h++){let u=h*ue/9,f=e(.779,.915),d=(f>.903?.715:.972-(f-.779)*1.89)*a,m=e(.026,.087)*a;n.push(d*W(u),f*r,d*D(u),ne*.5-u,-.78);for(let x=0;x<6;x++)n.tri([0,0,.017],[m*D(x*ne/3),m*W(x*ne/3),.012],[m*D((x+1)*ne/3),m*W((x+1)*ne/3),.012],16765695,.91,[0,0,1]);n.pop()}if(o){for(let h=0;h<3;h++){let u=e(0,ue);n.push(a*.79*W(u),r*.695,a*.79*D(u)),n.beam([0,0,0],[0,-r*.15,0],.026,9371595,.61,4),n.oval(0,-.15*r,0,.028*r,.044*r,.028*r,c,5,3,1),n.pop()}o(t,i+r*.691,s,1.35*a,c,.52)}n.pop()}function Yx(n,e,t,i,s){let r=e(1.1,1.72);n.push(t,i-.169,s,e(-.861,.849),.011,e(-.129,.129)),n.beam([0,0,0],[0,r,0],.032,3834695,0,5),n.tri([-.361,r*.64,0],[0,r*.51,0],[-.229,r*.416,.106],3440183,.1),n.oval(0,r,0,.152,.152,.059,9255195,9,4,.36);for(let o=0;o<10;o++){let a=ue*o/10;n.tri([.105*D(a-.517),r+.105*W(a-.517),.02],[.105*D(a+.517),r+.105*W(a+.517),.02],[.272*D(a),r+.272*W(a),.032],16760873,.49,[0,.46,1])}n.pop()}function hd(n,e,t,i,s,r,o,a,l){if(t.desert>.41){if(i<45&&i>6.81&&e()<.149)Wx(n,e,s,r,o,e(1.29,i<11?3.241:6.29));else if(i<32&&e()>.63){let c=e(.214,1.126);if(n.lathe(s,r-.22,o,[[0,c],[c*.79,c*.637],[c*.93,c*.391],[c*.938,0]],e()>.55?11293238:15765845,6,0,1.31,!0),e()<.51)for(let h=0;h<8;h++){let u=ne*h/4;n.tri([s-.1,r,o],[s+.1,r,o+.21],[s+.69*D(u),r+e(.258,.979),o+.68*W(u)],15645269,.29,[0,1,0])}}return!0}if(t.grove>.331){if(i>11&&i<48&&e()<.107+.149*a){let c=(s-Oe(-o))/dn(-o),h=c>0?Xe(4.13,(c-8.36)*1.16):15.749;cd(n,e,s,r,o,e(4.13,it(h,i>17?15.749:7.18)),l)}else if(i<19&&e()<.259)e()>.502?ld(n,e,s,r,o,e(.73,3.91),!1):cd(n,e,s,r,o,e(.76,3.669),null);else if(i>=32&&i<97&&e()<.329){let c=e(14,34);n.lathe(s,r-3,o,[[0,c*.115],[c*.838,c*.06],[c,.102]],1455428,7,0,1,!0),n.oval(s,r+.781*c,o,.242*c,.292*c,.257*c,e()>.5?2182233:3946344,7,4,.03,.53)}return!0}return t.field>.48&&i<18&&e()<.139+.193*a?(Yx(n,e,s,r,o),!0):t.snow>.59&&i<28&&e()<.079?(ld(n,e,s,r,o,e(1.056,5.57),!0),!0):!1}function Zx(n,e,t,i){for(let s=0;s<=8;s++){let r=ft(e+6*s),o=(t+6*s)/96,a=3.41+17.8*(2*o-1)**2;for(let l of[-1,1]){let c=l*10.6;if(s!==8){let h=ft(e+6*(s+1)),u=o+1/16;n.beam(r.at(c,a),h.at(c,3.41+17.8*(2*u-1)**2),.144,Ki,2,8),n.beam(r.at(c,a+.37),h.at(c,3.78+17.8*(2*u-1)**2),.061,Lt,2,6),n.beam(r.at(c,-.96),r.at(c,a),.068,Gt,0,6),n.beam(r.at(l*2.366,-1.352),r.at(c,-.96),.182,ah,0,6),n.beam(r.at(c,-.96),h.at(c,-.96),.276,Ii,0,6),n.oval(...r.at(c,a+.392),.236,.236,.236,16771227,8,4,.919)}if(t+s*6===0||t+s*6===96){n.push(...r.at(c,0),-r.t),n.box(0,4,0,1.828,33.18,2.035,Ki),n.box(0,4,1.056,.778,32.84,.158,Ii);for(let h of[-3,.531,11.6,17.38,20.642])n.box(0,h,0,2.349,.7,2.69,Lt,2);n.box(0,-8.76,0,4.53,7.74,4.53,Gt),n.cyl(0,21.637,0,1.526,1.562,Ii,8,0,.246),n.oval(0,22.736,0,.452,.493,.452,16771988,9,6,.941),n.pop(),n.beam(r.at(c,11.6),r.at(4.37*l,16.702),.431,Ki,0,6),n.beam(r.at(c,18.2),r.at(0,20.552),.116,Lt,Qi,6)}}(t+s*6===0||t+s*6===96)&&(n.push(r.x,r.y,-r.s,-r.t),n.box(0,16.819,0,22.461,1.58,1.611,Ki),n.box(0,17.689,0,22.477,.182,1.847,Lt,2),n.box(0,19.108,0,.44,2.891,.396,Ii),n.oval(0,20.538,0,.363,.363,.363,Lt,10,6,Qi),n.box(0,16.174,.804,20.417,.093,.293,Er),n.push(0,16.997,.879,0,ne/2),n.cyl(0,0,0,1.27,.229,Lt,22,2),n.cyl(0,.142,0,1.114,.09,Gt,22),n.oval(0,.193,0,.731,.147,.731,16764473,14,7,.84),n.pop(),n.pop())}}var Qi=2;function Jx(n,e,t,i,s){let r=o=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o-s*D(o*ne),e[2]+(t[2]-e[2])*o];for(let o=0;o<i;o++){let a=r(o/i),l=r((o+1)/i),c=r((o+.5)/i);n.beam(a,l,.023,Gt,0,4),c[1]-=.868,n.tri(a,l,c,[14957862,16438601,16773050,1344638][o%4],.34,[0,.28,.97])}}function $x(n,e){n.box(0,e*.493,0,5,e,4.7,Er);for(let t of[.27,.631,.98])n.box(0,e*t,0,5.33,.49,5,ji);for(let t=0;t<4;t++){n.push(0,0,0,t*ne/2),n.push(0,e*.81,2.544,0,ne/2),n.cyl(0,0,0,1.791,.288,Gt,24),n.cyl(0,.169,0,1.576,.159,Sl,24,.65),n.pop();for(let i=0;i<12;i++)n.push(0,e*.81,2.811,0,0,ue*i/12),n.box(0,1.324,0,.079,.228,.058,Gt),n.pop();n.beam([0,e*.81,2.858],[-.57,e*.81+.49,2.86],.101,Gt,0,5),n.beam([0,e*.81,2.873],[.44,e*.81+1.104,2.876],.081,Gt,0,5);for(let i=0;i<3;i++)n.box((i-1)*1.452,e*.48,2.476,.759,2.944,.187,ho);n.pop()}n.push(0,e,0,ne/4),n.cyl(0,.162,0,4.428,.638,Gt,4,0,4.149,1,!0),n.cyl(0,2.99,0,4.208,5.335,ho,4,0,.477,1,!0),n.pop(),n.cyl(0,e+6.012,0,.071,2.3,Lt,7),n.oval(0,e+6.917,0,.337,.345,.333,Lt,8,5,.943)}function Kx(n,e,t){let i=Array.from({length:13},(s,r)=>ft(e+4*r));n.strip(i.map(s=>s.at(-2.661,.34)),i.map(s=>s.at(-10.1,.34)),14192482),n.strip(i.map(s=>s.at(-2.661,.34)),i.map(s=>s.at(-2.661,-4)),8938063,0,i.map(s=>[s.r,0,s.v])),n.strip(i.map(s=>s.at(-2.698,.389)),i.map(s=>s.at(-3.039,.389)),Er);for(let s=0;s<12;s++){let r=i[s],o=i[s+1];if(n.push(r.x,r.y,-r.s,-r.t),n.cyl(-4.12,2.782,0,.105,5.04,ah,8),n.cyl(-4.12,.875,0,.234,1,Gt,8),n.beam([-4.12,4.056,0],[-3.128,5.254,0],.093,ah),n.oval(-4.12,4.21,0,.259,.418,.25,Sl,8,4,.84),s%3===1&&(n.box(-5.38,1.033,-1.76,1.064,1.328,1.431,ji),n.box(-5.38,1.45,-1.76,1.12,.091,1.49,Lt,Qi),n.box(-5.38,2.005,-1.76,.792,.587,.994,16759133)),s===7&&(n.push(-9.87,-1.34,0,.1),$x(n,14.85),n.pop()),s===3||s===10){n.box(-9.51,2.696,0,4.11,7.839,12.88,Er),n.box(-9.51,6.738,0,4.721,.486,13.677,Ki);for(let a=-3;a<=3;a++)n.box(-7.392,3.121,1.734*a,.187,3.889,1.238,ho)}n.pop(),n.quad(r.at(-2.93,5.26),o.at(-2.93,5.26),o.at(-8.92,6.239),r.at(-8.92,6.239),ho,0,[.13,.99,0]),n.beam(r.at(-2.934,5.263),o.at(-2.934,5.263),.136,Er),Jx(n,r.at(-2.93,5.211),o.at(-2.93,5.211),5,.161)}}function jx(n,e,t,i,s,r){n.push(e,t,i,r),n.box(0,.32,0,10.744,3.641,10.744,Gt);for(let a=0;a<s;a++){let l=4.58-a*.432,c=a*4.9+1.621;n.box(0,c+2,0,l*1.589,4.496,l*1.589,Ki);for(let h=0;h<4;h++){n.push(0,c,0,h*ne/2);for(let u=-2;u<=2;u++)n.box(u*l*.281,2.076,l*.803,l*.216,2.243,.152,Sl,10),n.box(u*l*.281,2.076,l*.825,.08,2.3,.123,ji);n.beam([-l,.955,l],[l,.955,l],.112,Ii);for(let u=-3;u<=3;u++)n.beam([l*u/3,.161,l],[l*u/3,1.132,l],.055,ji);n.pop()}n.push(0,c,0,ne/4),n.cyl(0,.067,0,1.46*l,.231,ji,4,0,1.533*l,1,!0),n.lathe(0,0,0,[[3.77,l*1.841],[4.079,l*1.987],[4.384,1.45*l],[5.482,l*.788]],Gt,4,.117,1,!0),n.cyl(0,4,0,l*1.986,.163,Lt,4,.408,1.99*l,1,!0),n.pop();for(let h=0;h<4;h++)n.push(0,c,0,h*ne/2),n.oval(l*1.154,3.288,l*1.146,.347,.493,.347,16734509,8,6,1),n.beam([l*1.195,4,l*1.195],[1.479*l,4.826,1.479*l],.113,Lt,Qi,5,.041),n.pop()}let o=1.62+s*4.9;n.push(0,o,0,ne/4),n.cyl(0,1.514,0,4.984,3.476,Gt,4,0,.189,1,!0),n.cyl(0,4.131,0,.095,2.943,Lt,8,Qi);for(let a=0;a<4;a++)n.oval(0,3.51+a*.443,0,.511-.071*a,.145,.507-.071*a,Lt,10,4,.47);n.pop(),n.pop()}function Qx(n,e){n.push(e.x,e.y,-e.s,-e.t);for(let t of[-1,1]){n.cyl(10.53*t,6,0,.614,18.512,Ii,12,0,.482),n.cyl(10.53*t,1,0,.796,5.448,Gt,10);for(let i of[3.67,12.63,14.21])n.cyl(10.53*t,i,0,.732,.224,Lt,10,.571);n.beam([t*10.53,8.71,0],[t*6.907,11.956,0],.368,Ki);for(let i=0;i<4;i++){let s=(6.7+i*1.41)*t,r=11.2-.54*D(i);n.beam([s,12.31,0],[s,r,0],.036,ji),n.oval(s,r-.35,0,.397,.609,.397,16740401,12,7,1),n.cyl(s,r-1.026,0,.155,.318,Lt,8,.84)}}n.box(0,12.217,0,25.18,.6,.754,Ii),n.box(0,14.769,0,26.728,1.032,1.228,Ii),n.box(0,15.523,0,28.478,.601,1.811,Gt),n.box(0,13.347,.146,1.521,2.639,1.005,Lt,Qi),n.box(0,13.347,.674,1.225,2.312,.135,Gt),n.oval(0,13.35,.845,.431,.429,.123,Lt,11,6,.715),n.pop()}function ev(n,e,t,i){for(let s=0;s<22;s++){let r=t+e(0,Ft),o=Oe(r)+(s%2?1:-1)*e(8,53),a=In(r)+e(5.5,36),l=e(.246,.837),c=l*2.612;n.push(o,a,-r,e(-.735,.59),0,e(-.119,.125)),n.lathe(0,0,0,[[0,l*.691,16756774],[c*.142,l,16768860],[c*.809,l,16739622],[c,l*.687,13908006],[c,0,16675109]],Lt,8,13);for(let h of[.128,.838])n.lathe(0,0,0,[[h*c,l*1.024],[(h+.046)*c,l*1.024]],12207636,8,13);n.oval(0,.173*c,0,l*.419,l*.617,l*.419,16773529,7,4,13),n.pop(),i(o,a+c*.43,-r,l*4.685,16741407,-.647)}}function tv(n,e,t,i,s){let r=new we,o=[[-19,0],[-17.8,2.78],[-15,5.223],[-11,6.392],[-6,7.211],[0,7.51],[6,6.95],[12,5.222],[17,3.06],[20,1.022],[21,0]],a=(f,d,m)=>[d*W(m),d*D(m),f];for(let f=0;f<24;f++){let d=f*ue/24,m=(f+1)*ue/24;for(let x=1;x<o.length;x++){let[g,p]=o[x-1],[M,y]=o[x],v=x===2||x===8;r.quad(a(g,p,d),a(g,p,m),a(M,y,m),a(M,y,d),v?Ki:f%4===0?ho:Er,.086,[W((d+m)*.5),D((d+m)*.5),(p-y)/(M-g)]),f%4===0&&r.beam(a(g,p+.08,d),a(M,y+.08,d),.071,Lt,Qi,5)}}for(let f=0;f<4;f++)r.push(0,0,0,0,0,f*ne*.5),r.quad([0,3.41,13],[0,7.08,19],[0,6.676,22.51],[0,.57,19],Ii,.29,[1,0,0]),r.tri([.027,3.41,13],[.027,7.08,19],[.027,6.673,22.51],Lt,.39,[1,0,0]),r.pop();r.box(0,-9.529,0,3.229,2.058,10.381,Gt),r.box(0,-8.515,0,3.492,.284,10.811,nv),r.box(0,-10.598,0,3.351,.239,10.612,Lt,Qi);for(let f of[-1,1]){for(let d=-2;d<=2;d++)r.box(f*1.643,-9.448,d*1.913,.182,1.202,1.49,Sl,10);for(let d of[-1,1])r.beam([f*1.404,-8.513,d*4.5],[f*4.01,-5.25,d*7],.088,ji)}let l=r.mesh(t);l.layers.set(2),n.add(l);let c=new we;for(let f=0;f<4;f++)c.push(0,0,0,0,0,f*ne/2),c.oval(0,1.93,0,.283,1.884,.216,ji,8,5),c.pop();c.oval(0,0,0,.57,.57,.517,Gt,10,7);let h=c.mesh(t);h.position.set(0,-9.54,5.699),h.layers.set(2),l.add(h);let u=ft(i+21);s.push(f=>{l.position.set(u.x+18*D(f*.174+1.63),43+1.77*W(f*.449),-21),l.rotation.set(.065*D(f*.374),-1.173+.274*W(f*.194),.043*W(f*.629)),h.rotation.z=f*8.795})}var nv=11098930;function*ud(n,e,t,i,s,r,o,a){let l=(e%ni+ni)%ni,c=l/Ft;yield*ad(n,e,c,t,i),yield*Qf(n,e,c,t,s,r,o,a),(c===2||c===3)&&Zx(n,e,l-96,i),c===6&&(Kx(n,e,t),yield,$f(n,e,t,s,r,o)),(c===7||c===26||c===42||c===45)&&tv(s,t,r,e,o),yield;let h=dt(e+24);if(h.desert>.198){for(let u of[-1,1]){for(let f=0;f<4;f++){let d=e+12*f,m=f%2===0;if(!m&&t()<.31)continue;let x=m?t(13,26):t(5,12),g=m?t(32,71):t(16,38),p=Oe(d)+u*(m?t(61,107):t(30,43));Xx(n,t,p,-d,x,x*t(.74,1.07),g*h.desert)}yield}c===10&&qx(n,e+27,t)}if(h.bloom>.45&&(ev(n,t,e,i),(c===29||c===32)&&Qx(n,ft(e+22)),c===28||c===30||c===31||c===33)){let u=ft(e+23);jx(n,u.x+(c%2===0?-21:25),u.y-2.15,-u.s,c===30?5:3,t(-.574,.519))}}var uo=[0,2.85,4.5,6.8,9.8,13.6,17.8,22.9,29,36,44,54,66,80,97,117,141,168,202,246,298,362];function lh(n,e,t,i){let{field:s,gorge:r,snow:o,bloom:a,coast:l,desert:c,grove:h,reef:u,clouds:f}=i,d=n*t,m=D(e*.041+d*.051)+.54*W(e*.098-d*.089)+.27*D(e*.19+d*.133),x=D(e*.015+t*1.91)+.47*W(d*.135+e*.059),g=le(2.8,16,n),p=s+o+a,M=-5.7*l+s*(In(e)-1.12+g*(m*1.79+x*1.08))+r*(-2.45+g*.74*m)+o*(In(e)-1.66+g*(m*2.98+x*1.49))+a*(In(e)-2.17+g*(m*1.92+x*1.764))+h*(In(e)-2.817+g*(m*2.61+x*1.354)+le(14,41,n)*6)+f*(-24+g*m*6)+u*(In(e)-7.146+g*(m*1.86+x*1.487)+le(14,47,n)*(11.73+5.913*x))+c*(In(e)-3.14+g*(m*2.546+x*2.752)-le(39,67,n)*3);if(M+=le(7,38,n)*(s*4+o*8+a*3),M+=le(16+x*6,39+x*5,n)*r*(25+m*3.99+x*8.19),n>37){let y=le(37,123,n),v=D(.016*e+.018*d)+.42*W(.029*d-.061*e)+.227*D(.079*d-.078*e);M+=y*(18.7+13.6*v+4.1*m)*(1+r*.63+o*1.02-c*.706),M+=y*(l*6.6*x+s*5.2)}return i.gorge>0?qf(M,e,n,t,i.p):M}function iv(n,e,t,i,s,r){let o=D(n*.121+s*e*.37)+D(n*.038-e*.172)*.78+.4*D(n*.213+e*.13),a=Ue(3641168,9616453,Hn(.51+o*.27)),l=Ue(16033069,16768088,Hn(.48+o*.222));i.field>.02&&(a=Ue(a,l,i.field*le(-.36,.31,o))),i.gorge>.01&&(a=Ue(a,Ue(2517085,7647068,Hn(o*.32+.55)),i.gorge)),i.bloom>.01&&(a=Ue(a,Ue(6722657,14194803,Hn(.44+.4*o)),i.bloom));let c=Ue(5337976,9151893,Hn(.32+.31*o));i.coast>.1&&(c=Ue(c,5806985,i.coast),a=Ue(a,3503724,i.coast*.75)),a=Ue(a,c,le(24,42,t));let h=Ue(10732510,14608107,Hn(.66+.235*o));return a=Ue(a,h,Xe(le(.22,.76,i.snow+.096*o),le(53,68,t))),i.desert>.01&&(a=Ue(a,Ue(13128754,16759656,Hn(.53+.297*o)),i.desert)),i.reef>.01&&(a=Ue(a,Ue(1198439,7394238,Hn(.36+.36*o)),i.reef)),i.grove>.01&&(a=Ue(a,Ue(1657700,5285766,Hn(.41+.392*o)),i.grove)),xt(a,r(.954,1.041))}function*sv(n,e,t,i,s,r,o,a,l,c){let h=[];for(let d=-1;d<=17;d++){let m=t+d*3,x=dt(m),g=Oe(m),p=Je(m*7+i*499);h[d]=uo.map((M,y)=>{let v=M>5?p(-.21,.21)*it(3,M-uo[y-1]):0,A=m+(M>5?p(-.65,.65):0),b=[Oe(A)+(M+v)*i,lh(M+v,A,i,dt(A)),-A];return b.color=iv(A,M,b[1],x,i,p),b})}for(let d=0;d<=16;d++)for(let m=1;m<uo.length-1;m++){let x=h[d][m],g=h[d][m-1],p=h[d][m+1],M=h[d-1][m],y=h[d+1][m],v=(g[1]-p[1])/(g[0]-p[0]),A=(M[1]-y[1]-v*(M[0]-y[0]))/(M[2]-y[2]),b=1/Mn(1+v*v+A*A);x.n=[-v*b,b,-A*b]}yield;for(let d=1;d<uo.length;d++)for(let m=0;m<16;m++){let T=function(Z,H,ee){let re=i===1?Xi(Z,H,ee):Xi(Z,ee,H),ce=n.v.length/10,be=s(.978,1.026),Ce=.54+.36*le(13,83,g);for(let X of[Z,H,ee]){let Q=X.n||re,ie=xt(X.color,be);re[1]<.66&&(ie=Ue(ie,re[1]<.4?4678001:7440777,le(.66,.25,re[1])*.68)),n.vertex(...X,bt(re[0],Q[0],Ce),bt(re[1],Q[1],Ce),bt(re[2],Q[2],Ce),ie,6.65)}n.ix.push(ce,ce+1,ce+2)},R=function(Z,H){let ee=1-Xe(Z,H),re=it(Z,H),ce=Ct(Z-H),be=Z>H?y:A;return[0,1,2].map(Ce=>M[Ce]*ee+v[Ce]*re+be[Ce]*ce)};m%8===0&&(yield);let x=t+m*3,g=uo[d],p=dt(x+1.5),[M,y,v,A]=[h[m][d-1],h[m][d],h[m+1][d],h[m+1][d-1]],b=(M[1]+y[1]+v[1]+A[1])*.25;if(Xe(M[1],y[1],v[1],A[1])<-.1||(T(M,y,v),T(M,v,A),d<3||g>130||b<.55))continue;let[S,_,C]=R(s(.15,.85),s(.1,.9)),N=g<13,L=g>44,z=p.snow+p.gorge,B=s(),V=.5+.28*D(S*.108+x*.141)+.25*W(x*.083-S*.33);if(!(i===-1&&dt(x).p>329&&dt(x).p<398&&g<16)&&!(p.reef>.289||p.clouds>.412)&&!hd(g<10?e:n,s,p,g,S,_,C,V,l)){if(g>7.5&&(!L||g<117)&&B<(.046+(z*.295+p.coast*.368+p.bloom*.257+p.field*.118)*V)*(N?.35:1)&&_>.53){let Z=s(N?2.1:3.66,N?4.3:L?12.9:9.68),H=z>.39?p.snow>.27&&s()>.85?4:1:p.bloom>.37?3:p.field>.42&&s()>.491?2:0;if(g>53)for(let ee=0;ee<4;ee++){let[re,ce,be]=R(s(.1,.88),s(.1,.93)),Ce=Z*s(.52,1.08);n.lathe(re,ce-1.5,be,[[0,Ce*.27,1328198],[Ce*.47,Ce*.21,2120023],[Ce+1,.032,p.snow>.5?15398911:5347674]],3570788,5,0,1,!0)}else{let ee=(S-Oe(-C))/dn(-C),re=i>0&&ee<14.621?it(Z,Xe(2.624,3.1+(ee-8.3)*1.13)):Z;ci(e,s,S,_-.347,C,re,H,p.snow)}}else g>4&&g<28&&s()<.148&&_>.33&&Ci(e,s,S,_,C,s(.37,1.18),p.snow>.49?15662079:p.bloom>.4?15565969:p.field>.3?9874481:4554056);if(g<15&&p.field+p.snow+p.bloom>.42){let Z=p.snow>.57?11587544:p.field>.4?9546033:10576997,H=p.snow>.7?1:Pn(s(1,7));for(let ee=0;ee<H;ee++){let[re,ce,be]=R(s(.068,.94),s(.057,.95)),Ce=s(.15,.59),X=s(.038,.089);for(let Q=-2;Q<=2;Q++){let ie=re+Q*.102,se=be+s(-.16,.16),xe=ce+Ce*s(.612,1.214);if(e.tri([ie-.084,ce-.166,se],[ie+.084,ce-.166,se],[ie+Q*.123,xe,se],xt(Z,s(.686,1.14)),.19,[0,1,0]),p.snow<.46&&s()>.62){ie+=Q*.123;let Ne=p.bloom>.35?16768449:s()>.45?16776667:16140325;e.quad([ie-X,xe,se],[ie,xe-X,se],[ie+X,xe,se],[ie,xe+X*1.24,se],Ne,.44,[0,.73,.69])}}}}}}let u=t+22,f=dt(u);if(f.field+f.snow>.77){let d=Pn(u/Ft),m=Math.abs(d)%4;if(f.field>.65&&((m===0||m===2)&&i===-1||m===3&&i===1)){let x=Oe(u)+i*19.55,g=lh(19.55,u,i,f),p=s(11.2,15.43),M=-i*.61,y=zf(n,s,x,g-.32,-u,p,M).mesh(o);y.position.set(x+D(M)*.329*p,g-.32+p*.801,t-u+W(M)*.329*p),y.rotation.order="YXZ",y.rotation.y=M,r.add(y),a.push(v=>y.rotation.z=v*.459+d*1.74)}else if(m!==(i===1?2:1))for(let x=0;x<4;x++){let g=u+x*8-9,p=s(20,37),M=Oe(g)+i*p;ao(n,s,M,lh(p,g,i,f)-.47,-g,s(4.2,6.6),-i*s(.29,.94),f.snow)}}f.gorge>.61&&Math.abs(t/Ft)%2===(i>0?1:0)&&(yield*Yf(n,t,i,c))}function*rv(n,e,t,i,s,r){let o=(l,c,...h)=>Hf(c,t,i,s,r,...h);t>=0&&t<=144&&Vf(n,t,i,s,r);let a=t/Ft;if(a>=-1&&a<=3)a===-1&&Sn(n,e,-29,-1,11,8,7,"trees"),a===0&&(o(n,e,-21.6,-19,5.72,-.88),o(n,e,15.66,-22.8,4.19,.68,12792616),Sn(n,e,28,-32,11.6,10.19,6.32,"trees"),Sn(n,e,-57,-31,16.74,14.2,10.3,"town")),a===1&&(Sn(n,e,-31.5,-54,15.7,11.87,8.43,"light"),Sn(n,e,52,-69,11.64,12.71,10.4,"town"),o(n,e,-5.77,-73,6.28,.97,12925227),Sn(n,e,7.44,-94,9.88,8.4,5.5,"trees")),a===2&&(Sn(n,e,-27,-128,20.72,18.4,12.37,"town"),o(n,e,26.78,-111,7.88,-.86),Sn(n,e,79.68,-127,16.736,16.33,10.13,"town")),a===3&&(Sn(n,e,15.23,-159,10.23,11.71,6.92,"trees"),o(n,e,49.14,-181,5.7,.92),Sn(n,e,78.1,-172,18.41,14.5,11.381,"town"));else if(dt(t+24).coast>.812){let l=t+24,c=a%2?1:-1;Sn(n,e,Oe(l)+c*e(29,40),-l,e(10,16),e(11,17),e(5,12),a%5===0?"light":a%3?"town":"trees"),yield,o(n,e,Oe(l)-c*e(15,26),-l,e(4,8),c*.794),e()>.437&&Sn(n,e,Oe(l)-c*e(48,63),-l-14,e(8,14),e(9,14),e(4,14),"town")}}function*fd(n,e,t,i){let s=n*Ft,r=new an,o=Je(18431+n*1627),a=new we,l=new we,c=[],h=[],u=new _l(s),f=(y,v,A,b,T,R)=>h.push(y,v,A+s,b,(T>>16)/255,(T>>8&255)/255,(T&255)/255,R);for(let y of[a,l])y.push(0,0,s);yield*rv(a,o,s,r,e,c),yield;for(let y of[-1,1])yield*sv(a,l,s,y,o,r,e,c,f,u);if(yield*ud(a,s,Je(772+n*1701),f,r,e,c,u),u.attach(r,i),h.length){let y=new St,v=new Jn(new Float32Array(h),8);y.setAttribute("position",new vn(v,3,0)),y.setAttribute("radius",new vn(v,1,3)),y.setAttribute("hue",new vn(v,4,4));let A=new sn(y,t);A.layers.set(3),r.add(A)}yield;let d=a.mesh(e),m=dt(s+24),x=m.grove+m.reef+m.clouds<.299;r.add(d),yield;let g=l.v.length?l.mesh(e):null;g&&(g.layers.set(4),r.add(g));let p=yield*Wf(s,e);r.add(p),yield;function M(y,v,A,b,T){let R=new we;kf(R,0,0,0,b,T,o(0,ue));let S=R.mesh(e);S.position.set(y,v,s-A),S.layers.set(2),c.push(_=>{S.position.x=y+D(_*.19+v)*1.7,S.position.y=v+D(_*.294+y)*1.38,S.rotation.z=D(_*.365+A)*.024,S.rotation.y=_*.047}),r.add(S)}if(n===1)M(12,33.7,90,7.24,0);else if(n===2)M(-9,44,134,4.77,1);else if(n===3)M(74,47.18,184,7.78,1);else if(n===4)M(89,56,236,5.92,3);else if(n>5&&dt(s+24).field+dt(s+24).coast>.5&&o()>.505){let y=s+o(8,40),v=o()>.5?1:-1;M(Oe(y)+v*o(23,54),o(35,57),y,o(4.88,9.02),Pn(o(0,4)))}return{group:r,start:s,animate(y,v,A){r.position.z=v-s;let b=s-A;d.visible=b>-118;let T=b<(m.desert>.3?203:137)&&b>-106;d.layers.set(x?T?0:2:T?4:5),g&&(g.visible=s-A<160&&s-A>-87),p.visible=b<286&&b>-85,p.layers.set(T?0:2);for(let R of c)R(y)},dispose(){r.removeFromParent(),r.traverse(y=>{y.isSprite?(y.material.map?.dispose(),y.material.dispose()):y.geometry?.dispose()})}}}function dd(n,e){let t=new Map,i=Xf(e.uniforms),s=new Ze({uniforms:e.uniforms,transparent:!0,depthWrite:!1,blending:Yt,vertexShader:`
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
      }`}),r;return function(a,l,c){let h=Pn(a/Ft);for(let[f,d]of t)(f<h-2||f>h+7)&&(d.dispose(),t.delete(f));for(let f=h-2;f<=h+7;f++){let d=t.get(f);if(!d){let m=r?.id===f?r:{build:fd(f,e,s,i)};for(;!m.result;){let x=m.build.next();x.done&&(m.result=x.value)}d=m.result,r?.id===f&&(r=null),t.set(f,d),n.add(d.group)}d.animate(c,l,a)}let u=h+8;if(r?.id!==u&&(r={id:u,build:fd(u,e,s,i)}),!r.result){let f=performance.now()+1.18;do{let d=r.build.next();d.done&&(r.result=d.value)}while(!r.result&&performance.now()<f)}}}var ov=`
  varying vec3 N;
  varying vec3 V;
  void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*viewMatrix*p;
    N=mat3(modelMatrix)*normal;
    V=cameraPosition-p.xyz;
  }
`,av=`
  varying vec3 N;
  varying vec3 V;
  uniform float opacity;
  uniform float dusk;
  uniform float wet;
  uniform float night;
  void main(){
    vec3 n=normalize(N);
    float rim=max(0.,dot(n,normalize(V)));
    float light=clamp(.56+.52*dot(n,normalize(vec3(.49,1.,.38))),0.,1.);
    vec3 cloud=mix(vec3(.699,.809,.91),vec3(1.,.986,.872),light);
    cloud=mix(cloud,cloud*vec3(1.,.778,.775),dusk);
    cloud*=mix(vec3(1.),vec3(.41,.518,.716),night);
    vec3 v=normalize(V);
    float glint=pow(max(0.,dot(reflect(-v,n),normalize(vec3(.52,.812,.18)))),23.);
    vec3 bubble=mix(vec3(.331,.872,.987),vec3(1.),glint);
    float film=.094+.687*pow(max(0.,1.-rim),2.41)+.85*glint;
    gl_FragColor=vec4(mix(cloud,bubble,wet),opacity*mix(smoothstep(.04,.84,rim),film,wet));
  }`;function pd(n){let e=[],t=Je(57051);for(let i=0;i<13;i++){let s=new we;s.oval(0,0,0,1,.97,.98,16777215,12,8);for(let a=0;a<4;a++){let l=a*ue/4+i,c=t(.42,.86);s.oval(.71*W(l),t(-.424,.552),.79*D(l),c,c*.98,c,16777215,8,6)}let r=new Ze({vertexShader:ov,fragmentShader:av,transparent:!0,depthWrite:!1,uniforms:{opacity:{value:0},wet:{value:0},dusk:{value:0},night:{value:0}}}),o=s.mesh(r);o.layers.set(3),n.add(o),e.push(o)}return function(s,r,o,a,l,c){for(let h=0;h<e.length;h++){let u=(r*.409+(h+.167*D(h*41.36))/e.length)%1,f=e[h],d=ft(Dn(s,-2.15-u*22.4)),m=h*1.841,x=u*(1.02*D(m)+.765*D(8.52*u-1.315*r)),g=-u*(2.31+6.59*u)+x;f.position.set(...d.at(g,4.847+u*(10.76+1.24*W(m))+D(5.56*u)*.62,0)),f.position.z+=o;let p=(.436+1.84*Mn(u))*(.858+.216*D(h*9.452))*le(.003,.031,u);p*=1-.59*c,f.material.uniforms.wet.value=c,f.scale.set(p*(1.21-.198*c),p*.931,p),f.rotation.y=r*.88+m,f.visible=p>.028,f.material.uniforms.opacity.value=.929*(1-le(.104,1,u)),f.material.uniforms.dusk.value=a,f.material.uniforms.night.value=l}}}function lv(n){let e=new we;e.oval(0,0,0,.101,.083,.399,16776686,8,5,.41,.53),e.oval(0,.056,-.33,.088,.088,.112,16776945,7,4),e.tri([-.059,.071,-.4],[0,.05,-.588],[.059,.06,-.4],16754739);for(let t of[-1,1]){e.tri([0,0,.148],[t*.188,.056,.5],[0,.025,.442],16777208,.51,[0,1,0]);let i=[[0,0,-.19,.136],[.346,.128,-.148,.154],[.69,.156,-.062,.19],[.938,.063,.062,.261],[1.223,-.062,.384,.384]];for(let s=1;s<i.length;s++){let[r,o,a,l]=i[s-1],[c,h,u,f]=i[s];e.quad([t*r,o,a],[t*r,o,l],[t*c,h,f],[t*c,h,u],s<4?16776949:2372946,.252,[0,1,0])}}for(let t=9;t<e.v.length;t+=10)e.v[t]+=7;return e.mesh(n)}function md(n,e){let t=lv(e),i=[],s=Je(5553);for(let r=0;r<6;r++){let o=t.clone();o.scale.setScalar(s(.787,1.29)),o.layers.set(3),i.push(o),n.add(o)}return(r,o,a,l)=>{let c=dt(r),h=o*.206-.71;for(let u=0;u<i.length;u++){let f=i[u],d=u*.142;if(f.visible=l<.94,!f.visible)continue;f.scale.setScalar((1-l)*(.886+.176*D(u*57.3)));let m=r+45+19.5*D(o*.132+d)+D(u*41.1)*6.65,x=Oe(m)+W(h+d+ne*.5)*31.22;f.position.set(x,24+3.66*D(o*.647+2.35*u)+c.gorge*9+c.snow*7,a-m),f.rotation.set(.154*W(o*.647+2.35*u),.61*W(h+d),.247*D(h+d)-.104*D(u+o*1.01),"YXZ")}}}function gd(n){let e=Je(93232),t=[];for(let o=0;o<620;o++)t.push(e(-26,26),e(0,28),e(-52,11),e(.1,1));let i=new St;i.setAttribute("seed",new Et(t,4));let s=new Ze({uniforms:{clock:{value:0},origin:{value:new F},rate:{value:0},wind:{value:0},size:{value:0},grove:{value:0}},vertexShader:`
      attribute vec4 seed;
      uniform float clock;
      uniform float rate;
      uniform float wind;
      uniform float grove;
      uniform vec3 origin;
      uniform float size;
      varying float visibility;
      varying vec3 c;
      void main(){
        vec3 box=vec3(52.,28.,63.);
        vec3 v=seed.xyz+vec3(cos(seed.y+clock)*1.29+clock*1.37,-clock*(1.56+seed.w),sin(seed.x+clock)*.65);
        if(grove>.01){
          v=seed.xyz+vec3(1.39*cos(clock*.855+seed.z),1.69*sin(clock*.52+seed.x),1.37*cos(clock*.51+seed.y));
        }
        vec3 h=mod(v-vec3(origin.x,0.,origin.z),box);
        vec3 pos=h+vec3(-26.,3.,-51.)+vec3(origin.x,0.,origin.y);
        vec4 p=viewMatrix*vec4(pos,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=min(7.,size*seed.w/max(.26,-p.z))*(1.+wind);
        visibility=smoothstep(4.,11.,-p.z)*(1.-smoothstep(33.,53.,-p.z))*rate;
        c=mix(vec3(1.),mix(vec3(1.,.59,.58),vec3(1.,.896,.738),seed.w),wind);
        if(grove>.01){
          visibility*=(.525+.475*sin(clock*2.15+seed.y*2.89));
          c=mix(vec3(.331,1.,.74),vec3(1.,.879,.321),seed.w);
          gl_PointSize*=4.2;
        }
      }`,fragmentShader:`
      uniform float grove;
      varying float visibility;
      varying vec3 c;
      void main(){
        float d=length(gl_PointCoord-.5);
        float a=grove>.01?(1.-smoothstep(.03,.119,d))+.555*pow(max(0.,1.-d*2.),2.):(1.-smoothstep(.27,.5,d));
        gl_FragColor=vec4(c,a*visibility);
      }`,transparent:!0,depthWrite:!1});i.setAttribute("position",new Et(new Float32Array(t.length*.75),3));let r=new sn(i,s);return r.frustumCulled=!1,r.layers.set(3),n.add(r),(o,a,l,c)=>{let h=dt(o);if(r.visible=h.bloom+h.snow+h.grove>.008,!r.visible)return;let u=s.uniforms;u.clock.value=a,u.origin.value.set(Oe(o),l-o,-o),u.size.value=c*.078,u.grove.value=h.grove>.5?le(.5,.91,h.grove):0,u.rate.value=h.bloom*.847+le(.5,.87,h.snow)+u.grove.value,u.wind.value=h.bloom}}function xd(n){let e,t,i,s=!1,r,o=-1,a=-80,l=0,c=-1,h=n.querySelector("span"),u=[];function f(){e=new AudioContext({latencyHint:"playback"}),t=e.createGain(),t.gain.value=0,t.connect(e.destination),i=e.createBiquadFilter(),i.type="lowpass",i.frequency.value=14500,i.Q.value=.17,i.connect(t);let y=e.sampleRate;function v(R,S){let _=e.createBuffer(1,Math.ceil(y*R),y),C=_.getChannelData(0);return S(C),_}function A(R,S,_,C="lowpass",N=.71,L=0){let z=e.createBufferSource(),B=e.createBiquadFilter(),V=e.createStereoPanner(),Z=e.createGain();return z.buffer=R,z.loop=!0,B.type=C,B.frequency.value=S,B.Q.value=N,Z.gain.value=_,V.pan.value=L,z.connect(B).connect(V).connect(Z).connect(i),z.start(),{gain:Z.gain,frequency:B.frequency}}function b(R,S,_){let C=e.createOscillator(),N=e.createGain();N.gain.value=S,C.frequency.value=_,C.connect(N).connect(R),C.start()}for(let R of[-1,1]){let S=v(6.43+R*.4,z=>{for(let B=0;B<z.length;B++)z[B]=Math.random()*2-1}),_=A(S,474,.18,"lowpass",.55,R*.87);b(_.frequency,182,.093+R*.02),b(_.gain,.052,.125-R*.01);let C=A(S,119,.72,"lowpass",1.26,R*.37);b(C.frequency,12,.85);let N=A(S,1780,.035,"bandpass",.62,R*.61);b(N.gain,.014,1.7),b(N.frequency,370,.086),u.push({breeze:_,hiss:N,side:R,previous:0});let L=A(S,349,.081,"bandpass",2.43,R*.22);b(L.frequency,59,.117)}let T=v(8*.96,R=>{for(let S=0;S<8;S++)for(let[_,C]of[[0,1],[.123,.83],[.438,.65],[.56,.53],[.68,.31],[.789,.24]]){let N=Math.floor((.96*S+_)*y),L=C*(.67+.25*Math.random());for(let z=0;z<y*.284;z++){let B=z/y,V=2*Math.PI*B,Z=.181*Math.sin(V*(113+97*Math.exp(-B*67)))+.083*Math.sin(167*V+.2),H=.061*Math.sin(V*497)+.042*Math.sin(V*813)+.017*Math.sin(V*1573);R[(N+z)%R.length]+=L*Math.min(1,z/45)*((Z+.13*(Math.random()-.5))*Math.exp(-B*22)+H*Math.exp(-B*38))}}});A(T,2210,.99,"lowpass",.78,.087)}function d(){let y=e.currentTime+.047;for(let[v,A]of[[371,.018],[493.88,.022],[555,.012],[742,.006],[987.76,.004]])for(let b=0;b<2;b++){let T=y+b*.334,R=e.createOscillator(),S=e.createGain(),_=A*(b?.19:1);R.frequency.setValueAtTime(v*.958,T),R.frequency.linearRampToValueAtTime(v,T+.246),R.frequency.linearRampToValueAtTime(v*1.003,T+1.14),R.frequency.linearRampToValueAtTime(v*.943,T+2.35),S.gain.setValueAtTime(0,T),S.gain.linearRampToValueAtTime(_,T+.29),S.gain.linearRampToValueAtTime(_*.84,T+1.14),S.gain.exponentialRampToValueAtTime(1e-5,T+(b?3.63:2.07)),R.connect(S).connect(i),R.start(T),R.stop(T+3.68)}}function m(){clearTimeout(r),e&&(s&&!document.hidden?(e.resume().catch(()=>{s=!1,m()}),t.gain.setTargetAtTime(.764,e.currentTime,.11)):document.hidden?e.suspend():(t.gain.setTargetAtTime(0,e.currentTime,.019),r=setTimeout(()=>e.suspend(),151)),n.setAttribute("aria-pressed",String(s)),h.textContent=s?"Sound on":"Sound off")}n.hidden=!1,n.addEventListener("click",()=>{e||f(),s=!s,m()}),document.addEventListener("visibilitychange",m);function x(y){if(!(!s||!e)){for(let v of[0,1]){let A=e.currentTime+.162+v*.482;for(let[b,T]of[[987.77,.031],[1480,.012],[2029,.006],[2694,.004]]){let R=e.createOscillator(),S=e.createGain();R.frequency.value=b,S.gain.setValueAtTime(1e-5,A),S.gain.linearRampToValueAtTime(T,A+.009),S.gain.exponentialRampToValueAtTime(1e-5,A+1.84),R.connect(S).connect(i),R.start(A),R.stop(A+1.86)}}y&&d()}}function g(y,v,A,b,T,R,S=1,_=i){let C=e.currentTime+y+.012,N=e.createOscillator(),L=e.createGain(),z=e.createStereoPanner();z.pan.value=R,N.frequency.setValueAtTime(v,C),N.frequency.exponentialRampToValueAtTime(v*S,C+b+T*.253),N.frequency.exponentialRampToValueAtTime(v*S*.974,C+b+T),L.gain.setValueAtTime(1e-5,C),L.gain.exponentialRampToValueAtTime(A,C+b),L.gain.exponentialRampToValueAtTime(1e-5,C+b+T),N.connect(L).connect(z).connect(_),N.start(C),N.stop(C+b+T+.021)}function p(y,v,A,b){for(let[T,R]of[[1,1],[2.012,.332],[3.99,.139],[5.11,.053]])g(y,v*T,A*R,.012,4.12/T,b),g(y+.371,v*T,A*R*.237,.049,4.088/T,-b)}function M(y,v,A){if(!(!e||!s||document.hidden)){for(let b of u){let T=le(36,1,nh(v+1.7,b.side));if(T===b.previous||T>0&&Math.abs(T-b.previous)<.018)continue;b.previous=T;let R=e.currentTime;b.breeze.gain.setTargetAtTime(.18+.139*T,R,.126),b.breeze.frequency.setTargetAtTime(474+787*T,R,.123),b.hiss.gain.setTargetAtTime(.035+.053*T,R,.145),b.hiss.frequency.setTargetAtTime(1780+773*T,R,.134)}if(Math.abs(A-c)>.002&&(i.frequency.setTargetAtTime(14500*Math.pow(.037,A),e.currentTime,.153),c=A),o>=0&&v>=o){for(let b of[144,1001,1777])if(o<b&&v>=b)for(let T=0;T<2;T++){let R=T?277.18:184.997;for(let S of[1,2,3])g(T*1.943,R*S,.041/(S*S),.548,4.7,T?.56:-.433,T?.783:1.501,t),g(T*1.943+.621,R*S,.012/(S*S),.878,5.43,T?-.74:.615,T?.778:1.486,t)}for(let[b,T]of[[311,369.99],[324,493.88],[355,554.365],[1998,369.99],[2072,554.36],[2119,277.18],[2125,369.99],[2131,493.88]])o<b&&v>=b&&p(0,T,.042,-.497)}if(o=v,A>.288&&y-a>.287){let b=480+Math.random()*670;g(.01,b,.011,.016,.28,Math.random()*1.6-.8,1.7,t),a=y+Math.random()*.422}else if((v>686&&v<1150||v>1382&&v<1652||v>2013&&v<2260)&&y-a>2.636){let b=[2,5,9,7,2,0,-3,2,7,5][l%10],T=440*Math.pow(2,b/12);v<897&&(T*=1.5),p(0,T,.016,Math.sin(l*1.98)*.79),l%3===1&&p(.557,T*1.497,.009,-.56),l++,a=y}}}return{dispatch:x,scenery:M}}function vd(n,e){let t=Je(22118),i=[],s=[];for(let l=0;l<102;l++){let c=l<32,h=c?l*ne/16:t(0,ue),u=c?0:t(-.97,.97),f=(c?1.163:t(.432,1.074))*Mn(1-u*u),d=[W(h)*f,D(h)*f,u],m=t(.79,1.084),x=t(0,ue);for(let g=0;g<13;g++)i.push(...d),s.push(g/12,m,x,c?1:0)}for(let l=0;l<71;l++)i.push(t(-.16,.16),0,t(-.16,.16)),s.push(l/71,1,0,2);let r=new St;r.setAttribute("position",new Et(i,3)),r.setAttribute("seed",new Et(s,4));let o=[[1,.285,.217],[.322,.92,1],[1,.721,.196],[.884,.393,1],[.997,.34,.59]],a=[];for(let l=0;l<5;l++){let c=new Ze({uniforms:{age:{value:0},res:e.uniforms.res,base:{value:new F(...o[l])}},depthWrite:!1,transparent:!0,blending:Yt,vertexShader:`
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
        }`}),h=new sn(r,c);h.layers.set(3),h.frustumCulled=!1,n.add(h),a.push(h)}return(l,c)=>{let h=dt(l),u=h.p-48,f=Pn((u-1345)/14);for(let d=0;d<5;d++){let m=f+1-d,x=1345+14*m,g=m%2?1:-1,p=a[(m+505)%5],M=(u-x)/11.614;if(p.visible=m>=0&&m<17&&M>=-1.1&&M<2.531,!p.visible)continue;let y=x+h.cycle*ni,v=rl((Oe(y+12)-Oe(y))/12)-.265,A=82.61+11.48*D(m*31.4174),b=Oe(y)+g*(15+10.772*W(m*1.138));p.position.set(b+A*D(v),32.82+4.821*D(m*2.66),c-y-A*W(v)),p.rotation.y=-v,p.material.uniforms.age.value=M}}}var ch=16773058,_d=10682357,bl=1055046,yd=1595534,cv=1410216,fo=16757811;function hv(n){let e=new we,t=Je(5590),i=[[-23,.034,.03,.13],[-22.45,2.18,1.556,.164],[-21.15,3.36,2.995,.14],[-18,4.728,4.881,.25],[-14,5.55,5.83,.37],[-9,5.943,6.218,.453],[-4,5.818,5.971,.53],[1,5.34,5.41,.581],[6,4.453,4.522,.57],[10,3.42,3.55,.423],[14,2.36,2.61,.213],[18,1.561,1.749,-.098],[21,.933,1.269,-.357],[23,.674,.742,-.338],[24.8,.271,.301,-.164],[25,.055,.015,-.138]];function s(a){let l=0;for(;l<i.length-2&&i[l+1][0]<a;)l++;let[c,h,u,f]=i[l],[d,m,x,g]=i[l+1],p=(a-c)/(d-c);return[bt(h,m,p),bt(u,x,p),bt(f,g,p),(x-u)/(d-c)]}let r=(a,l,c=0)=>{let[h,u,f]=s(a);return[a,f+(u+c)*D(l),(h+c)*W(l)]};for(let a=0;a<i.length-1;a++){let l=i[a][0],c=i[a+1][0];for(let h=0;h<48;h++){let u=h*ue/48,f=(h+1)*ue/48,d=e.v.length/10;for(let[m,x]of[[l,u],[c,u],[c,f],[l,f]]){let g=D(x),p=g+.36*le(-22,-8,m)+.266*le(-9,16,m),M=p<-.034?Ue(ch,7978456,le(-.66,-.046,p)*.624):p<.049?bl:Ue(cv,bl,le(-.39,.847,g)),y=.5*(s(Xe(-23,m-.02))[3]+s(it(25,m+.02))[3]);e.vertex(...r(m,x),-y,D(x),W(x),M,.22)}e.ix.push(d,d+1,d+2,d,d+2,d+3)}}for(let a of[-1,1]){let l=d=>a>0?d:ne-d,c=(d,m=0)=>r(d,l(-.34*le(-22,-8,d)-.271*le(-9,16,d)+m),.071);for(let d=0;d<42;d++){let m=d-22.98,x=m+1;e.beam(c(m),c(x),d<14?.099:.064,d<14?bl:fo,d<14?.3:.87,5),d>14&&d<40&&e.beam(c(m,.118),c(x,.118),.042,_d,.77,5)}for(let d=0;d<8;d++){let m=-1.473+d*.132;for(let x=0;x<26;x++){let g=-21.998+x,p=M=>r(M,l(m-.054*le(-16,2,M)),.049);e.beam(p(g),p(g+1),.042,5868460,.337,4)}}let h=r(-12.584,l(-.126),.143);e.oval(...h,.873,.764,.231,fo,16,7,.82),h[2]+=.119*a,e.oval(...h,.703,.624,.278,bl,16,7,.28),e.oval(h[0]-.219,h[1]+.263,h[2]+.251*a,.193,.185,.088,ch,8,5,1);let u=(d,m,x,g)=>{let p=r(d,l(m),.144);e.push(...p,a>0?0:ne,-m*.61);for(let M=0;M<4;M++)e.push(0,0,0,0,0,ne*M/2),e.quad([0,0,0],[x*.28,x*.279,0],[0,x*(M%2?.851:1.247),0],[-x*.28,x*.279,0],g,.957,[0,0,1]),e.pop();e.pop()};for(let d=0;d<124;d++){let m=t(-21,17);u(m,t(-.011,1.33),t(.048,.21),d%3===0?fo:_d)}let f;for(let[d,m,x]of[[-7,.277,.324],[-4.66,.471,.619],[-2,.18,.362],[2,.274,.525],[4,.536,.396],[6.8,.32,.516],[9.8,.427,.313]]){let g=r(d,l(m),.186);f&&e.beam(f,g,.039,16764256,.919,5),u(d,m,x,16766571),f=g}for(let d=0;d<2;d++){let m=d===0?[[3.8,-1.36,-6.7,2.84],[6.3,-2.02,-6.26,2.644],[8.65,-2.71,-4.527,2.339],[11.85,-3.49,-1.095,1.865],[13.77,-3.613,1.21,1.133],[14.49,-3.478,3.44,.063]]:[[0,-.364,23.471,1.521],[2,-.191,24.142,2.031],[4.58,.11,24.527,2.143],[7.38,.717,25.17,1.676],[9.59,1.741,26.181,1.224],[11.18,2.536,28.311,.046]],x=(g,p,M)=>{let[y,v,A,b]=m[g];return[A+p*b,v+M*.211*b*Mn(1-p*p),a*y]};for(let g=1;g<m.length;g++)for(let p of[-1,1])for(let M=0;M<6;M++){let y=(M-3)/3,v=(M-2)/3,A=g===m.length-1||M===0?fo:p===-1?ch:yd;e.quad(x(g-1,y,p),x(g-1,v,p),x(g,v,p),x(g,y,p),A,.346,[.43*y,p,.122*a])}}}for(let a of[-1,1])e.tri([7.09,4.27,.05],[14.61,2.149,.08],[12.39,7.09,.048],yd,.16,[0,.1,a]),e.beam([7.09,4.27,.05],[12.39,7.09,.048],.094,fo,.67,6);for(let a=9;a<e.v.length;a+=10)e.v[a]+=30;let o=e.mesh(n);return o.layers.set(2),o.frustumCulled=!1,o}function Md(n,e){let t=hv(e),i=t.clone();n.add(t,i);let s=Je(65),r=[];for(let l=0;l<216;l++)r.push(s(),s(-1,1),s(),s(-1,1));let o=new St;o.setAttribute("position",new Et(new Float32Array(r.length*.75),3)),o.setAttribute("seed",new Et(r,4));let a=new sn(o,new Ze({transparent:!0,depthWrite:!1,blending:Yt,uniforms:e.uniforms,vertexShader:`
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
      }`}));return a.frustumCulled=!1,a.layers.set(3),t.add(a),(l,c,h)=>{let{cycle:u,p:f}=dt(l),d=f-48,m,x,g,p,M;if(d<246)m=127,x=251,g=1.814,p=46.76,M=1.16;else if(d>811&&d<1076)m=960,x=1047,g=1.246,p=37,M=.931;else if(d>1597&&d<1891)m=1756,x=1847,g=1.28,p=34.6,M=.867;else{t.visible=i.visible=!1;return}let y=d-m,v=u*ni,b=(m===127?-22:m===960?-24:7)+Oe(m+v)-Oe(m)-y*g,T=le(-118,-66,y)*(1-le(71,103,y));t.visible=i.visible=T>.001;for(let R=0;R<2;R++){let S=R?i:t,_=c*.826+R*2.4,C=p+D(y*.046)*2.81+6.716*R+.906*D(_);S.scale.setScalar(M*(R?.513:1)*T),S.position.set(b+R*27.1,C,h-(x+y*.445+v)+R*8.46),S.rotation.set(.161*D(_)+.373,-.272+.129*D(_*.62),-.155*W(y*.046)+.086*W(_),"YXZ")}}}function Sd(n,e,t,i,s,r){let l=new we,c=new we;l.box(0,0,0,.661,.418,.051,16769442,.69),l.tri([-.326,-.196,.027],[0,.084,.027],[.326,-.196,.027],16774615,.79,[0,0,1]),l.tri([-.326,.194,.035],[.326,.194,.035],[0,-.088,.035],11949855,.45,[0,0,1]),l.tri([-.326,.202,.04],[.326,.202,.04],[0,-.042,.04],16775650,.87,[0,0,1]),l.oval(0,-.011,.068,.074,.074,.029,14825511,10,6,.54),l.oval(0,-.011,.097,.026,.026,.012,16762434,9,4,.91);for(let T=0;T<3;T++){let R=.129-.083*T,S=.459-T*.073;c.quad([0,R-.087,0],[S-.136,R+.055,.02],[S,R+.194,0],[0,R,0],T===0?16764242:16773814,.8,[0,.2,1])}let h=l.mesh(e),u=c.mesh(e),f=[];for(let T=0;T<7;T++){let R=h.clone();R.layers.set(3);for(let S of[-1,1]){let _=u.clone();_.position.x=.308*S,_.scale.x=S,_.layers.set(3),R.add(_)}n[0].add(R),f.push(R)}let d=Je(948),m=[];for(let T=0;T<196;T++)m.push(d(),d(),d(),d());let x=new St;x.setAttribute("seed",new Et(m,4)),x.setAttribute("position",new Et(new Float32Array(m.length/4*3),3));let g=new Ze({uniforms:{age:{value:0},scale:{value:1},time:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
        if(mist>.5)gl_FragColor=vec4(.98,.955,.929,a*(1.-smoothstep(.11,1.,d)));
        else gl_FragColor=vec4(1.,.86,.339,a*(star+.43*(1.-smoothstep(.04,1.,d))));
      }`}),p=new sn(x,g);p.layers.set(3),p.frustumCulled=!1,n[0].add(p);let M=-23,y=3.8,v=!1,A=0,b=23;if(!s){let T=new sr,R=new He;T.layers.set(4);let S=_=>{R.set(_.clientX/innerWidth*2-1,1-_.clientY/innerHeight*2),T.setFromCamera(R,i);let C=T.intersectObjects(n,!0)[0],N=r.nearest(T.ray,C?C.distance:1/0);return{guest:N,over:!!(C||N)}};t.tabIndex=0,t.setAttribute("role","button"),t.setAttribute("aria-label","Ring the Sunbell Express bell and send flying letters"),t.addEventListener("pointermove",_=>{if(_.pointerType!=="mouse")return;let{over:C,guest:N}=S(_),L=N?.kind==="panda"?"red panda":N?.kind,z=N?"Wave to the "+L+" and ring the bell":C?"Ring the bell and send flying letters":"";t.title!==z&&(t.style.cursor=C?"pointer":"",t.title=z)}),t.addEventListener("click",_=>{let{guest:C,over:N}=S(_);C&&r.greet(C),N&&(v=!0)}),t.addEventListener("keydown",_=>{(_.key===" "||_.key==="Enter")&&(_.preventDefault(),_.repeat||(v=!0))})}return(T,R)=>{(v&&b>1.43||T>=y)&&(M=T,y=T+[14.66,18.35,12.43,17.19][A%4],R?.dispatch(v||A%2===0),A++),v=!1,b=T-M;for(let S=0;S<f.length;S++){let _=(b-.21-S*.229)/3.08,C=f[S],N=S%2?-1:1;if(C.visible=_>0&&_<1,!C.visible)continue;C.scale.setScalar(le(0,.124,_)*(1-le(.658,1,_))*(.924+.192*D(S*23)));let L=_*(4.211+D(S*3.66)*1.49)+D(_*9+S)*_*.629;C.position.set(N*(.666+7.282*_+.671*D(_*8.43+S)*_),5.21+L,1.06+6.5*_*_),C.rotation.set(-.234+.182*D(_*10+S),.234+N*.421*D(7.31*_),N*(.326*D(8.43*_)+.115),"YXZ"),C.children.forEach((z,B)=>z.rotation.z=(B===0?-1:1)*(.28+.65*D(_*31+S)))}return g.uniforms.scale.value=t.height,g.uniforms.age.value=b,g.uniforms.time.value=T,b}}var po=new URLSearchParams(location.search).get("preview")==="1",Ar=document.querySelector("canvas"),bd=Ar.getContext("webgl2",{antialias:!0,alpha:!1,depth:!0,powerPreference:"low-power"});bd?uv():document.getElementById("notice").hidden=!1;function uv(){let n=mf(),{scene:e,camera:t,material:i,glow:s,renderer:r,resize:o,render:a}=Mf(Ar,bd,po),l=Ff(e,i,s),c=dd(e,i),h=po?null:xd(document.querySelector("button")),u=Sd(l.cars,i,Ar,t,po,l.cabins),f=od(e,i),d=Md(e,i),m=vd(e,i),x=pd(e),g=md(e,i),p=gd(e),M=new F;function y(B,V){let Z=Dn(B,14),H=Dn(B,35),ee=Ms(Oe(Z)-Oe(B),Z-B),re=Ms(Oe(H)-Oe(B),H-B)-ee,ce=t.aspect,be=le(1.03,.44,ce),{p:Ce}=dt(B),X=(ct,De)=>le(ct-42,ct,Ce)*(1-le(De,De+42,Ce)),Q=X(147,204)+X(953,1036)+X(1760,1902),ie=Q+X(1500,1622)*.857+X(2080,2300)*.877,se=(1-be)*le(1,1.671,ce)*(.028+.081*D(B*.028+.42)+.073*Q),Ne=(1-Xe(X(124,278),X(531,613),X(1388,1738),X(1933,2183)))*(.109-.099*be),Ee=ee-.466+re*.36+be*.201-se-Ne,st=7.526+be*1.84,rt=Math.sqrt(15.19*15.19-st*st);t.position.set(Oe(B)-D(Ee)*rt,In(B)+st,V-B+W(Ee)*rt);let ke=ee-.278+re*.26+be*.119-.658*se-.624*Ne,I=.178+be*.078-ie*(.071-.038*be);M.set(D(ke)*W(I),-D(I),-W(ke)*W(I)).add(t.position),t.lookAt(M)}let v=0,A=0,b=1;function T(){v=Math.max(1,innerWidth),A=Math.max(1,innerHeight),b=it(devicePixelRatio||1,po?1.16:1.78),o(v,A,b);let B=v/A,V=2*Math.atan(.314/B)*180/ne;t.fov=Xe(V,52.4+le(1.68,1,B)*1.8+le(1,.416,B)*13.75),t.updateProjectionMatrix()}T();let R=0,S,_,C=!1;function N(){let B=Pn(n/Ft)*Ft;(v!==innerWidth||A!==innerHeight)&&T();let V=gf(n);h?.scenery(R,dt(n).p,V.reef),y(n,B);let Z=l.move(n,R,B,u(R,h),V.night||0,t);c(n,B,R),x(Z,R,B,V.eve,V.night,V.reef),g(n,R,B,V.reef),f(n,R,B,V.reef),d(n,R,B),m(n,B),p(n,R,B,Ar.height),a(R,V,B,l.cars[3],l.cars[0])}function L(B){if(document.hidden||C||(_=requestAnimationFrame(L),S!=null&&B-S<(po?31:12.5)))return;let V=S==null?0:Xe(0,it(.119,(B-S)*.001));S=B,R+=V,n=Dn(n,V*pf),N()}function z(){cancelAnimationFrame(_),S=null,!document.hidden&&!C&&(_=requestAnimationFrame(L))}Ar.addEventListener("webglcontextlost",B=>{B.preventDefault(),C=!0,z()}),Ar.addEventListener("webglcontextrestored",()=>{C=!1,z()}),document.addEventListener("visibilitychange",z),window.addEventListener("pageshow",z),z()}})();

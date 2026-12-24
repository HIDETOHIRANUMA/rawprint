var wp=Object.defineProperty;var Mx=Object.getOwnPropertyDescriptor;var c=(i,t)=>wp(i,"name",{value:t,configurable:!0}),wx=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var ft=(i,t,e,n)=>{for(var s=n>1?void 0:n?Mx(t,e):t,r=i.length-1,a;r>=0;r--)(a=i[r])&&(s=(n?a(t,e,s):a(s))||s);return n&&s&&wp(t,e,s),s};var Jp=0,_h=1,$p=2;var aa=1,jp=2,gr=3,hi=0,en=1,ln=2,Es=0,xr=1,Sh=2,bh=3,Mh=4,Qp=5;var Cs=100,tm=101,em=102,nm=103,im=104,sm=200,rm=201,am=202,om=203,wh=204,Th=205,lm=206,cm=207,hm=208,um=209,dm=210,fm=211,pm=212,mm=213,gm=214,bo=0,Mo=1,wo=2,cr=3,To=4,Ao=5,Eo=6,Co=7,Ah=0,xm=1,vm=2,ui=0,Eh=1,Ch=2,Rh=3,Ph=4,Ih=5,Lh=6,Nh=7;var Dh=300,Ci=301,Ji=302,oa=303,la=304,Ro=1e3,si=1001,Po=1002,ge=1003,dl=1004;var Oh=1005;var tn=1006,ym=1007;var Ri=1008;var xn=1009,Fh=1010,Uh=1011,vr=1012,fl=1013,Xn=1014,Nn=1015,qn=1016,pl=1017,ml=1018,Rs=1020,kh=35902,zh=35899,Bh=1021,Vh=1022,Zn=1023,ai=1026,di=1027,Hh=1028,gl=1029,$i=1030,xl=1031;var vl=1033,ca=33776,ha=33777,ua=33778,da=33779,yl=35840,_l=35841,Sl=35842,bl=35843,Ml=36196,wl=37492,Tl=37496,Al=37488,El=37489,fa=37490,Cl=37491,Rl=37808,Pl=37809,Il=37810,Ll=37811,Nl=37812,Dl=37813,Ol=37814,Fl=37815,Ul=37816,kl=37817,zl=37818,Bl=37819,Vl=37820,Hl=37821,Gl=36492,Wl=36494,Xl=36495,ql=36283,Zl=36284,pa=36285,Yl=36286;var Hr=2300,Io=2301,_o=2302,ph=2303,mh=2400,gh=2401,xh=2402;var _m=3200;var Gh=0,Sm=1,Yn="",pn="srgb",Ms="srgb-linear",Gr="linear",jt="srgb";var So=7680;var bm=519,Mm=512,wm=513,Tm=514,Wh=515,Am=516,Em=517,Xh=518,qh=519,Zh=35044;var Yh="300 es",Pn=2e3,Wr=2001;function Tx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}c(Tx,"arrayNeedsUint32");var Ax={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ax.Float16Array=Float16Array);function Ex(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}c(Ex,"isTypedArray");function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}c(Xr,"createElementNS");function Cm(){let i=Xr("canvas");return i.style.display="block",i}c(Cm,"createCanvasElement");var Tp={},hr=null;function qr(...i){let t="THREE."+i.shift();hr?hr("log",t,...i):console.log(t,...i)}c(qr,"log");function Rm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}c(Rm,"enhanceLogMessage");function Ot(...i){i=Rm(i);let t="THREE."+i.shift();if(hr)hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}c(Ot,"warn");function Nt(...i){i=Rm(i);let t="THREE."+i.shift();if(hr)hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}c(Nt,"error");function ri(...i){let t=i.join(" ");t in Tp||(Tp[t]=!0,Ot(...i))}c(ri,"warnOnce");function Pm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}c(r,"probe"),setTimeout(r,e)})}c(Pm,"probeAsync");var Im={[bo]:bo,[wo]:Eo,[To]:To,[cr]:Ao,[Mo]:Mo,[Eo]:wo,[Co]:Co,[Ao]:cr},Qh=class Qh{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}};c(Qh,"EventDispatcher");var oi=Qh,We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xc=Math.PI/180,Lo=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}c(Ps,"generateUUID");function Yt(i,t,e){return Math.max(t,Math.min(e,i))}c(Yt,"clamp");function Cx(i,t){return(i%t+t)%t}c(Cx,"euclideanModulo");function qc(i,t,e){return(1-e)*i+e*t}c(qc,"lerp");function Kl(i){return Math.pow(2,Math.floor(Math.log2(i)))}c(Kl,"floorPowerOfTwo");function Jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}c(Jl,"getNormalizationScale");function Lm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}c(Lm,"denormalize");function Nm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}c(Nm,"normalize");var tl=class tl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};c(tl,"Vector2"),tl.prototype.isVector2=!0;var Ht=tl,tu=class tu{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(f!==y||l!==d||h!==p||u!==m){let g=l*d+h*p+u*m+f*y;g<0&&(d=-d,p=-p,m=-m,y=-y,g=-g);let x=1-o;if(g<.9995){let M=Math.acos(g),E=Math.sin(M);x=Math.sin(x*M)/E,o=Math.sin(o*M)/E,l=l*x+d*o,h=h*x+p*o,u=u*x+m*o,f=f*x+y*o}else{l=l*x+d*o,h=h*x+p*o,u=u*x+m*o,f=f*x+y*o;let M=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=M,h*=M,u*=M,f*=M}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*p-h*d,t[e+1]=l*m+u*d+h*f-o*p,t[e+2]=h*m+u*p+o*d-l*f,t[e+3]=u*m-o*f-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*f+h*p*m,this._y=h*p*f-d*u*m,this._z=h*u*m+d*p*f,this._w=h*u*f-d*p*m;break;case"YXZ":this._x=d*u*f+h*p*m,this._y=h*p*f-d*u*m,this._z=h*u*m-d*p*f,this._w=h*u*f+d*p*m;break;case"ZXY":this._x=d*u*f-h*p*m,this._y=h*p*f+d*u*m,this._z=h*u*m+d*p*f,this._w=h*u*f-d*p*m;break;case"ZYX":this._x=d*u*f-h*p*m,this._y=h*p*f+d*u*m,this._z=h*u*m-d*p*f,this._w=h*u*f+d*p*m;break;case"YZX":this._x=d*u*f+h*p*m,this._y=h*p*f+d*u*m,this._z=h*u*m-d*p*f,this._w=h*u*f-d*p*m;break;case"XZY":this._x=d*u*f-h*p*m,this._y=h*p*f-d*u*m,this._z=h*u*m+d*p*f,this._w=h*u*f+d*p*m;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-s*o,this._w=a*u-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};c(tu,"Quaternion");var Fe=tu,el=class el{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ap.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ap.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*h+a*f-o*u,this.y=n+l*u+o*h-r*f,this.z=s+l*f+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zc.copy(this).projectOnVector(t),this.sub(Zc)}reflect(t){return this.sub(Zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};c(el,"Vector3"),el.prototype.isVector3=!0;var z=el,Zc=new z,Ap=new Fe,nl=class nl{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],f=n[7],d=n[2],p=n[5],m=n[8],y=s[0],g=s[3],x=s[6],M=s[1],E=s[4],A=s[7],C=s[2],b=s[5],v=s[8];return r[0]=a*y+o*M+l*C,r[3]=a*g+o*E+l*b,r[6]=a*x+o*A+l*v,r[1]=h*y+u*M+f*C,r[4]=h*g+u*E+f*b,r[7]=h*x+u*A+f*v,r[2]=d*y+p*M+m*C,r[5]=d*g+p*E+m*b,r[8]=d*x+p*A+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=u*a-o*h,d=o*l-u*r,p=h*r-a*l,m=e*f+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=f*y,t[1]=(s*h-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*l-h*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(t,e)),this}rotate(t){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-t)),this}translate(t,e){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};c(nl,"Matrix3"),nl.prototype.isMatrix3=!0;var Ft=nl,Yc=new Ft,Ep=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cp=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rx(){let i={enabled:!0,workingColorSpace:Ms,spaces:{},convert:c(function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},"convert"),workingToColorSpace:c(function(s,r){return this.convert(s,this.workingColorSpace,r)},"workingToColorSpace"),colorSpaceToWorking:c(function(s,r){return this.convert(s,r,this.workingColorSpace)},"colorSpaceToWorking"),getPrimaries:c(function(s){return this.spaces[s].primaries},"getPrimaries"),getTransfer:c(function(s){return s===Yn?Gr:this.spaces[s].transfer},"getTransfer"),getToneMappingMode:c(function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},"getToneMappingMode"),getLuminanceCoefficients:c(function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},"getLuminanceCoefficients"),define:c(function(s){Object.assign(this.spaces,s)},"define"),_getMatrix:c(function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},"_getMatrix"),_getDrawingBufferColorSpace:c(function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},"_getDrawingBufferColorSpace"),_getUnpackColorSpace:c(function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},"_getUnpackColorSpace")},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ms]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:Ep,fromXYZ:Cp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:jt,toXYZ:Ep,fromXYZ:Cp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}c(Rx,"createColorManagement");var Wt=Rx();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}c(Ai,"SRGBToLinear");function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}c(lr,"LinearToSRGB");var Ys,eu=class eu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ys===void 0&&(Ys=Xr("canvas")),Ys.width=t.width,Ys.height=t.height;let s=Ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}};c(eu,"ImageUtils");var No=eu,Px=0,nu=class nu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kc(s[a].image)):r.push(Kc(s[a]))}else r=Kc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};c(nu,"TextureSource");var ur=nu;function Kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?No.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}c(Kc,"serializeImage");var Ix=0,Jc=new z,or=class or extends oi{constructor(t=or.DEFAULT_IMAGE,e=or.DEFAULT_MAPPING,n=si,s=si,r=tn,a=Ri,o=Zn,l=xn,h=or.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Ps(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ro:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ro:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};c(or,"Texture");var ze=or;ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Dh;ze.DEFAULT_ANISOTROPY=1;var il=class il{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],f=l[8],d=l[1],p=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(h+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,A=(p+1)/2,C=(x+1)/2,b=(u+d)/4,v=(f+y)/4,w=(m+g)/4;return E>A&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=v/n):A>C?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=b/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=v/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-y)/M,this.z=(d-u)/M,this.w=Math.acos((h+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};c(il,"Vector4"),il.prototype.isVector4=!0;var oe=il,iu=class iu extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};c(iu,"RenderTarget");var Do=iu,su=class su extends Do{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}};c(su,"WebGLRenderTarget");var mn=su,ru=class ru extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};c(ru,"DataArrayTexture");var Zr=ru;var au=class au extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};c(au,"Data3DTexture");var Oo=au;var Vr=class Vr{constructor(t,e,n,s,r,a,o,l,h,u,f,d,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,u,f,d,p,m,y,g)}set(t,e,n,s,r,a,o,l,h,u,f,d,p,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=h,x[6]=u,x[10]=f,x[14]=d,x[3]=p,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),a=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,p=a*f,m=o*u,y=o*f;e[0]=l*u,e[4]=-l*f,e[8]=h,e[1]=p+m*h,e[5]=d-y*h,e[9]=-o*l,e[2]=y-d*h,e[6]=m+p*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,p=l*f,m=h*u,y=h*f;e[0]=d+y*o,e[4]=m*o-p,e[8]=a*h,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-m,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,p=l*f,m=h*u,y=h*f;e[0]=d-y*o,e[4]=-a*f,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*u,e[9]=y-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,p=a*f,m=o*u,y=o*f;e[0]=l*u,e[4]=m*h-p,e[8]=d*h+y,e[1]=l*f,e[5]=y*h+d,e[9]=p*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*h,m=o*l,y=o*h;e[0]=l*u,e[4]=y-d*f,e[8]=m*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=p*f+m,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*l,p=a*h,m=o*l,y=o*h;e[0]=l*u,e[4]=-f,e[8]=h*u,e[1]=d*f+y,e[5]=a*u,e[9]=p*f-m,e[2]=m*f-p,e[6]=o*u,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lx,t,Nx)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ui.crossVectors(n,dn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ui.crossVectors(n,dn)),Ui.normalize(),Ya.crossVectors(dn,Ui),s[0]=Ui.x,s[4]=Ya.x,s[8]=dn.x,s[1]=Ui.y,s[5]=Ya.y,s[9]=dn.y,s[2]=Ui.z,s[6]=Ya.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],f=n[5],d=n[9],p=n[13],m=n[2],y=n[6],g=n[10],x=n[14],M=n[3],E=n[7],A=n[11],C=n[15],b=s[0],v=s[4],w=s[8],D=s[12],P=s[1],O=s[5],V=s[9],N=s[13],B=s[2],W=s[6],$=s[10],G=s[14],j=s[3],X=s[7],Q=s[11],vt=s[15];return r[0]=a*b+o*P+l*B+h*j,r[4]=a*v+o*O+l*W+h*X,r[8]=a*w+o*V+l*$+h*Q,r[12]=a*D+o*N+l*G+h*vt,r[1]=u*b+f*P+d*B+p*j,r[5]=u*v+f*O+d*W+p*X,r[9]=u*w+f*V+d*$+p*Q,r[13]=u*D+f*N+d*G+p*vt,r[2]=m*b+y*P+g*B+x*j,r[6]=m*v+y*O+g*W+x*X,r[10]=m*w+y*V+g*$+x*Q,r[14]=m*D+y*N+g*G+x*vt,r[3]=M*b+E*P+A*B+C*j,r[7]=M*v+E*O+A*W+C*X,r[11]=M*w+E*V+A*$+C*Q,r[15]=M*D+E*N+A*G+C*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],f=t[6],d=t[10],p=t[14],m=t[3],y=t[7],g=t[11],x=t[15],M=l*p-h*d,E=o*p-h*f,A=o*d-l*f,C=a*p-h*u,b=a*d-l*u,v=a*f-o*u;return e*(y*M-g*E+x*A)-n*(m*M-g*C+x*b)+s*(m*E-y*C+x*v)-r*(m*A-y*b+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-n*(r*u-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=t[9],d=t[10],p=t[11],m=t[12],y=t[13],g=t[14],x=t[15],M=e*o-n*a,E=e*l-s*a,A=e*h-r*a,C=n*l-s*o,b=n*h-r*o,v=s*h-r*l,w=u*y-f*m,D=u*g-d*m,P=u*x-p*m,O=f*g-d*y,V=f*x-p*y,N=d*x-p*g,B=M*N-E*V+A*O+C*P-b*D+v*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return t[0]=(o*N-l*V+h*O)*W,t[1]=(s*V-n*N-r*O)*W,t[2]=(y*v-g*b+x*C)*W,t[3]=(d*b-f*v-p*C)*W,t[4]=(l*P-a*N-h*D)*W,t[5]=(e*N-s*P+r*D)*W,t[6]=(g*A-m*v-x*E)*W,t[7]=(u*v-d*A+p*E)*W,t[8]=(a*V-o*P+h*w)*W,t[9]=(n*P-e*V-r*w)*W,t[10]=(m*b-y*A+x*M)*W,t[11]=(f*A-u*b-p*M)*W,t[12]=(o*D-a*O-l*w)*W,t[13]=(e*O-n*D+s*w)*W,t[14]=(y*E-m*C-g*M)*W,t[15]=(u*C-f*E+d*M)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+n,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,f=o+o,d=r*h,p=r*u,m=r*f,y=a*u,g=a*f,x=o*f,M=l*h,E=l*u,A=l*f,C=n.x,b=n.y,v=n.z;return s[0]=(1-(y+x))*C,s[1]=(p+A)*C,s[2]=(m-E)*C,s[3]=0,s[4]=(p-A)*b,s[5]=(1-(d+x))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(m+E)*v,s[9]=(g-M)*v,s[10]=(1-(d+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let h=1/a,u=1/o,f=1/l;return Bn.elements[0]*=h,Bn.elements[1]*=h,Bn.elements[2]*=h,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,e.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Pn,l=!1){let h=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Pn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Wr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn,l=!1){let h=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Pn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Wr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=m,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};c(Vr,"Matrix4"),Vr.prototype.isMatrix4=!0;var pe=Vr,Ks=new z,Bn=new pe,Lx=new z(0,0,0),Nx=new z(1,1,1),Ui=new z,Ya=new z,dn=new z,Rp=new pe,Pp=new Fe,sl=class sl{constructor(t=0,e=0,n=0,s=sl.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pp.setFromEuler(this),this.setFromQuaternion(Pp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};c(sl,"Euler");var Gi=sl;Gi.DEFAULT_ORDER="XYZ";var ou=class ou{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}};c(ou,"Layers");var Yr=ou,Dx=0,Ip=new z,Js=new Fe,_i=new pe,Ka=new z,Ur=new z,Ox=new z,Fx=new Fe,Lp=new z(1,0,0),Np=new z(0,1,0),Dp=new z(0,0,1),Op={type:"added"},Ux={type:"removed"},$s={type:"childadded",child:null},$c={type:"childremoved",child:null},jc=!0,Qc=!0,rl=class rl extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rl.DEFAULT_UP.clone();let t=new z,e=new Gi,n=new Fe,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}c(r,"onRotationChange");function a(){e.setFromQuaternion(n,void 0,!1)}c(a,"onQuaternionChange"),e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Ft}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=jc,this.matrixWorldAutoUpdate=Qc,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(Lp,t)}rotateY(t){return this.rotateOnAxis(Np,t)}rotateZ(t){return this.rotateOnAxis(Dp,t)}translateOnAxis(t,e){return Ip.copy(t).applyQuaternion(this.quaternion),this.position.add(Ip.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lp,t)}translateY(t){return this.translateOnAxis(Np,t)}translateZ(t){return this.translateOnAxis(Dp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ur,Ka,this.up):_i.lookAt(Ka,Ur,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(_i),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Op),$s.child=t,this.dispatchEvent($s),$s.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ux),$c.child=t,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Op),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Ox),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Fx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(c(r,"serialize"),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}c(a,"extractFromCache")}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc=t}};c(rl,"Object3D");var li=rl;li.DEFAULT_UP=new z(0,1,0);var lu=class lu extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}};c(lu,"Group");var Ti=lu,kx={type:"move"},cu=class cu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),x=this._getHandJoint(h,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,m=.005;h.inputState.pinching&&d>p+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};c(cu,"WebXRController");var dr=cu,Dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},vs={h:0,s:0,l:0};function th(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}c(th,"hue2rgb");var hu=class hu{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=Cx(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=th(a,r,t+1/3),this.g=th(a,r,t),this.b=th(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}c(n,"handleAlpha");let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=Dm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return Wt.workingToColorSpace(Xe.copy(this),t),Math.round(Yt(Xe.r*255,0,255))*65536+Math.round(Yt(Xe.g*255,0,255))*256+Math.round(Yt(Xe.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=pn){Wt.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(vs),Vn.s===0&&(Vn.h=vs.h),vs.s===0&&(vs.h=Vn.h);let n=qc(Vn.h,vs.h,e),s=qc(Vn.s,vs.s,e),r=qc(Vn.l,vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};c(hu,"Color");var Jt=hu,Xe=new Jt;Jt.NAMES=Dm;var uu=class uu extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}};c(uu,"Scene");var Kr=uu,Hn=new z,Si=new z,eh=new z,bi=new z,js=new z,Qs=new z,Fp=new z,nh=new z,ih=new z,sh=new z,rh=new oe,ah=new oe,oh=new oe,Vi=class Vi{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),Si.subVectors(n,e),eh.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(Si),l=Hn.dot(eh),h=Si.dot(Si),u=Si.dot(eh),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(h*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return rh.setScalar(0),ah.setScalar(0),oh.setScalar(0),rh.fromBufferAttribute(t,e),ah.fromBufferAttribute(t,n),oh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(rh,r.x),a.addScaledVector(ah,r.y),a.addScaledVector(oh,r.z),a}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),Si.subVectors(t,e),Hn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Hn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Vi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Vi.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Vi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;js.subVectors(s,n),Qs.subVectors(r,n),nh.subVectors(t,n);let l=js.dot(nh),h=Qs.dot(nh);if(l<=0&&h<=0)return e.copy(n);ih.subVectors(t,s);let u=js.dot(ih),f=Qs.dot(ih);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*h;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(js,a);sh.subVectors(t,r);let p=js.dot(sh),m=Qs.dot(sh);if(m>=0&&p<=m)return e.copy(r);let y=p*h-l*m;if(y<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(Qs,o);let g=u*m-p*f;if(g<=0&&f-u>=0&&p-m>=0)return Fp.subVectors(r,s),o=(f-u)/(f-u+(p-m)),e.copy(s).addScaledVector(Fp,o);let x=1/(g+y+d);return a=y*x,o=d*x,e.copy(n).addScaledVector(js,a).addScaledVector(Qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}};c(Vi,"Triangle");var Jr=Vi,du=class du{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),$a.subVectors(this.max,kr),tr.subVectors(t.a,kr),er.subVectors(t.b,kr),nr.subVectors(t.c,kr),!lh(zx,tr,er,nr,$a)))return!1;ki.subVectors(er,tr),zi.subVectors(nr,er),ys.subVectors(tr,nr);let e=[0,-ki.z,ki.y,0,-zi.z,zi.y,0,-ys.z,ys.y,ki.z,0,-ki.x,zi.z,0,-zi.x,ys.z,0,-ys.x,-ki.y,ki.x,0,-zi.y,zi.x,0,-ys.y,ys.x,0];return lh(e,tr,er,nr,$a)?(ja.crossVectors(ki,zi),e=[ja.x,ja.y,ja.z],lh(e,tr,er,nr,$a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}};c(du,"Box3");var Wi=du,Mi=[new z,new z,new z,new z,new z,new z,new z,new z],Gn=new z,Ja=new Wi,tr=new z,er=new z,nr=new z,ki=new z,zi=new z,ys=new z,kr=new z,$a=new z,ja=new z,_s=new z,zx=[1,0,0,0,1,0,0,0,1];function lh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),h=e.dot(_s),u=n.dot(_s);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}c(lh,"satForAxes");var Ee=new z,Qa=new Ht,Bx=0,fu=class fu extends oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zh,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?Jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nm(t,this.array)}};c(fu,"BufferAttribute");var Qe=fu;var pu=class pu extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};c(pu,"Uint16BufferAttribute");var $r=pu;var mu=class mu extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};c(mu,"Uint32BufferAttribute");var jr=mu;var gu=class gu extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}};c(gu,"Float32BufferAttribute");var In=gu,Vx=new Wi,zr=new z,ch=new z,xu=class xu{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ch.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(ch)),this.expandByPoint(zr.copy(t.center).sub(ch))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}};c(xu,"Sphere");var Xi=xu,Hx=0,Rn=new pe,hh=new li,ir=new z,fn=new Wi,Br=new Wi,ni=new z,to=new z,eo=new z,al=class al extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tx(t)?jr:$r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return hh.lookAt(t),hh.updateMatrix(),this.applyMatrix4(hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new In(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(to.addVectors(this.boundingBox.min,fn.min),eo.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(to),this.boundingBox.expandByPoint(eo)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(to.addVectors(fn.min,Br.min),eo.addVectors(fn.max,Br.max),fn.expandByPoint(to),fn.expandByPoint(eo)):(fn.expandByPoint(Br.min),fn.expandByPoint(Br.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ni.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ni));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)ni.fromBufferAttribute(o,h),l&&(ir.fromBufferAttribute(t,h),ni.add(ir)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new z,l[D]=new z;let u=new z,f=new z,d=new z,p=new Ht,m=new Ht,y=new Ht,g=new z,x=new z;function M(D,P,O){h[D]=h[P]=h[O]=1,u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,P),d.fromBufferAttribute(n,O),p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,P),y.fromBufferAttribute(r,O),f.sub(u),d.sub(u),m.sub(p),y.sub(p);let V=1/(m.x*y.y-y.x*m.y);isFinite(V)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(V),x.copy(d).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(V),o[D].add(g),o[P].add(g),o[O].add(g),l[D].add(x),l[P].add(x),l[O].add(x))}c(M,"handleTriangle");let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,P=E.length;D<P;++D){let O=E[D],V=O.start,N=O.count;for(let B=V,W=Math.min(t.count,V+N);B<W;B+=3)M(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let A=new z,C=new z,b=new z,v=new z;function w(D){b.fromBufferAttribute(s,D),v.copy(b);let P=o[D];A.copy(P),A.sub(b.multiplyScalar(b.dot(P))).normalize(),A.lengthSq()===0&&(Math.abs(v.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(v,A).normalize()),C.crossVectors(v,P);let V=C.dot(l[D])<0?-1:1;a.setXYZW(D,A.x,A.y,A.z,V)}c(w,"handleVertex");for(let D=0,P=n.count;D<P;++D)h[D]&&w(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,h=new z,u=new z,f=new z;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,g),o.add(u),l.add(u),h.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ni.fromBufferAttribute(t,e),ni.normalize(),t.setXYZ(e,ni.x,ni.y,ni.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,f=o.normalized,d=new h.constructor(l.length*u),p=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let x=0;x<u;x++)d[m++]=h[p++]}return new Qe(d,u,f)}if(c(t,"convertBufferAttribute"),this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new al,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let d=h[u],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,d=h.length;f<d;f++){let p=h[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};c(al,"BufferGeometry");var Ln=al,vu=class vu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=Ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Up(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Up(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};c(vu,"InterleavedBuffer");var Qr=vu;function Up(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}c(Up,"getArrayKey");var $e=new z,ol=class ol{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Jl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ol(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nm(t,this.data.array)}};c(ol,"InterleavedBufferAttribute");var fr=ol,uh=new z,Gx=new z,Wx=new Ft,yu=class yu{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=uh.subVectors(n,e).cross(Gx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wx.getNormalMatrix(t),s=this.coplanarPoint(uh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}};c(yu,"Plane");var Wn=yu,Xx=0,_u=class _u extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=xr,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=Th,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(c(s,"extractFromCache"),e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};c(_u,"Material");var ws=_u;var wi=new z,dh=new z,no=new z,io=new z,Su=class Su{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dh.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),io.copy(this.origin).sub(dh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(no),o=io.dot(this.direction),l=-io.dot(no),h=io.lengthSq(),u=Math.abs(1-a*a),f,d,p,m;if(u>0)if(f=a*l-o,d=a*o-l,m=r*u,f>=0)if(d>=-m)if(d<=m){let y=1/u;f*=y,d*=y,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+h}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+h;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+h;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+h):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+h):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+h);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(dh).addScaledVector(no,d),p}intersectSphere(t,e){if(t.radius<0)return null;wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,f=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,y=e.y-a.y,g=e.z-a.z,x=n.x-a.x,M=n.y-a.y,E=n.z-a.z,A=Math.abs(l),C=Math.abs(h),b=Math.abs(u),v,w,D,P,O,V,N,B,W,$,G,j;if(A>=C&&A>=b?(D=l,V=f,W=m,j=x,l>=0?(v=h,w=u,P=d,O=p,N=y,B=g,$=M,G=E):(v=u,w=h,P=p,O=d,N=g,B=y,$=E,G=M)):C>=b?(D=h,V=d,W=y,j=M,h>=0?(v=u,w=l,P=p,O=f,N=g,B=m,$=E,G=x):(v=l,w=u,P=f,O=p,N=m,B=g,$=x,G=E)):(D=u,V=p,W=g,j=E,u>=0?(v=l,w=h,P=f,O=d,N=m,B=y,$=x,G=M):(v=h,w=l,P=d,O=f,N=y,B=m,$=M,G=x)),D===0)return null;let X=v/D,Q=w/D,vt=1/D,yt=P-X*V,Xt=O-Q*V,K=N-X*W,mt=B-Q*W,St=$-X*j,Ct=G-Q*j,gt=St*mt-Ct*K,kt=yt*Ct-Xt*St,Te=K*Xt-mt*yt;if(s){if(gt<0||kt<0||Te<0)return null}else if((gt<0||kt<0||Te<0)&&(gt>0||kt>0||Te>0))return null;let Pt=gt+kt+Te;if(Pt===0)return null;let te=vt*(gt*V+kt*W+Te*j);return(Pt>0?te<0:te>0)?null:this.at(te/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};c(Su,"Ray");var Fo=Su,bu=class bu extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};c(bu,"MeshBasicMaterial");var qi=bu,kp=new pe,Ss=new Fo,so=new Xi,zp=new z,ro=new z,ao=new z,oo=new z,Bp=new z,Vp=new z,Hp=new z,lo=new Ht,co=new Ht,ho=new Ht,fh=new oe,uo=new oe,Gp=new z,fo=new z,Mu=class Mu extends li{constructor(t=new Ln,e=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){uo.setScalar(0);for(let h=0,u=a.length;h<u;h++){let f=l[h];f!==0&&(fh.fromBufferAttribute(a[h],e),o?uo.addScaledVector(fh,f):uo.addScaledVector(fh.sub(n),f))}n.add(uo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(so.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(so,zp)===null||Ss.origin.distanceToSquared(zp)>(t.far-t.near)**2))&&(kp.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(kp),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=a[g.materialIndex],M=Math.max(g.start,p.start),E=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let A=M,C=E;A<C;A+=3){let b=o.getX(A),v=o.getX(A+1),w=o.getX(A+2);s=po(this,x,t,n,h,u,f,b,v,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let M=o.getX(g),E=o.getX(g+1),A=o.getX(g+2);s=po(this,a,t,n,h,u,f,M,E,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=a[g.materialIndex],M=Math.max(g.start,p.start),E=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let A=M,C=E;A<C;A+=3){let b=A,v=A+1,w=A+2;s=po(this,x,t,n,h,u,f,b,v,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let M=g,E=g+1,A=g+2;s=po(this,a,t,n,h,u,f,M,E,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};c(Mu,"Mesh");var on=Mu;function qx(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hi,o),l===null)return null;fo.copy(o),fo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(fo);return h<e.near||h>e.far?null:{distance:h,point:fo.clone(),object:i}}c(qx,"checkIntersection$1");function po(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,ro),i.getVertexAttribute("position",l,ao),i.getVertexAttribute("position",h,oo);let u=qx(i,t,e,n,ro,ao,oo,Gp);if(u){let f=new z;Jr.getBarycoord(Gp,ro,ao,oo,f),s&&(i.getVertexAttribute("uv",o,lo),i.getVertexAttribute("uv",l,co),i.getVertexAttribute("uv",h,ho),u.uv=new Ht().addScaledVector(lo,f.x).addScaledVector(co,f.y).addScaledVector(ho,f.z)),r&&(i.getVertexAttribute("uv1",o,lo),i.getVertexAttribute("uv1",l,co),i.getVertexAttribute("uv1",h,ho),u.uv1=new Ht().addScaledVector(lo,f.x).addScaledVector(co,f.y).addScaledVector(ho,f.z)),a&&(i.getVertexAttribute("normal",o,Bp),i.getVertexAttribute("normal",l,Vp),i.getVertexAttribute("normal",h,Hp),u.normal=new z().addScaledVector(Bp,f.x).addScaledVector(Vp,f.y).addScaledVector(Hp,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new z,materialIndex:0};Jr.getNormal(ro,ao,oo,d.normal),u.face=d,u.barycoord=f}return u}c(po,"checkGeometryIntersection");var wu=class wu extends ze{constructor(t=null,e=1,n=1,s,r,a,o,l,h=ge,u=ge,f,d){super(null,a,o,l,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};c(wu,"DataTexture");var Uo=wu;var bs=new Xi,Zx=new Ht(.5,.5),mo=new z,Tu=class Tu{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],f=r[5],d=r[6],p=r[7],m=r[8],y=r[9],g=r[10],x=r[11],M=r[12],E=r[13],A=r[14],C=r[15];if(s[0].setComponents(h-a,p-u,x-m,C-M).normalize(),s[1].setComponents(h+a,p+u,x+m,C+M).normalize(),s[2].setComponents(h+o,p+f,x+y,C+E).normalize(),s[3].setComponents(h-o,p-f,x-y,C-E).normalize(),n)s[4].setComponents(l,d,g,A).normalize(),s[5].setComponents(h-l,p-d,x-g,C-A).normalize();else if(s[4].setComponents(h-l,p-d,x-g,C-A).normalize(),e===Pn)s[5].setComponents(h+l,p+d,x+g,C+A).normalize();else if(e===Wr)s[5].setComponents(l,d,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=Zx.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};c(Tu,"Frustum");var Ts=Tu,Wp=new pe,ll=class ll{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ts),n[s].setFromProjectionMatrix(Wp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new ll().copy(this)}};c(ll,"FrustumArray");var ko=ll;var Au=class Au extends ze{constructor(t=[],e=Ci,n,s,r,a,o,l,h,u){super(t,e,n,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};c(Au,"CubeTexture");var ta=Au,Eu=class Eu extends ze{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};c(Eu,"CanvasTexture");var ea=Eu;var Cu=class Cu extends ze{constructor(t,e,n=Xn,s,r,a,o=ge,l=ge,h,u=ai,f=1){if(u!==ai&&u!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}};c(Cu,"DepthTexture");var Ei=Cu,Ru=class Ru extends Ei{constructor(t,e=Xn,n=Ci,s,r,a=ge,o=ge,l,h=ai){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}};c(Ru,"CubeDepthTexture");var na=Ru,Pu=class Pu extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};c(Pu,"ExternalTexture");var ia=Pu,cl=class cl extends Ln{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],f=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new In(h,3)),this.setAttribute("normal",new In(u,3)),this.setAttribute("uv",new In(f,2));function m(y,g,x,M,E,A,C,b,v,w,D){let P=A/v,O=C/w,V=A/2,N=C/2,B=b/2,W=v+1,$=w+1,G=0,j=0,X=new z;for(let Q=0;Q<$;Q++){let vt=Q*O-N;for(let yt=0;yt<W;yt++){let Xt=yt*P-V;X[y]=Xt*M,X[g]=vt*E,X[x]=B,h.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[x]=b>0?1:-1,u.push(X.x,X.y,X.z),f.push(yt/v),f.push(1-Q/w),G+=1}}for(let Q=0;Q<w;Q++)for(let vt=0;vt<v;vt++){let yt=d+vt+W*Q,Xt=d+vt+W*(Q+1),K=d+(vt+1)+W*(Q+1),mt=d+(vt+1)+W*Q;l.push(yt,Xt,mt),l.push(Xt,K,mt),j+=6}o.addGroup(p,j,D),p+=j,d+=G}c(m,"buildPlane")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cl(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};c(cl,"BoxGeometry");var pr=cl;var hl=class hl extends Ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,u=l+1,f=t/o,d=e/l,p=[],m=[],y=[],g=[];for(let x=0;x<u;x++){let M=x*d-a;for(let E=0;E<h;E++){let A=E*f-r;m.push(A,-M,0),y.push(0,0,1),g.push(E/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<o;M++){let E=M+h*x,A=M+h*(x+1),C=M+1+h*(x+1),b=M+1+h*x;p.push(E,A,b),p.push(A,C,b)}this.setIndex(p),this.setAttribute("position",new In(m,3)),this.setAttribute("normal",new In(y,3)),this.setAttribute("uv",new In(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.width,t.height,t.widthSegments,t.heightSegments)}};c(hl,"PlaneGeometry");var As=hl;function Is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xp(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}c(Is,"cloneUniforms");function qe(i){let t={};for(let e=0;e<i.length;e++){let n=Is(i[e]);for(let s in n)t[s]=n[s]}return t}c(qe,"mergeUniforms");function Xp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}c(Xp,"isThreeObject");function Yx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}c(Yx,"cloneUniformsGroups");function Kh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}c(Kh,"getUnlitUniformColorSpace");var Om={clone:Is,merge:qe},Kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Iu=class Iu extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kx,this.fragmentShader=Jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Yx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}};c(Iu,"ShaderMaterial");var ci=Iu,Lu=class Lu extends ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};c(Lu,"RawShaderMaterial");var zo=Lu;var Nu=class Nu extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}};c(Nu,"MeshDepthMaterial");var Bo=Nu,Du=class Du extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};c(Du,"MeshDistanceMaterial");var Vo=Du;function sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}c(sr,"convertArray");function go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}c(go,"hasTangents");var Ou=class Ou{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}};c(Ou,"Interpolant");var Zi=Ou,Fu=class Fu extends Zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gh:r=t,o=2*e-n;break;case xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:a=t,l=2*n-e;break;case xh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,x=-d*g+2*d*y-d*m,M=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,E=(-1-p)*g+(1.5+p)*y+.5*m,A=p*g-p*y;for(let C=0;C!==o;++C)r[C]=x*a[u+C]+M*a[h+C]+E*a[l+C]+A*a[f+C];return r}};c(Fu,"CubicInterpolant");var Ho=Fu,Uu=class Uu extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[h+d]*f+a[l+d]*u;return r}};c(Uu,"LinearInterpolant");var Go=Uu,ku=class ku extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}};c(ku,"DiscreteInterpolant");var Wo=ku,zu=class zu extends Zi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-e)/(s-e),y=1-m;for(let g=0;g!==o;++g)r[g]=a[h+g]*y+a[l+g]*m;return r}let d=o*2,p=t-1;for(let m=0;m!==o;++m){let y=a[h+m],g=a[l+m],x=p*d+m*2,M=f[x],E=f[x+1],A=t*d+m*2,C=u[A],b=u[A+1],v=jx(n,e,M,C,s);r[m]=Fm(v,y,E,b,g)}return r}};c(zu,"BezierInterpolant");var Xo=zu;function Fm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}c(Fm,"cubicBezier");function $x(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}c($x,"cubicBezierSlope");function jx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Fm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=$x(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}c(jx,"solveBezierParameter");var Bu=class Bu{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),go(t.settings)&&(n.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case Io:e=this.InterpolantFactoryMethodLinear;break;case _o:e=this.InterpolantFactoryMethodSmooth;break;case ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;go(this.settings)&&(qp(this.settings.inTangents,t),qp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;go(this.settings)&&(Zp(this.settings.inTangents,t),Zp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ex(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Nt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let m=0;m!==n;++m){let y=e[f+m];if(y!==e[d+m]||y!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};c(Bu,"KeyframeTrack");var gn=Bu;function qp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}c(qp,"shiftTangentTimes");function Zp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}c(Zp,"scaleTangentTimes");gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Io;var Vu=class Vu extends gn{constructor(t,e,n){super(t,e,n)}};c(Vu,"BooleanKeyframeTrack");var Yi=Vu;Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Hr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hu=class Hu extends gn{constructor(t,e,n,s){super(t,e,n,s)}};c(Hu,"ColorKeyframeTrack");var qo=Hu;qo.prototype.ValueTypeName="color";var Gu=class Gu extends gn{constructor(t,e,n,s){super(t,e,n,s)}};c(Gu,"NumberKeyframeTrack");var Zo=Gu;Zo.prototype.ValueTypeName="number";var Wu=class Wu extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)Fe.slerpFlat(r,0,a,h-o,a,h,l);return r}};c(Wu,"QuaternionLinearInterpolant");var Yo=Wu,Xu=class Xu extends gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};c(Xu,"QuaternionKeyframeTrack");var sa=Xu;sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var qu=class qu extends gn{constructor(t,e,n){super(t,e,n)}};c(qu,"StringKeyframeTrack");var Ki=qu;Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Hr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class Zu extends gn{constructor(t,e,n,s){super(t,e,n,s)}};c(Zu,"VectorKeyframeTrack");var Ko=Zu;Ko.prototype.ValueTypeName="vector";var Yu=class Yu{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let p=h[f],m=h[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}};c(Yu,"LoadingManager");var Jo=Yu,Um=new Jo,Ku=class Ku{constructor(t){this.manager=t!==void 0?t:Um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};c(Ku,"Loader");var $o=Ku;$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=new z,vo=new Fe,ii=new z,Ju=class Ju extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xo,vo,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,vo,ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xo,vo,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,vo,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}};c(Ju,"Camera");var ra=Ju,Bi=new z,Yp=new Ht,Kp=new Ht,$u=class $u extends ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(Xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,Yp,Kp),e.subVectors(Kp,Yp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};c($u,"PerspectiveCamera");var je=$u;var ju=class ju extends ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};c(ju,"OrthographicCamera");var jo=ju;var rr=-90,ar=1,Qu=class Qu extends li{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(rr,ar,t,e);s.layers=this.layers,this.add(s);let r=new je(rr,ar,t,e);r.layers=this.layers,this.add(r);let a=new je(rr,ar,t,e);a.layers=this.layers,this.add(a);let o=new je(rr,ar,t,e);o.layers=this.layers,this.add(o);let l=new je(rr,ar,t,e);l.layers=this.layers,this.add(l);let h=new je(rr,ar,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}};c(Qu,"CubeCamera");var mr=Qu,td=class td extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};c(td,"ArrayCamera");var Qo=td;var Jh="\\[\\]\\.:\\/",Qx=new RegExp("["+Jh+"]","g"),$h="[^"+Jh+"]",tv="[^"+Jh.replace("\\.","")+"]",ev=/((?:WC+[\/:])*)/.source.replace("WC",$h),nv=/(WCOD+)?/.source.replace("WCOD",tv),iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),rv=new RegExp("^"+ev+nv+iv+sv+"$"),av=["material","materials","bones","map"],yo=["__proto__","constructor","prototype"],ed=class ed{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}};c(ed,"Composite");var vh=ed,Hi=class Hi{constructor(t,e,n){this.path=e,this.parsedPath=n||Hi.parseTrackName(e),this.node=Hi.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Hi.Composite(t,e,n):new Hi(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qx,"")}static parseTrackName(t){let e=rv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);av.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=c(function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},"searchNodeSubtree"),s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=Hi.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(yo.includes(n)||yo.includes(e.objectIndex)||yo.includes(s)||yo.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};c(Hi,"PropertyBinding");var ae=Hi;ae.Composite=vh;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RT=new Float32Array(1);var ul=class ul{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};c(ul,"Matrix2"),ul.prototype.isMatrix2=!0;var yh=ul;function jh(i,t,e,n){let s=ov(n);switch(e){case Bh:return i*t;case Hh:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case $i:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case Vh:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case vl:return i*t*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:case bl:return Math.max(i,16)*Math.max(t,8)/4;case yl:case Sl:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case wl:case Al:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case fa:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pa:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}c(jh,"getByteLength");function ov(i){switch(i){case xn:case Fh:return{byteLength:1,components:1};case vr:case Uh:case qn:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Xn:case fl:case Nn:return{byteLength:4,components:1};case kh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}c(ov,"getTextureTypeByteLength");typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rg(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return c(s,"onAnimationFrame"),{start:c(function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},"start"),stop:c(function(){i!==null&&i.cancelAnimationFrame(n),t=!1},"stop"),setAnimationLoop:c(function(r){e=r},"setAnimationLoop"),setContext:c(function(r){i=r},"setContext")}}c(rg,"WebGLAnimation");function cv(i){let t=new WeakMap;function e(l,h){let u=l.array,f=l.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}c(e,"createBuffer");function n(l,h,u){let f=h.array,d=h.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,f);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let y=d[p],g=d[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,d[p]=g)}d.length=p+1;for(let m=0,y=d.length;m<y;m++){let g=d[m];i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}c(n,"updateBuffer");function s(l,h){return l.start-h.start}c(s,"ascStartSort");function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}c(r,"get");function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}c(a,"remove");function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return c(o,"update"),{get:r,remove:a,update:o}}c(cv,"WebGLAttributes");var hv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uv=`#ifdef USE_ALPHAHASH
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
#endif`,dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,xv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vv=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,yv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_v=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mv=`#ifdef USE_IRIDESCENCE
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
#endif`,wv=`#ifdef USE_BUMPMAP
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
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Nv=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Dv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ov=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Wv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ty=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ey=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ny=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ay=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,oy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ly=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yy=`#if defined( USE_POINTS_UV )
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
#endif`,_y=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,by=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,My=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ty=`#ifdef USE_MORPHTARGETS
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
#endif`,Ay=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ly=`#ifdef USE_NORMALMAP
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
#endif`,Ny=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Yy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jy=`#ifdef USE_SKINNING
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
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jy=`#ifdef USE_SKINNING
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
#endif`,Qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,l_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`#include <common>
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
}`,g_=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,x_=`#define DISTANCE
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
}`,v_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,__=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,E_=`#define MATCAP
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
}`,C_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,P_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,I_=`#define PHONG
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
}`,L_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,N_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,O_=`#define TOON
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
}`,F_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,U_=`uniform float size;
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
}`,k_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,B_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,V_=`uniform float rotation;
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
}`,H_=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:hv,alphahash_pars_fragment:uv,alphamap_fragment:dv,alphamap_pars_fragment:fv,alphatest_fragment:pv,alphatest_pars_fragment:mv,aomap_fragment:gv,aomap_pars_fragment:xv,batching_pars_vertex:vv,batching_vertex:yv,begin_vertex:_v,beginnormal_vertex:Sv,bsdfs:bv,iridescence_fragment:Mv,bumpmap_pars_fragment:wv,clipping_planes_fragment:Tv,clipping_planes_pars_fragment:Av,clipping_planes_pars_vertex:Ev,clipping_planes_vertex:Cv,color_fragment:Rv,color_pars_fragment:Pv,color_pars_vertex:Iv,color_vertex:Lv,common:Nv,defaultnormal_vertex:Dv,displacementmap_pars_vertex:Ov,displacementmap_vertex:Fv,emissivemap_fragment:Uv,emissivemap_pars_fragment:kv,colorspace_fragment:zv,colorspace_pars_fragment:Bv,envmap_fragment:Vv,envmap_common_pars_fragment:Hv,envmap_pars_fragment:Gv,envmap_pars_vertex:Wv,envmap_physical_pars_fragment:ey,envmap_vertex:Xv,fog_vertex:qv,fog_pars_vertex:Zv,fog_fragment:Yv,fog_pars_fragment:Kv,gradientmap_pars_fragment:Jv,lightmap_pars_fragment:$v,lights_lambert_fragment:jv,lights_lambert_pars_fragment:Qv,lights_pars_begin:ty,lights_toon_fragment:ny,lights_toon_pars_fragment:iy,lights_phong_fragment:sy,lights_phong_pars_fragment:ry,lights_physical_fragment:ay,lights_physical_pars_fragment:oy,lights_fragment_begin:ly,lights_fragment_maps:cy,lights_fragment_end:hy,lightprobes_pars_fragment:uy,logdepthbuf_fragment:dy,logdepthbuf_pars_fragment:fy,logdepthbuf_pars_vertex:py,logdepthbuf_vertex:my,map_fragment:gy,map_pars_fragment:xy,map_particle_fragment:vy,map_particle_pars_fragment:yy,metalnessmap_fragment:_y,metalnessmap_pars_fragment:Sy,morphinstance_vertex:by,morphcolor_vertex:My,morphnormal_vertex:wy,morphtarget_pars_vertex:Ty,morphtarget_vertex:Ay,normal_fragment_begin:Ey,normal_fragment_maps:Cy,normal_pars_fragment:Ry,normal_pars_vertex:Py,normal_vertex:Iy,normalmap_pars_fragment:Ly,clearcoat_normal_fragment_begin:Ny,clearcoat_normal_fragment_maps:Dy,clearcoat_pars_fragment:Oy,iridescence_pars_fragment:Fy,opaque_fragment:Uy,packing:ky,premultiplied_alpha_fragment:zy,project_vertex:By,dithering_fragment:Vy,dithering_pars_fragment:Hy,roughnessmap_fragment:Gy,roughnessmap_pars_fragment:Wy,shadowmap_pars_fragment:Xy,shadowmap_pars_vertex:qy,shadowmap_vertex:Zy,shadowmask_pars_fragment:Yy,skinbase_vertex:Ky,skinning_pars_vertex:Jy,skinning_vertex:$y,skinnormal_vertex:jy,specularmap_fragment:Qy,specularmap_pars_fragment:t_,tonemapping_fragment:e_,tonemapping_pars_fragment:n_,transmission_fragment:i_,transmission_pars_fragment:s_,uv_pars_fragment:r_,uv_pars_vertex:a_,uv_vertex:o_,worldpos_vertex:l_,background_vert:c_,background_frag:h_,backgroundCube_vert:u_,backgroundCube_frag:d_,cube_vert:f_,cube_frag:p_,depth_vert:m_,depth_frag:g_,distance_vert:x_,distance_frag:v_,equirect_vert:y_,equirect_frag:__,linedashed_vert:S_,linedashed_frag:b_,meshbasic_vert:M_,meshbasic_frag:w_,meshlambert_vert:T_,meshlambert_frag:A_,meshmatcap_vert:E_,meshmatcap_frag:C_,meshnormal_vert:R_,meshnormal_frag:P_,meshphong_vert:I_,meshphong_frag:L_,meshphysical_vert:N_,meshphysical_frag:D_,meshtoon_vert:O_,meshtoon_frag:F_,points_vert:U_,points_frag:k_,shadow_vert:z_,shadow_frag:B_,sprite_vert:V_,sprite_frag:H_},fd=class fd extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pr(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Es});r.uniforms.tEquirect.value=e;let a=new on(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=tn),new mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}};c(fd,"WebGLCubeRenderTarget");var xa=fd,pd=class pd{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new on(new pr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ci||t.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=zm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=km(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=km(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};c(pd,"CubeMapGenerator");var Ql=pd;function tc(i,t,e){return new xa(i,{minFilter:Ri,generateMipmaps:t,type:qn,colorSpace:Ms,depthBuffer:e})}c(tc,"createCubeRenderTarget");function _r(i,t,e){return new ci({name:i,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:en,blending:Es,depthTest:!1,depthWrite:!1})}c(_r,"createCubeMaterial");function km(i){return _r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}c(km,"_getEquirectMaterial");function zm(i){return _r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}c(zm,"_getCubemapMaterial");var G_=256,Bm=256,W_=512,md=class md{constructor(t){this._cubeMapGenerator=new Ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Kl(6/r),16),G_),o=Math.min(2*a,Bm),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tc(a,!1,!1),n.texture.minFilter=tn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=X_());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ci||t.mapping===Ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Kl(s),Bm),W_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};c(md,"BackgroundBlurGenerator");var sd=md;function X_(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}c(X_,"_getBlurMaterial$1");var pt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},pi={basic:{uniforms:qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:qe([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:qe([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:qe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:qe([pt.points,pt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:qe([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:qe([pt.common,pt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:qe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:qe([pt.sprite,pt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:qe([pt.common,pt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:qe([pt.lights,pt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};pi.physical={uniforms:qe([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var $l={r:0,b:0,g:0},q_=new pe,ag=new Ft;ag.set(-1,0,0,0,1,0,0,0,1);function Z_(i,t,e,n,s,r){let a=new Jt(0),o=s===!0?0:1,l,h,u=null,f=0,d=null,p=new WeakMap,m=null;function y(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Ci||v===Ji||v===oa||v===la)&&C.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(C):b=t.get(b)}return b}c(y,"getBackground");function g(C){let b=C.background,v=p.get(C);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:c(function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null},"onTextureDispose")},p.set(C,v));let w=C.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==w){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new sd(i)),v.renderTarget=m.fromTexture(b,w,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=w}return v.renderTarget.texture}c(g,"getBlurred");function x(C){let b=!1,v=y(C);v===null?E(a,o):v&&v.isColor&&(E(v,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}c(x,"render");function M(C,b){let v=y(b);v&&v.isCubeTexture?(h===void 0&&(h=new on(new pr(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Is(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:c(function(){return this.uniforms.envMap.value},"get")}),n.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(ag),h.material.toneMapped=Wt.getTransfer(v.colorSpace)!==jt,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new on(new As(2,2),new ci({name:"BackgroundMaterial",uniforms:Is(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:c(function(){return this.uniforms.t2D.value},"get")}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(v.colorSpace)!==jt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}c(M,"addToRenderList");function E(C,b){C.getRGB($l,Kh(i)),e.buffers.color.setClear($l.r,$l.g,$l.b,b,r)}c(E,"setClear");function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return c(A,"dispose"),{getClearColor:c(function(){return a},"getClearColor"),setClearColor:c(function(C,b=1){a.set(C),o=b,E(a,o)},"setClearColor"),getClearAlpha:c(function(){return o},"getClearAlpha"),setClearAlpha:c(function(C){o=C,E(a,o)},"setClearAlpha"),render:x,addToRenderList:M,dispose:A}}c(Z_,"WebGLBackground");function Y_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(O,V,N,B,W){let $=!1,G=f(O,B,N,V);r!==G&&(r=G,h(r.object)),$=p(O,B,N,W),$&&m(O,B,N,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,A(O,V,N,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}c(o,"setup");function l(){return i.createVertexArray()}c(l,"createVertexArrayObject");function h(O){return i.bindVertexArray(O)}c(h,"bindVertexArrayObject");function u(O){return i.deleteVertexArray(O)}c(u,"deleteVertexArrayObject");function f(O,V,N,B){let W=B.wireframe===!0,$=n[V.id];$===void 0&&($={},n[V.id]=$);let G=O.isInstancedMesh===!0?O.id:0,j=$[G];j===void 0&&(j={},$[G]=j);let X=j[N.id];X===void 0&&(X={},j[N.id]=X);let Q=X[W];return Q===void 0&&(Q=d(l()),X[W]=Q),Q}c(f,"getBindingState");function d(O){let V=[],N=[],B=[];for(let W=0;W<e;W++)V[W]=0,N[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:N,attributeDivisors:B,object:O,attributes:{},index:null}}c(d,"createBindingState");function p(O,V,N,B){let W=r.attributes,$=V.attributes,G=0,j=N.getAttributes();for(let X in j)if(j[X].location>=0){let vt=W[X],yt=$[X];if(yt===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(yt=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(yt=O.instanceColor)),vt===void 0||vt.attribute!==yt||yt&&vt.data!==yt.data)return!0;G++}return r.attributesNum!==G||r.index!==B}c(p,"needsUpdate");function m(O,V,N,B){let W={},$=V.attributes,G=0,j=N.getAttributes();for(let X in j)if(j[X].location>=0){let vt=$[X];vt===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(vt=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(vt=O.instanceColor));let yt={};yt.attribute=vt,vt&&vt.data&&(yt.data=vt.data),W[X]=yt,G++}r.attributes=W,r.attributesNum=G,r.index=B}c(m,"saveCache");function y(){let O=r.newAttributes;for(let V=0,N=O.length;V<N;V++)O[V]=0}c(y,"initAttributes");function g(O){x(O,0)}c(g,"enableAttribute");function x(O,V){let N=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;N[O]=1,B[O]===0&&(i.enableVertexAttribArray(O),B[O]=1),W[O]!==V&&(i.vertexAttribDivisor(O,V),W[O]=V)}c(x,"enableAttributeAndDivisor");function M(){let O=r.newAttributes,V=r.enabledAttributes;for(let N=0,B=V.length;N<B;N++)V[N]!==O[N]&&(i.disableVertexAttribArray(N),V[N]=0)}c(M,"disableUnusedAttributes");function E(O,V,N,B,W,$,G){G===!0?i.vertexAttribIPointer(O,V,N,W,$):i.vertexAttribPointer(O,V,N,B,W,$)}c(E,"vertexAttribPointer");function A(O,V,N,B){y();let W=B.attributes,$=N.getAttributes(),G=V.defaultAttributeValues;for(let j in $){let X=$[j];if(X.location>=0){let Q=W[j];if(Q===void 0&&(j==="instanceMatrix"&&O.instanceMatrix&&(Q=O.instanceMatrix),j==="instanceColor"&&O.instanceColor&&(Q=O.instanceColor)),Q!==void 0){let vt=Q.normalized,yt=Q.itemSize,Xt=t.get(Q);if(Xt===void 0)continue;let K=Xt.buffer,mt=Xt.type,St=Xt.bytesPerElement,Ct=mt===i.INT||mt===i.UNSIGNED_INT||Q.gpuType===fl;if(Q.isInterleavedBufferAttribute){let gt=Q.data,kt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Te=Q.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Pt=0;Pt<X.locationSize;Pt++)x(X.location+Pt,gt.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Pt=0;Pt<X.locationSize;Pt++)g(X.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Pt=0;Pt<X.locationSize;Pt++)E(X.location+Pt,yt/X.locationSize,mt,vt,kt*St,(Te+yt/X.locationSize*Pt)*St,Ct)}else{if(Q.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)x(X.location+gt,Q.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let gt=0;gt<X.locationSize;gt++)g(X.location+gt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let gt=0;gt<X.locationSize;gt++)E(X.location+gt,yt/X.locationSize,mt,vt,yt*St,yt/X.locationSize*gt*St,Ct)}}else if(G!==void 0){let vt=G[j];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(X.location,vt);break;case 3:i.vertexAttrib3fv(X.location,vt);break;case 4:i.vertexAttrib4fv(X.location,vt);break;default:i.vertexAttrib1fv(X.location,vt)}}}}M()}c(A,"setupVertexAttributes");function C(){D();for(let O in n){let V=n[O];for(let N in V){let B=V[N];for(let W in B){let $=B[W];for(let G in $)u($[G].object),delete $[G];delete B[W]}}delete n[O]}}c(C,"dispose");function b(O){if(n[O.id]===void 0)return;let V=n[O.id];for(let N in V){let B=V[N];for(let W in B){let $=B[W];for(let G in $)u($[G].object),delete $[G];delete B[W]}}delete n[O.id]}c(b,"releaseStatesOfGeometry");function v(O){for(let V in n){let N=n[V];for(let B in N){let W=N[B];if(W[O.id]===void 0)continue;let $=W[O.id];for(let G in $)u($[G].object),delete $[G];delete W[O.id]}}}c(v,"releaseStatesOfProgram");function w(O){for(let V in n){let N=n[V],B=O.isInstancedMesh===!0?O.id:0,W=N[B];if(W!==void 0){for(let $ in W){let G=W[$];for(let j in G)u(G[j].object),delete G[j];delete W[$]}delete N[B],Object.keys(N).length===0&&delete n[V]}}}c(w,"releaseStatesOfObject");function D(){P(),a=!0,r!==s&&(r=s,h(r.object))}c(D,"reset");function P(){s.geometry=null,s.program=null,s.wireframe=!1}return c(P,"resetDefaultState"),{setup:o,reset:D,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}c(Y_,"WebGLBindingStates");function K_(i,t,e){let n;function s(l){n=l}c(s,"setMode");function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}c(r,"render");function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}c(a,"renderInstances");function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}c(o,"renderMultiDraw"),this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}c(K_,"WebGLBufferRenderer");function J_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}c(r,"getMaxAnisotropy");function a(v){return!(v!==Zn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}c(a,"textureFormatReadable");function o(v){let w=v===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==xn&&v!==Nn&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}c(o,"textureTypeReadable");function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}c(l,"getMaxPrecision");let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(Ot("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:A,maxSamples:C,samples:b}}c(J_,"WebGLCapabilities");function $_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,p){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):h();else{let M=r?0:n,E=M*4,A=x.clippingState||null;l.value=A,A=u(m,d,E,p);for(let C=0;C!==E;++C)A[C]=e[C];x.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}c(h,"resetGlobalState");function u(f,d,p,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=p+y*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<x)&&(g=new Float32Array(x));for(let E=0,A=p;E!==y;++E,A+=4)a.copy(f[E]).applyMatrix4(M,o),a.normal.toArray(g,A),g[A+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}c(u,"projectPlanes")}c($_,"WebGLClipping");var Vm=256,j_=3,Q_=20,og=256,lg=16,tS=3,eS=new z,nS=new Jt,ic=class ic{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=eS}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(nS));let g=new mr(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vm,Kl(t))}_fromTexture(t,e){t.mapping===Ci||t.mapping===Ji?this._setSize(t.image.length===0?Vm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tc(t,!1,!1),n=Math.log2(t)-j_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iS(),this._integrationMaterial=sS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lg);for(let a=0;a<=n;a++){let o=ic.lodToRoughness(a,n);if(a>n-tS)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(og*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};c(ic,"PMREMGenerator");var ec=ic;function iS(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${og}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}c(iS,"_getGGXMaterial");function sS(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}c(sS,"_getIntegrationMaterial");function rS(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}c(rS,"_getBlurMaterial");function aS(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}c(s,"get");function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===oa||p===la)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new xa(m.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",h),o(y.texture,d.mapping)}else return null}}return d}c(r,"getCube");function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===oa||p===la,y=p===Ci||p===Ji;if(m||y){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new ec(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let M=d.image;return m&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new ec(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}c(a,"getPMREM");function o(d,p){return p===oa?d.mapping=Ci:p===la&&(d.mapping=Ji),d}c(o,"mapTextureMapping");function l(d){let p=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}c(l,"isCubeTextureComplete");function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}c(h,"onCubemapDispose");function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}c(u,"onPMREMDispose");function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return c(f,"dispose"),{get:s,dispose:f}}c(aS,"WebGLEnvironments");function oS(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return c(e,"getExtension"),{has:c(function(n){return e(n)!==null},"has"),init:c(function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},"init"),get:c(function(n){let s=e(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s},"get")}}c(oS,"WebGLExtensions");function lS(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}c(o,"onGeometryDispose");function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}c(l,"destroyGeometry");function h(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}c(h,"get");function u(m){let y=m.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}c(u,"update");function f(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,E=g.count>=65535?jr:$r,A=new E(Math.ceil(M/3)*6,1),C=A.array;if(y!==null){let v=y.array;x=y.version;for(let w=0,D=0;w<M;w+=3){let P=v[w+0],O=v[w+1],V=v[w+2];C[D++]=P,C[D++]=O,C[D++]=O,C[D++]=V,C[D++]=V,C[D++]=P}}else{x=g.version;for(let v=0,w=0;v<M;v+=3){let D=v+0,P=v+1,O=v+2;C[w++]=D,C[w++]=P,C[w++]=P,C[w++]=O,C[w++]=O,C[w++]=D}}A.version=x;let b=r.get(m);b&&t.remove(b),r.set(m,A)}c(f,"updateWireframeAttribute");function d(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}c(d,"getWireframeAttribute");function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return c(p,"dispose"),{get:h,update:u,getWireframeAttribute:d,dispose:p}}c(lS,"WebGLGeometries");function cS(i,t,e){let n;function s(f){n=f}c(s,"setMode");let r,a;function o(f){r=f.type,a=f.bytesPerElement}c(o,"setIndex");function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}c(l,"render");function h(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}c(h,"renderInstances");function u(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let y=0;for(let g=0;g<p;g++)y+=d[g];e.update(y,n,1)}c(u,"renderMultiDraw"),this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}c(cS,"WebGLIndexedBufferRenderer");function hS(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}c(n,"update");function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return c(s,"reset"),{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}c(hS,"WebGLInfo");function uS(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let D=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",D)};c(D,"disposeTexture"),d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;p===!0&&(E=1),m===!0&&(E=2),y===!0&&(E=3);let A=o.attributes.position.count*E,C=1;A>t.maxTextureSize&&(C=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let b=new Float32Array(A*C*4*f),v=new Zr(b,A,C,f);v.type=Nn,v.needsUpdate=!0;let w=E*4;for(let P=0;P<f;P++){let O=g[P],V=x[P],N=M[P],B=A*C*4*P;for(let W=0;W<O.count;W++){let $=W*w;p===!0&&(s.fromBufferAttribute(O,W),b[B+$+0]=s.x,b[B+$+1]=s.y,b[B+$+2]=s.z,b[B+$+3]=0),m===!0&&(s.fromBufferAttribute(V,W),b[B+$+4]=s.x,b[B+$+5]=s.y,b[B+$+6]=s.z,b[B+$+7]=0),y===!0&&(s.fromBufferAttribute(N,W),b[B+$+8]=s.x,b[B+$+9]=s.y,b[B+$+10]=s.z,b[B+$+11]=N.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new Ht(A,C)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<h.length;y++)p+=h[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return c(r,"update"),{update:r}}c(uS,"WebGLMorphtargets");function dS(i,t,e,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,f=h.geometry,d=t.get(h,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let p=h.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}c(a,"update");function o(){r=new WeakMap}c(o,"dispose");function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return c(l,"onInstancedMeshDispose"),{update:a,dispose:o}}c(dS,"WebGLObjects");var fS={[Eh]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Ph]:"ACES_FILMIC_TONE_MAPPING",[Lh]:"AGX_TONE_MAPPING",[Nh]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};function pS(i,t,e,n,s,r){let a=new mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new Ln;u.setAttribute("position",new In([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new In([0,2,0,0,2,0],2));let f=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new on(u,f),p=new jo(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,M=null,E=[],A=!1,C=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let w=0;w<E.length;w++){let D=E[w];D.setSize&&D.setSize(b,v)}},this.setEffects=function(b){E=b,A=E.length>0&&E[0].isRenderPass===!0;let v=a.width,w=a.height;E.length>0&&o===null&&(o=new mn(v,w,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(v,w,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(P=>P.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&h===null&&(h=new Ei(v,w),r===!0&&(h.format=di,h.type=Rs)),a.dispose(),a.depthTexture=D?h:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let P=0;P<E.length;P++){let O=E[P];O.setSize&&O.setSize(v,w),D&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(b,v){if(g||b.toneMapping===ui&&E.length===0)return!1;if(M=v,v!==null){let w=v.width,D=v.height;(a.width!==w||a.height!==D)&&this.setSize(w,D)}return A===!1&&b.setRenderTarget(a),x=b.toneMapping,b.toneMapping=ui,!0},this.hasRenderPass=function(){return A},this.end=function(b){b.toneMapping=x,g=!0;let v=performance.now(),w=(v-C)/1e3;C=v;let D=a,P=o;for(let O=0;O<E.length;O++){let V=E[O];V.enabled!==!1&&(V.render(b,P,D,w),V.needsSwap!==!1&&(D=P,P=P===o?l:o))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,f.defines={},Wt.getTransfer(m)===jt&&(f.defines.SRGB_TRANSFER="");let O=fS[y];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(M),b.render(d,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),f.dispose()}}c(pS,"WebGLOutput");var cg=new ze,hg=new Ei(1,1),ug=new na(1),dg=new Zr,fg=new Oo,pg=new ta,Hm=[],Gm=[],Wm=new Float32Array(16),Xm=new Float32Array(9),qm=new Float32Array(4);function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hm[s];if(r===void 0&&(r=new Float32Array(s),Hm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}c(Sr,"flatten");function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}c(Pe,"arraysEqual");function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}c(Ie,"copyArray");function sc(i,t){let e=Gm[t];e===void 0&&(e=new Int32Array(t),Gm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}c(sc,"allocTexUnits");function mS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}c(mS,"setValueV1f");function gS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}c(gS,"setValueV2f");function xS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}c(xS,"setValueV3f");function vS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}c(vS,"setValueV4f");function yS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;qm.set(n),i.uniformMatrix2fv(this.addr,!1,qm),Ie(e,n)}}c(yS,"setValueM2");function _S(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Xm.set(n),i.uniformMatrix3fv(this.addr,!1,Xm),Ie(e,n)}}c(_S,"setValueM3");function SS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Wm.set(n),i.uniformMatrix4fv(this.addr,!1,Wm),Ie(e,n)}}c(SS,"setValueM4");function bS(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}c(bS,"setValueV1i");function MS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}c(MS,"setValueV2i");function wS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}c(wS,"setValueV3i");function TS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}c(TS,"setValueV4i");function AS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}c(AS,"setValueV1ui");function ES(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}c(ES,"setValueV2ui");function CS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}c(CS,"setValueV3ui");function RS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}c(RS,"setValueV4ui");function rc(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}c(rc,"initShadowTexture");function PS(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rc(hg):r=cg,e.setTexture2D(t||r,s)}c(PS,"setValueT1");function IS(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fg,s)}c(IS,"setValueT3D1");function LS(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rc(ug):r=pg,e.setTextureCube(t||r,s)}c(LS,"setValueT6");function NS(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dg,s)}c(NS,"setValueT2DArray1");function DS(i){switch(i){case 5126:return mS;case 35664:return gS;case 35665:return xS;case 35666:return vS;case 35674:return yS;case 35675:return _S;case 35676:return SS;case 5124:case 35670:return bS;case 35667:case 35671:return MS;case 35668:case 35672:return wS;case 35669:case 35673:return TS;case 5125:return AS;case 36294:return ES;case 36295:return CS;case 36296:return RS;case 35678:case 36198:case 36298:case 36306:case 35682:return PS;case 35679:case 36299:case 36307:return IS;case 35680:case 36300:case 36308:case 36293:return LS;case 36289:case 36303:case 36311:case 36292:return NS}}c(DS,"getSingularSetter");function OS(i,t){i.uniform1fv(this.addr,t)}c(OS,"setValueV1fArray");function FS(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}c(FS,"setValueV2fArray");function US(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}c(US,"setValueV3fArray");function kS(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}c(kS,"setValueV4fArray");function zS(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}c(zS,"setValueM2Array");function BS(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}c(BS,"setValueM3Array");function VS(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}c(VS,"setValueM4Array");function HS(i,t){i.uniform1iv(this.addr,t)}c(HS,"setValueV1iArray");function GS(i,t){i.uniform2iv(this.addr,t)}c(GS,"setValueV2iArray");function WS(i,t){i.uniform3iv(this.addr,t)}c(WS,"setValueV3iArray");function XS(i,t){i.uniform4iv(this.addr,t)}c(XS,"setValueV4iArray");function qS(i,t){i.uniform1uiv(this.addr,t)}c(qS,"setValueV1uiArray");function ZS(i,t){i.uniform2uiv(this.addr,t)}c(ZS,"setValueV2uiArray");function YS(i,t){i.uniform3uiv(this.addr,t)}c(YS,"setValueV3uiArray");function KS(i,t){i.uniform4uiv(this.addr,t)}c(KS,"setValueV4uiArray");function JS(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rc(hg):a=cg;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}c(JS,"setValueT1Array");function $S(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fg,r[a])}c($S,"setValueT3DArray");function jS(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rc(ug):a=pg;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}c(jS,"setValueT6Array");function QS(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dg,r[a])}c(QS,"setValueT2DArrayArray");function tb(i){switch(i){case 5126:return OS;case 35664:return FS;case 35665:return US;case 35666:return kS;case 35674:return zS;case 35675:return BS;case 35676:return VS;case 5124:case 35670:return HS;case 35667:case 35671:return GS;case 35668:case 35672:return WS;case 35669:case 35673:return XS;case 5125:return qS;case 36294:return ZS;case 36295:return YS;case 36296:return KS;case 35678:case 36198:case 36298:case 36306:case 35682:return JS;case 35679:case 36299:case 36307:return $S;case 35680:case 36300:case 36308:case 36293:return jS;case 36289:case 36303:case 36311:case 36292:return QS}}c(tb,"getPureArraySetter");var gd=class gd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=DS(e.type)}};c(gd,"SingleUniform");var rd=gd,xd=class xd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tb(e.type)}};c(xd,"PureArrayUniform");var ad=xd,vd=class vd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}};c(vd,"StructuredUniform");var od=vd,nd=/(\w+)(\])?(\[|\.)?/g;function Zm(i,t){i.seq.push(t),i.map[t.id]=t}c(Zm,"addUniform");function eb(i,t,e){let n=i.name,s=n.length;for(nd.lastIndex=0;;){let r=nd.exec(n),a=nd.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Zm(e,h===void 0?new rd(o,i,t):new ad(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new od(o),Zm(e,f)),e=f}}}c(eb,"parseUniform");var yd=class yd{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);eb(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};c(yd,"WebGLUniforms");var yr=yd;function Ym(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}c(Ym,"WebGLShader");var nb=37297,ib=0;function sb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}c(sb,"handleSource");var Km=new Ft;function rb(i){Wt._getMatrix(Km,Wt.workingColorSpace,i);let t=`mat3( ${Km.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}c(rb,"getEncodingComponents");function Jm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sb(i.getShaderSource(t),o)}else return r}c(Jm,"getShaderErrors");function ab(i,t){let e=rb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}c(ab,"getTexelEncodingFunction");var ob={[Eh]:"Linear",[Ch]:"Reinhard",[Rh]:"Cineon",[Ph]:"ACESFilmic",[Lh]:"AgX",[Nh]:"Neutral",[Ih]:"Custom"};function lb(i,t){let e=ob[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}c(lb,"getToneMappingFunction");var jl=new z;function cb(){Wt.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),t=jl.y.toFixed(4),e=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}c(cb,"getLuminanceFunction");function hb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}c(hb,"generateVertexExtensions");function ub(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}c(ub,"generateDefines");function db(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}c(db,"fetchAttributeLocations");function ga(i){return i!==""}c(ga,"filterEmptyLine");function $m(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}c($m,"replaceLightNums");function jm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}c(jm,"replaceClippingPlaneNums");var fb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(i){return i.replace(fb,pb)}c(ld,"resolveIncludes");function pb(i,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ld(e)}c(pb,"includeReplacer");var mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qm(i){return i.replace(mb,gb)}c(Qm,"unrollLoops");function gb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}c(gb,"loopReplacer");function tg(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}c(tg,"generatePrecision");var xb={[aa]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function vb(i){return xb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}c(vb,"generateShadowMapTypeDefine");var yb={[Ji]:"ENVMAP_MODE_REFRACTION"};function _b(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}c(_b,"generateEnvMapModeDefine");var Sb={[Ah]:"ENVMAP_BLENDING_MULTIPLY",[xm]:"ENVMAP_BLENDING_MIX",[vm]:"ENVMAP_BLENDING_ADD"};function bb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sb[i.combine]||"ENVMAP_BLENDING_NONE"}c(bb,"generateEnvMapBlendingDefine");function Mb(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=vb(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_b(e),f=bb(e),d=hb(e),p=ub(r),m=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ga).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ga).join(`
`),g.length>0&&(g+=`
`)):(y=[tg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),g=[tg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Vt.tonemapping_pars_fragment:"",e.toneMapping!==ui?lb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,ab("linearToOutputTexel",e.outputColorSpace),cb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),a=ld(a),a=$m(a,e),a=jm(a,e),o=ld(o),o=$m(o,e),o=jm(o,e),a=Qm(a),o=Qm(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=x+y+a,E=x+g+o,A=Ym(s,s.VERTEX_SHADER,M),C=Ym(s,s.FRAGMENT_SHADER,E);s.attachShader(m,A),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(A)||"",N=s.getShaderInfoLog(C)||"",B=O.trim(),W=V.trim(),$=N.trim(),G=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,C);else{let X=Jm(s,A,"vertex"),Q=Jm(s,C,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+X+`
`+Q)}else B!==""?Ot("WebGLProgram: Program Info Log:",B):(W===""||$==="")&&(j=!1);j&&(P.diagnostics={runnable:G,programLog:B,vertexShader:{log:W,prefix:y},fragmentShader:{log:$,prefix:g}})}s.deleteShader(A),s.deleteShader(C),v=new yr(s,m),w=db(s,m)}c(b,"onFirstUse");let v;this.getUniforms=function(){return v===void 0&&b(this),v};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,nb)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ib++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=C,this}c(Mb,"WebGLProgram");var wb=0,_d=class _d{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hd(t),e.set(t,n)),n}};c(_d,"WebGLShaderCache");var cd=_d,Sd=class Sd{constructor(t){this.id=wb++,this.code=t,this.usedTimes=0}};c(Sd,"WebGLShaderStage");var hd=Sd;function Tb(i){return i===$i||i===fa||i===pa}c(Tb,"isPackedRGFormat");function Ab(i,t,e,n,s,r){let a=new Yr,o=new cd,l=new Set,h=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}c(p,"getChannel");function m(v,w,D,P,O,V){let N=P.fog,B=O.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||W,$),j=d[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Ot("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,vt=Q!==void 0?Q.length:0,yt=0;B.morphAttributes.position!==void 0&&(yt=1),B.morphAttributes.normal!==void 0&&(yt=2),B.morphAttributes.color!==void 0&&(yt=3);let Xt,K,mt,St;if(j){let dt=pi[j];Xt=dt.vertexShader,K=dt.fragmentShader}else{Xt=v.vertexShader,K=v.fragmentShader;let dt=o.getVertexShaderStage(v),Bt=o.getFragmentShaderStage(v);o.update(v,dt,Bt),mt=dt.id,St=Bt.id}let Ct=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),kt=O.isInstancedMesh===!0,Te=O.isBatchedMesh===!0,Pt=!!v.map,te=!!v.matcap,he=!!G,qt=he&&G.isPMREMTexture===!0,Ue=!!v.aoMap,ye=!!v.lightMap,Tn=!!v.bumpMap&&v.wireframe===!1,ue=!!v.normalMap,Un=!!v.displacementMap,ke=!!v.emissiveMap,un=!!v.metalnessMap,An=!!v.roughnessMap,En=v.anisotropy>0,L=v.clearcoat>0,Cn=v.diffuseRoughness>0,de=v.dispersion>0,fe=v.retroreflectivity>0,at=v.iridescence>0,Ce=v.sheen>0,It=v.transmission>0,Ut=En&&!!v.anisotropyMap,T=L&&!!v.clearcoatMap,_=L&&!!v.clearcoatNormalMap,F=L&&!!v.clearcoatRoughnessMap,tt=Cn&&!!v.diffuseRoughnessMap,J=at&&!!v.iridescenceMap,st=at&&!!v.iridescenceThicknessMap,ot=Ce&&!!v.sheenColorMap,Z=Ce&&!!v.sheenRoughnessMap,Y=!!v.specularMap,rt=!!v.specularColorMap,_t=!!v.specularIntensityMap,R=It&&!!v.transmissionMap,q=It&&!!v.thicknessMap,et=!!v.gradientMap,it=!!v.alphaMap,ht=v.alphaTest>0,ut=!!v.alphaHash,Lt=!!v.extensions,nt=ui;v.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(nt=i.toneMapping);let zt=qt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,At={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Xt,fragmentShader:K,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Te,batchingColor:Te&&O._colorsTexture!==null,instancing:kt,instancingColor:kt&&O.instanceColor!==null,instancingMorph:kt&&O.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:te,envMap:he,envMapMode:he&&G.mapping,envMapPMREM:qt,envMapMaxLod:qt?zt.length-1:null,envMapSize:qt?zt[0].width:null,aoMap:Ue,lightMap:ye,bumpMap:Tn,normalMap:ue,displacementMap:Un,emissiveMap:ke,normalMapObjectSpace:ue&&v.normalMapType===Sm,normalMapTangentSpace:ue&&v.normalMapType===Gh,packedNormalMap:ue&&v.normalMapType===Gh&&Tb(v.normalMap.format),metalnessMap:un,roughnessMap:An,anisotropy:En,anisotropyMap:Ut,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:F,diffuseRoughness:Cn,diffuseRoughnessMap:tt,dispersion:de,retroreflection:fe,iridescence:at,iridescenceMap:J,iridescenceThicknessMap:st,sheen:Ce,sheenColorMap:ot,sheenRoughnessMap:Z,specularMap:Y,specularColorMap:rt,specularIntensityMap:_t,transmission:It,transmissionMap:R,thicknessMap:q,gradientMap:et,opaque:v.transparent===!1&&v.blending===xr&&v.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:ut,combine:v.combine,mapUv:Pt&&p(v.map.channel),aoMapUv:Ue&&p(v.aoMap.channel),lightMapUv:ye&&p(v.lightMap.channel),bumpMapUv:Tn&&p(v.bumpMap.channel),normalMapUv:ue&&p(v.normalMap.channel),displacementMapUv:Un&&p(v.displacementMap.channel),emissiveMapUv:ke&&p(v.emissiveMap.channel),metalnessMapUv:un&&p(v.metalnessMap.channel),roughnessMapUv:An&&p(v.roughnessMap.channel),anisotropyMapUv:Ut&&p(v.anisotropyMap.channel),clearcoatMapUv:T&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:st&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(v.sheenRoughnessMap.channel),specularMapUv:Y&&p(v.specularMap.channel),specularColorMapUv:rt&&p(v.specularColorMap.channel),specularIntensityMapUv:_t&&p(v.specularIntensityMap.channel),transmissionMapUv:R&&p(v.transmissionMap.channel),thicknessMapUv:q&&p(v.thicknessMap.channel),alphaMapUv:it&&p(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ue||En),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(Pt||it),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:yt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&Wt.getTransfer(v.map.colorSpace)===jt,decodeVideoTextureEmissive:ke&&v.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(v.emissiveMap.colorSpace)===jt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ln,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Lt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&v.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}c(m,"getParameters");function y(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)w.push(D),w.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(g(w,v),x(w,v)),w.push(v.customProgramCacheKey),w.join()}c(y,"getProgramCacheKey");function g(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}c(g,"getProgramCacheKeyParameters");function x(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}c(x,"getProgramCacheKeyBooleans");function M(v){let w=d[v.type],D;if(w){let P=pi[w];D=Om.clone(P.uniforms)}else D=v.uniforms;return D}c(M,"getUniforms");function E(v,w){let D=u.get(w);return D!==void 0?++D.usedTimes:(D=new Mb(i,w,v,s),h.push(D),u.set(w,D)),D}c(E,"acquireProgram");function A(v){if(--v.usedTimes===0){let w=h.indexOf(v);h[w]=h[h.length-1],h.pop(),u.delete(v.cacheKey),v.destroy()}}c(A,"releaseProgram");function C(v){o.remove(v)}c(C,"releaseShaderCache");function b(){o.dispose()}return c(b,"dispose"),{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:b}}c(Ab,"WebGLPrograms");function Eb(){let i=new WeakMap;function t(a){return i.has(a)}c(t,"has");function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}c(e,"get");function n(a){i.delete(a)}c(n,"remove");function s(a,o,l){i.get(a)[o]=l}c(s,"update");function r(){i=new WeakMap}return c(r,"dispose"),{has:t,get:e,remove:n,update:s,dispose:r}}c(Eb,"WebGLProperties");function Cb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}c(Cb,"painterSortStable");function eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}c(eg,"reversePainterSortStable");function ng(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}c(r,"init");function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}c(a,"materialVariant");function o(d,p,m,y,g,x){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},i[t]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=m,M.materialVariant=a(d),M.groupOrder=y,M.renderOrder=d.renderOrder,M.z=g,M.group=x),t++,M}c(o,"getNextRenderItem");function l(d,p,m,y,g,x,M){M.reversedDepth===!0&&(g=-g);let E=o(d,p,m,y,g,x);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):e.push(E)}c(l,"push");function h(d,p,m,y,g,x){let M=o(d,p,m,y,g,x);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}c(h,"unshift");function u(d,p){e.length>1&&e.sort(d||Cb),n.length>1&&n.sort(p||eg),s.length>1&&s.sort(p||eg)}c(u,"sort");function f(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return c(f,"finish"),{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:f,sort:u}}c(ng,"WebGLRenderList");function Rb(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ng,i.set(n,[a])):s>=r.length?(a=new ng,r.push(a)):a=r[s],a}c(t,"get");function e(){i=new WeakMap}return c(e,"dispose"),{get:t,dispose:e}}c(Rb,"WebGLRenderLists");function Pb(){let i={};return{get:c(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Jt};break;case"SpotLight":e={position:new z,direction:new z,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e},"get")}}c(Pb,"UniformsCache");function Ib(){let i={};return{get:c(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e},"get")}}c(Ib,"ShadowUniformsCache");var Lb=0;function Nb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}c(Nb,"shadowCastingAndTexturingLightsFirst");function Db(i){let t=new Pb,e=Ib(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new pe,a=new pe;function o(h){let u=0,f=0,d=0,p=0,m=0,y=0,g=0,x=0,M=0,E=0,A=0,C=0,b=0,v=0,w=0,D=0;h.sort(Nb);for(let O=0,V=h.length;O<V;O++){let N=h[O],B=N.color,W=N.intensity,$=N.distance,G=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===$i?G=N.shadow.map.texture:G=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=B.r*W,f+=B.g*W,d+=B.b*W;else if(N.isSunLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,Q=e.get(N);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=G;let vt=X.getViewportCount();for(let yt=0;yt<vt;yt++)n.sunShadowMatrix[y+yt]=X.getMatrix(yt),n.sunShadowCascade[y+yt]=X._cascadeData[yt];y+=vt,m++}n.sun[p]=j,p++}else if(N.isDirectionalLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,Q=e.get(N);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=N.shadow.matrix,C++}n.directional[g]=j,g++}else if(N.isSpotLight){let j=t.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(B).multiplyScalar(W),j.distance=$,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,n.spot[M]=j;let X=N.shadow;if(N.map&&(n.spotLightMap[w]=N.map,w++,X.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[M]=X.matrix,N.castShadow){let Q=e.get(N);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=G,v++}M++}else if(N.isRectAreaLight){let j=t.get(N);j.color.copy(B).multiplyScalar(W),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=j,E++}else if(N.isPointLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let X=N.shadow,Q=e.get(N);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=N.shadow.matrix,b++}n.point[x]=j,x++}else if(N.isHemisphereLight){let j=t.get(N);j.skyColor.copy(N.color).multiplyScalar(W),j.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[A]=j,A++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==x||P.spotLength!==M||P.rectAreaLength!==E||P.hemiLength!==A||P.numSunShadows!==m||P.numDirectionalShadows!==C||P.numPointShadows!==b||P.numSpotShadows!==v||P.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=g,n.spot.length=M,n.rectArea.length=E,n.point.length=x,n.hemi.length=A,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,P.sunLength=p,P.directionalLength=g,P.pointLength=x,P.spotLength=M,P.rectAreaLength=E,P.hemiLength=A,P.numSunShadows=m,P.numDirectionalShadows=C,P.numPointShadows=b,P.numSpotShadows=v,P.numSpotMaps=w,n.version=Lb++)}c(o,"setup");function l(h,u){let f=0,d=0,p=0,m=0,y=0,g=0,x=u.matrixWorldInverse;for(let M=0,E=h.length;M<E;M++){let A=h[M];if(A.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(x),f++}else if(A.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),d++}else if(A.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),m++}else if(A.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(x),a.identity(),r.copy(A.matrixWorld),r.premultiply(x),a.extractRotation(r),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(x),p++}else if(A.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(x),g++}}}return c(l,"setupView"),{setup:o,setupView:l,state:n}}c(Db,"WebGLLights");function ig(i){let t=new Db(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}c(r,"init");function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}c(a,"pushLight");function o(f){n.push(f)}c(o,"pushShadow");function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}c(l,"setupLights");function h(f){t.setupView(e,f)}c(h,"setupLightsView");let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}c(ig,"WebGLRenderState");function Ob(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ig(i),t.set(s,[o])):r>=a.length?(o=new ig(i),a.push(o)):o=a[r],o}c(e,"get");function n(){t=new WeakMap}return c(n,"dispose"),{get:e,dispose:n}}c(Ob,"WebGLRenderStates");var Fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ub=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],zb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],sg=new pe,ma=new z,id=new z;function Bb(i,t,e){let n=new Ts,s=new Ht,r=new Ht,a=new oe,o=new Bo,l=new Vo,h={},u=e.maxTextureSize,f={[hi]:en,[en]:hi,[ln]:ln},d=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Fb,fragmentShader:Ub}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ln;m.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new on(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let x=this.type;this.render=function(b,v,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===jp&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Es),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let N=x!==this.type;N&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=b.length;B<W;B++){let $=b[B],G=$.shadow;if(G===void 0){Ot("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();s.multiply(j),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===gr){if($.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new mn(s.x,s.y,{format:$i,type:qn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new Ei(s.x,s.y,Nn),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=ai,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ge,G.map.depthTexture.magFilter=ge}else $.isPointLight?(G.map=new xa(s.x),G.map.depthTexture=new na(s.x,Xn)):(G.map=new mn(s.x,s.y),G.map.depthTexture=new Ei(s.x,s.y,Xn)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=ai,this.type===aa?(G.map.depthTexture.compareFunction=X?Xh:Wh,G.map.depthTexture.minFilter=tn,G.map.depthTexture.magFilter=tn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ge,G.map.depthTexture.magFilter=ge);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,w);let vt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let yt=0;yt<Q;yt++){let Xt=G.getCamera(yt);if($.isPointLight){let K=G.camera,mt=G.matrix,St=$.distance||K.far;St!==K.far&&(K.far=St,K.updateProjectionMatrix()),ma.setFromMatrixPosition($.matrixWorld),K.position.copy(ma),id.copy(K.position),id.add(kb[yt]),K.up.copy(zb[yt]),K.lookAt(id),K.updateMatrixWorld(),mt.makeTranslation(-ma.x,-ma.y,-ma.z),sg.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(sg,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(G.map),i.clear());let K=G.getViewport(yt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),V.viewport(a)}n=G.getFrustum(yt),A(v,w,Xt,$,vt,this.type)}G.isPointLightShadow!==!0&&this.type===gr&&M(G,w),G.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(D,P,O)};function M(b,v){let w=t.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new mn(s.x,s.y,{format:$i,type:qn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,w,d,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,w,p,y,null)}c(M,"VSMPass");function E(b,v,w,D){let P=null,O=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)P=O;else if(P=w.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=P.uuid,N=v.uuid,B=h[V];B===void 0&&(B={},h[V]=B);let W=B[N];W===void 0&&(W=P.clone(),B[N]=W,v.addEventListener("dispose",C)),P=W}if(P.visible=v.visible,P.wireframe=v.wireframe,D===gr?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:f[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let V=i.properties.get(P);V.light=w}return P}c(E,"getDepthMaterial");function A(b,v,w,D,P,O){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===gr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let B=t.update(b),W=b.material;if(Array.isArray(W)){let $=B.groups;for(let G=0,j=$.length;G<j;G++){let X=$[G],Q=W[X.materialIndex];if(Q&&Q.visible){let vt=E(b,Q,D,O);b.onBeforeShadow(i,b,v,w,B,vt,X),i.renderBufferDirect(w,null,B,vt,b,X),b.onAfterShadow(i,b,v,w,B,vt,X)}}}else if(W.visible){let $=E(b,W,D,O);b.onBeforeShadow(i,b,v,w,B,$,null),i.renderBufferDirect(w,null,B,$,b,null),b.onAfterShadow(i,b,v,w,B,$,null)}}let N=b.children;for(let B=0,W=N.length;B<W;B++)A(N[B],v,w,D,P,O)}c(A,"renderObject");function C(b){b.target.removeEventListener("dispose",C);for(let w in h){let D=h[w],P=b.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}c(C,"onMaterialDispose")}c(Bb,"WebGLShadowMap");function Vb(i,t){function e(){let R=!1,q=new oe,et=null,it=new oe(0,0,0,0);return{setMask:c(function(ht){et!==ht&&!R&&(i.colorMask(ht,ht,ht,ht),et=ht)},"setMask"),setLocked:c(function(ht){R=ht},"setLocked"),setClear:c(function(ht,ut,Lt,nt,zt){zt===!0&&(ht*=nt,ut*=nt,Lt*=nt),q.set(ht,ut,Lt,nt),it.equals(q)===!1&&(i.clearColor(ht,ut,Lt,nt),it.copy(q))},"setClear"),reset:c(function(){R=!1,et=null,it.set(-1,0,0,0)},"reset")}}c(e,"ColorBuffer");function n(){let R=!1,q=!1,et=null,it=null,ht=null;return{setReversed:c(function(ut){if(q!==ut){let Lt=t.get("EXT_clip_control");ut?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),q=ut;let nt=ht;ht=null,this.setClear(nt)}},"setReversed"),getReversed:c(function(){return q},"getReversed"),setTest:c(function(ut){ut?gt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},"setTest"),setMask:c(function(ut){et!==ut&&!R&&(i.depthMask(ut),et=ut)},"setMask"),setFunc:c(function(ut){if(q&&(ut=Im[ut]),it!==ut){switch(ut){case bo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=ut}},"setFunc"),setLocked:c(function(ut){R=ut},"setLocked"),setClear:c(function(ut){ht!==ut&&(ht=ut,q&&(ut=1-ut),i.clearDepth(ut))},"setClear"),reset:c(function(){R=!1,et=null,it=null,ht=null,q=!1},"reset")}}c(n,"DepthBuffer");function s(){let R=!1,q=null,et=null,it=null,ht=null,ut=null,Lt=null,nt=null,zt=null;return{setTest:c(function(At){R||(At?gt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},"setTest"),setMask:c(function(At){q!==At&&!R&&(i.stencilMask(At),q=At)},"setMask"),setFunc:c(function(At,dt,Bt){(et!==At||it!==dt||ht!==Bt)&&(i.stencilFunc(At,dt,Bt),et=At,it=dt,ht=Bt)},"setFunc"),setOp:c(function(At,dt,Bt){(ut!==At||Lt!==dt||nt!==Bt)&&(i.stencilOp(At,dt,Bt),ut=At,Lt=dt,nt=Bt)},"setOp"),setLocked:c(function(At){R=At},"setLocked"),setClear:c(function(At){zt!==At&&(i.clearStencil(At),zt=At)},"setClear"),reset:c(function(){R=!1,q=null,et=null,it=null,ht=null,ut=null,Lt=null,nt=null,zt=null},"reset")}}c(s,"StencilBuffer");let r=new e,a=new n,o=new s,l={},h=new WeakMap,u={},f={},d={},p=new WeakMap,m=[],y=null,g=!1,x=null,M=null,E=null,A=null,C=null,b=null,v=null,w=new Jt(0,0,0),D=0,P=!1,O=null,V=null,N=null,B=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=j>=2);let Q=null,vt={},yt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),K=new oe().fromArray(yt),mt=new oe().fromArray(Xt);function St(R,q,et,it){let ht=new Uint8Array(4),ut=i.createTexture();i.bindTexture(R,ut),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<et;Lt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(q+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ut}c(St,"createTexture");let Ct={};Ct[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(cr),ue(!1),Un(_h),gt(i.CULL_FACE),ye(Es);function gt(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}c(gt,"enable");function kt(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}c(kt,"disable");function Te(R,q){return R===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[R]===q?!1:(i.bindFramebuffer(R,q),d[R]=q,!0)}c(Te,"bindFramebuffer");function Pt(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),d[R]||null}c(Pt,"getBoundFramebuffer");function te(R,q){let et=m,it=!1;if(R){et=p.get(q),et===void 0&&(et=[],p.set(q,et));let ht=R.textures;if(et.length!==ht.length||et[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Lt=ht.length;ut<Lt;ut++)et[ut]=i.COLOR_ATTACHMENT0+ut;et.length=ht.length,it=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,it=!0);it&&i.drawBuffers(et)}c(te,"drawBuffers");function he(R){return y!==R?(i.useProgram(R),y=R,!0):!1}c(he,"useProgram");let qt={[Cs]:i.FUNC_ADD,[tm]:i.FUNC_SUBTRACT,[em]:i.FUNC_REVERSE_SUBTRACT};qt[nm]=i.MIN,qt[im]=i.MAX;let Ue={[sm]:i.ZERO,[rm]:i.ONE,[am]:i.SRC_COLOR,[wh]:i.SRC_ALPHA,[dm]:i.SRC_ALPHA_SATURATE,[hm]:i.DST_COLOR,[lm]:i.DST_ALPHA,[om]:i.ONE_MINUS_SRC_COLOR,[Th]:i.ONE_MINUS_SRC_ALPHA,[um]:i.ONE_MINUS_DST_COLOR,[cm]:i.ONE_MINUS_DST_ALPHA,[fm]:i.CONSTANT_COLOR,[pm]:i.ONE_MINUS_CONSTANT_COLOR,[mm]:i.CONSTANT_ALPHA,[gm]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(R,q,et,it,ht,ut,Lt,nt,zt,At){if(R===Es){g===!0&&(kt(i.BLEND),g=!1);return}if(g===!1&&(gt(i.BLEND),g=!0),R!==Qp){if(R!==x||At!==P){if((M!==Cs||C!==Cs)&&(i.blendEquation(i.FUNC_ADD),M=Cs,C=Cs),At)switch(R){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Nt("WebGLState: Invalid blending: ",R);break}else switch(R){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",R);break}E=null,A=null,b=null,v=null,w.set(0,0,0),D=0,x=R,P=At}return}ht=ht||q,ut=ut||et,Lt=Lt||it,(q!==M||ht!==C)&&(i.blendEquationSeparate(qt[q],qt[ht]),M=q,C=ht),(et!==E||it!==A||ut!==b||Lt!==v)&&(i.blendFuncSeparate(Ue[et],Ue[it],Ue[ut],Ue[Lt]),E=et,A=it,b=ut,v=Lt),(nt.equals(w)===!1||zt!==D)&&(i.blendColor(nt.r,nt.g,nt.b,zt),w.copy(nt),D=zt),x=R,P=!1}c(ye,"setBlending");function Tn(R,q){R.side===ln?kt(i.CULL_FACE):gt(i.CULL_FACE);let et=R.side===en;q&&(et=!et),ue(et),R.blending===xr&&R.transparent===!1?ye(Es):ye(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let it=R.stencilWrite;o.setTest(it),it&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),un(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}c(Tn,"setMaterial");function ue(R){O!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),O=R)}c(ue,"setFlipSided");function Un(R){R!==Jp?(gt(i.CULL_FACE),R!==V&&(R===_h?i.cullFace(i.BACK):R===$p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),V=R}c(Un,"setCullFace");function ke(R){R!==N&&(G&&i.lineWidth(R),N=R)}c(ke,"setLineWidth");function un(R,q,et){R?(gt(i.POLYGON_OFFSET_FILL),(B!==q||W!==et)&&(B=q,W=et,a.getReversed()&&(q=-q,et=-et),i.polygonOffset(q,et))):kt(i.POLYGON_OFFSET_FILL)}c(un,"setPolygonOffset");function An(R){R?gt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}c(An,"setScissorTest");function En(R){R===void 0&&(R=i.TEXTURE0+$-1),Q!==R&&(i.activeTexture(R),Q=R)}c(En,"activeTexture");function L(R,q,et){et===void 0&&(Q===null?et=i.TEXTURE0+$-1:et=Q);let it=vt[et];it===void 0&&(it={type:void 0,texture:void 0},vt[et]=it),(it.type!==R||it.texture!==q)&&(Q!==et&&(i.activeTexture(et),Q=et),i.bindTexture(R,q||Ct[R]),it.type=R,it.texture=q)}c(L,"bindTexture");function Cn(){let R=vt[Q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}c(Cn,"unbindTexture");function de(){try{i.compressedTexImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}c(de,"compressedTexImage2D");function fe(){try{i.compressedTexImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}c(fe,"compressedTexImage3D");function at(){try{i.texSubImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}c(at,"texSubImage2D");function Ce(){try{i.texSubImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}c(Ce,"texSubImage3D");function It(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}c(It,"compressedTexSubImage2D");function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}c(Ut,"compressedTexSubImage3D");function T(){try{i.texStorage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}c(T,"texStorage2D");function _(){try{i.texStorage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}c(_,"texStorage3D");function F(){try{i.texImage2D(...arguments)}catch(R){Nt("WebGLState:",R)}}c(F,"texImage2D");function tt(){try{i.texImage3D(...arguments)}catch(R){Nt("WebGLState:",R)}}c(tt,"texImage3D");function J(R){return f[R]!==void 0?f[R]:i.getParameter(R)}c(J,"getParameter");function st(R,q){f[R]!==q&&(i.pixelStorei(R,q),f[R]=q)}c(st,"pixelStorei");function ot(R){K.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),K.copy(R))}c(ot,"scissor");function Z(R){mt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),mt.copy(R))}c(Z,"viewport");function Y(R,q){let et=h.get(q);et===void 0&&(et=new WeakMap,h.set(q,et));let it=et.get(R);it===void 0&&(it=i.getUniformBlockIndex(q,R.name),i.uniformBlockBinding(q,it,it),et.set(R,it))}c(Y,"updateUBOMapping");function rt(R,q,et){let ht=h.get(q).get(R);l[ht]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,et),l[ht]=et)}c(rt,"uniformBlockBinding");function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Q=null,vt={},d={},l={},p=new WeakMap,m=[],y=null,g=!1,x=null,M=null,E=null,A=null,C=null,b=null,v=null,w=new Jt(0,0,0),D=0,P=!1,O=null,V=null,N=null,B=null,W=null,K.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return c(_t,"reset"),{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:kt,bindFramebuffer:Te,getBoundFramebuffer:Pt,drawBuffers:te,useProgram:he,setBlending:ye,setMaterial:Tn,setFlipSided:ue,setCullFace:Un,setLineWidth:ke,setPolygonOffset:un,setScissorTest:An,activeTexture:En,bindTexture:L,unbindTexture:Cn,compressedTexImage2D:de,compressedTexImage3D:fe,texImage2D:F,texImage3D:tt,pixelStorei:st,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:rt,texStorage2D:T,texStorage3D:_,texSubImage2D:at,texSubImage3D:Ce,compressedTexSubImage2D:It,compressedTexSubImage3D:Ut,scissor:ot,viewport:Z,reset:_t}}c(Vb,"WebGLState");function Hb(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ht,u=new WeakMap,f=new Set,d,p=new WeakMap,m=new Set,y=new FinalizationRegistry(T=>m.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,_){return g?new OffscreenCanvas(T,_):Xr("canvas")}c(x,"createCanvas");function M(T,_,F){let tt=1,J=Ut(T);if((J.width>F||J.height>F)&&(tt=F/Math.max(J.width,J.height)),tt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let st=Math.floor(tt*J.width),ot=Math.floor(tt*J.height);d===void 0&&(d=x(st,ot));let Z=_?x(st,ot):d;return Z.width=st,Z.height=ot,Z.getContext("2d").drawImage(T,0,0,st,ot),Ot("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+st+"x"+ot+")."),Z}else return"data"in T&&Ot("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}c(M,"resizeImage");function E(T){return T.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}c(E,"textureNeedsGenerateMipmaps");function A(T){i.generateMipmap(T)}c(A,"generateMipmap");function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}c(C,"getTargetType");function b(T,_,F,tt,J,st=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ot;tt&&(ot=t.get("EXT_texture_norm16"),ot||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===i.RED&&(F===i.FLOAT&&(Z=i.R32F),F===i.HALF_FLOAT&&(Z=i.R16F),F===i.UNSIGNED_BYTE&&(Z=i.R8),F===i.UNSIGNED_SHORT&&ot&&(Z=ot.R16_EXT),F===i.SHORT&&ot&&(Z=ot.R16_SNORM_EXT)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.R8UI),F===i.UNSIGNED_SHORT&&(Z=i.R16UI),F===i.UNSIGNED_INT&&(Z=i.R32UI),F===i.BYTE&&(Z=i.R8I),F===i.SHORT&&(Z=i.R16I),F===i.INT&&(Z=i.R32I)),_===i.RG&&(F===i.FLOAT&&(Z=i.RG32F),F===i.HALF_FLOAT&&(Z=i.RG16F),F===i.UNSIGNED_BYTE&&(Z=i.RG8),F===i.UNSIGNED_SHORT&&ot&&(Z=ot.RG16_EXT),F===i.SHORT&&ot&&(Z=ot.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RG8UI),F===i.UNSIGNED_SHORT&&(Z=i.RG16UI),F===i.UNSIGNED_INT&&(Z=i.RG32UI),F===i.BYTE&&(Z=i.RG8I),F===i.SHORT&&(Z=i.RG16I),F===i.INT&&(Z=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),F===i.UNSIGNED_INT&&(Z=i.RGB32UI),F===i.BYTE&&(Z=i.RGB8I),F===i.SHORT&&(Z=i.RGB16I),F===i.INT&&(Z=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),F===i.UNSIGNED_INT&&(Z=i.RGBA32UI),F===i.BYTE&&(Z=i.RGBA8I),F===i.SHORT&&(Z=i.RGBA16I),F===i.INT&&(Z=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_SHORT&&ot&&(Z=ot.RGB16_EXT),F===i.SHORT&&ot&&(Z=ot.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),_===i.RGBA){let Y=st?Gr:Wt.getTransfer(J);F===i.FLOAT&&(Z=i.RGBA32F),F===i.HALF_FLOAT&&(Z=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Z=Y===jt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ot&&(Z=ot.RGBA16_EXT),F===i.SHORT&&ot&&(Z=ot.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}c(b,"getInternalFormat");function v(T,_){let F;return T?_===null||_===Xn||_===Rs?F=i.DEPTH24_STENCIL8:_===Nn?F=i.DEPTH32F_STENCIL8:_===vr&&(F=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Xn||_===Rs?F=i.DEPTH_COMPONENT24:_===Nn?F=i.DEPTH_COMPONENT32F:_===vr&&(F=i.DEPTH_COMPONENT16),F}c(v,"getInternalDepthFormat");function w(T,_){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==ge&&T.minFilter!==tn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}c(w,"getMipLevels");function D(T){let _=new WeakRef(T);n.get(T).__ref=_,m.add(_),y.register(T,_,_)}c(D,"track");function P(T){let _=n.get(T).__ref;_!==void 0&&(m.delete(_),y.unregister(_))}c(P,"untrack");function O(T){N(T.target)}c(O,"onTextureDispose");function V(T){B(T.target)}c(V,"onRenderTargetDispose");function N(T){T.removeEventListener("dispose",O),P(T),$(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&f.delete(T)}c(N,"destroyTexture");function B(T){T.removeEventListener("dispose",V),P(T),j(T)}c(B,"destroyRenderTarget");function W(){for(let T of m){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?B(_):N(_))}m.clear(),f.clear()}c(W,"dispose");function $(T){let _=n.get(T);if(_.__webglInit===void 0)return;let F=T.source,tt=p.get(F);if(tt){let J=tt[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(T),Object.keys(tt).length===0&&p.delete(F)}n.remove(T)}c($,"deallocateTexture");function G(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let F=T.source,tt=p.get(F);delete tt[_.__cacheKey],a.memory.textures--}c(G,"deleteTexture");function j(T){let _=n.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T&&N(F),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let st=0;st<_.__webglFramebuffer[J].length;st++)i.deleteFramebuffer(_.__webglFramebuffer[J][st]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let tt=T.textures;for(let J=0,st=tt.length;J<st;J++){let ot=n.get(tt[J]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(tt[J])}n.remove(T)}c(j,"deallocateRenderTarget");let X=0;function Q(){X=0}c(Q,"resetTextureUnits");function vt(){return X}c(vt,"getTextureUnits");function yt(T){X=T}c(yt,"setTextureUnits");function Xt(){let T=X;return T>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}c(Xt,"allocateTextureUnit");function K(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}c(K,"getTextureCacheKey");function mt(T,_){let F=n.get(T);if(T.isVideoTexture&&Ce(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let tt=T.image;if(tt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(F,T,_);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}c(mt,"setTexture2D");function St(T,_){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){ye(F,T,_);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}c(St,"setTexture2DArray");function Ct(T,_){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){ye(F,T,_);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}c(Ct,"setTexture3D");function gt(T,_){let F=n.get(T);if(T.version>0&&F.__version!==T.version){Tn(F,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}c(gt,"setTextureCube");let kt={[Ro]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},Te={[ge]:i.NEAREST,[dl]:i.NEAREST_MIPMAP_NEAREST,[Oh]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[ym]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},Pt={[Mm]:i.NEVER,[qh]:i.ALWAYS,[wm]:i.LESS,[Wh]:i.LEQUAL,[Tm]:i.EQUAL,[Xh]:i.GEQUAL,[Am]:i.GREATER,[Em]:i.NOTEQUAL};function te(T,_){let F=_.magFilter,tt=_.minFilter;if(_.type===Nn&&_.format!==ai&&_.format!==di&&t.has("OES_texture_float_linear")===!1&&((F!==ge||tt!==ge&&tt!==dl)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=ge,tt=tt!==ge&&tt!==tn&&_.mipmaps.length>0?dl:ge),i.texParameteri(T,i.TEXTURE_WRAP_S,kt[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,kt[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,kt[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Te[F]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Te[tt]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Pt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ge||_.minFilter!==Oh&&_.minFilter!==Ri||_.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}c(te,"setTextureParameters");function he(T,_){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",O),D(_));let tt=_.source,J=p.get(tt);J===void 0&&(J={},p.set(tt,J));let st=K(_);if(st!==T.__cacheKey){J[st]===void 0&&(J[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[st].usedTimes++;let ot=J[T.__cacheKey];ot!==void 0&&(J[T.__cacheKey].usedTimes--,ot.usedTimes===0&&G(_)),T.__cacheKey=st,T.__webglTexture=J[st].texture}return F}c(he,"initTexture");function qt(T,_,F){return Math.floor(Math.floor(T/F)/_)}c(qt,"getRow");function Ue(T,_,F,tt){let st=T.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,tt,_.data);else{st.sort((_t,R)=>_t.start-R.start);let ot=0;for(let _t=1;_t<st.length;_t++){let R=st[ot],q=st[_t],et=R.start+R.count,it=qt(q.start,_.width,4),ht=qt(R.start,_.width,4);q.start<=et+1&&it===ht&&qt(q.start+q.count-1,_.width,4)===it?R.count=Math.max(R.count,q.start+q.count-R.start):(++ot,st[ot]=q)}st.length=ot+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let _t=0,R=st.length;_t<R;_t++){let q=st[_t],et=Math.floor(q.start/4),it=Math.ceil(q.count/4),ht=et%_.width,ut=Math.floor(et/_.width),Lt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(i.TEXTURE_2D,0,ht,ut,Lt,nt,F,tt,_.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}c(Ue,"updateTexture");function ye(T,_,F){let tt=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(tt=i.TEXTURE_3D);let J=he(T,_),st=_.source;e.bindTexture(tt,T.__webglTexture,i.TEXTURE0+F);let ot=n.get(st);if(st.version!==ot.__version||J===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let nt=Wt.getPrimaries(Wt.workingColorSpace),zt=_.colorSpace===Yn?null:Wt.getPrimaries(_.colorSpace),At=_.colorSpace===Yn||nt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Y=M(_.image,!1,s.maxTextureSize);Y=It(_,Y);let rt=r.convert(_.format,_.colorSpace),_t=r.convert(_.type),R=b(_.internalFormat,rt,_t,_.normalized,_.colorSpace,_.isVideoTexture);te(tt,_);let q,et=_.mipmaps,it=_.isVideoTexture!==!0,ht=ot.__version===void 0||J===!0,ut=st.dataReady,Lt=w(_,Y);if(_.isDepthTexture)R=v(_.format===di,_.type),ht&&(it?e.texStorage2D(i.TEXTURE_2D,1,R,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,R,Y.width,Y.height,0,rt,_t,null));else if(_.isDataTexture)if(et.length>0){it&&ht&&e.texStorage2D(i.TEXTURE_2D,Lt,R,et[0].width,et[0].height);for(let nt=0,zt=et.length;nt<zt;nt++)q=et[nt],it?ut&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,rt,_t,q.data):e.texImage2D(i.TEXTURE_2D,nt,R,q.width,q.height,0,rt,_t,q.data);_.generateMipmaps=!1}else it?(ht&&e.texStorage2D(i.TEXTURE_2D,Lt,R,Y.width,Y.height),ut&&Ue(_,Y,rt,_t)):e.texImage2D(i.TEXTURE_2D,0,R,Y.width,Y.height,0,rt,_t,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){it&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,R,et[0].width,et[0].height,Y.depth);for(let nt=0,zt=et.length;nt<zt;nt++)if(q=et[nt],_.format!==Zn)if(rt!==null)if(it){if(ut)if(_.layerUpdates.size>0){let At=jh(q.width,q.height,_.format,_.type);for(let dt of _.layerUpdates){let Bt=q.data.subarray(dt*At/q.data.BYTES_PER_ELEMENT,(dt+1)*At/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,dt,q.width,q.height,1,rt,Bt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,Y.depth,rt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,R,q.width,q.height,Y.depth,0,q.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,Y.depth,rt,_t,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,R,q.width,q.height,Y.depth,0,rt,_t,q.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{it&&ht&&e.texStorage2D(i.TEXTURE_2D,Lt,R,et[0].width,et[0].height);for(let nt=0,zt=et.length;nt<zt;nt++)q=et[nt],_.format!==Zn?rt!==null?it?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,rt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,R,q.width,q.height,0,q.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ut&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,rt,_t,q.data):e.texImage2D(i.TEXTURE_2D,nt,R,q.width,q.height,0,rt,_t,q.data)}else if(_.isDataArrayTexture)if(it){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,R,Y.width,Y.height,Y.depth),ut)if(_.layerUpdates.size>0){let nt=jh(Y.width,Y.height,_.format,_.type);for(let zt of _.layerUpdates){let At=Y.data.subarray(zt*nt/Y.data.BYTES_PER_ELEMENT,(zt+1)*nt/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,Y.width,Y.height,1,rt,_t,At)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,rt,_t,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,Y.width,Y.height,Y.depth,0,rt,_t,Y.data);else if(_.isData3DTexture)it?(ht&&e.texStorage3D(i.TEXTURE_3D,Lt,R,Y.width,Y.height,Y.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,rt,_t,Y.data)):e.texImage3D(i.TEXTURE_3D,0,R,Y.width,Y.height,Y.depth,0,rt,_t,Y.data);else if(_.isFramebufferTexture){if(ht)if(it)e.texStorage2D(i.TEXTURE_2D,Lt,R,Y.width,Y.height);else{let nt=Y.width,zt=Y.height;for(let At=0;At<Lt;At++)e.texImage2D(i.TEXTURE_2D,At,R,nt,zt,0,rt,_t,null),nt>>=1,zt>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==nt){nt.appendChild(Y),f.add(_),nt.onpaint=Bt=>{let Ae=Bt.changedElements;for(let kn of f)Ae.includes(kn.image)&&(kn.needsUpdate=!0)},nt.requestPaint();return}let zt;try{zt=nt.getElementImageDefaultSize(Y)}catch(Bt){if(Bt.name!=="InvalidStateError")throw Bt;nt.requestPaint();return}let At=Math.ceil(zt.width),dt=Math.ceil(zt.height);if(At===0||dt===0)return;(ht||T.__width!==At||T.__height!==dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,dt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=At,T.__height=dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:At,height:dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ht){let nt=Ut(et[0]);e.texStorage2D(i.TEXTURE_2D,Lt,R,nt.width,nt.height)}for(let nt=0,zt=et.length;nt<zt;nt++)q=et[nt],it?ut&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,rt,_t,q):e.texImage2D(i.TEXTURE_2D,nt,R,rt,_t,q);_.generateMipmaps=!1}else if(it){if(ht){let nt=Ut(Y);e.texStorage2D(i.TEXTURE_2D,Lt,R,nt.width,nt.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,_t,Y)}else e.texImage2D(i.TEXTURE_2D,0,R,rt,_t,Y);E(_)&&_.mipmapsAutoUpdate===!0&&A(tt),ot.__version=st.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}c(ye,"uploadTexture");function Tn(T,_,F){if(_.image.length!==6)return;let tt=he(T,_),J=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let st=n.get(J);if(J.version!==st.__version||tt===!0){e.activeTexture(i.TEXTURE0+F);let ot=Wt.getPrimaries(Wt.workingColorSpace),Z=_.colorSpace===Yn?null:Wt.getPrimaries(_.colorSpace),Y=_.colorSpace===Yn||ot===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let rt=_.isCompressedTexture||_.image[0].isCompressedTexture,_t=_.image[0]&&_.image[0].isDataTexture,R=[];for(let dt=0;dt<6;dt++)!rt&&!_t?R[dt]=M(_.image[dt],!0,s.maxCubemapSize):R[dt]=_t?_.image[dt].image:_.image[dt],R[dt]=It(_,R[dt]);let q=R[0],et=r.convert(_.format,_.colorSpace),it=r.convert(_.type),ht=b(_.internalFormat,et,it,_.normalized,_.colorSpace),ut=_.isVideoTexture!==!0,Lt=st.__version===void 0||tt===!0,nt=J.dataReady,zt=w(_,q);te(i.TEXTURE_CUBE_MAP,_);let At;if(_.isDepthTexture){if(ht=v(_.format===di,_.type),Lt)if(ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,q.width,q.height,0,et,it,null)}else if(rt){ut&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ht,q.width,q.height);for(let dt=0;dt<6;dt++){At=R[dt].mipmaps;for(let Bt=0;Bt<At.length;Bt++){let Ae=At[Bt];_.format!==Zn?et!==null?ut?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,0,0,Ae.width,Ae.height,et,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,ht,Ae.width,Ae.height,0,Ae.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,0,0,Ae.width,Ae.height,et,it,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,ht,Ae.width,Ae.height,0,et,it,Ae.data)}}}else{if(At=_.mipmaps,ut&&Lt){At.length>0&&zt++;let dt=Ut(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ht,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(_t){ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,R[dt].width,R[dt].height,et,it,R[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,R[dt].width,R[dt].height,0,et,it,R[dt].data);for(let Bt=0;Bt<At.length;Bt++){let kn=At[Bt].image[dt].image;ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,0,0,kn.width,kn.height,et,it,kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,ht,kn.width,kn.height,0,et,it,kn.data)}}else{ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,et,it,R[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,et,it,R[dt]);for(let Bt=0;Bt<At.length;Bt++){let Ae=At[Bt];ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,0,0,et,it,Ae.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,ht,et,it,Ae.image[dt])}}}E(_)&&_.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),st.__version=J.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}c(Tn,"uploadCubeTexture");function ue(T,_,F,tt,J,st){let ot=r.convert(F.format,F.colorSpace),Z=r.convert(F.type),Y=b(F.internalFormat,ot,Z,F.normalized,F.colorSpace),rt=n.get(_),_t=n.get(F);if(_t.__renderTarget=_,!rt.__hasExternalTextures){let R=Math.max(1,_.width>>st),q=Math.max(1,_.height>>st);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,st,Y,R,q,_.depth,0,ot,Z,null):e.texImage2D(J,st,Y,R,q,0,ot,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),at(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,J,_t.__webglTexture,0,fe(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,J,_t.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}c(ue,"setupFrameBufferTexture");function Un(T,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let tt=_.depthTexture,J=tt&&tt.isDepthTexture?tt.type:null,st=v(_.stencilBuffer,J),ot=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(_),st,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(_),st,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,st,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,T)}else{let tt=_.textures;for(let J=0;J<tt.length;J++){let st=tt[J],ot=r.convert(st.format,st.colorSpace),Z=r.convert(st.type),Y=b(st.internalFormat,ot,Z,st.normalized,st.colorSpace);at(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(_),Y,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(_),Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}c(Un,"setupRenderBufferStorage");function ke(T,_,F){let tt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(_.depthTexture);J.__renderTarget=_;let st=tt?_.depthTexture.image[0]:_.depthTexture.image;(!J.__webglTexture||st.width!==_.width||st.height!==_.height)&&(st.width=_.width,st.height=_.height,_.depthTexture.needsUpdate=!0),tt?gt(_.depthTexture,0):mt(_.depthTexture,0);let ot=J.__webglTexture,Z=fe(_),Y=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,rt=_.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===ai)at(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Y,ot,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,rt,Y,ot,0);else if(_.depthTexture.format===di)at(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Y,ot,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,rt,Y,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}c(ke,"setupDepthTexture");function un(T){let _=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let tt=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),tt){let J=c(()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,tt.removeEventListener("dispose",J)},"disposeEvent");tt.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=tt}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(F)for(let tt=0;tt<6;tt++)ke(_.__webglFramebuffer[tt],T,tt);else T.texture.mipmaps.length>0?ke(_.__webglFramebuffer[0],T,0):ke(_.__webglFramebuffer,T,0);else if(F){_.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[tt]),_.__webglDepthbuffer[tt]===void 0)_.__webglDepthbuffer[tt]=i.createRenderbuffer(),Un(_.__webglDepthbuffer[tt],T,!1);else{let J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=_.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,st)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Un(_.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}c(un,"setupDepthRenderbuffer");function An(T,_,F){let tt=n.get(T);_!==void 0&&ue(tt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&un(T)}c(An,"rebindTextures");function En(T){let _=T.texture,F=n.get(T),tt=n.get(_);T.addEventListener("dispose",V),D(T);let J=T.textures,st=T.isWebGLCubeRenderTarget===!0,ot=J.length>1;if(ot||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=_.version,a.memory.textures++),st){F.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0){F.__webglFramebuffer[Z]=[];for(let Y=0;Y<_.mipmaps.length;Y++)F.__webglFramebuffer[Z][Y]=i.createFramebuffer()}else F.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(_.mipmaps.length>0){F.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)F.__webglFramebuffer[Z]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ot)for(let Z=0,Y=J.length;Z<Y;Z++){let rt=n.get(J[Z]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&at(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Z=0;Z<J.length;Z++){let Y=J[Z];F.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Z]);let rt=r.convert(Y.format,Y.colorSpace),_t=r.convert(Y.type),R=b(Y.internalFormat,rt,_t,Y.normalized,Y.colorSpace,T.isXRRenderTarget===!0),q=fe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,R,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,F.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Un(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),te(i.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)ue(F.__webglFramebuffer[Z][Y],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Y);else ue(F.__webglFramebuffer[Z],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(_)?A(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let Z=0,Y=J.length;Z<Y;Z++){let rt=J[Z],_t=n.get(rt),R=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(R=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,_t.__webglTexture),te(R,rt),ue(F.__webglFramebuffer,T,rt,i.COLOR_ATTACHMENT0+Z,R,0),E(rt)&&A(R)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),te(Z,_),_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)ue(F.__webglFramebuffer[Y],T,_,i.COLOR_ATTACHMENT0,Z,Y);else ue(F.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,Z,0);E(_)?A(Z):_.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&un(T)}c(En,"setupRenderTarget");function L(T){let _=T.textures;for(let F=0,tt=_.length;F<tt;F++){let J=_[F];if(E(J)&&J.mipmapsAutoUpdate===!0){let st=C(T),ot=n.get(J).__webglTexture;e.bindTexture(st,ot),A(st),e.unbindTexture()}}}c(L,"updateRenderTargetMipmap");let Cn=[];function de(T){if(T.samples>0){if(at(T)===!1){let _=T.textures,F=T.width,tt=T.height,J=i.COLOR_BUFFER_BIT,st=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(T),Z=_.length>1;if(Z)for(let rt=0;rt<_.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let rt=0;rt<_.length;rt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let _t=n.get(_[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,F,tt,0,0,F,tt,J,i.NEAREST),l===!0&&(Cn.length=0,Cn.push(i.COLOR_ATTACHMENT0+rt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Cn.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Cn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let rt=0;rt<_.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let _t=n.get(_[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}c(de,"updateMultisampleRenderTarget");function fe(T){return Math.min(s.maxSamples,T.samples)}c(fe,"getRenderTargetSamples");function at(T){let _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}c(at,"useMultisampledRTT");function Ce(T){let _=a.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}c(Ce,"updateVideoTexture");function It(T,_){let F=T.colorSpace,tt=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Ms&&F!==Yn&&(Wt.getTransfer(F)===jt?(tt!==Zn||J!==xn)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",F)),_}c(It,"verifyColorSpace");function Ut(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}c(Ut,"getDimensions"),this.allocateTextureUnit=Xt,this.resetTextureUnits=Q,this.getTextureUnits=vt,this.setTextureUnits=yt,this.setTexture2D=mt,this.setTexture2DArray=St,this.setTexture3D=Ct,this.setTextureCube=gt,this.rebindTextures=An,this.setupRenderTarget=En,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=at,this.dispose=W}c(Hb,"WebGLTextures");function Gb(i,t){function e(n,s=Yn){let r,a=Wt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===Zn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Hh)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===da)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===_l||n===Sl||n===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===wl||n===Tl||n===Al||n===El||n===fa||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===wl)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Al)return r.COMPRESSED_R11_EAC;if(n===El)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Ol||n===Fl||n===Ul||n===kl||n===zl||n===Bl||n===Vl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Zl||n===pa||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return c(e,"convert"),{convert:e}}c(Gb,"WebGLUtils");var Wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xb=`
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

}`,bd=class bd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ci({vertexShader:Wb,fragmentShader:Xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new on(new As(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};c(bd,"WebXRDepthSensing");var ud=bd,Md=class Md extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,f=null,d=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new ud,x={},M=e.getContextAttributes(),E=null,A=null,C=[],b=[],v=new Ht,w=null,D=null,P=new je;P.viewport=new oe;let O=new je;O.viewport=new oe;let V=[P,O],N=new Qo,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=C[K];return mt===void 0&&(mt=new dr,C[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=C[K];return mt===void 0&&(mt=new dr,C[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=C[K];return mt===void 0&&(mt=new dr,C[K]=mt),mt.getHandSpace()};function $(K){let mt=b.indexOf(K.inputSource);if(mt===-1)return;let St=C[mt];St!==void 0&&(St.update(K.inputSource,K.frame,h||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}c($,"onSessionEvent");function G(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let K=0;K<C.length;K++){let mt=b[K];mt!==null&&(b[K]=null,C[K].disconnect(mt))}B=null,W=null,g.reset();for(let K in x)delete x[K];if(t.setRenderTarget(E),p=null,d=null,f=null,s=null,A=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),D!==null){let K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}c(G,"onSessionEnd"),this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ct=null,gt=null;M.depth&&(gt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?di:ai,Ct=M.stencil?Rs:Xn);let kt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new mn(d.textureWidth,d.textureHeight,{format:Zn,type:xn,depthTexture:new Ei(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new mn(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(K){for(let mt=0;mt<K.removed.length;mt++){let St=K.removed[mt],Ct=b.indexOf(St);Ct>=0&&(b[Ct]=null,C[Ct].disconnect(St))}for(let mt=0;mt<K.added.length;mt++){let St=K.added[mt],Ct=b.indexOf(St);if(Ct===-1){for(let kt=0;kt<C.length;kt++)if(kt>=b.length){b.push(St),Ct=kt;break}else if(b[kt]===null){b[kt]=St,Ct=kt;break}if(Ct===-1)break}let gt=C[Ct];gt&&gt.connect(St)}}c(j,"onInputSourcesChange");function X(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}c(X,"updateCamera"),this.updateCamera=function(K){if(s===null)return;let mt=K.near,St=K.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(St=g.depthFar)),N.near=O.near=P.near=mt,N.far=O.far=P.far=St,(B!==N.near||W!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,W=N.far),N.layers.mask=K.layers.mask|6,P.layers.mask=N.layers.mask&-5,O.layers.mask=N.layers.mask&-3;let Ct=K.parent,gt=N.cameras;X(N,Ct);for(let kt=0;kt<gt.length;kt++)X(gt[kt],Ct);N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,N,Ct)};function Q(K,mt,St){St===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Lo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}c(Q,"updateUserCamera"),this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(K){return x[K]};let vt=null;function yt(K,mt){if(u=mt.getViewerPose(h||a),m=mt,u!==null){let St=u.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let Ct=!1;St.length!==N.cameras.length&&(N.cameras.length=0,Ct=!0);for(let Pt=0;Pt<St.length;Pt++){let te=St[Pt],he=null;if(p!==null)he=p.getViewport(te);else{let Ue=f.getViewSubImage(d,te);he=Ue.viewport,Pt===0&&(t.setRenderTargetTextures(A,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(A))}let qt=V[Pt];qt===void 0&&(qt=new je,qt.layers.enable(Pt),qt.viewport=new oe,V[Pt]=qt),qt.matrix.fromArray(te.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(te.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(he.x,he.y,he.width,he.height),Pt===0&&(N.matrix.copy(qt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ct===!0&&N.cameras.push(qt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Pt=f.getDepthInformation(St[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(Pt,s.renderState)}if(gt&&gt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Pt=0;Pt<St.length;Pt++){let te=St[Pt].camera;if(te){let he=x[te];he||(he=new ia,x[te]=he);let qt=f.getCameraImage(te);he.sourceTexture=qt}}}}for(let St=0;St<C.length;St++){let Ct=b[St],gt=C[St];Ct!==null&&gt!==void 0&&gt.update(Ct,mt,h||a)}vt&&vt(K,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),m=null}c(yt,"onAnimationFrame");let Xt=new rg;Xt.setAnimationLoop(yt),this.setAnimationLoop=function(K){vt=K},this.dispose=function(){}}};c(Md,"WebXRManager");var dd=Md,qb=new pe,mg=new Ft;mg.set(-1,0,0,0,1,0,0,0,1);function Zb(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}c(e,"refreshTransformUniform");function n(g,x){x.color.getRGB(g.fogColor.value,Kh(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}c(n,"refreshFogUniforms");function s(g,x,M,E,A){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&p(g,x,A)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,M,E):x.isSpriteMaterial?h(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}c(s,"refreshMaterialUniforms");function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===en&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===en&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let M=t.get(x),E=M.envMap,A=M.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(qb.makeRotationFromEuler(A)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(mg),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}c(r,"refreshUniformsCommon");function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}c(a,"refreshUniformsLine");function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}c(o,"refreshUniformsDash");function l(g,x,M,E){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*M,g.scale.value=E*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}c(l,"refreshUniformsPoints");function h(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}c(h,"refreshUniformsSprites");function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}c(u,"refreshUniformsPhong");function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}c(f,"refreshUniformsToon");function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}c(d,"refreshUniformsStandard");function p(g,x,M){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===en&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}c(p,"refreshUniformsPhysical");function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}c(m,"refreshUniformsMatcap");function y(g,x){let M=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return c(y,"refreshUniformsDistance"),{refreshFogUniforms:n,refreshMaterialUniforms:s}}c(Zb,"WebGLMaterials");function Yb(i,t,e,n){let s={},r={};function a(M,E){let A=E.program;n.uniformBlockBinding(M,A,s[M.id])}c(a,"bind");function o(M,E){let A=s[M.id];A===void 0&&(m(M),A=l(M),s[M.id]=A,M.addEventListener("dispose",g));let C=E.program;n.updateUBOMapping(M,C);let b=t.render.frame;r[M.id]!==b&&(h(M),r[M.id]=b)}c(o,"update");function l(M){let E=i.createBuffer(),A=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}c(l,"createBuffer");function h(M){let E=s[M.id],A=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,v=A.length;b<v;b++){let w=A[b];if(Array.isArray(w))for(let D=0,P=w.length;D<P;D++)u(w[D],b,D,C);else u(w,b,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}c(h,"updateBufferData");function u(M,E,A,C){if(d(M,E,A,C)===!0){let b=M.__offset,v=M.value;if(Array.isArray(v)){let w=0;for(let D=0;D<v.length;D++){let P=v[D],O=y(P,!0);f(P,M.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}c(u,"updateUniform");function f(M,E,A){typeof M=="number"||typeof M=="boolean"?E[A]=M:M.isMatrix3?(E[A]=M.elements[0],E[A+1]=M.elements[1],E[A+2]=M.elements[2],E[A+3]=0,E[A+4]=M.elements[3],E[A+5]=M.elements[4],E[A+6]=M.elements[5],E[A+7]=0,E[A+8]=M.elements[6],E[A+9]=M.elements[7],E[A+10]=M.elements[8],E[A+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-A),A):M.toArray(E,A)}c(f,"writeUniformValue");function d(M,E,A,C){let b=M.value,v=E+"_"+A;if(Array.isArray(b)){C[v]===void 0&&(C[v]=[]);let w=C[v],D=!1;for(let P=0;P<b.length;P++)p(b[P],w,P)===!0&&(D=!0);return D}return p(b,C,v)}c(d,"hasUniformChanged");function p(M,E,A){if(E[A]===void 0)return typeof M=="number"||typeof M=="boolean"?E[A]=M:ArrayBuffer.isView(M)?E[A]=M.slice():E[A]=M.clone(),!0;{let C=E[A];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return E[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}c(p,"hasValueChanged");function m(M){let E=M.uniforms,A=0,C=16;for(let v=0,w=E.length;v<w;v++){let D=Array.isArray(E[v])?E[v]:[E[v]];for(let P=0,O=D.length;P<O;P++){let V=D[P],N=Array.isArray(V.value)?V.value:[V.value],B=Array.isArray(E[v])||Array.isArray(V.value),W=A;for(let G=0,j=N.length;G<j;G++){let X=N[G],Q=y(X,B),vt=A%C,yt=vt%Q.boundary,Xt=vt+yt;A+=yt,Xt!==0&&C-Xt<Q.storage&&(A+=C-Xt),G===0&&(W=A),A+=Q.storage}let $=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new $((A-W)/Float32Array.BYTES_PER_ELEMENT),V.__offset=W}}let b=A%C;return b>0&&(A+=C-b),M.__size=A,M.__cache={},this}c(m,"prepareUniformsGroup");function y(M,E){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=16,A.storage=48):M.isMatrix4?(A.boundary=16,A.storage=64):M.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}c(y,"getUniformSize");function g(M){let E=M.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}c(g,"onUniformsGroupsDispose");function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return c(x,"dispose"),{bind:a,update:o,dispose:x}}c(Yb,"WebGLUniformsGroups");var Kb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function Jb(){return fi===null&&(fi=new Uo(Kb,16,16,$i,qn),fi.name="DFG_LUT",fi.minFilter=tn,fi.magFilter=tn,fi.wrapS=si,fi.wrapT=si,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}c(Jb,"getDFGLUT");var wd=class wd{constructor(t={}){let{canvas:e=Cm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=xn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=p,g=new Set([vl,xl,gl]),x=new Set([xn,Xn,vr,Rs,pl,ml]),M=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,b=null,v=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,V=null,N=null,B=null,W=null;this._outputColorSpace=pn;let $=0,G=0,j=null,X=-1,Q=null,vt=new oe,yt=new oe,Xt=null,K=new Jt(0),mt=0,St=e.width,Ct=e.height,gt=1,kt=null,Te=null,Pt=new oe(0,0,St,Ct),te=new oe(0,0,St,Ct),he=!1,qt=new Ts,Ue=new ko,ye=!1,Tn=!1,ue=new pe,Un=new z,ke=new oe,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},An=!1;function En(){return j===null?gt:1}c(En,"getTargetPixelRatio");let L=n;function Cn(S,I){return e.getContext(S,I)}c(Cn,"getContext");let de,fe,at,Ce,It,Ut,T,_,F,tt,J,st,ot,Z,Y,rt,_t,R,q,et,it,ht,ut;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",dt,!1),L===null){let I="webgl2";if(L=Cn(I,S),L===null)throw Cn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(S){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Nt("WebGLRenderer: "+S.message),S}function Lt(){de=new oS(L),de.init(),it=new Gb(L,de),fe=new J_(L,de,t,it),at=new Vb(L,de),fe.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),N=L.createFramebuffer(),B=L.createFramebuffer(),W=L.createFramebuffer(),Ce=new hS(L),It=new Eb,Ut=new Hb(L,de,at,It,fe,it,Ce),T=new aS(P),_=new cv(L),ht=new Y_(L,_),F=new lS(L,_,Ce,ht),tt=new dS(L,F,_,ht,Ce),R=new uS(L,fe,Ut),Y=new $_(It),J=new Ab(P,T,de,fe,ht,Y),st=new Zb(P,It),ot=new Rb,Z=new Ob(de),_t=new Z_(P,T,at,tt,m,l),rt=new Bb(P,tt,fe),ut=new Yb(L,Ce,fe,at),q=new K_(L,de,Ce),et=new cS(L,de,Ce),Ce.programs=J.programs,P.capabilities=fe,P.extensions=de,P.properties=It,P.renderLists=ot,P.shadowMap=rt,P.state=at,P.info=Ce}c(Lt,"initGLContext"),y!==xn&&(D=new pS(y,e.width,e.height,o,s,r));let nt=new dd(P,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=de.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=de.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(S){S===void 0||S===gt||(gt=S,this.setSize(St,Ct,!1))},this.getSize=function(S){return S.set(St,Ct)},this.setSize=function(S,I,H=!0){if(nt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}St=S,Ct=I,e.width=Math.floor(S*gt),e.height=Math.floor(I*gt),H===!0&&(e.style.width=S+"px",e.style.height=I+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set(St*gt,Ct*gt).floor()},this.setDrawingBufferSize=function(S,I,H){St=S,Ct=I,gt=H,e.width=Math.floor(S*H),e.height=Math.floor(I*H),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,I)},this.setEffects=function(S){if(y===xn){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let I=0;I<S.length;I++)if(S[I].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(vt)},this.getViewport=function(S){return S.copy(Pt)},this.setViewport=function(S,I,H,U){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,I,H,U),at.viewport(vt.copy(Pt).multiplyScalar(En()).round())},this.getScissor=function(S){return S.copy(te)},this.setScissor=function(S,I,H,U){S.isVector4?te.set(S.x,S.y,S.z,S.w):te.set(S,I,H,U),at.scissor(yt.copy(te).multiplyScalar(En()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(S){at.setScissorTest(he=S)},this.setOpaqueSort=function(S){kt=S},this.setTransparentSort=function(S){Te=S},this.getClearColor=function(S){return S.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(S=!0,I=!0,H=!0){let U=0;if(S){let k=!1;if(j!==null){let lt=j.texture.format;k=g.has(lt)}if(k){let lt=j.texture.type,bt=x.has(lt),ct=_t.getClearColor(),xt=_t.getClearAlpha(),Et=ct.r,Dt=ct.g,Zt=ct.b;bt?(M[0]=Et,M[1]=Dt,M[2]=Zt,M[3]=xt,L.clearBufferuiv(L.COLOR,0,M)):(E[0]=Et,E[1]=Dt,E[2]=Zt,E[3]=xt,L.clearBufferiv(L.COLOR,0,E))}else U|=L.COLOR_BUFFER_BIT}I&&(U|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(U|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&L.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),V=S},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),D!==null&&D.dispose(),_t.dispose(),ot.dispose(),Z.dispose(),Ut.dispose(),It.dispose(),T.dispose(),tt.dispose(),F.dispose(),ht.dispose(),ut.dispose(),J.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",pp),nt.removeEventListener("sessionend",mp),ms.stop()};function zt(S){S.preventDefault(),qr("WebGLRenderer: Context Lost."),O=!0}c(zt,"onContextLost");function At(){qr("WebGLRenderer: Context Restored."),O=!1;let S=Ce.autoReset,I=rt.enabled,H=rt.autoUpdate,U=rt.needsUpdate,k=rt.type;Lt(),Ce.autoReset=S,rt.enabled=I,rt.autoUpdate=H,rt.needsUpdate=U,rt.type=k}c(At,"onContextRestore");function dt(S){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}c(dt,"onContextCreationError");function Bt(S){let I=S.target;I.removeEventListener("dispose",Bt),Ae(I)}c(Bt,"onMaterialDispose");function Ae(S){kn(S),It.remove(S)}c(Ae,"deallocateMaterial");function kn(S){let I=It.get(S).programs;I!==void 0&&(I.forEach(function(H){J.releaseProgram(H)}),(S.isShaderMaterial||S.isNodeMaterial)&&J.releaseShaderCache(S))}c(kn,"releaseMaterialProgramReferences"),this.renderBufferDirect=function(S,I,H,U,k,lt){I===null&&(I=un);let bt=k.isMesh&&k.matrixWorld.determinantAffine()<0,ct=_x(S,I,H,U,k);at.setMaterial(U,bt);let xt=H.index,Et=1;if(U.wireframe===!0){if(xt=F.getWireframeAttribute(H),xt===void 0)return;Et=2}let Dt=H.drawRange,Zt=H.attributes.position,Tt=Dt.start*Et,Gt=(Dt.start+Dt.count)*Et;lt!==null&&(Tt=Math.max(Tt,lt.start*Et),Gt=Math.min(Gt,(lt.start+lt.count)*Et)),xt!==null?(Tt=Math.max(Tt,0),Gt=Math.min(Gt,xt.count)):Zt!=null&&(Tt=Math.max(Tt,0),Gt=Math.min(Gt,Zt.count));let _e=Gt-Tt;if(_e<0||_e===1/0)return;ht.setup(k,U,ct,H,xt);let se,ee=q;if(xt!==null&&(se=_.get(xt),ee=et,ee.setIndex(se)),k.isMesh)U.wireframe===!0?(at.setLineWidth(U.wireframeLinewidth*En()),ee.setMode(L.LINES)):ee.setMode(L.TRIANGLES);else if(k.isLine){let He=U.linewidth;He===void 0&&(He=1),at.setLineWidth(He*En()),k.isLineSegments?ee.setMode(L.LINES):k.isLineLoop?ee.setMode(L.LINE_LOOP):ee.setMode(L.LINE_STRIP)}else k.isPoints?ee.setMode(L.POINTS):k.isSprite&&ee.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(de.get("WEBGL_multi_draw"))ee.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let He=k._multiDrawStarts,Mt=k._multiDrawCounts,Je=k._multiDrawCount,$t=xt?_.get(xt).bytesPerElement:1,gs=It.get(U).currentProgram.getUniforms();for(let Ge=0;Ge<Je;Ge++)gs.setValue(L,"_gl_DrawID",Ge),ee.render(He[Ge]/$t,Mt[Ge])}else if(k.isInstancedMesh)ee.renderInstances(Tt,_e,k.count);else if(H.isInstancedBufferGeometry){let He=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Mt=Math.min(H.instanceCount,He);ee.renderInstances(Tt,_e,Mt)}else ee.render(Tt,_e)};function fp(S,I,H,U){V!==null&&S.isNodeMaterial&&V.setObject(U,S),ye===!0&&Y.setState(S,H,!1),S.transparent===!0&&S.side===ln&&S.forceSinglePass===!1?(S.side=en,S.needsUpdate=!0,Fr(S,I,U),S.side=hi,S.needsUpdate=!0,Fr(S,I,U),S.side=ln):Fr(S,I,U)}c(fp,"prepareMaterial"),this.compile=function(S,I,H=null){H===null&&(H=S),V!==null&&V.renderStart(S,I,H),b=Z.get(H),b.init(I),w.push(b),H.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),S!==H&&S.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(b.pushLight(k),k.castShadow&&b.pushShadow(k))}),b.setupLights(),V!==null&&V.updateLights(b.state.lightsArray),Tn=this.localClippingEnabled,ye=Y.init(this.clippingPlanes,Tn),ye===!0&&Y.setGlobalState(this.clippingPlanes,I),V!==null&&rt.render(b.state.shadowsArray,H,I);let U=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let lt=k.material;if(lt)if(Array.isArray(lt))for(let bt=0;bt<lt.length;bt++){let ct=lt[bt];fp(ct,H,I,k),U.add(ct)}else fp(lt,H,I,k),U.add(lt)}),b=w.pop(),V!==null&&V.renderEnd(),U},this.compileAsync=function(S,I,H=null){let U=this.compile(S,I,H);return new Promise(k=>{function lt(){if(U.forEach(function(bt){let xt=It.get(bt).currentProgram;(xt===void 0||xt.isReady())&&U.delete(bt)}),U.size===0){k(S);return}setTimeout(lt,10)}c(lt,"checkMaterialsReady"),de.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Gc=null;function vx(S){Gc&&Gc(S)}c(vx,"onAnimationFrame");function pp(){ms.stop()}c(pp,"onXRSessionStart");function mp(){ms.start()}c(mp,"onXRSessionEnd");let ms=new rg;ms.setAnimationLoop(vx),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(S){Gc=S,nt.setAnimationLoop(S),S===null?ms.stop():ms.start()},nt.addEventListener("sessionstart",pp),nt.addEventListener("sessionend",mp),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;V!==null&&V.renderStart(S,I);let H=nt.enabled===!0&&nt.isPresenting===!0,U=D!==null&&(j===null||H)&&D.begin(P,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(I),I=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,I,j),b=Z.get(S,w.length),b.init(I),b.state.textureUnits=Ut.getTextureUnits(),w.push(b),ue.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ue.setFromArrayCamera(I):qt.setFromProjectionMatrix(ue,Pn,I.reversedDepth),Tn=this.localClippingEnabled,ye=Y.init(this.clippingPlanes,Tn),C=ot.get(S,v.length),C.init(),v.push(C),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let bt=P.xr.getDepthSensingMesh();bt!==null&&Wc(bt,I,-1/0,P.sortObjects)}Wc(S,I,0,P.sortObjects),C.finish(),V!==null&&V.updateLights(b.state.lightsArray),P.sortObjects===!0&&C.sort(kt,Te),An=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,An&&_t.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),ye===!0&&Y.beginShadows();let k=b.state.shadowsArray;if(rt.render(k,S,I),ye===!0&&Y.endShadows(),(U&&D.hasRenderPass())===!1){let bt=C.opaque,ct=C.transmissive;if(b.setupLights(),I.isArrayCamera){let xt=I.cameras;if(ct.length>0)for(let Et=0,Dt=xt.length;Et<Dt;Et++){let Zt=xt[Et];xp(bt,ct,S,Zt)}An&&_t.render(S);for(let Et=0,Dt=xt.length;Et<Dt;Et++){let Zt=xt[Et];gp(C,S,Zt,Zt.viewport)}}else ct.length>0&&xp(bt,ct,S,I),An&&_t.render(S),gp(C,S,I)}j!==null&&G===0&&(Ut.updateMultisampleRenderTarget(j),Ut.updateRenderTargetMipmap(j)),U&&D.end(P),S.isScene===!0&&S.onAfterRender(P,S,I),ht.resetDefaultState(),X=-1,Q=null,w.pop(),w.length>0?(b=w[w.length-1],Ut.setTextureUnits(b.state.textureUnits),ye===!0&&Y.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,V!==null&&V.renderEnd()};function Wc(S,I,H,U){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let bt=I.isArrayCamera?Ue:qt;if(!S.frustumCulled||S.intersectsFrustum(bt)){U&&ke.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ue);let ct=tt.update(S),xt=S.material;xt.visible&&C.push(S,ct,xt,H,ke.z,null,I)}}else if(S.isMesh||S.isLine||S.isPoints){let bt=I.isArrayCamera?Ue:qt;if(!S.frustumCulled||S.intersectsFrustum(bt)){let ct=tt.update(S),xt=S.material;if(U&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ke.copy(S.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),ke.copy(ct.boundingSphere.center)),ke.applyMatrix4(S.matrixWorld).applyMatrix4(ue)),Array.isArray(xt)){let Et=ct.groups;for(let Dt=0,Zt=Et.length;Dt<Zt;Dt++){let Tt=Et[Dt],Gt=xt[Tt.materialIndex];Gt&&Gt.visible&&C.push(S,ct,Gt,H,ke.z,Tt,I)}}else xt.visible&&C.push(S,ct,xt,H,ke.z,null,I)}}}let lt=S.children;for(let bt=0,ct=lt.length;bt<ct;bt++)Wc(lt[bt],I,H,U)}c(Wc,"projectObject");function gp(S,I,H,U){let{opaque:k,transmissive:lt,transparent:bt}=S;b.setupLightsView(H),ye===!0&&Y.setGlobalState(P.clippingPlanes,H),U&&at.viewport(vt.copy(U)),k.length>0&&qa(k,I,H),lt.length>0&&qa(lt,I,H),bt.length>0&&qa(bt,I,H),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}c(gp,"renderScene");function xp(S,I,H,U){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[U.id]===void 0){let Tt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[U.id]=new mn(1,1,{generateMipmaps:!0,type:Tt?qn:xn,minFilter:Ri,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let lt=b.state.transmissionRenderTarget[U.id],bt=U.viewport||vt;lt.setSize(bt.z*P.transmissionResolutionScale,bt.w*P.transmissionResolutionScale);let ct=P.getRenderTarget(),xt=P.getActiveCubeFace(),Et=P.getActiveMipmapLevel();P.setRenderTarget(lt),P.getClearColor(K),mt=P.getClearAlpha(),mt<1&&P.setClearColor(16777215,.5),P.clear(),An&&_t.render(H);let Dt=P.toneMapping;P.toneMapping=ui;let Zt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),b.setupLightsView(U),ye===!0&&Y.setGlobalState(P.clippingPlanes,U),qa(S,H,U),Ut.updateMultisampleRenderTarget(lt),Ut.updateRenderTargetMipmap(lt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Gt=0,_e=I.length;Gt<_e;Gt++){let se=I[Gt],{object:ee,geometry:He,material:Mt,group:Je}=se;if(Mt.side===ln&&ee.layers.test(U.layers)){let $t=Mt.side;Mt.side=en,Mt.needsUpdate=!0,vp(ee,H,U,He,Mt,Je),Mt.side=$t,Mt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Ut.updateMultisampleRenderTarget(lt),Ut.updateRenderTargetMipmap(lt))}P.setRenderTarget(ct,xt,Et),P.setClearColor(K,mt),Zt!==void 0&&(U.viewport=Zt),P.toneMapping=Dt}c(xp,"renderTransmissionPass");function qa(S,I,H){let U=I.isScene===!0?I.overrideMaterial:null;for(let k=0,lt=S.length;k<lt;k++){let bt=S[k],{object:ct,geometry:xt,group:Et}=bt,Dt=bt.material;Dt.allowOverride===!0&&U!==null&&(Dt=U),ct.layers.test(H.layers)&&vp(ct,I,H,xt,Dt,Et)}}c(qa,"renderObjects");function vp(S,I,H,U,k,lt){V!==null&&k.isNodeMaterial&&V.setObject(S,k),S.onBeforeRender(P,I,H,U,k,lt),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(P,I,H,U,S,lt),k.transparent===!0&&k.side===ln&&k.forceSinglePass===!1?(k.side=en,k.needsUpdate=!0,P.renderBufferDirect(H,I,U,k,S,lt),k.side=hi,k.needsUpdate=!0,P.renderBufferDirect(H,I,U,k,S,lt),k.side=ln):P.renderBufferDirect(H,I,U,k,S,lt),S.onAfterRender(P,I,H,U,k,lt)}c(vp,"renderObject");function yp(S){let I=0;for(let H of S)H.texture!==null&&I++;return I}c(yp,"countLightProbeGrids");function Fr(S,I,H){I.isScene!==!0&&(I=un);let U=It.get(S),k=b.state.lights,lt=b.state.shadowsArray,bt=k.state.version,ct=J.getParameters(S,k.state,lt,I,H,b.state.lightProbeGridArray),xt=J.getProgramCacheKey(ct),Et=U.programs;U.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?I.environment:null,U.fog=I.fog;let Dt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;U.envMap=T.get(S.envMap||U.environment,Dt),U.envMapRotation=U.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Et===void 0&&(S.addEventListener("dispose",Bt),Et=new Map,U.programs=Et,U.programVariants=new Map);let Zt=Et.get(xt);if(Zt!==void 0){if(U.currentProgram===Zt&&U.lightsStateVersion===bt)return Sp(S,ct),Zt}else ct.uniforms=J.getUniforms(S),V!==null&&S.isNodeMaterial&&V.build(S,H,ct),S.onBeforeCompile(ct,P),Zt=J.acquireProgram(ct,xt),Et.set(xt,Zt),U.uniforms=ct.uniforms;let Tt=U.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Tt.clippingPlanes=Y.uniform),Sp(S,ct),U.needsLights=bx(S),U.lightsStateVersion=bt,U.needsLights&&(Tt.ambientLightColor.value=k.state.ambient,Tt.sunLights.value=k.state.sun,Tt.sunLightShadows.value=k.state.sunShadow,Tt.directionalLights.value=k.state.directional,Tt.directionalLightShadows.value=k.state.directionalShadow,Tt.spotLights.value=k.state.spot,Tt.spotLightShadows.value=k.state.spotShadow,Tt.rectAreaLights.value=k.state.rectArea,Tt.ltc_1.value=k.state.rectAreaLTC1,Tt.ltc_2.value=k.state.rectAreaLTC2,Tt.pointLights.value=k.state.point,Tt.pointLightShadows.value=k.state.pointShadow,Tt.hemisphereLights.value=k.state.hemi,Tt.sunShadowMatrix.value=k.state.sunShadowMatrix,Tt.sunShadowCascade.value=k.state.sunShadowCascade,Tt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Tt.spotLightMatrix.value=k.state.spotLightMatrix,Tt.spotLightMap.value=k.state.spotLightMap,Tt.pointShadowMatrix.value=k.state.pointShadowMatrix),U.numLightProbeGrids=yp(b.state.lightProbeGridArray),U.currentProgram=Zt,U.uniformsList=null,Zt}c(Fr,"getProgram");function yx(S,I,H,U,k){let lt=It.get(S),bt=lt.currentProgram.id+","+U+","+k,ct=lt.programVariants.get(bt);return ct===void 0?(ct=Fr(S,I,H),lt.programVariants.set(bt,ct)):(lt.currentProgram=ct,lt.uniformsList=null,lt.outputColorSpace=U,lt.toneMapping=k),ct}c(yx,"getProgramVariant");function _p(S){if(S.uniformsList===null){let I=S.currentProgram.getUniforms();S.uniformsList=yr.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}c(_p,"getUniformList");function Sp(S,I){let H=It.get(S);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}c(Sp,"updateCommonMaterialProperties");function _x(S,I,H,U,k){I.isScene!==!0&&(I=un),Ut.resetTextureUnits();let lt=I.fog,bt=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?I.environment:null,ct=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Wt.workingColorSpace,xt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Et=T.get(U.envMap||bt,xt),Dt=U.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Zt=!!H.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),Tt=!!H.morphAttributes.position,Gt=!!H.morphAttributes.normal,_e=!!H.morphAttributes.color,se=ui;U.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(se=P.toneMapping);let ee=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,He=ee!==void 0?ee.length:0,Mt=It.get(U),Je=b.state.lights;if(ye===!0&&(Tn===!0||S!==Q)){let re=S===Q&&U.id===X;Y.setState(U,S,re)}let $t=!1,gs=!1;U.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==Je.state.version||k.isBatchedMesh&&Mt.batching===!1||!k.isBatchedMesh&&Mt.batching===!0||k.isBatchedMesh&&Mt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Mt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Mt.instancing===!1||!k.isInstancedMesh&&Mt.instancing===!0||k.isSkinnedMesh&&Mt.skinning===!1||!k.isSkinnedMesh&&Mt.skinning===!0||k.isInstancedMesh&&Mt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Mt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Mt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Mt.instancingMorph===!1&&k.morphTexture!==null||Mt.envMap!==Et||U.fog===!0&&Mt.fog!==lt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Y.numPlanes||Mt.numIntersection!==Y.numIntersection)||Mt.vertexAlphas!==Dt||Mt.vertexTangents!==Zt||Mt.morphTargets!==Tt||Mt.morphNormals!==Gt||Mt.morphColors!==_e||Mt.morphTargetsCount!==He||Mt.numLightProbeGrids!==yp(b.state.lightProbeGridArray)?$t=!0:(Mt.outputColorSpace!==ct||Mt.toneMapping!==se)&&(gs=!0):($t=!0,Mt.__version=U.version);let Ge=Mt.currentProgram;($t===!0||gs===!0)&&(Ge=gs===!0?yx(U,I,k,ct,se):Fr(U,I,k),V&&U.isNodeMaterial&&V.onUpdateProgram(U,Ge,Mt));let Za=!1,Fi=!1,xs=!1,Kt=Ge.getUniforms(),Oe=Mt.uniforms;if(at.useProgram(Ge.program)&&(Za=!0,Fi=!0,xs=!0),U.id!==X&&(X=U.id,Fi=!0),Za||Q!==S){at.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Kt.setValue(L,"projectionMatrix",S.projectionMatrix),Kt.setValue(L,"viewMatrix",S.matrixWorldInverse);let Re=Kt.map.cameraPosition;Re!==void 0&&Re.setValue(L,Un.setFromMatrixPosition(S.matrixWorld)),fe.logarithmicDepthBuffer&&Kt.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Kt.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),Q!==S&&(Q=S,Fi=!0,xs=!0)}if(Mt.needsLights&&(Je.state.sunShadowMap.length>0&&Kt.setValue(L,"sunShadowMap",Je.state.sunShadowMap,Ut),Je.state.directionalShadowMap.length>0&&Kt.setValue(L,"directionalShadowMap",Je.state.directionalShadowMap,Ut),Je.state.spotShadowMap.length>0&&Kt.setValue(L,"spotShadowMap",Je.state.spotShadowMap,Ut),Je.state.pointShadowMap.length>0&&Kt.setValue(L,"pointShadowMap",Je.state.pointShadowMap,Ut)),k.isSkinnedMesh){Kt.setOptional(L,k,"bindMatrix"),Kt.setOptional(L,k,"bindMatrixInverse");let re=k.skeleton;re&&(re.boneTexture===null&&re.computeBoneTexture(),Kt.setValue(L,"boneTexture",re.boneTexture,Ut))}k.isBatchedMesh&&(Kt.setOptional(L,k,"batchingTexture"),Kt.setValue(L,"batchingTexture",k._matricesTexture,Ut),Kt.setOptional(L,k,"batchingIdTexture"),Kt.setValue(L,"batchingIdTexture",k._indirectTexture,Ut),Kt.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&Kt.setValue(L,"batchingColorTexture",k._colorsTexture,Ut));let zn=H.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&R.update(k,H,Ge),(Fi||Mt.receiveShadow!==k.receiveShadow)&&(Mt.receiveShadow=k.receiveShadow,Kt.setValue(L,"receiveShadow",k.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&I.environment!==null&&(Oe.envMapIntensity.value=I.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=Jb()),Fi){if(Kt.setValue(L,"toneMappingExposure",P.toneMappingExposure),Mt.needsLights&&Sx(Oe,xs),lt&&U.fog===!0&&st.refreshFogUniforms(Oe,lt),st.refreshMaterialUniforms(Oe,U,gt,Ct,b.state.transmissionRenderTarget[S.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let re=A,Re=0;for(let ei of b.state.lightProbeGridArray)ei.texture!==null&&(re.textures[Re]=ei.texture,re.min[Re]=ei.boundingBox.min,re.max[Re]=ei.boundingBox.max,re.resolution[Re]=ei.resolution,re.intensity[Re]=ei.intensity,Re++);for(let ei in re)re[ei].length=Re;Oe.probesSH.value=re.textures,Oe.probesMin.value=re.min,Oe.probesMax.value=re.max,Oe.probesResolution.value=re.resolution,Oe.probesIntensity.value=re.intensity}yr.upload(L,_p(Mt),Oe,Ut)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(yr.upload(L,_p(Mt),Oe,Ut),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Kt.setValue(L,"center",k.center),Kt.setValue(L,"modelViewMatrix",k.modelViewMatrix),Kt.setValue(L,"normalMatrix",k.normalMatrix),Kt.setValue(L,"modelMatrix",k.matrixWorld),U.uniformsGroups!==void 0){let re=U.uniformsGroups;for(let Re=0,ei=re.length;Re<ei;Re++){let Mp=re[Re];ut.update(Mp,Ge),ut.bind(Mp,Ge)}}return Ge}c(_x,"setProgram");function Sx(S,I){S.ambientLightColor.needsUpdate=I,S.sunLights.needsUpdate=I,S.sunLightShadows.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}c(Sx,"markUniformsLightsNeedsUpdate");function bx(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}c(bx,"materialNeedsLights"),this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,I,H){let U=It.get(S);U.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),It.get(S.texture).__webglTexture=I,It.get(S.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:H,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,I){let H=It.get(S);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,H=0){j=S,$=I,G=H;let U=null,k=!1,lt=!1;if(S){let ct=It.get(S);if(ct.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(L.FRAMEBUFFER,ct.__webglFramebuffer),vt.copy(S.viewport),yt.copy(S.scissor),Xt=S.scissorTest,at.viewport(vt),at.scissor(yt),at.setScissorTest(Xt),X=-1;return}else if(ct.__webglFramebuffer===void 0)Ut.setupRenderTarget(S);else if(ct.__hasExternalTextures)Ut.rebindTextures(S,It.get(S.texture).__webglTexture,It.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Dt=S.depthTexture;if(ct.__boundDepthTexture!==Dt){if(Dt!==null&&It.has(Dt)&&(S.width!==Dt.image.width||S.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(S)}}let xt=S.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(lt=!0);let Et=It.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Et[I])?U=Et[I][H]:U=Et[I],k=!0):S.samples>0&&Ut.useMultisampledRTT(S)===!1?U=It.get(S).__webglMultisampledFramebuffer:Array.isArray(Et)?U=Et[H]:U=Et,vt.copy(S.viewport),yt.copy(S.scissor),Xt=S.scissorTest}else vt.copy(Pt).multiplyScalar(gt).round(),yt.copy(te).multiplyScalar(gt).round(),Xt=he;if(H!==0&&(U=N),at.bindFramebuffer(L.FRAMEBUFFER,U)&&at.drawBuffers(S,U),at.viewport(vt),at.scissor(yt),at.setScissorTest(Xt),k){let ct=It.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,ct.__webglTexture,H)}else if(lt){let ct=I;for(let xt=0;xt<S.textures.length;xt++){let Et=It.get(S.textures[xt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+xt,Et.__webglTexture,H,ct)}}else if(S!==null&&H!==0){let ct=It.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ct.__webglTexture,H)}X=-1};function bp(S){let I=It.get(S);return(I.__readFormat!==S.format||I.__readType!==S.type)&&(I.__readFormat=S.format,I.__readType=S.type,I.__formatReadable=fe.textureFormatReadable(S.format),I.__typeReadable=fe.textureTypeReadable(S.type)),I}c(bp,"getReadableState"),this.readRenderTargetPixels=function(S,I,H,U,k,lt,bt,ct=0){if(!(S&&S.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Et=at.getBoundFramebuffer(L.READ_FRAMEBUFFER);at.bindFramebuffer(L.READ_FRAMEBUFFER,xt);try{let Dt=S.textures[ct],Zt=Dt.format,Tt=Dt.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ct);let Gt=bp(Dt);if(Gt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-U&&H>=0&&H<=S.height-k&&L.readPixels(I,H,U,k,it.convert(Zt),it.convert(Tt),lt)}finally{at.bindFramebuffer(L.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,I,H,U,k,lt,bt,ct=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(I>=0&&I<=S.width-U&&H>=0&&H<=S.height-k){let Et=at.getBoundFramebuffer(L.READ_FRAMEBUFFER);at.bindFramebuffer(L.READ_FRAMEBUFFER,xt);let Dt=S.textures[ct],Zt=Dt.format,Tt=Dt.type;S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ct);let Gt=bp(Dt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,_e),L.bufferData(L.PIXEL_PACK_BUFFER,lt.byteLength,L.STREAM_READ),L.readPixels(I,H,U,k,it.convert(Zt),it.convert(Tt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(L.READ_FRAMEBUFFER,Et);let se=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Pm(L,se,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,_e),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,lt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(_e),L.deleteSync(se),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,I=null,H=0){let U=Math.pow(2,-H),k=Math.floor(S.image.width*U),lt=Math.floor(S.image.height*U),bt=I!==null?I.x:0,ct=I!==null?I.y:0;Ut.setTexture2D(S,0),at.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,bt,ct,k,lt),at.unbindTexture()},this.copyTextureToTexture=function(S,I,H=null,U=null,k=0,lt=0){let bt,ct,xt,Et,Dt,Zt,Tt,Gt,_e,se=S.isCompressedTexture?S.mipmaps[lt]:S.image;if(H!==null)bt=H.max.x-H.min.x,ct=H.max.y-H.min.y,xt=H.isBox3?H.max.z-H.min.z:1,Et=H.min.x,Dt=H.min.y,Zt=H.isBox3?H.min.z:0;else{let Kt=Math.pow(2,-k);bt=Math.floor(S.width*Kt),ct=Math.floor(S.height*Kt),S.isDataArrayTexture?xt=se.depth:S.isData3DTexture?xt=Math.floor(se.depth*Kt):xt=1,Et=0,Dt=0,Zt=0}U!==null?(Tt=U.x,Gt=U.y,_e=U.z):(Tt=0,Gt=0,_e=0);let ee=it.convert(I.format),He=it.convert(I.type),Mt;I.isData3DTexture?(Ut.setTexture3D(I,0),Mt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ut.setTexture2DArray(I,0),Mt=L.TEXTURE_2D_ARRAY):(Ut.setTexture2D(I,0),Mt=L.TEXTURE_2D),at.activeTexture(L.TEXTURE0),at.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),at.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),at.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Je=at.getParameter(L.UNPACK_ROW_LENGTH),$t=at.getParameter(L.UNPACK_IMAGE_HEIGHT),gs=at.getParameter(L.UNPACK_SKIP_PIXELS),Ge=at.getParameter(L.UNPACK_SKIP_ROWS),Za=at.getParameter(L.UNPACK_SKIP_IMAGES);at.pixelStorei(L.UNPACK_ROW_LENGTH,se.width),at.pixelStorei(L.UNPACK_IMAGE_HEIGHT,se.height),at.pixelStorei(L.UNPACK_SKIP_PIXELS,Et),at.pixelStorei(L.UNPACK_SKIP_ROWS,Dt),at.pixelStorei(L.UNPACK_SKIP_IMAGES,Zt);let Fi=S.isDataArrayTexture||S.isData3DTexture,xs=I.isDataArrayTexture||I.isData3DTexture;if(S.isDepthTexture){let Kt=It.get(S),Oe=It.get(I),zn=It.get(Kt.__renderTarget),re=It.get(Oe.__renderTarget);at.bindFramebuffer(L.READ_FRAMEBUFFER,zn.__webglFramebuffer),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Re=0;Re<xt;Re++)Fi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.get(S).__webglTexture,k,Zt+Re),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.get(I).__webglTexture,lt,_e+Re)),L.blitFramebuffer(Et,Dt,Et+bt,Dt+ct,Tt,Gt,Tt+bt,Gt+ct,L.DEPTH_BUFFER_BIT,L.NEAREST);at.bindFramebuffer(L.READ_FRAMEBUFFER,null),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||It.has(S)){let Kt=It.get(S),Oe=It.get(I);at.bindFramebuffer(L.READ_FRAMEBUFFER,B),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,W);for(let zn=0;zn<xt;zn++)Fi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Kt.__webglTexture,k,Zt+zn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Kt.__webglTexture,k),xs?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Oe.__webglTexture,lt,_e+zn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Oe.__webglTexture,lt),k!==0?L.blitFramebuffer(Et,Dt,Et+bt,Dt+ct,Tt,Gt,Tt+bt,Gt+ct,L.COLOR_BUFFER_BIT,L.NEAREST):xs?L.copyTexSubImage3D(Mt,lt,Tt,Gt,_e+zn,Et,Dt,bt,ct):L.copyTexSubImage2D(Mt,lt,Tt,Gt,Et,Dt,bt,ct);at.bindFramebuffer(L.READ_FRAMEBUFFER,null),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else xs?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Mt,lt,Tt,Gt,_e,bt,ct,xt,ee,He,se.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(Mt,lt,Tt,Gt,_e,se.width,se.height,xt,ee,se.data):L.texSubImage3D(Mt,lt,Tt,Gt,_e,bt,ct,xt,ee,He,se):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,lt,Tt,Gt,bt,ct,ee,He,se.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,lt,Tt,Gt,se.width,se.height,ee,se.data):L.texSubImage2D(L.TEXTURE_2D,lt,Tt,Gt,bt,ct,ee,He,se);at.pixelStorei(L.UNPACK_ROW_LENGTH,Je),at.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$t),at.pixelStorei(L.UNPACK_SKIP_PIXELS,gs),at.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),at.pixelStorei(L.UNPACK_SKIP_IMAGES,Za),lt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(Mt),at.unbindTexture()},this.initRenderTarget=function(S){It.get(S).__webglFramebuffer===void 0&&Ut.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ut.setTextureCube(S,0):S.isData3DTexture?Ut.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ut.setTexture2DArray(S,0):Ut.setTexture2D(S,0),at.unbindTexture()},this.resetState=function(){$=0,G=0,j=null,at.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};c(wd,"WebGLRenderer");var nc=wd;var Td=[255,79,139],Ad=[226,44,108],$b="#FFF7FA",jb=.07,Qb=.176,tM=17,eM=960,Ed=c(i=>Math.min(1,Math.max(0,i)),"clamp"),gg=c(i=>i*i*(3-2*i),"smooth"),br=c((i,t,e)=>i+(t-i)*e,"mix"),Cd=class Cd{constructor(t){this.canvas=t,this.context=t.getContext("2d",{alpha:!1})}layout(t,e,n,s=[]){this.canvas.width=Math.round(t*n),this.canvas.height=Math.round(e*n),this.width=t,this.height=e,this.ratio=n,this.type=Math.min(t*.172,e*.31),this.x=t/2,this.y=e*.45;let r=eM/Math.max(t,e),a=this.w=Math.round(t*r),o=this.h=Math.round(e*r);this.ridges=new OffscreenCanvas(a,o);let l=new OffscreenCanvas(a,o).getContext("2d");l.scale(r,r),this.write(l),l.beginPath();for(let m of s)l.roundRect(m.x,m.y,m.width,m.height,m.height/2);l.fill();let h=l.getImageData(0,0,a,o).data,u=nM(h,a,o),f=this.type*jb;this.furthest=Math.max(t,e)/f;let d=this.type/5.7,p=iM();this.phase=new Float32Array(a*o),this.wear=new Float32Array(a*o);for(let m=0,y=0;m<o;m++)for(let g=0;g<a;g++,y++){let x=g/r,M=m/r,E=u[y]/r,A=p(x/d,M/d)*1.6+p(x/d*2.5+9,M/d*2.5+5)*.6;this.phase[y]=(E+f*.3*Math.min(1,E/d)*A)/f,this.wear[y]=.5+.5*p(x/d*6.4+3,M/d*6.4+11)}this.image=new ImageData(a,o)}draw(t){let{phase:e,wear:n,image:s,context:r}=this,a=s.data,o=t*.6,l=1+(1-(1-Ed(t/.9))**3)*this.furthest;for(let h=0,u=0;h<e.length;h++,u+=4){let f=e[h],d=0;if(f>.55){let p=f-o,m=Math.abs(p-Math.floor(p)-.5)*2;d=Ed((.63+.16*(n[h]-.5)-m)/.26)*Ed((l-f)/2.5)*(.8+.2*n[h])}a[u]=br(Td[0],Ad[0],d),a[u+1]=br(Td[1],Ad[1],d),a[u+2]=br(Td[2],Ad[2],d),a[u+3]=255}this.ridges.getContext("2d").putImageData(s,0,0),r.setTransform(1,0,0,1,0,0),r.imageSmoothingQuality="high",r.drawImage(this.ridges,0,0,this.canvas.width,this.canvas.height),r.scale(this.ratio,this.ratio),r.fillStyle=$b,this.write(r)}write(t){t.textAlign="center",t.textBaseline="alphabetic",t.font=`800 ${this.type}px Rubik`,t.fillText("Rawprint",this.x,this.y);let e=Math.max(this.type*Qb,tM);t.font=`600 ${e}px Rubik`,t.fillText("See what raw hands touch.",this.x,this.y+this.type*.21+e*1.25)}};c(Cd,"Cover");var oc=Cd;function nM(i,t,e){let s=new Float32Array(t*e);for(let u=0;u<s.length;u++)s[u]=i[u*4+3]>127?0:1e9;let r=Math.max(t,e),a=new Int32Array(r),o=new Float32Array(r+1),l=new Float32Array(r),h=c((u,f,d)=>{for(let m=0;m<d;m++)l[m]=s[u+m*f];let p=0;a[0]=0,o[0]=-1e9,o[1]=1e9;for(let m=1;m<d;m++){let y;do{let g=a[p];y=(l[m]+m*m-l[g]-g*g)/(2*m-2*g)}while(y<=o[p]&&--p>-1);p++,a[p]=m,o[p]=y,o[p+1]=1e9}p=0;for(let m=0;m<d;m++){for(;o[p+1]<m;)p++;let y=a[p];s[u+m*f]=(m-y)**2+l[y]}},"line");for(let u=0;u<t;u++)h(u,t,e);for(let u=0;u<e;u++)h(u*t,1,t);for(let u=0;u<s.length;u++)s[u]=Math.sqrt(s[u]);return s}c(nM,"distances");function iM(){let e=7,n=c(()=>(e=e*1664525+1013904223>>>0)/4294967296,"random"),s=Array.from({length:984},()=>n()*2-1),r=c((a,o)=>s[(o%24+24)%24*41+(a%41+41)%41],"at");return(a,o)=>{let l=Math.floor(a),h=Math.floor(o),u=gg(a-l),f=gg(o-h);return br(br(r(l,h),r(l+1,h),u),br(r(l,h+1),r(l+1,h+1),u),f)}}c(iM,"makeNoise");var vg={mouse:{click:"Click",hold:"Hold the button down",drag:"Drag",tap:"click"},touch:{click:"Tap",hold:"Keep your finger",drag:"Rub",tap:"tap"}},xg=["setup","chicken","touch","salad","wash","wipe","clear"],sM={setup:c((i,t)=>["Set up",`${i.click} ${rM([["the cutting board",t.rawZoneSet],["the faucet",t.washSpotSet],["the salad bowl",t.bowlSet]])}.`],"setup"),chicken:c(i=>["Raw chicken",`${i.click} it. Now your hand is raw.`],"chicken"),touch:c(i=>["Keep cooking",`${i.click} the salt, the pepper, the phone, the counter. Nothing you touch forgets it.`],"touch"),salad:c(i=>["Reach for the salad",i===vg.touch?"Slide your finger over the counter toward the bowl.":"Move close to the bowl. No click needed."],"salad"),wash:c(i=>["Wash your hands",`${i.hold} inside the ring over the sink. Twenty seconds, like the real thing.`],"wash"),wipe:c(i=>["Wipe",`${i.drag} across every print. A ${i.tap} is only a touch, and the print is still raw.`],"wipe"),trapped:c(()=>["Raw again","That print was not wiped yet. Wash once more."],"trapped"),clear:c((i,t)=>["Kitchen clear",t.cardVisible?`${i.click} the card to put it away.`:`Again? ${i.click} the chicken.`],"clear")},rM=c(i=>i.map(([t,e],n)=>`${n===i.length-1?" and ":n?", ":""}<span${e?' class="done"':""}>${t}</span>`).join(""),"list"),Rd=class Rd{constructor(t,e,n){this.lens=e,this.pointerKind=n,this.title=t.querySelector("h2"),this.text=t.querySelector("p"),this.root=t,this.steps=t.querySelector("ol"),this.steps.append(...xg.map(()=>document.createElement("li"))),this.warned=!1,this.wiping=!1,this.trapped=!1,this.cleared=!1,this.shown=""}step(){let t=this.lens;return t.cookingStarted?(t.saladRingState==="amber"&&(this.warned=!0),t.cardVisible&&(this.cleared=!0,this.warned=this.wiping=!1),t.handState==="raw"?(this.cleared=!1,this.wiping&&(this.trapped=!0),this.wiping=!1,this.trapped?"trapped":t.unwipedCount<3?"touch":this.warned||t.washHeldSeconds>0?"wash":"salad"):(this.trapped=!1,this.wiping=t.unwipedCount>0,this.wiping?"wipe":this.cleared||t.spotsWiped>0?"clear":"chicken")):"setup"}update(){let t=this.step(),e=vg[this.pointerKind()],[n,s]=sM[t](e,this.lens),r=n+s;if(r===this.shown)return;let a=this.title.textContent!==n;this.shown=r,this.title.textContent=n,this.text.innerHTML=s,this.root.dataset.step=t;let o=xg.indexOf(t==="trapped"?"wash":t);[...this.steps.children].forEach((l,h)=>{l.className=h<o?"past":h===o?"now":""}),a&&(this.root.classList.remove("in"),this.root.offsetWidth,this.root.classList.add("in"))}};c(Rd,"Guide");var lc=Rd;Wt.enabled=!1;var aM=43.886,cc=160,_g="Rawprint Lens",Vd=class Vd{constructor(t,e){this.x=t,this.y=e}};c(Vd,"vec2");var Er=Vd,Hd=class Hd{constructor(t,e,n,s){this.x=t,this.y=e,this.z=n,this.w=s}};c(Hd,"vec4");var va=Hd,vn=class vn{constructor(t,e,n){this.x=t,this.y=e,this.z=n}get length(){return Math.hypot(this.x,this.y,this.z)}add(t){return new vn(this.x+t.x,this.y+t.y,this.z+t.z)}sub(t){return new vn(this.x-t.x,this.y-t.y,this.z-t.z)}uniformScale(t){return new vn(this.x*t,this.y*t,this.z*t)}normalize(){return this.uniformScale(1/(this.length||1))}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}cross(t){return new vn(this.y*t.z-this.z*t.y,this.z*t.x-this.x*t.z,this.x*t.y-this.y*t.x)}distance(t){return this.sub(t).length}static zero(){return new vn(0,0,0)}static one(){return new vn(1,1,1)}static up(){return new vn(0,1,0)}static right(){return new vn(1,0,0)}static forward(){return new vn(0,0,1)}static back(){return new vn(0,0,-1)}};c(vn,"vec3");var Le=vn,ji=c(i=>new z(i.x,i.y,i.z),"toThree"),Mr=c(i=>new Le(i.x,i.y,i.z),"toLens"),Pi=class Pi{constructor(t,e,n,s){this.w=t,this.x=e,this.y=n,this.z=s}static fromThree(t){return new Pi(t.w,t.x,t.y,t.z)}toThree(){return new Fe(this.x,this.y,this.z,this.w)}multiplyVec3(t){return Mr(ji(t).applyQuaternion(this.toThree()))}multiply(t){return Pi.fromThree(this.toThree().multiply(t.toThree()))}static quatIdentity(){return new Pi(1,0,0,0)}static angleAxis(t,e){return Pi.fromThree(new Fe().setFromAxisAngle(ji(e).normalize(),t))}static rotationFromTo(t,e){return Pi.fromThree(new Fe().setFromUnitVectors(ji(t).normalize(),ji(e).normalize()))}static lookAt(t,e){let n=ji(t).normalize(),s=ji(e).cross(n);s.lengthSq()<1e-9&&s.set(1,0,0),s.normalize();let r=n.clone().cross(s);return Pi.fromThree(new Fe().setFromRotationMatrix(new pe().makeBasis(s,r,n)))}};c(Pi,"quat");var Qi=Pi,fc=class fc{constructor(t){this.m=t}multiplyPoint(t){return Mr(ji(t).applyMatrix4(this.m))}multiplyDirection(t){let e=this.m.elements;return new Le(e[0]*t.x+e[4]*t.y+e[8]*t.z,e[1]*t.x+e[5]*t.y+e[9]*t.z,e[2]*t.x+e[6]*t.y+e[10]*t.z)}transpose(){return new fc(this.m.clone().transpose())}};c(fc,"mat4");var ya=fc,mc=new Kr,hc=[],Sg=[],Gd=class Gd{constructor(t){this.node=t}world(){return this.node.updateWorldMatrix(!0,!1),this.node.matrixWorld}parentWorld(){let t=this.node.parent;return t&&t.updateWorldMatrix(!0,!1),t}getWorldTransform(){return new ya(this.world().clone())}getInvertedWorldTransform(){return new ya(this.world().clone().invert())}getWorldPosition(){return Mr(new z().setFromMatrixPosition(this.world()))}setWorldPosition(t){let e=this.parentWorld(),n=ji(t);e&&n.applyMatrix4(e.matrixWorld.clone().invert()),this.node.position.copy(n)}getWorldRotation(){return this.world(),Qi.fromThree(this.node.getWorldQuaternion(new Fe))}setWorldRotation(t){let e=this.parentWorld(),n=e?e.getWorldQuaternion(new Fe):new Fe;this.node.quaternion.copy(n.invert().multiply(t.toThree()))}getWorldScale(){return this.world(),Mr(this.node.getWorldScale(new z))}setWorldScale(t){let e=this.parentWorld(),n=e?e.getWorldScale(new z):new z(1,1,1);this.node.scale.set(t.x/n.x,t.y/n.y,t.z/n.z)}getLocalPosition(){return Mr(this.node.position)}setLocalPosition(t){this.node.position.set(t.x,t.y,t.z)}getLocalRotation(){return Qi.fromThree(this.node.quaternion)}setLocalRotation(t){this.node.quaternion.copy(t.toThree())}getLocalScale(){return Mr(this.node.scale)}setLocalScale(t){this.node.scale.set(t.x,t.y,t.z)}get right(){return this.getWorldRotation().multiplyVec3(Le.right())}get up(){return this.getWorldRotation().multiplyVec3(Le.up())}get forward(){return this.getWorldRotation().multiplyVec3(Le.forward())}get back(){return this.getWorldRotation().multiplyVec3(Le.back())}};c(Gd,"Transform");var Pd=Gd,Wd=class Wd{constructor(t){this.name=t,this.layer=1,this.node=new Ti,this.children=[],this.parent=null,this.components=[],this.transform=new Pd(this.node),this.on=!0,mc.add(this.node),hc.push(this)}get enabled(){return this.on}set enabled(t){this.on=!!t,this.node.visible=this.on}get isEnabledInHierarchy(){for(let t=this;t;t=t.parent)if(!t.on)return!1;return!0}getTransform(){return this.transform}getParent(){return this.parent}getChildrenCount(){return this.children.length}getChild(t){return this.children[t]}setParent(t){this.adopt(t),t.node.add(this.node)}setParentPreserveWorldTransform(t){this.adopt(t),t.node.updateWorldMatrix(!0,!1),t.node.attach(this.node)}adopt(t){let e=this.parent?this.parent.children:hc,n=e.indexOf(this);n>=0&&e.splice(n,1),this.parent=t,t.children.push(this)}createComponent(t){let e=gc[t];if(!e)throw new Error("engine.js has no component "+t);let n=new e(this);return n.type=t,this.components.push(n),n}addScript(t){return t.sceneObject=this,this.components.push(t),t}getComponent(t){return this.components.find(e=>e.type===t)||null}getComponents(t){return this.components.filter(e=>e.type===t)}};c(Wd,"SceneObject");var _a=Wd,Xd=class Xd{constructor(t){this.sceneObject=t,this.enabled=!0}getSceneObject(){return this.sceneObject}getTransform(){return this.sceneObject.transform}};c(Xd,"Component");var Sa=Xd,qd=class qd extends Sa{constructor(t){super(t),this.shape=null}};c(qd,"ColliderComponent");var Id=qd,gc={"Physics.ColliderComponent":Id};function bg(i,t){gc[i]=t}c(bg,"registerComponent");var Mg={};function wg(i,t){Mg[i]=t}c(wg,"setTexture");var oM=c(()=>new qi({transparent:!0,depthWrite:!1,side:ln,toneMapped:!1}),"flat"),Zd=class Zd extends Sa{constructor(t){super(t),this.order=0,this.drawn=null,Sg.push(this)}setRenderOrder(t){this.order=t}mesh3(t){return this.drawn=new on(t,oM()),this.drawn.frustumCulled=!1,this.sceneObject.node.add(this.drawn),this.drawn}};c(Zd,"Visual");var uc=Zd,Yd=class Yd extends uc{sync(){if(!this.mesh||!this.mainMaterial)return;let t=this.drawn||this.mesh3(this.mesh.geometry);t.geometry!==this.mesh.geometry&&(t.geometry.dispose(),t.geometry=this.mesh.geometry);let e=this.mainMaterial.mainPass,n=Mg[e.baseTex.asset];t.material.map!==n&&(t.material.map=n,t.material.needsUpdate=!0),t.material.color.setRGB(e.baseColor.x,e.baseColor.y,e.baseColor.z),t.material.opacity=e.baseColor.w,t.material.depthTest=e.depthTest!==!1,t.renderOrder=this.order,t.visible=this.enabled}};c(Yd,"RenderMeshVisual");var Ld=Yd,Kd=class Kd extends uc{constructor(t){super(t),this.text="",this.size=48,this.textFill={color:new va(1,1,1,1)},this.depthTest=!1,this.shown=null}sync(){let t=this.drawn||this.mesh3(new As(1,1)),e=this.text+"|"+this.size;this.shown!==e&&(this.shown=e,this.paint(t));let n=this.textFill.color;t.material.color.setRGB(n.x,n.y,n.z),t.material.opacity=n.w,t.material.depthTest=!!this.depthTest,t.renderOrder=this.order,t.visible=this.enabled&&this.text!==""}paint(t){let e=`600 ${cc}px "${_g}"`,n=document.createElement("canvas"),s=n.getContext("2d");s.font=e;let r=Math.max(2,s.measureText(this.text).width);n.width=Math.ceil(r+20),n.height=Math.ceil(cc*1.4),s.font=e,s.fillStyle="#fff",s.textBaseline="alphabetic",s.fillText(this.text,10,n.height/2+cc*.3425),t.material.map&&t.material.map.dispose(),t.material.map=kd(new ea(n)),t.material.needsUpdate=!0;let a=this.layoutRect.right-this.layoutRect.left,o=this.size/aM/cc;r*o>a&&(o=a/r),t.scale.set(n.width*o,n.height*o,1)}};c(Kd,"Text");var Nd=Kd;Object.assign(gc,{"Component.RenderMeshVisual":Ld,"Component.Text":Nd});function kd(i){return i.colorSpace=Yn,i.anisotropy=8,i.generateMipmaps=!0,i.minFilter=Ri,i}c(kd,"lightTexture");function Tg(){for(let i of Sg)i.sync()}c(Tg,"syncVisuals");async function Ag(i){let t=new FontFace(_g,`url(${i})`,{weight:"600"});document.fonts.add(await t.load())}c(Ag,"loadLensFont");var pc=class pc{constructor(t){this.mainPass={baseColor:new va(1,1,1,1),baseTex:t,depthTest:!0}}clone(){let t=new pc(this.mainPass.baseTex);return t.mainPass={...this.mainPass},t}};c(pc,"Material");var dc=pc,Jd=class Jd{constructor(){this.vertices=[],this.indices=[]}appendVerticesInterleaved(t){for(let e of t)this.vertices.push(e)}appendIndices(t){for(let e of t)this.indices.push(e)}isValid(){return this.vertices.length%8===0&&this.vertices.every(Number.isFinite)}updateMesh(){}getMesh(){let t=new Qr(new Float32Array(this.vertices),8),e=new Ln;return e.setAttribute("position",new fr(t,3,0)),e.setAttribute("uv",new fr(t,2,6)),e.setIndex(this.indices),{geometry:e}}};c(Jd,"MeshBuilder");var Dd=Jd,Be={context:null,out:null,tracks:{},ear:null};function Eg(i){Be.context&&(Be.ear=i.getInvertedWorldTransform())}c(Eg,"placeEar");var $d=class $d extends Sa{constructor(t){super(t),this.volume=1,this.audioTrack=null,this.spatialAudio={enabled:!1,positionEffect:{enabled:!1}},this.source=null}isPlaying(){return!!this.source}stop(){this.source&&(this.source.onended=null,this.source.stop(),this.source=null)}play(){let{context:t,out:e,ear:n}=Be,s=this.audioTrack&&Be.tracks[this.audioTrack.asset];if(!t||!s)return;let r=t.createBufferSource();r.buffer=s;let a=t.createGain();a.gain.value=this.volume;let o=r.connect(a);if(n&&this.spatialAudio.positionEffect.enabled){let l=n.multiplyPoint(this.getTransform().getWorldPosition()).normalize(),h=new PannerNode(t,{panningModel:"HRTF",positionX:l.x,positionY:l.y,positionZ:l.z});o=o.connect(h)}o.connect(e),r.onended=()=>{this.source===r&&(this.source=null)},r.start(),this.source=r}};c($d,"AudioComponent");var Od=$d;gc["Component.AudioComponent"]=Od;var Cg=[],jd=class jd{getSceneObject(){return this.sceneObject}getTransform(){return this.sceneObject.transform}createEvent(t){let e={name:t,enabled:!0,callback:null,bind(n){this.callback=n}};return Cg.push(e),e}};c(jd,"BaseScriptComponent");var Fd=jd;function zd(i){for(let t of[...Cg])t.name===i&&t.enabled&&t.callback&&t.callback({})}c(zd,"fire");var Bd={time:0},Ud=c(()=>{},"decorator"),yg=c(()=>Ud,"makeDecorator"),wr,Tr,Ar;Object.assign(globalThis,{vec2:Er,vec3:Le,vec4:va,quat:Qi,mat4:ya,MeshBuilder:Dd,BaseScriptComponent:Fd,getTime:c(()=>Bd.time,"getTime"),isNull:c(i=>i==null,"isNull"),print:c(i=>console.log("[lens] "+i),"print"),requireAsset:c(i=>({asset:i}),"requireAsset"),component:c(i=>(i.getTypeName=()=>"script:"+i.name,i),"component"),input:Ud,allowUndefined:Ud,widget:yg,hint:yg,ColorWidget:(wr=class{},c(wr,"ColorWidget"),wr),SliderWidget:(Tr=class{},c(Tr,"SliderWidget"),Tr),SpinBoxWidget:(Ar=class{},c(Ar,"SpinBoxWidget"),Ar),MeshTopology:{Triangles:0},MeshIndexType:{UInt16:0},Axis:{X:0,Y:1,Z:2},HorizontalAlignment:{Center:0},VerticalAlignment:{Center:0},HorizontalOverflow:{Shrink:0},VerticalOverflow:{Overflow:0},Audio:{PlaybackMode:{LowLatency:0}},Rect:{create:c((i,t,e,n)=>({left:i,right:t,bottom:e,top:n}),"create")},Shape:{createBoxShape:c(()=>({kind:"box",size:Le.one(),getTypeName:c(()=>"Physics.BoxShape","getTypeName")}),"createBoxShape"),createCylinderShape:c(()=>({kind:"cylinder",axis:1,radius:1,length:1,getTypeName:c(()=>"Physics.CylinderShape","getTypeName")}),"createCylinderShape")},global:{scene:{createSceneObject:c(i=>new _a(i),"createSceneObject"),getRootObjectsCount:c(()=>hc.length,"getRootObjectsCount"),getRootObject:c(i=>hc[i],"getRootObject")},deviceInfoSystem:{isEditor:c(()=>!0,"isEditor")}}});var Ls={None:0,Direct:1,Indirect:2,Poke:4,All:7},Qd={None:"None",Full:"Full"},sf=class sf{constructor(){this.listeners=[]}add(t){return this.listeners.push(t),()=>this.remove(t)}remove(t){let e=this.listeners.indexOf(t);e>=0&&this.listeners.splice(e,1)}invoke(t){for(let e of[...this.listeners])e(t)}publicApi(){return{add:c(t=>this.add(t),"add"),remove:c(t=>this.remove(t),"remove")}}};c(sf,"Event");var Dn=sf,tf=[],rf=class rf{constructor(t){this.sceneObject=t,this.enabled=!0,this.targetingMode=Ls.All,this.onHoverEnter=new Dn,this.onHoverExit=new Dn,this.onTriggerStart=new Dn,this.onTriggerUpdate=new Dn,this.onTriggerEnd=new Dn,this.onTriggerEndOutside=new Dn,this.onTriggerCanceled=new Dn,tf.push(this)}getSceneObject(){return this.sceneObject}static getTypeName(){return"InteractionKit.Interactable"}};c(rf,"Interactable");var Ve=rf;bg(Ve.getTypeName(),Ve);var Ze={activeTargetingMode:Ls.Indirect,isTriggering:!1,targetHitInfo:null,startPoint:null,direction:null},Ns={InteractionManager:{getTargetingInteractors:c(()=>[Ze],"getTargetingInteractors"),getInteractableBySceneObject:c(i=>tf.find(t=>t.sceneObject===i)||null,"getInteractableBySceneObject")},HandInputData:{getHand:c(()=>null,"getHand")}},ef={transform:null},af=class af{static getInstance(){return{getWorldPosition:c(()=>ef.transform.getWorldPosition(),"getWorldPosition")}}};c(af,"WorldCameraFinderProvider");var wa=af,ba=null,Kn=null,Ma=c(i=>({target:i,interactable:i,interactor:Ze}),"event");function nf(i,t){Ze.startPoint=i,Ze.direction=i?t:null}c(nf,"aimMouse");function Rg(){let i=Lg();Kn?Kn.onTriggerUpdate.invoke(Ma(Kn)):i!==ba&&(ba&&ba.onHoverExit.invoke(Ma(ba)),ba=i,i&&i.onHoverEnter.invoke(Ma(i)))}c(Rg,"updateMouse");function Pg(){return Kn=Lg(),Ze.isTriggering=!!Kn,Kn&&Kn.onTriggerStart.invoke(Ma(Kn)),!!Kn}c(Pg,"pressMouse");function Ig(){Ze.isTriggering=!1;let i=Kn;Kn=null,i&&i.onTriggerEnd.invoke(Ma(i))}c(Ig,"releaseMouse");function Lg(){if(Ze.targetHitInfo=null,!Ze.startPoint)return null;let i=null;for(let t of tf)if(!(!t.enabled||!t.sceneObject.isEnabledInHierarchy))for(let e of t.sceneObject.getComponents("Physics.ColliderComponent")){let n=e.enabled&&e.shape&&lM(e);n&&(!i||n.distance<i.hit.distance)&&(i={interactable:t,targetMode:Ls.All,hit:n})}return Ze.targetHitInfo=i,i&&i.interactable}c(Lg,"findTarget");function lM(i){let t=i.getTransform(),e=t.getInvertedWorldTransform(),n=e.multiplyPoint(Ze.startPoint),s=e.multiplyDirection(Ze.direction),r=i.shape,a={from:0,to:1/0,normal:null};return!(r.kind==="box"?xc(a,"x",n,s,r.size.x/2)&&xc(a,"y",n,s,r.size.y/2)&&xc(a,"z",n,s,r.size.z/2):cM(a,n,s,r.radius)&&xc(a,"y",n,s,r.length/2))||!a.normal?null:{collider:i,distance:a.from,position:Ze.startPoint.add(Ze.direction.uniformScale(a.from)),normal:t.getWorldTransform().multiplyDirection(a.normal).normalize()}}c(lM,"castRay");function xc(i,t,e,n,s){if(Math.abs(n[t])<1e-9)return Math.abs(e[t])<=s;let r=n[t]>0?-1:1,a=(r*s-e[t])/n[t],o=(-r*s-e[t])/n[t];return a>i.from&&(i.from=a,i.normal=new Le(t==="x"?r:0,t==="y"?r:0,t==="z"?r:0)),i.to=Math.min(i.to,o),i.from<=i.to}c(xc,"slab");function cM(i,t,e,n){let s=e.x*e.x+e.z*e.z,r=t.x*e.x+t.z*e.z,a=t.x*t.x+t.z*t.z-n*n,o=r*r-s*a;if(s<1e-12||o<=0)return!1;let l=(-r-Math.sqrt(o))/s;return l>i.from&&(i.from=l,i.normal=new Le((t.x+l*e.x)/n,0,(t.z+l*e.z)/n)),i.to=Math.min(i.to,(-r+Math.sqrt(o))/s),i.from<=i.to}c(cM,"tube");var ne={rawZone:"CuttingBoard",washSpot:"Faucet",washSpotLever:"FaucetLever",bowl:"SaladBowl",washRing:"WashRing",world:"World",printPrefix:"Print:"},Ne={washSeconds:20,dedupeCm:2.5,saladGuardCm:15,saladExitHysteresisCm:1,bowlRimRadiusCm:14,bowlHeightCm:10,rawZoneSizeCm:{x:40,z:28},rubTravelCm:4,wipeHoldSeconds:1,clearCardSeconds:6,clearDelaySeconds:0,pathDrawSeconds:2,pathDrawSecondsMax:6,pathCmPerSecond:80,pathFadeSeconds:1,washRingRadiusCm:20,washByHandsOver:!1,washHandsHeightCm:40};function Dg(i){return i.cooking?i.wash.holding||i.wash.seconds>0?{kind:"washing",value:i.wash.secondsLeft}:i.hand==="raw"?{kind:i.countTag.visible&&i.countTag.mode==="washAgain"?"washAgain":"wash",value:i.wash.secondsLeft}:i.countTag.visible&&i.countTag.mode==="count"&&i.countTag.count>0?{kind:"toWipe",value:i.countTag.count}:{kind:"hidden",value:0}:{kind:"hidden",value:0}}c(Dg,"statusOf");var of=["rawZone","washSpot","bowl"],hM=20,uM=3,dM=12,fM=6,Og=6,pM=1,mM=1.7,gM=2.3,yn=1e-9;function le(i){return{x:i.x,y:i.y,z:i.z}}c(le,"copy");function lf(i){return i?le(i):null}c(lf,"copyOrNull");function Fg(i){return{point:le(i.point),normal:le(i.normal),along:le(i.along),kind:i.kind,widthCm:i.widthCm,lengthCm:i.lengthCm,axis:i.axis?le(i.axis):null,radiusCm:i.radiusCm,left:!!i.left}}c(Fg,"cloneMark");function Cr(i){return{id:i.id,targetId:i.targetId,point:le(i.point),normal:le(i.normal),order:i.order,createdAt:i.createdAt,marks:i.marks.map(Fg),litAt:i.litAt,note:i.note}}c(Cr,"clonePrint");function Ng(i,t,e){let n=[],s=i||[];for(let r=0;r<s.length&&n.length<Og;r++){let a=s[r];a&&Os(a.point)&&Os(a.normal)&&Os(a.along)&&a.widthCm>0&&a.lengthCm>0&&n.push(Fg(a))}return n.length===0&&n.push({point:le(t),normal:le(e),along:xM(e),kind:"tip",widthCm:mM,lengthCm:gM,axis:null,radiusCm:0}),n}c(Ng,"marksOf");function xM(i){let t=Math.abs(i.y)>.7?{x:0,y:0,z:-1}:{x:0,y:1,z:0},e=t.x*i.x+t.y*i.y+t.z*i.z,n={x:t.x-i.x*e,y:t.y-i.y*e,z:t.z-i.z*e},s=Math.sqrt(n.x*n.x+n.y*n.y+n.z*n.z);return s>1e-6?{x:n.x/s,y:n.y/s,z:n.z/s}:{x:1,y:0,z:0}}c(xM,"alongOf");function Ds(i,t){let e=i.x-t.x,n=i.y-t.y,s=i.z-t.z;return Math.sqrt(e*e+n*n+s*s)}c(Ds,"dist");function cf(i,t){let e=i.x-t.x,n=i.z-t.z;return Math.sqrt(e*e+n*n)}c(cf,"horizontalDist");function vc(i){return i<0?0:i>1?1:i}c(vc,"clamp01");function Os(i){return!!i&&isFinite(i.x)&&isFinite(i.y)&&isFinite(i.z)}c(Os,"isFiniteVec");var hf=class hf{constructor(t){this.setup={rawZone:!1,washSpot:!1,bowl:!1};this.zones={rawZone:null,washSpot:null,bowl:null};this.cooking=!1;this.hand="clean";this.prints=[];this.nextPrintId=1;this.printCount=0;this.spotsWiped=0;this.saladSaves=0;this.saladWarning=!1;this.washHeld=0;this.washTotal=0;this.washCompleted=0;this.washClock=null;this.ringHeld=!1;this.handsOver=!1;this.handsOverSpent=!1;this.handPoints=[];this.pinch=null;this.clock=0;this.countTag={visible:!1,mode:"count",count:0};this.card={visible:!1,stats:null,shownAt:0};this.clearDueAt=null;this.arrowArmed=!1;this.pingedThisWash=!1;this.arrow={visible:!1,count:0,target:null};this.pathSeconds=0;this.unlit=[];this.path={visible:!1,points:[],startedAt:0,drawFraction:0,alpha:0};let e={washSeconds:Ne.washSeconds,dedupeCm:Ne.dedupeCm,saladGuardCm:Ne.saladGuardCm,saladExitHysteresisCm:Ne.saladExitHysteresisCm,bowlRimRadiusCm:Ne.bowlRimRadiusCm,bowlHeightCm:Ne.bowlHeightCm,rawZoneSizeCm:{x:Ne.rawZoneSizeCm.x,z:Ne.rawZoneSizeCm.z},rubTravelCm:Ne.rubTravelCm,wipeHoldSeconds:Ne.wipeHoldSeconds,clearCardSeconds:Ne.clearCardSeconds,clearDelaySeconds:Ne.clearDelaySeconds,pathDrawSeconds:Ne.pathDrawSeconds,pathDrawSecondsMax:Ne.pathDrawSecondsMax,pathCmPerSecond:Ne.pathCmPerSecond,pathFadeSeconds:Ne.pathFadeSeconds,washRingRadiusCm:Ne.washRingRadiusCm,washByHandsOver:Ne.washByHandsOver,washHandsHeightCm:Ne.washHandsHeightCm};if(t){let n=Object.keys(t);for(let s=0;s<n.length;s++){let r=n[s],a=t[r];if(a!=null)if(r==="rawZoneSizeCm"){let o=a;e.rawZoneSizeCm={x:o.x,z:o.z}}else e[r]=a}}e.washSeconds=Math.max(.1,e.washSeconds),e.dedupeCm=Math.max(0,e.dedupeCm),e.wipeHoldSeconds=Math.max(0,e.wipeHoldSeconds),this.cfg=e}touch(t,e){let n=[];return this.clock=e,!t||!Os(t.point)||(t.phase==="begin"?this.beginTouch(t,e,n):this.continueTouch(t,e,n)),n}setHandPoints(t,e){let n=[],s=[];if(t)for(let r=0;r<t.length;r++)Os(t[r])&&s.push(le(t[r]));if(this.handPoints=s,this.cfg.washByHandsOver){let r=this.cooking&&this.bothHandsOverSink(s);r||(this.handsOverSpent=!1),r!==this.handsOver&&this.setWashInputs(this.ringHeld,r,e,n)}return this.updateSaladGuard(n),n}update(t,e,n){let s=[];this.clock=t,this.accrueWash(t,s),this.reportLit(t,s);let r=this.pinch;return r&&r.kind==="printClean"&&!r.done&&t-r.startedAt>=this.cfg.wipeHoldSeconds-yn&&(r.done=!0,this.wipe(r.printId,t,s)),this.card.visible&&t-this.card.shownAt>=this.cfg.clearCardSeconds-yn&&(this.card={visible:!1,stats:null,shownAt:this.card.shownAt},s.push({type:"cardHidden",reason:"timeout"})),this.openDueCard(t,s),this.updatePath(t),this.updateArrow(e,n,s),s}dismissCard(t){return this.card.visible?(this.card={visible:!1,stats:null,shownAt:t},[{type:"cardHidden",reason:"pinch"}]):[]}getState(){let t=[];for(let n=0;n<this.prints.length;n++)t.push(Cr(this.prints[n]));let e=[];for(let n=0;n<this.path.points.length;n++)e.push(le(this.path.points[n]));return{setup:{rawZone:this.setup.rawZone,washSpot:this.setup.washSpot,bowl:this.setup.bowl},cooking:this.cooking,zones:{rawZone:lf(this.zones.rawZone),washSpot:lf(this.zones.washSpot),bowl:lf(this.zones.bowl)},hand:this.hand,prints:t,printCount:this.printCount,unwipedCount:this.prints.length,spotsWiped:this.spotsWiped,saladSaves:this.saladSaves,saladRing:this.saladRingState(),printsBright:this.hand==="clean",wash:{seconds:this.washHeld,progress:vc(this.washHeld/this.cfg.washSeconds),secondsLeft:Math.ceil(this.cfg.washSeconds-this.washHeld-1e-6),holding:this.isHolding(),totalSeconds:this.washTotal,completed:this.washCompleted},wipe:this.wipeState(),countTag:{visible:this.countTag.visible,mode:this.countTag.mode,count:this.countTag.count},card:{visible:this.card.visible,stats:this.card.visible&&this.card.stats?{...this.card.stats}:null},arrow:{visible:this.arrow.visible,count:this.arrow.count,target:this.arrow.target?Cr(this.arrow.target):null},path:{visible:this.path.visible,points:e,drawFraction:this.path.drawFraction,alpha:this.path.alpha}}}wipeState(){let t=this.pinch;if(!t||t.kind!=="printClean"||t.done)return{printId:-1,progress:0};let e=this.cfg.rubTravelCm>0?t.travel/this.cfg.rubTravelCm:1,n=this.cfg.wipeHoldSeconds>0?(this.clock-t.startedAt)/this.cfg.wipeHoldSeconds:1;return{printId:t.printId,progress:vc(Math.max(e,n))}}beginTouch(t,e,n){let s=le(t.point),r=Os(t.normal)?le(t.normal):{x:0,y:1,z:0};if(!this.cooking){this.setupTouch(t.targetId,t.anchor&&Os(t.anchor)?t.anchor:null,s,n);return}if(this.pinch&&this.dropPinch(e,n),t.targetId===ne.washRing){this.pinch={kind:"wash",printId:-1,startedAt:e,last:s,travel:0,done:!1},this.setWashInputs(!0,this.handsOver,e,n);return}let a=this.printHit(t.targetId,s);if(a){this.pinch={kind:this.hand==="clean"?"printClean":"inert",printId:a.id,startedAt:e,last:s,travel:0,done:!1};return}this.pinch={kind:"inert",printId:-1,startedAt:e,last:s,travel:0,done:!1};let o=this.classify(t.targetId,s);if(o==="ignore")return;if(o==="rawZone"){this.hand==="clean"&&this.makeRaw("rawZone",this.prints.length>0,s,n);return}if(this.hand!=="raw")return;let l=o==="bowl"?ne.bowl:t.targetId;this.pinch.printId=this.addPrint(l,s,r,Ng(t.marks,s,r),e,n)}continueTouch(t,e,n){let s=this.pinch;if(!s)return;let r=le(t.point);s.travel+=Ds(s.last,r),s.last=r,s.kind==="printClean"&&!s.done?(s.travel>=this.cfg.rubTravelCm-yn||e-s.startedAt>=this.cfg.wipeHoldSeconds-yn)&&(s.done=!0,this.wipe(s.printId,e,n)):s.kind==="wash"?this.accrueWash(e,n):s.kind==="inert"&&s.printId>=0&&t.marks&&t.marks.length>0&&this.joinMarks(s.printId,t.marks),t.phase==="end"&&this.endPinch(e,n)}endPinch(t,e){let n=this.pinch;if(this.pinch=null,!!n){if(n.kind==="wash"){this.setWashInputs(!1,this.handsOver,t,e);return}n.kind==="printClean"&&!n.done&&this.hand==="clean"&&this.findPrint(n.printId)>=0&&this.makeRaw("print",!0,n.last,e)}}dropPinch(t,e){let n=this.pinch;this.pinch=null,n&&n.kind==="wash"&&this.setWashInputs(!1,this.handsOver,t,e)}setupTouch(t,e,n,s){let r=null;if(t===ne.rawZone)r="rawZone";else if(t===ne.washSpot||t===ne.washSpotLever)r="washSpot";else if(t===ne.bowl)r="bowl";else if(t===ne.world){for(let o=0;o<of.length;o++)if(!this.setup[of[o]]){r=of[o];break}}if(r===null||this.setup[r])return;let a=le(e||n);this.setup[r]=!0,this.zones[r]=a,s.push({type:"zoneSet",slot:r,anchor:le(a)}),this.setup.rawZone&&this.setup.washSpot&&this.setup.bowl&&(this.cooking=!0,s.push({type:"cookingStarted"}))}classify(t,e){if(t===ne.rawZone)return"rawZone";if(t===ne.bowl)return"bowl";if(t.indexOf(ne.printPrefix)===0)return"ignore";if(t===ne.world){if(this.inRawZone(e))return"rawZone";if(this.inBowl(e))return"bowl"}return"object"}inRawZone(t){let e=this.zones.rawZone;return e?Math.abs(t.x-e.x)<=this.cfg.rawZoneSizeCm.x/2+yn&&Math.abs(t.z-e.z)<=this.cfg.rawZoneSizeCm.z/2+yn&&t.y>=e.y-uM&&t.y<=e.y+dM:!1}inBowl(t){let e=this.zones.bowl;return e?cf(t,e)<=this.cfg.bowlRimRadiusCm+yn&&t.y>=e.y-this.cfg.bowlHeightCm&&t.y<=e.y+fM:!1}printHit(t,e){if(t.indexOf(ne.printPrefix)===0){let r=parseInt(t.substring(ne.printPrefix.length),10),a=isNaN(r)?-1:this.findPrint(r);return a>=0?this.prints[a]:null}let n=null,s=this.cfg.dedupeCm+yn;for(let r=0;r<this.prints.length;r++){let a=this.prints[r],o=Ds(a.point,e);for(let l=0;l<a.marks.length;l++)o=Math.min(o,Ds(a.marks[l].point,e));o<=s&&(s=o,n=a)}return n}findPrint(t){for(let e=0;e<this.prints.length;e++)if(this.prints[e].id===t)return e;return-1}hasBowlPrint(){for(let t=0;t<this.prints.length;t++)if(this.prints[t].targetId===ne.bowl)return!0;return!1}makeRaw(t,e,n,s){this.hand="raw";for(let r=0;r<this.prints.length;r++)this.prints[r].litAt=-1,this.prints[r].note=-1;this.unlit=[],this.arrowArmed=!1,this.arrow={visible:!1,count:0,target:null},e&&(this.countTag={visible:!0,mode:"washAgain",count:this.prints.length}),s.push({type:"handsRaw",cause:t,washAgain:e,at:le(n)})}addPrint(t,e,n,s,r,a){this.printCount++;let o={id:this.nextPrintId++,targetId:t,point:le(e),normal:le(n),order:this.printCount,createdAt:r,marks:s,litAt:-1,note:-1};return this.prints.push(o),this.countTag.visible&&(this.countTag.count=this.prints.length),t===ne.bowl&&(this.saladWarning=!1),a.push({type:"printAdded",print:Cr(o)}),o.id}joinMarks(t,e){let n=this.findPrint(t);if(n<0)return;let s=this.prints[n],r=Ng(e,s.point,s.normal);for(let a=0;a<r.length&&s.marks.length<Og;a++){let o=!1;for(let l=0;l<s.marks.length&&!o;l++)o=Ds(s.marks[l].point,r[a].point)<=pM;o||s.marks.push(r[a])}}wipe(t,e,n){let s=this.findPrint(t);if(s<0)return;let r=this.prints[s];this.prints.splice(s,1),this.spotsWiped++,n.push({type:"printWiped",print:Cr(r)}),r.targetId===ne.bowl&&!this.hasBowlPrint()&&n.push({type:"saladSafe",saved:!1}),this.countTag.count=this.prints.length,this.path.visible&&(this.prints.length>0?this.path.points=this.currentPathPoints():this.hidePath()),this.prints.length===0&&this.kitchenCleared(e,n)}kitchenCleared(t,e){this.countTag={visible:!1,mode:"count",count:0},this.arrow={visible:!1,count:0,target:null},this.clearDueAt=t+this.cfg.clearDelaySeconds,this.openDueCard(t,e)}openDueCard(t,e){if(this.clearDueAt===null||t<this.clearDueAt-yn||(this.clearDueAt=null,this.prints.length>0))return;let n={spotsWiped:this.spotsWiped,saladSaves:this.saladSaves,washSeconds:Math.round(this.washTotal)};this.card={visible:!0,stats:n,shownAt:t},this.spotsWiped=0,e.push({type:"kitchenClear",stats:{spotsWiped:n.spotsWiped,saladSaves:n.saladSaves,washSeconds:n.washSeconds}})}isHolding(){return this.cooking&&(this.ringHeld||this.handsOver&&!this.handsOverSpent)}setWashInputs(t,e,n,s){this.accrueWash(n,s),this.ringHeld=t&&!(this.pinch!==null&&this.pinch.kind==="wash"&&this.pinch.done),this.handsOver=e,this.isHolding()?this.washClock===null&&(this.washClock=n):this.washClock=null}accrueWash(t,e){if(this.washClock===null)return;if(!this.isHolding()){this.washClock=null;return}let n=t-this.washClock;if(this.washClock=t,!(n>0))return;let s=Math.min(n,this.cfg.washSeconds-this.washHeld);this.washHeld+=s,this.washTotal+=s,this.washHeld>=this.cfg.washSeconds-1e-6&&this.completeWash(t,e)}completeWash(t,e){this.washHeld=0,this.washCompleted++,this.washClock=null,this.pinch&&this.pinch.kind==="wash"&&(this.pinch.done=!0),this.ringHeld=!1,this.handsOver&&(this.handsOverSpent=!0),this.hand="clean",this.saladWarning&&(this.saladWarning=!1,e.push({type:"saladSafe",saved:!1})),this.arrowArmed=!0,this.pingedThisWash=!1;let n=this.prints.length,s=n>0?this.currentPathPoints():[];n>0&&(this.path={visible:!0,points:s,startedAt:t,drawFraction:0,alpha:1},this.lightInOrder(s,t),this.countTag={visible:!0,mode:"count",count:n});let r=this.zones.washSpot?le(this.zones.washSpot):{x:0,y:0,z:0},a=[];for(let o=0;o<s.length;o++)a.push(le(s[o]));e.push({type:"washCompleted",at:r,pathPoints:a,printsLeft:n}),n===0&&this.kitchenCleared(t,e)}lightInOrder(t,e){let n=t.length-this.prints.length,s=0;for(let o=1;o<t.length;o++)s+=Ds(t[o-1],t[o]);let r=this.cfg.pathCmPerSecond>0?s/this.cfg.pathCmPerSecond:0;this.pathSeconds=Math.max(this.cfg.pathDrawSeconds,Math.min(this.cfg.pathDrawSecondsMax,r));let a=0;for(let o=0;o<t.length;o++){if(o>0&&(a+=Ds(t[o-1],t[o])),o<n)continue;let l=this.prints[o-n];l.litAt=e+(s>0?this.pathSeconds*a/s:0),l.note=o-n}this.unlit=this.prints.map(o=>o.id)}reportLit(t,e){this.unlit.length!==0&&(this.unlit=this.unlit.filter(n=>{let s=this.findPrint(n);return s<0?!1:t<this.prints[s].litAt-yn?!0:(e.push({type:"printLit",print:Cr(this.prints[s])}),!1)}))}bothHandsOverSink(t){let e=this.zones.washSpot;if(!e)return!1;let n=0;for(let s=0;s<t.length;s++){let r=t[s],a=r.y-e.y;cf(r,e)<=this.cfg.washRingRadiusCm+yn&&a>=-hM&&a<=this.cfg.washHandsHeightCm&&n++}return n>=2}distToRimDisc(t,e){let n=Math.max(0,cf(t,e)-this.cfg.bowlRimRadiusCm),s=t.y-e.y;return Math.sqrt(n*n+s*s)}updateSaladGuard(t){let e=this.zones.bowl;if(!this.cooking||!e||this.hand!=="raw"||this.hasBowlPrint()||this.handPoints.length===0)return;let n=1/0;for(let s=0;s<this.handPoints.length;s++)n=Math.min(n,this.distToRimDisc(this.handPoints[s],e));!this.saladWarning&&n<=this.cfg.saladGuardCm+yn?(this.saladWarning=!0,t.push({type:"saladWarning",at:le(e)})):this.saladWarning&&n>this.cfg.saladGuardCm+this.cfg.saladExitHysteresisCm&&(this.saladWarning=!1,this.saladSaves++,t.push({type:"saladSafe",saved:!0}))}saladRingState(){return this.setup.bowl?this.hasBowlPrint()?"raw":this.saladWarning?"amber":"green":"hidden"}currentPathPoints(){let t=[];this.zones.rawZone&&t.push(le(this.zones.rawZone));for(let e=0;e<this.prints.length;e++)t.push(le(this.prints[e].point));return t}hidePath(){this.path={visible:!1,points:[],startedAt:this.path.startedAt,drawFraction:0,alpha:0}}updatePath(t){if(!this.path.visible)return;let e=t-this.path.startedAt,n=this.pathSeconds,s=this.cfg.pathFadeSeconds;if(e>=n+s-yn){this.hidePath();return}this.path.drawFraction=n>0?vc(e/n):1,this.path.alpha=e<=n?1:s>0?vc(1-(e-n)/s):0}updateArrow(t,e,n){if(!this.arrowArmed||this.hand!=="clean"||this.prints.length===0){this.arrow.visible&&(this.arrow={visible:!1,count:0,target:null});return}let s=0,r=null,a=1/0;for(let o=0;o<this.prints.length;o++){let l=this.prints[o];if(e(le(l.point)))continue;s++;let h=t?Ds(t,l.point):l.order;h<a&&(a=h,r=l)}if(s===0||!r){this.arrow.visible&&(this.arrow={visible:!1,count:0,target:null});return}this.arrow={visible:!0,count:s,target:r},this.pingedThisWash||(this.pingedThisWash=!0,n.push({type:"offViewPing",print:Cr(r)}))}};c(hf,"RawprintRules");var Ta=hf;var uf="Target",Ug=["CuttingBoard","Faucet","FaucetLever","SaladBowl","SaltShaker","PepperMill","Phone","Towel","FridgeHandle","Worktop"];function kg(i){return i.length>uf.length&&i.endsWith(uf)?i.substring(0,i.length-uf.length):i}c(kg,"targetIdFromObjectName");var df={rawZone:"RawZoneAnchor",washSpot:"WashSpotAnchor",bowl:"SaladAnchor"},Aa={stream:"WaterStream",ripple:"WaterRipple",spoutCm:[73,-50.3,-58.3],floorCm:[73,-91.8,-58.3]},Rr={setupHint:"SetupHint",rawZone:"RawZone",rawZoneFrame:"RawZoneFrame",rawZoneLabel:"RawZoneLabel",washZone:"WashZone",washRing:"WashRing",countTag:"CountTag",kitchenClearCard:"KitchenClearCard",saladZone:"SaladZone",saladRing:"SaladRing",saladRingLabel:"SaladRingLabel",prints:"Prints",dottedPath:"DottedPath",edgeArrow:"EdgeArrow",edgeArrowShape:"EdgeArrowShape",edgeArrowLabel:"EdgeArrowLabel",rawHandMark:"RawHandMark",aimHighlight:"AimHighlight",wipeFx:"WipeFx"};var vM="Print_";function ff(i){return vM+i}c(ff,"printObjectName");function zg(i){return ne.printPrefix+i}c(zg,"printTargetId");var yM=1024,_M={palm:[0,0,512,512],tipLoop:[512,0,256,256],tipWhorl:[768,0,256,256],thumb:[512,256,256,256],tipArch:[768,256,256,256],fingerA:[0,512,128,512],fingerB:[128,512,128,512],fingerC:[256,512,128,512],fingerD:[384,512,128,512],glow:[512,512,256,256],sparkle:[768,512,256,256]};function yc(i){let t=_M[i],e=yM;return{u0:t[0]/e,v0:1-(t[1]+t[3])/e,u1:(t[0]+t[2])/e,v1:1-t[1]/e}}c(yc,"cellUv");var Bg=["SaladChime","OffViewPing","WashCompleteTone","WipeTick","KitchenClearChord"];function pf(i){return i+"Audio"}c(pf,"audioEmitterName");var Vg={rawPink:[1,.3098,.5451],cleanCyan:[.2471,.8784,1],readyGreen:[.3569,.8784,.5412],warningAmber:[1,.702,.251],neutralText:[.9569,.9686,.9804]},Rt={halo:{reach:3.2,alpha:.34},rawZone:{widthCm:40,depthCm:28,lineCm:.22,cornerCm:5.5,cornerLineCm:.75,cornerRadiusCm:2.2,liftCm:.3},washRing:{radiusCm:18,segments:20,segmentCm:1,gapCm:1.9,lineCm:.16,lineRadiusCm:16.6,unlitAlpha:.24,discAlpha:.1,hitRadiusCm:19.5,hitLengthCm:1},saladRing:{radiusCm:15.8,lineCm:.42,tickCount:60,tickLengthCm:.8,tickCm:.16,tickGapCm:.7,warnGrow:.05},print:{spanOfCell:.84,liftCm:.12,gridSteps:10,hitPadCm:1.4,hitMinCm:5,hitDepthCm:1,stampS:.32,stampScale:1.35,flashS:.9,litPopS:.5,litPopScale:1.2,beaconMinCm:3.4,beaconPadCm:1.3,beaconLineCm:.2,beaconAlpha:.6,glowOfRing:1.5,glowAlpha:.8,beaconBreathS:2.4},path:{dotCm:.5,spacingCm:2.2,archOfChord:.2,archMinCm:2.5,archMaxCm:11,maxDots:1200,headGlowCm:3},arrow:{badgeRadiusCm:3.1,haloCm:1.3,lineCm:.34,pointerCm:1.7,distanceCm:100,insetFraction:.13},aim:{ringRadiusCm:1.3,lineCm:.14,liftCm:.25,alpha:.75},rawHand:{glowRadiusCm:2.2,liftCm:.35,alpha:.9},hint:{distanceCm:95,dropDeg:8,followDeg:10,easeS:.3},wipe:{liftCm:.4,sparkles:15,sparkleCm:2.6,startRadiusCm:.8,endRadiusCm:5.2,ringRadiusCm:2.6,ringLineCm:.26,checkCm:3,checkLineCm:.42}},De={pulsePeriodS:2,pulseMinAlpha:.5,pulseMaxAlpha:1,warnPeriodS:.7,arrowEaseS:.25,arrowNudgeS:1.2,sparkleS:.7,checkS:1.15,checkFadeS:.35,washFlashS:.9,clearDelayS:.6};var Ea=Math.PI/180,ts=vec3.up(),SM=.55;function gf(i,t){let e=new vec3(t.x-i.x,0,t.z-i.z);return e.length>.001?e.normalize():new vec3(0,0,1)}c(gf,"towardUser");function bM(i,t,e){let n=gf(i,t),s=Math.sqrt((t.x-i.x)*(t.x-i.x)+(t.z-i.z)*(t.z-i.z)),r=Math.atan2(t.y-i.y,s)*e;return quat.lookAt(n.uniformScale(Math.cos(r)).add(ts.uniformScale(Math.sin(r))),ts)}c(bM,"standing");function Wg(i,t,e){let n=gf(t,e),s=new vec3(n.z,0,-n.x),r=t.add(s.uniformScale(-(Rt.washRing.radiusCm+mf.asideCm))).add(n.uniformScale(-mf.behindCm)).add(ts.uniformScale(mf.heightCm));i.getTransform().setWorldPosition(r),i.getTransform().setWorldRotation(bM(r,e,SM))}c(Wg,"placeSinkSign");var mf={asideCm:10,behindCm:-6,heightCm:6.5};function Xg(i){return quat.lookAt(i.uniformScale(Math.cos(Hg)).add(ts.uniformScale(Math.sin(Hg))),ts)}c(Xg,"leaning");var Hg=55*Ea;function qg(i,t,e){let n=gf(t,e),s=t.add(n.uniformScale(Rt.saladRing.radiusCm+5)).add(ts.uniformScale(.6));i.getTransform().setWorldPosition(s),i.getTransform().setWorldRotation(Xg(n))}c(qg,"placeSaladLabel");function Zg(i,t){let e=Rt.rawZone;i.getTransform().setWorldPosition(new vec3(t.x-e.widthCm/2+3,t.y+.4,t.z-e.depthCm/2-2.4)),i.getTransform().setWorldRotation(Xg(vec3.forward()))}c(Zg,"placeRawLabel");function Yg(i,t){let e=t.getWorldPosition(),n=e.add(Kg(t,Gg.dropDeg).uniformScale(Gg.distanceCm));i.getTransform().setWorldPosition(n),i.getTransform().setWorldRotation(quat.lookAt(e.sub(n).normalize(),ts))}c(Yg,"placeCard");var Gg={distanceCm:82,dropDeg:4};function Kg(i,t){let e=i.back,n=Math.max(.001,Math.sqrt(e.x*e.x+e.z*e.z)),s=Math.max(-38*Ea,Math.min(12*Ea,Math.atan2(e.y,n)))-t*Ea;return new vec3(e.x/n*Math.cos(s),Math.sin(s),e.z/n*Math.cos(s))}c(Kg,"aheadOf");var xf=class xf{constructor(t,e){this.head=e;this.dir=null;this.moving=!1;this.t=t.getTransform()}update(t){let e=Rt.hint,n=Kg(this.head,e.dropDeg);if(this.dir===null)this.dir=n;else{let s=Math.acos(Math.max(-1,Math.min(1,this.dir.dot(n))))/Ea;if(s>e.followDeg?this.moving=!0:s<.6&&(this.moving=!1),this.moving){let r=1-Math.exp(-Math.max(0,Math.min(.1,t))/e.easeS);this.dir=this.dir.add(n.sub(this.dir).uniformScale(r)).normalize()}}this.t.setWorldPosition(this.head.getWorldPosition().add(this.dir.uniformScale(e.distanceCm))),this.t.setWorldRotation(quat.lookAt(this.head.back.uniformScale(-1),ts))}};c(xf,"GazeFollower");var _c=xf;var Jg=null;function Fs(){return Jg!==null?Jg:getTime()}c(Fs,"now");var MM=1.25,wM=8.8;function Ii(i){return new vec3(i.x,i.y,i.z)}c(Ii,"toVec3");var ie=class extends BaseScriptComponent{constructor(){super(...arguments);this.washDurationSeconds=20;this.saladGuardCm=15;this.printDedupeCm=2.5;this.rubTravelCm=4;this.wipeHoldSeconds=1;this.clearCardSeconds=6;this.debugColliders=!1;this.rules=null;this.source=null;this.routeName="preview";this.ready=!1;this.started=!1;this.primed=!1;this.lastSafeKey="";this.lastRawDim=null;this.debugWalkPending=!1;this.unsubscribeCard=null;this.fallbackSnapshot=null;this.viewProbe=new vec3(0,0,0);this.hintFollower=null;this.lastTick=-1;this.isInView=c(e=>{let n=this.viewProbe;return n.x=e.x,n.y=e.y,n.z=e.z,this.camera.isSphereVisible(n,MM)},"isInView")}onAwake(){let e=this.missingRefs();if(e.length>0){print("[RawprintMain] not wired: "+e.join(", ")+" \u2014 Rawprint stays inert (wire them on RawprintMain).");return}this.ready=!0,this.routeName=global.deviceInfoSystem.isEditor()?"preview":"device",this.rules=new Ta({washSeconds:this.washDurationSeconds,saladGuardCm:this.saladGuardCm,dedupeCm:this.printDedupeCm,rubTravelCm:this.rubTravelCm,wipeHoldSeconds:this.wipeHoldSeconds,clearCardSeconds:this.clearCardSeconds,clearDelaySeconds:De.clearDelayS,washByHandsOver:this.routeName==="device",washRingRadiusCm:Rt.washRing.radiusCm,bowlHeightCm:wM}),this.createEvent("OnStartEvent").bind(()=>this.handleStart()),this.createEvent("UpdateEvent").bind(()=>this.tick()),this.createEvent("OnDestroyEvent").bind(()=>this.teardown())}handleStart(){!this.ready||!this.rules||(this.routeName==="device"?(this.previewSource.setActive(!1),this.previewKitchenRoot.enabled=!1,this.deviceSource.setActive(!0),this.source=this.deviceSource):(this.deviceSource.setActive(!1),this.previewSource.setActive(!0),this.source=this.previewSource),this.source.setTouchListener(e=>this.onTouch(e)),this.overlay.setTouchListener(e=>this.onTouch(e)),this.unsubscribeCard=this.kitchenClearCard.onCloseKitchenClear.add(()=>this.onCardPinched()),this.hintFollower=new _c(this.setupHint.getSceneObject(),this.camera.getTransform()),this.started=!0,print("[RawprintMain] route: "+this.routeName+(this.routeName==="device"?" (stand-in kitchen off)":"")))}tick(){if(!this.started||!this.rules||!this.source)return;this.primed||(this.primed=!0,this.debugColliders&&this.walkAllRoots(!0));let e=Fs(),n=this.lastTick<0?0:e-this.lastTick;this.lastTick=e;let s=this.rules,r=this.source;this.handleEvents(s.setHandPoints(r.getHandPoints(),e));let a=this.camera.getSceneObject().getTransform().getWorldPosition();this.handleEvents(s.update(e,a,this.isInView));let o=s.getState();r.setWashing(o.wash.holding),this.overlay.render(o,r.getAim(),r.getTipPoints(),e),this.hintFollower&&this.setupHint.isShown()&&this.hintFollower.update(n),this.pushUi(o),this.debugWalkPending&&(this.debugWalkPending=!1,this.setColliderDebugAll(this.overlay.getSceneObject(),!0))}teardown(){this.unsubscribeCard&&this.unsubscribeCard(),this.unsubscribeCard=null}onTouch(e){if(!this.started||!this.rules)return;let n=this.rules.touch({targetId:e.targetId,phase:e.phase,point:e.point,normal:e.normal,anchor:e.anchor,marks:e.marks},Fs());this.handleEvents(n)}onCardPinched(){!this.started||!this.rules||this.handleEvents(this.rules.dismissCard(Fs()))}handleEvents(e){for(let n=0;n<e.length;n++){let s=e[n];switch(s.type){case"zoneSet":this.overlay.placeZone(s.slot,Ii(s.anchor)),s.slot==="rawZone"?this.rawZoneLabel.showRawLabel():s.slot==="bowl"&&this.saladRingLabel.showSafeLabel();break;case"cookingStarted":this.setupHint.hideSetupHint();break;case"printAdded":this.debugColliders&&(this.debugWalkPending=!0);break;case"saladWarning":this.audio.play("SaladChime",Ii(s.at));break;case"handsRaw":s.cause==="print"&&this.audio.play("SaladChime",Ii(s.at));break;case"washCompleted":this.audio.play("WashCompleteTone",Ii(s.at));break;case"printLit":this.audio.playNote(s.print.note,Ii(s.print.point));break;case"printWiped":this.overlay.playWipe(s.print,Fs()),this.audio.play("WipeTick",Ii(s.print.point)),this.audio.playNote(s.print.note,Ii(s.print.point));break;case"kitchenClear":this.overlay.placeClearCard(),this.kitchenClearCard.showKitchenClear(s.stats),this.audio.play("KitchenClearChord",this.kitchenClearCard.getSceneObject().getTransform().getWorldPosition());break;case"cardHidden":this.kitchenClearCard.hideKitchenClear();break;case"offViewPing":this.audio.play("OffViewPing",Ii(s.print.point));break;default:break}}}pushUi(e){this.setupHint.setProgress(e.setup),this.countTag.showStatus(Dg(e)),this.edgeArrowLabel.setOffViewCount(e.arrow.visible?e.arrow.count:0),e.setup.rawZone&&this.lastRawDim!==e.cooking&&(this.lastRawDim=e.cooking,this.rawZoneLabel.setRawLabelDimmed(e.cooking));let n=e.saladRing;if(n!=="hidden"){let s=e.cooking&&n==="green",r=n+(s?":dim":":full");r!==this.lastSafeKey&&(this.lastSafeKey=r,this.saladRingLabel.setSafeLabelState(n),this.saladRingLabel.setSafeLabelDimmed(s))}}get handState(){return this.snapshot().hand}get printCount(){return this.snapshot().printCount}get unwipedCount(){return this.snapshot().unwipedCount}get spotsWiped(){return this.snapshot().spotsWiped}get saladSaves(){return this.snapshot().saladSaves}get saladRingState(){return this.snapshot().saladRing}get washProgress(){return this.snapshot().wash.progress}get washHeldSeconds(){return this.snapshot().wash.seconds}get washTotalSeconds(){return this.snapshot().wash.totalSeconds}get countTagText(){return this.started?this.countTag.getText():""}get cardVisible(){return this.started?this.kitchenClearCard.isShown():this.snapshot().card.visible}get arrowVisible(){return this.snapshot().arrow.visible}get arrowCount(){return this.snapshot().arrow.count}get rawZoneSet(){return this.snapshot().setup.rawZone}get washSpotSet(){return this.snapshot().setup.washSpot}get bowlSet(){return this.snapshot().setup.bowl}get cookingStarted(){return this.snapshot().cooking}get setupHintVisible(){return this.started?this.setupHint.isShown():!this.snapshot().cooking}get printsBright(){return this.snapshot().printsBright}get pathVisible(){return this.snapshot().path.visible}get pathAlpha(){return this.snapshot().path.alpha}get route(){return this.routeName}getPrintPositions(){let e=this.snapshot().prints,n=[];for(let s=0;s<e.length;s++)n.push(Ii(e[s].point));return n}getCuePlayCount(e){return this.started?this.audio.getPlayCount(e):0}snapshot(){return this.rules?this.rules.getState():(this.fallbackSnapshot||(this.fallbackSnapshot=new Ta().getState()),this.fallbackSnapshot)}missingRefs(){let e=[["previewSource",this.previewSource],["deviceSource",this.deviceSource],["previewKitchenRoot",this.previewKitchenRoot],["overlay",this.overlay],["audio",this.audio],["camera",this.camera],["setupHint",this.setupHint],["rawZoneLabel",this.rawZoneLabel],["saladRingLabel",this.saladRingLabel],["countTag",this.countTag],["edgeArrowLabel",this.edgeArrowLabel],["kitchenClearCard",this.kitchenClearCard]],n=[];for(let s=0;s<e.length;s++){let r=e[s][1];(r==null||isNull(r))&&n.push(e[s][0])}return n}walkAllRoots(e){let n=global.scene.getRootObjectsCount();for(let s=0;s<n;s++)this.setColliderDebugAll(global.scene.getRootObject(s),e)}setColliderDebugAll(e,n){let s=e.getComponents("Physics.ColliderComponent");for(let o=0;o<s.length;o++)s[o].debugDrawEnabled=n;let r=e.getComponents("Physics.BodyComponent");for(let o=0;o<r.length;o++)r[o].debugDrawEnabled=n;let a=e.getChildrenCount();for(let o=0;o<a;o++)this.setColliderDebugAll(e.getChild(o),n)}};c(ie,"RawprintMain"),ft([input,widget(new SliderWidget(5,60,1)),hint("Seconds the wash ring must be held to clean the hands (brief: 20)")],ie.prototype,"washDurationSeconds",2),ft([input,widget(new SliderWidget(5,40,.5)),hint("Raw hands this close (cm) to the bowl's rim turn the salad ring amber (brief: 15)")],ie.prototype,"saladGuardCm",2),ft([input,widget(new SliderWidget(.5,10,.5)),hint("A touch this close (cm) to an unwiped print adds no new print (brief: 2.5)")],ie.prototype,"printDedupeCm",2),ft([input,widget(new SliderWidget(1,10,.5)),hint("Pinch travel (cm) across a print that counts as a rub and wipes it (brief: 4)")],ie.prototype,"rubTravelCm",2),ft([input,widget(new SliderWidget(.3,3,.1)),hint("Seconds of pinch-and-hold on a print that wipe it (brief: 1)")],ie.prototype,"wipeHoldSeconds",2),ft([input,widget(new SliderWidget(2,15,.5)),hint("Seconds the Kitchen clear card stays up (brief: 6)")],ie.prototype,"clearCardSeconds",2),ft([input],ie.prototype,"debugColliders",2),ft([input],ie.prototype,"previewSource",2),ft([input],ie.prototype,"deviceSource",2),ft([input],ie.prototype,"previewKitchenRoot",2),ft([input],ie.prototype,"overlay",2),ft([input],ie.prototype,"audio",2),ft([input],ie.prototype,"camera",2),ft([input],ie.prototype,"setupHint",2),ft([input],ie.prototype,"rawZoneLabel",2),ft([input],ie.prototype,"saladRingLabel",2),ft([input],ie.prototype,"countTag",2),ft([input],ie.prototype,"edgeArrowLabel",2),ft([input],ie.prototype,"kitchenClearCard",2),ie=ft([component],ie);var Pr=8,vf=65535,Sf=Math.PI*2,yf=8,bc="[RawprintOverlayShapes] ",TM=.36,nn=yc("glow"),bf=(nn.u0+nn.u1)/2,t0=(nn.v0+nn.v1)/2,Us={u:bf,v:t0};function _n(i,t=96){let e=[];for(let n=0;n<t;n++)e.push({x:Math.sin(n/t*Sf)*i,y:Math.cos(n/t*Sf)*i});return e}c(_n,"circle");function e0(i,t,e,n=10){let s=[];for(let r=0;r<=n;r++){let a=t+(e-t)*r/n;s.push({x:Math.sin(a)*i,y:Math.cos(a)*i})}return s}c(e0,"arcLine");function ks(i,t,e=!1,n=6){let s=i.length,r=[];for(let a=0;a<s;a++){let o=i[a];if(!e&&(a===0||a===s-1)){r.push(o);continue}let l=i[(a+s-1)%s],h=i[(a+1)%s],u=Math.hypot(l.x-o.x,l.y-o.y),f=Math.hypot(h.x-o.x,h.y-o.y),d=Math.min(t,u/2,f/2),p={x:o.x+(l.x-o.x)/u*d,y:o.y+(l.y-o.y)/u*d},m={x:o.x+(h.x-o.x)/f*d,y:o.y+(h.y-o.y)/f*d};for(let y=0;y<=n;y++){let g=y/n,x=1-g;r.push({x:x*x*p.x+2*x*g*o.x+g*g*m.x,y:x*x*p.y+2*x*g*o.y+g*g*m.y})}}return r}c(ks,"softCorners");function n0(i,t,e){let n=i/2,s=t/2;return ks([{x:-n,y:s},{x:n,y:s},{x:n,y:-s},{x:-n,y:-s}],e,!0)}c(n0,"roundRect");var Af=class Af{constructor(t){this.plane=t;this.g={v:[],i:[],n:0}}line(t,e,n=!1){return this.stroke(t,e/2,n,Us,Us,Us),this}glow(t,e,n,s=!1){let r=Math.min(.999,Math.max(.001,n)),a=bf+TM*Math.sqrt(-Math.log(r))*(nn.u1-bf);return this.stroke(t,e,s,{u:a,v:nn.v1},{u:a,v:nn.v0},{u:a,v:t0}),this}lit(t,e,n=!1){return this.glow(t,e*Rt.halo.reach,Rt.halo.alpha,n).line(t,e,n)}disc(t,e,n=48){let s=this.vert(t.x,t.y,Us),r=_n(e,n),a=this.g.n;for(let o=0;o<r.length;o++)this.vert(t.x+r[o].x,t.y+r[o].y,Us);for(let o=0;o<r.length;o++)this.tri(s,a+o,a+(o+1)%r.length);return this}spot(t,e){let n=e,s=this.vert(t.x-n,t.y-n,{u:nn.u0,v:nn.v0}),r=this.vert(t.x+n,t.y-n,{u:nn.u1,v:nn.v0}),a=this.vert(t.x+n,t.y+n,{u:nn.u1,v:nn.v1}),o=this.vert(t.x-n,t.y+n,{u:nn.u0,v:nn.v1});return this.tri(s,r,a),this.tri(s,a,o),this}mesh(t){return wc(this.g,t)}stroke(t,e,n,s,r,a){let o=CM(t,n),l=o.length;if(l<2||!(e>0))return;let h=this.g.n,u=[];for(let d=0;d<l;d++){let p=n||d>0?_f(o[(d+l-1)%l],o[d]):_f(o[d],o[d+1]),m=n||d<l-1?_f(o[d],o[(d+1)%l]):p,y=p.x+m.x,g=p.y+m.y,x=Math.hypot(y,g);x>1e-6?(y/=x,g/=x):(y=m.x,g=m.y);let M=e/Math.max(.5,y*m.x+g*m.y),E={x:-g,y};u.push(E),this.vert(o[d].x+E.x*M,o[d].y+E.y*M,s),this.vert(o[d].x-E.x*M,o[d].y-E.y*M,r)}let f=n?l:l-1;for(let d=0;d<f;d++){let p=h+2*d,m=h+2*((d+1)%l);this.tri(p,p+1,m+1),this.tri(p,m+1,m)}n||(this.cap(o[0],u[0],e,s,a),this.cap(o[l-1],{x:-u[l-1].x,y:-u[l-1].y},e,r,a))}cap(t,e,n,s,r){let a=this.vert(t.x,t.y,r),o=this.g.n;for(let l=0;l<=yf;l++){let h=l/yf*Math.PI,u=Math.cos(h),f=Math.sin(h);this.vert(t.x+(e.x*u-e.y*f)*n,t.y+(e.x*f+e.y*u)*n,s)}for(let l=0;l<yf;l++)this.tri(a,o+l,o+l+1)}vert(t,e,n){return this.plane==="flat"?es(this.g,t,0,-e,0,1,0,n.u,n.v):es(this.g,t,e,0,0,0,1,n.u,n.v)}tri(t,e,n){let s=this.g.v,r=this.plane==="flat"?2:1,a=this.plane==="flat"?-1:1,o=s[t*Pr],l=a*s[t*Pr+r],h=s[e*Pr],u=a*s[e*Pr+r],f=s[n*Pr],d=a*s[n*Pr+r];(h-o)*(d-l)-(u-l)*(f-o)<0?this.g.i.push(t,n,e):this.g.i.push(t,e,n)}};c(Af,"Sketch");var Me=Af;function i0(i,t,e,n,s){let r=Ca(i.normal),a=Ca(Mf(i.along,r)),o=Mc(a,r),l=Rt.print.spanOfCell,h=i.lengthCm/l/2,u=i.widthCm/l/2,f=yc(t),d=i.axis!==null&&i.radiusCm>0,p=d?Ca(Mf(i.axis,r)):a,m=Mc(p,r),y=i.radiusCm,g={v:[],i:[],n:0};for(let M=0;M<=s;M++)for(let E=0;E<=s;E++){let A=-1+2*E/s,C=-1+2*M/s,b=Ir(gi(o,A*u),gi(a,C*h)),v,w;if(d){let V=ns(b,p),N=ns(b,m)/y,B=Math.cos(N),W=Math.sin(N);v=Ir(Ir(gi(p,V),gi(m,(y+n)*W)),gi(r,(y+n)*B-y)),w=Ir(gi(r,B),gi(m,W))}else v=Ir(b,gi(r,n)),w=r;let D=$g(e,s0(Ir(i.point,v),e.at)),P=$g(e,w),O=i.left?1-E/s:E/s;es(g,D.x,D.y,D.z,P.x,P.y,P.z,f.u0+(f.u1-f.u0)*O,f.v0+(f.v1-f.v0)*(M/s))}let x=s+1;for(let M=0;M<s;M++)for(let E=0;E<s;E++){let A=M*x+E;g.i.push(A,A+1,A+x+1,A,A+x+1,A+x)}return wc(g,"skinPatch")}c(i0,"skinPatch");function is(i,t,e){let n=yc(e),s=i/2,r=t/2,a={v:[],i:[],n:0};return es(a,-s,-r,0,0,0,1,n.u0,n.v0),es(a,s,-r,0,0,0,1,n.u1,n.v0),es(a,s,r,0,0,0,1,n.u1,n.v1),es(a,-s,r,0,0,0,1,n.u0,n.v1),a.i.push(0,1,2,0,2,3),wc(a,"sprite")}c(is,"sprite");var mi=6,Sc=4,AM=2400;function wf(i,t){let e={v:[],i:[],n:0},n=Math.min(i.length,AM);for(let s=0;s<n;s++){let r=i[s];isFinite(r.x)&&isFinite(r.y)&&isFinite(r.z)&&EM(e,r,t/2)}return wc(e,"dots")}c(wf,"dots");function EM(i,t,e){let n=c((a,o,l)=>es(i,t.x+a*e,t.y+o*e,t.z+l*e,a,o,l,Us.u,Us.v),"put"),s=n(0,1,0);for(let a=1;a<Sc;a++){let o=a/Sc*Math.PI;for(let l=0;l<mi;l++){let h=l/mi*Sf;n(Math.sin(h)*Math.sin(o),Math.cos(o),Math.cos(h)*Math.sin(o))}}let r=n(0,-1,0);for(let a=0;a<mi;a++){let o=(a+1)%mi;i.i.push(s,s+1+a,s+1+o);for(let h=0;h<Sc-2;h++){let u=s+1+h*mi+a,f=s+1+h*mi+o;i.i.push(u,u+mi,f+mi,u,f+mi,f)}let l=s+1+(Sc-2)*mi;i.i.push(r,l+o,l+a)}}c(EM,"bead");function we(i,t){if(!i)throw new Error(bc+"tinted: base material is missing");let e=i.clone();return e.mainPass.baseColor=t,e}c(we,"tinted");function me(i,t,e,n){if(!i)throw new Error(bc+"attachVisual: parent is missing for '"+t+"'");let s=global.scene.createSceneObject(t);s.setParent(i);let r=s.getTransform();r.setLocalPosition(new vec3(0,0,0)),r.setLocalRotation(quat.quatIdentity()),r.setLocalScale(new vec3(1,1,1));let a=s.createComponent("Component.RenderMeshVisual");return a.mesh=e,a.mainMaterial=n,a}c(me,"attachVisual");function es(i,t,e,n,s,r,a,o,l){return i.v.push(t,e,n,s,r,a,o,l),i.n++}c(es,"vertex");function CM(i,t){let e=[];for(let n=0;n<i.length;n++){let s=i[n];if(!isFinite(s.x)||!isFinite(s.y))continue;let r=e[e.length-1];(!r||Math.hypot(s.x-r.x,s.y-r.y)>1e-5)&&e.push(s)}if(t&&e.length>2){let n=e[0],s=e[e.length-1];Math.hypot(n.x-s.x,n.y-s.y)<=1e-5&&e.pop()}return e}c(CM,"distinct");function _f(i,t){let e=Math.hypot(t.x-i.x,t.y-i.y);return{x:(t.x-i.x)/e,y:(t.y-i.y)/e}}c(_f,"direction");function Ir(i,t){return{x:i.x+t.x,y:i.y+t.y,z:i.z+t.z}}c(Ir,"add");function s0(i,t){return{x:i.x-t.x,y:i.y-t.y,z:i.z-t.z}}c(s0,"sub");function gi(i,t){return{x:i.x*t,y:i.y*t,z:i.z*t}}c(gi,"scale");function ns(i,t){return i.x*t.x+i.y*t.y+i.z*t.z}c(ns,"dot");function Mc(i,t){return{x:i.y*t.z-i.z*t.y,y:i.z*t.x-i.x*t.z,z:i.x*t.y-i.y*t.x}}c(Mc,"cross");function Ca(i){let t=Math.sqrt(ns(i,i));return t>1e-9?gi(i,1/t):{x:0,y:1,z:0}}c(Ca,"unit");function Mf(i,t){let e=s0(i,gi(t,ns(i,t)));return ns(e,e)>1e-9?e:Mc(t,Math.abs(t.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0})}c(Mf,"reject");function $g(i,t){return{x:ns(t,i.x),y:ns(t,i.y),z:ns(t,i.z)}}c($g,"into");function Tf(i,t,e){let n=Ca(t),s=Ca(Mf(e,n));return{at:{x:i.x,y:i.y,z:i.z},x:Mc(s,n),y:s,z:n}}c(Tf,"poseOf");function wc(i,t){i.n>vf&&print(bc+t+": "+i.n+" vertices exceeds "+vf+"; using an empty mesh");let e=i.n>0&&i.n<=vf&&i.i.length>0,n=Qg(e?i:jg);return n.isValid()||(print(bc+t+": mesh data invalid; using an empty mesh"),n=Qg(jg)),n.updateMesh(),n.getMesh()}c(wc,"build");var jg={v:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],i:[0,1,2],n:3};function Qg(i){let t=new MeshBuilder([{name:"position",components:3},{name:"normal",components:3,normalized:!0},{name:"texture0",components:2}]);return t.topology=MeshTopology.Triangles,t.indexType=MeshIndexType.UInt16,t.appendVerticesInterleaved(i.v),t.appendIndices(i.i),t}c(Qg,"builderFor");var Tc=vec3.up(),RM=quat.angleAxis(Math.PI,vec3.right()),Cf=class Cf{constructor(t){this.target=t;this.on=!0;this.show(!1)}get shown(){return this.on}show(t){t!==this.on&&(this.on=t,this.target.enabled=t)}};c(Cf,"OverlayPart");var xe=Cf,Rf=class Rf{constructor(t){this.mat=t;this.r=NaN;this.g=NaN;this.b=NaN;this.a=NaN}set(t,e){t.x===this.r&&t.y===this.g&&t.z===this.b&&e===this.a||(this.r=t.x,this.g=t.y,this.b=t.z,this.a=e,this.mat.mainPass.baseColor=new vec4(t.x,t.y,t.z,e))}};c(Rf,"OverlayTint");var Se=Rf;function Jn(i,t){let e=global.scene.createSceneObject(t);return e.setParent(i),e}c(Jn,"childOf");function Ac(i){if(!i)return Tc;let t=i.length;return t>1e-6?i.uniformScale(1/t):Tc}c(Ac,"unitOrUp");function o0(i){return i.y<-.9999?RM:quat.rotationFromTo(Tc,i)}c(o0,"upTo");function ss(i,t){let e=t.sub(i);return e.length>1e-4?quat.lookAt(e.normalize(),Tc):quat.quatIdentity()}c(ss,"facing");function r0(i,t,e){return new vec4(i.x+(t.x-i.x)*e,i.y+(t.y-i.y)*e,i.z+(t.z-i.z)*e,i.w)}c(r0,"mixed");function Ef(i,t,e){return e<.5?r0(i,a0,e*2):r0(a0,t,e*2-1)}c(Ef,"rinsed");var a0=new vec4(.9569,.9686,.9804,1);function sn(i){return i>0?i<1?i:1:0}c(sn,"clamp01");function rn(i){let t=1-sn(i);return 1-t*t*t}c(rn,"easeOut");function zs(i){let t=sn(i)-1;return 1+2.6*t*t*t+1.6*t*t}c(zs,"overshoot");function l0(i){return i<=0||i>=1?0:Math.sin(Math.PI*i)}c(l0,"swell");function Lr(i,t){return .5-.5*Math.cos(2*Math.PI*i/t)}c(Lr,"breath");var PM={tip:["tipLoop","tipWhorl","tipArch"],finger:["fingerB","fingerA","fingerC","fingerD"],thumb:["thumb"],palm:["palm"]},Pf={glow:2,marks:3},IM=.55,If=.65,LM=1.35,NM=1e-4,Lf=class Lf{constructor(t,e,n,s){this.container=t;this.base=e;this.style=n;this.onTouch=s;this.byId=new Map;this.slots=[];this.pool=[];this.seen=new Set}sync(t,e,n,s){let r=this.seen;r.clear();let a=0;for(let o=0;o<t.length;o++)r.has(t[o].id)||(r.add(t[o].id),this.byId.has(t[o].id)&&a++);a<this.byId.size&&this.releaseUnseen(s);for(let o=0;o<t.length;o++){let l=t[o],h=this.byId.get(l.id);h===void 0?h=this.acquire(l):h.markCount!==l.marks.length&&this.shape(h,l),this.look(h,l,e.printId===l.id?e.progress:0,n,s)}this.fadeGhosts(s)}getWorldPosition(t){let e=this.byId.get(t);return e!==void 0?new vec3(e.centre.x,e.centre.y,e.centre.z):null}releaseUnseen(t){for(let e=0;e<this.slots.length;e++){let n=this.slots[e];!n.active||this.seen.has(n.id)||(this.byId.delete(n.id),n.active=!1,n.hovered=!1,n.collider.enabled=!1,n.leftAt=t)}}fadeGhosts(t){for(let e=0;e<this.slots.length;e++){let n=this.slots[e];if(n.leftAt<0)continue;let s=sn((t-n.leftAt)/IM);if(s<1){let r=1+.08*rn(s);n.tint.set(this.style.cleanCyan,1-s),n.marksRoot.getTransform().setLocalScale(new vec3(r,r,1));let a=If+(LM-If)*rn(s);n.beaconT.setWorldScale(new vec3(a,a,1)),n.beaconTint.set(this.style.cleanCyan,1-s),n.glowTint.set(this.style.cleanCyan,Rt.print.glowAlpha*(1-s));continue}n.leftAt=-1,n.root.enabled=!1,this.pool.push(n)}}acquire(t){let e=this.pool.pop()||this.create(t.id);return e.id=t.id,e.root.name=ff(t.id),this.shape(e,t),e.hovered=!1,e.active=!0,e.collider.enabled=!0,e.root.enabled=!0,this.byId.set(t.id,e),e}create(t){let e=global.scene.createSceneObject(ff(t)),n=Jn(e,"PrintMarks"),s=new Se(we(this.base,this.style.rawPink));s.mat.mainPass.depthTest=!1;let r=Jn(e,"PrintBeacon"),a=me(r,"PrintRing",new Me("face").mesh("beacon"),s.mat);a.setRenderOrder(Pf.marks);let o=new Se(we(this.base,this.style.rawPink));o.mat.mainPass.depthTest=!1;let l=me(r,"PrintGlow",new Me("face").mesh("glow"),o.mat);l.setRenderOrder(Pf.glow);let h=e.createComponent("Physics.ColliderComponent"),u=Shape.createBoxShape();h.shape=u;let f=e.createComponent(Ve.getTypeName());e.setParent(this.container);let d={id:t,active:!1,leftAt:-1,root:e,transform:e.getTransform(),box:u,collider:h,interactable:f,marksRoot:n,marks:[],markCount:0,tint:new Se(we(this.base,this.style.rawPink)),beacon:a,beaconT:r.getTransform(),beaconPart:new xe(r),beaconTint:s,glow:l,glowTint:o,normal:vec3.up(),centre:vec3.zero(),hovered:!1,unsubscribes:[]};return this.subscribe(d),this.slots.push(d),d}shape(t,e){let n=Rt.print,s=Tf(e.point,e.normal,e.marks[0].along),r=DM(e.marks,s),a=OM(s,(r.lo.x+r.hi.x)/2,(r.lo.y+r.hi.y)/2,(r.lo.z+r.hi.z)/2),o={at:a,x:s.x,y:s.y,z:s.z};t.normal=new vec3(o.z.x,o.z.y,o.z.z),t.centre=new vec3(a.x,a.y,a.z),t.transform.setWorldPosition(t.centre),t.transform.setWorldRotation(quat.lookAt(t.normal,new vec3(o.y.x,o.y.y,o.y.z))),t.box.size=new vec3(Math.max(n.hitMinCm,r.hi.x-r.lo.x+2*n.hitPadCm),Math.max(n.hitMinCm,r.hi.y-r.lo.y+2*n.hitPadCm),r.hi.z-r.lo.z+n.hitDepthCm);let l={tip:e.id,finger:0,thumb:0,palm:0};for(let u=0;u<e.marks.length;u++){let f=e.marks[u],d=PM[f.kind],p=i0(f,d[l[f.kind]++%d.length],o,n.liftCm,n.gridSteps);if(u<t.marks.length)t.marks[u].mesh=p,t.marks[u].enabled=!0;else{let m=me(t.marksRoot,"PrintMark_"+u,p,t.tint.mat);m.setRenderOrder(Pf.marks),t.marks.push(m)}}for(let u=e.marks.length;u<t.marks.length;u++)t.marks[u].enabled=!1;t.markCount=e.marks.length;let h=Math.max(n.beaconMinCm,Math.hypot(r.hi.x-r.lo.x,r.hi.y-r.lo.y)/2+n.beaconPadCm);t.beacon.mesh=new Me("face").lit(_n(h),n.beaconLineCm,!0).mesh("beacon"),t.glow.mesh=new Me("face").spot({x:0,y:0},h*n.glowOfRing).mesh("glow")}look(t,e,n,s,r){let a=Rt.print,o=this.style,l=r-e.createdAt,h=e.litAt>=0&&r>=e.litAt,u=r-e.litAt,f=1+(a.stampScale-1)*(1-rn(l/a.stampS)),d=o.rawPrintOpacity+(1-o.rawPrintOpacity)*(1-rn(l/a.flashS));h&&(d=1,f*=1+(a.litPopScale-1)*l0(u/a.litPopS)),t.hovered&&(d=1);let p=sn(n);if(t.tint.set(p>0?Ef(o.rawPink,o.cleanCyan,p):o.rawPink,d),t.marksRoot.getTransform().setLocalScale(new vec3(f,f,1)),t.beaconPart.show(h),!h)return;t.beaconT.setWorldPosition(t.centre),t.beaconT.setWorldRotation(ss(t.centre,s));let m=Math.max(.05,zs(u/a.litPopS))*(1-(1-If)*p);t.beaconT.setWorldScale(new vec3(m,m,1));let y=a.beaconAlpha*(.7+.3*Lr(r-e.litAt,a.beaconBreathS)),g=t.hovered||p>0?1:y+(1-y)*(1-rn(u/a.flashS)),x=p>0?Ef(o.rawPink,o.cleanCyan,p):o.rawPink;t.beaconTint.set(x,g),t.glowTint.set(x,a.glowAlpha*g)}subscribe(t){let e=t.interactable;t.unsubscribes.push(e.onHoverEnter.add(n=>{n&&n.target===e&&(t.hovered=!0)}),e.onHoverExit.add(n=>{n&&n.target===e&&(t.hovered=!1)}),e.onTriggerStart.add(n=>this.report(t,"begin",n)),e.onTriggerUpdate.add(n=>this.report(t,"update",n)),e.onTriggerEnd.add(n=>this.report(t,"end",n)),e.onTriggerEndOutside.add(n=>this.report(t,"end",n)),e.onTriggerCanceled.add(n=>this.report(t,"end",n)))}report(t,e,n){if(!n||n.target!==t.interactable)return;let s=t.normal;this.onTouch({targetId:zg(t.id),phase:e,point:this.touchPoint(t,n),normal:new vec3(s.x,s.y,s.z),anchor:null})}touchPoint(t,e){let n=t.transform.getWorldPosition(),s=e.interactor,r=s?s.startPoint:null,a=s?s.direction:null;if(r&&a){let h=a.normalize(),u=t.normal,f=h.dot(u);if(Math.abs(f)>NM){let d=n.sub(r).dot(u)/f;if(d>0)return r.add(h.uniformScale(d))}}let o=s?s.targetHitInfo:null,l=o&&o.hit?o.hit.position:null;return l?new vec3(l.x,l.y,l.z):n}};c(Lf,"RawprintPrintsView");var Ec=Lf;function DM(i,t){let e={x:1/0,y:1/0,z:1/0},n={x:-1/0,y:-1/0,z:-1/0};for(let s=0;s<i.length;s++){let r=i[s],a=Tf(r.point,r.normal,r.along);for(let o=0;o<4;o++){let l=(o&1?1:-1)*r.widthCm/2,h=(o&2?1:-1)*r.lengthCm/2,u={x:r.point.x+a.x.x*l+a.y.x*h-t.at.x,y:r.point.y+a.x.y*l+a.y.y*h-t.at.y,z:r.point.z+a.x.z*l+a.y.z*h-t.at.z},f={x:u.x*t.x.x+u.y*t.x.y+u.z*t.x.z,y:u.x*t.y.x+u.y*t.y.y+u.z*t.y.z,z:u.x*t.z.x+u.y*t.z.y+u.z*t.z.z};e.x=Math.min(e.x,f.x),e.y=Math.min(e.y,f.y),e.z=Math.min(e.z,f.z),n.x=Math.max(n.x,f.x),n.y=Math.max(n.y,f.y),n.z=Math.max(n.z,f.z)}}return{lo:e,hi:n}}c(DM,"boundsOf");function OM(i,t,e,n){return{x:i.at.x+i.x.x*t+i.y.x*e+i.z.x*n,y:i.at.y+i.x.y*t+i.y.y*e+i.z.y*n,z:i.at.z+i.x.z*t+i.y.z*e+i.z.z*n}}c(OM,"fromFrame");var Nf=.01,FM=.5,UM=16;function kM(i){let t=Rt.path;return Math.min(t.archMaxCm,Math.max(t.archMinCm,i*t.archOfChord))}c(kM,"archOf");function zM(i){let t=Rt.path.spacingCm,e=Rt.path.maxDots,n=i[0],s=[{x:n.x,y:n.y,z:n.z}],r=n.x,a=n.y,o=n.z,l=0,h=!1;for(let d=0;d+1<i.length&&!h;d++){let p=i[d],m=i[d+1],y=m.x-p.x,g=m.y-p.y,x=m.z-p.z,M=Math.sqrt(y*y+g*g+x*x),E=kM(M),A=Math.max(UM,Math.ceil(M/FM));for(let C=1;C<=A;C++){let b=C/A,v=p.x+y*b,w=p.y+g*b+E*Math.sin(Math.PI*b),D=p.z+x*b,P=Math.sqrt((v-r)*(v-r)+(w-a)*(w-a)+(D-o)*(D-o));for(;l+P>=t;){let O=t-l,V=O/P;if(r+=(v-r)*V,a+=(w-a)*V,o+=(D-o)*V,P-=O,l=0,s.push({x:r,y:a,z:o}),s.length>=e-1){h=!0;break}}if(h)break;l+=P,r=v,a=w,o=D}}let u=i[i.length-1],f={x:u.x,y:u.y,z:u.z};return!h&&s.length>1&&l<t*.5?s[s.length-1]=f:s.push(f),s}c(zM,"walkArches");var Df=class Df{constructor(t,e,n){this.root=t;this.style=n;this.key=[];this.all=[];this.meshCount=-1;this.dotsTint=new Se(we(e,n.rawPink)),this.dotsVisual=me(t,"DottedPathDots",wf([],Rt.path.dotCm),this.dotsTint.mat),this.dotsPart=new xe(this.dotsVisual),this.headTint=new Se(we(e,n.rawPink));let s=2*Rt.path.headGlowCm,r=me(t,"DottedPathHead",is(s,s,"glow"),this.headTint.mat);this.headT=r.getSceneObject().getTransform(),this.headPart=new xe(r)}show(t,e,n,s){this.pointsChanged(t)&&this.rebuild(t);let r=this.all.length,a=Math.min(r,Math.floor(sn(e)*r+1e-6));a>0&&a!==this.meshCount&&(this.dotsVisual.mesh=wf(this.all.slice(0,a),Rt.path.dotCm),this.meshCount=a);let o=sn(n);this.dotsPart.show(a>0),this.dotsTint.set(this.style.rawPink,o);let l=a>0&&e<1;if(this.headPart.show(l),l){let h=this.all[a-1],u=this.root.getTransform().getWorldTransform().multiplyPoint(new vec3(h.x,h.y,h.z));this.headT.setWorldPosition(u),this.headT.setWorldRotation(ss(u,s)),this.headTint.set(this.style.rawPink,o)}}hide(){this.dotsPart.show(!1),this.headPart.show(!1)}pointsChanged(t){let e=this.key,n=t.length;if(e.length!==n*3)return!0;for(let s=0,r=0;s<n;s++,r+=3){let a=t[s];if(Math.abs(a.x-e[r])>Nf||Math.abs(a.y-e[r+1])>Nf||Math.abs(a.z-e[r+2])>Nf)return!0}return!1}rebuild(t){let e=t.length,n=this.key;n.length=e*3;for(let a=0,o=0;a<e;a++,o+=3)n[o]=t[a].x,n[o+1]=t[a].y,n[o+2]=t[a].z;if(this.meshCount=-1,e<2){this.all=[];return}let s=this.root.getTransform().getInvertedWorldTransform(),r=[];for(let a=0;a<e;a++){let o=s.multiplyPoint(new vec3(t[a].x,t[a].y,t[a].z));r.push({x:o.x,y:o.y,z:o.z})}this.all=zM(r)}};c(Df,"RawprintPathView");var Cc=Df;var BM=.1,c0=1e-4,h0=49,VM=.7,Of=class Of{constructor(t,e,n,s,r,a){this.camera=s;this.style=a;this.screenPt=new vec2(.5,.5);this.pos=new vec3(0,0,0);this.toHead=new vec3(0,0,1);this.rollAxis=vec3.forward();this.rootT=t.getTransform(),this.shapeT=e.getTransform(),this.labelT=n.getTransform(),this.camT=s.getSceneObject().getTransform(),this.tint=new Se(we(r,a.rawPink)),this.tint.mat.mainPass.depthTest=!1;let o=Rt.arrow,l=global.scene.createSceneObject("EdgeArrowBadge");l.setParent(e);let h=_n(o.badgeRadiusCm),u=me(l,"EdgeArrowDisc",new Me("face").glow(h,o.haloCm,Rt.halo.alpha,!0).disc({x:0,y:0},o.badgeRadiusCm).mesh("disc"),this.tint.mat),f=o.pointerCm,d=ks([{x:-f*.55,y:f},{x:f*.45,y:0},{x:-f*.55,y:-f}],.25),p=me(l,"EdgeArrowPointer",new Me("face").lit(d,o.lineCm*1.6).mesh("pointer"),this.tint.mat);this.pointerT=p.getSceneObject().getTransform(),u.setRenderOrder(h0),p.setRenderOrder(h0),this.shown=new xe(l)}update(t,e,n){if(!t){this.shown.show(!1);return}let s=this.camT.getInvertedWorldTransform().multiplyPoint(t),r=s.x,a=s.y,o=Math.sqrt(r*r+a*a);o<c0?(r=0,a=-1):(r/=o,a/=o);let l=(.5-Rt.arrow.insetFraction)/Math.max(Math.abs(r),Math.abs(a));this.screenPt.x=.5+l*r,this.screenPt.y=.5-l*a;let h=this.camera.screenSpaceToWorldSpace(this.screenPt,Rt.arrow.distanceCm),u=this.pos,f=this.shown.shown?1-Math.exp(-Math.min(Math.max(n,0),BM)/De.arrowEaseS):1;u.x+=(h.x-u.x)*f,u.y+=(h.y-u.y)*f,u.z+=(h.z-u.z)*f,this.holdInView(u,h),this.rootT.setWorldPosition(u);let d=this.camT.getWorldPosition(),p=d.x-u.x,m=d.y-u.y,y=d.z-u.z,g=Math.sqrt(p*p+m*m+y*y);g>c0&&(this.toHead.x=p/g,this.toHead.y=m/g,this.toHead.z=y/g),this.rootT.setWorldRotation(quat.lookAt(this.toHead,this.camT.up)),this.shapeT.setLocalPosition(vec3.zero()),this.shapeT.setLocalRotation(quat.angleAxis(Math.atan2(a,r),this.rollAxis)),this.labelT.setLocalPosition(vec3.zero()),this.labelT.setLocalRotation(quat.quatIdentity());let x=e%De.arrowNudgeS/De.arrowNudgeS,M=x<.3?rn(x/.3):1-rn((x-.3)/.7);this.pointerT.setLocalPosition(new vec3(Rt.arrow.badgeRadiusCm+Rt.arrow.pointerCm*.95+VM*M,0,0)),this.tint.set(this.style.rawPink,1),this.shown.show(!0)}holdInView(t,e){let n=e;if(this.camT.getInvertedWorldTransform().multiplyPoint(t).z<0){let s=this.camera.worldSpaceToScreenSpace(t),r=Rt.arrow.insetFraction;if(this.screenPt.x=Math.min(1-r,Math.max(r,s.x)),this.screenPt.y=Math.min(1-r,Math.max(r,s.y)),this.screenPt.x===s.x&&this.screenPt.y===s.y)return;n=this.camera.screenSpaceToWorldSpace(this.screenPt,Rt.arrow.distanceCm)}t.x=n.x,t.y=n.y,t.z=n.z}};c(Of,"RawprintEdgeArrowView");var Rc=Of;var Ff=class Ff{constructor(t,e,n,s){this.host=t;this.style=n;this.onTouch=s;this.segments=[];this.unsubs=[];this.started=!1;this.placed=!1;this.itOn=!0;this.hovered=!1;this.lastCompleted=-1;this.flashFrom=-1/0;this.hostTf=t.getTransform();let r=n.cleanCyan,a=c(()=>new Se(we(e,r)),"own");this.lineTint=a(),this.discTint=a(),this.tints={ahead:a(),now:a(),done:a()};let o=Rt.washRing,l=Jn(t,"WashRingVisuals"),h=me(l,"WashRingFill",new Me("flat").disc({x:0,y:0},o.lineRadiusCm).mesh("disc"),this.discTint.mat);me(l,"WashRingLine",new Me("flat").lit(_n(o.lineRadiusCm),o.lineCm,!0).mesh("line"),this.lineTint.mat);let u=Jn(l,"WashRingSegments"),f=2*Math.PI/o.segments,d=f/2-(o.gapCm+o.segmentCm)/2/o.radiusCm;for(let p=0;p<o.segments;p++){let m=(p+.5)*f,y=new Me("flat").lit(e0(o.radiusCm,m-d,m+d,6),o.segmentCm).mesh("segment");this.segments.push({rmv:me(u,"WashSegment_"+p,y,this.tints.ahead.mat),fill:"ahead"})}this.wash=new xe(l),this.disc=new xe(h),this.segmentsPart=new xe(u),this.interactable=this.findOrCreateInteractable()}start(){this.started=!0;let t=this.interactable;if(!(!t||isNull(t))){if(!t.onTriggerStart||!t.onHoverEnter){print("RawprintOverlay: the wash ring Interactable has not initialised; wash-ring touch is off."),this.interactable=null;return}this.unsubs.push(t.onTriggerStart.add(e=>this.ringTouch(e,"begin")),t.onTriggerUpdate.add(e=>this.ringTouch(e,"update")),t.onTriggerEnd.add(e=>this.ringTouch(e,"end")),t.onTriggerEndOutside.add(e=>this.ringTouch(e,"end")),t.onTriggerCanceled.add(e=>this.ringTouch(e,"end")),t.onHoverEnter.add(e=>{e.target===t&&(this.hovered=!0)}),t.onHoverExit.add(e=>{e.target===t&&(this.hovered=!1)})),t.enabled=this.placed,this.itOn=this.placed,this.placed||(this.hovered=!1)}}release(){for(let t=0;t<this.unsubs.length;t++)this.unsubs[t]();this.unsubs.length=0}setPlaced(){this.placed=!0,this.setInteractable(!0)}render(t,e){let n=t.wash.completed;this.lastCompleted>=0&&n>this.lastCompleted&&(this.flashFrom=e),this.lastCompleted=n;let s=t.setup.washSpot;if(this.wash.show(s),this.setInteractable(this.placed&&s),!s)return;let r=this.style,a=Rt.washRing,o=e-this.flashFrom,l=o>=0&&o<De.washFlashS,h=t.wash.holding||t.wash.seconds>0,u=t.cooking&&t.hand==="raw",f=u&&!h&&!l?r.rawPink:r.cleanCyan,d=De.pulseMinAlpha+(De.pulseMaxAlpha-De.pulseMinAlpha)*Lr(e,De.pulsePeriodS),p=l?1-rn(o/De.washFlashS):0,m=t.cooking&&!u&&!h;this.segmentsPart.show(!m||l),this.lineTint.set(f,this.hovered||h||l?1:u?d:t.cooking?r.dimOpacity:1),this.disc.show(this.hovered&&!m),this.hovered&&!m&&this.discTint.set(f,a.discAlpha);let y=this.segments.length,g=t.wash.progress*y,x=l?y:Math.floor(g+1e-6),M=g-Math.floor(g+1e-6);this.tints.ahead.set(f,h?a.unlitAlpha:u?d:1),this.tints.now.set(f,a.unlitAlpha+(1-a.unlitAlpha)*Math.max(0,M)),this.tints.done.set(r.cleanCyan,l?p:1);for(let E=0;E<y;E++){let A=this.segments[E],C=E<x?"done":h&&E===x?"now":"ahead";A.fill!==C&&(A.fill=C,A.rmv.mainMaterial=this.tints[C].mat)}}findOrCreateInteractable(){let t=this.host,e=t.getComponent(Ve.getTypeName());if(e&&!isNull(e))return e;let n=Rt.washRing,s=t.createComponent("Physics.ColliderComponent"),r=Shape.createCylinderShape();return r.radius=n.hitRadiusCm,r.length=n.hitLengthCm,r.axis=Axis.Y,s.shape=r,t.createComponent(Ve.getTypeName())}ringTouch(t,e){let n=this.interactable;!n||t.target!==n||this.onTouch({targetId:ne.washRing,phase:e,point:this.ringPoint(t,n),normal:new vec3(0,1,0),anchor:null})}ringPoint(t,e){let n=this.hostTf.getWorldPosition(),s=t.interactor;if(s){let r=s.targetHitInfo;if(r&&r.interactable===e&&r.hit){let l=r.hit.position;return new vec3(l.x,l.y,l.z)}let a=s.startPoint,o=s.direction;if(a&&o&&Math.abs(o.y)>1e-6){let l=(n.y-a.y)/o.y;if(l>0)return new vec3(a.x+o.x*l,n.y,a.z+o.z*l)}}return new vec3(n.x,n.y,n.z)}setInteractable(t){!this.started||!this.interactable||this.itOn===t||(this.itOn=t,this.interactable.enabled=t,t||(this.hovered=!1))}};c(Ff,"RawprintWashRingView");var Pc=Ff;var HM=[{x:-.3,y:.02},{x:-.08,y:-.2},{x:.32,y:.24}],Uf=class Uf{constructor(t,e,n){this.style=n;this.stars=[];this.from=-1/0;this.tf=t.getTransform(),this.sparkleTint=new Se(we(e,n.cleanCyan)),this.tickTint=new Se(we(e,n.cleanCyan));let s=Rt.wipe,r=Jn(t,"WipeSparkle"),a=is(s.sparkleCm,s.sparkleCm,"sparkle");for(let h=0;h<s.sparkles;h++){let u=h*.618034%1,f=2*Math.PI*(h+.55*u)/s.sparkles,d=me(r,"WipeSparkle_"+h,a,this.sparkleTint.mat);this.stars.push({t:d.getSceneObject().getTransform(),cos:Math.cos(f),sin:Math.sin(f),reach:.55+.45*(h*.7548777%1),size:.4+.6*u,spin:(u-.5)*.9,x:0,y:0})}let o=Jn(t,"WipeCheck"),l=new Me("face").lit(_n(s.ringRadiusCm),s.ringLineCm,!0).lit(ks(HM.map(h=>({x:h.x*s.checkCm,y:h.y*s.checkCm})),.18),s.checkLineCm);me(o,"WipeCheckVisual",l.mesh("check"),this.tickTint.mat),this.tickT=o.getTransform(),this.sparkle=new xe(r),this.tick=new xe(o)}play(t,e,n,s,r){let a=t.add(Ac(e).uniformScale(Rt.wipe.liftCm)),o=s.sub(a);this.tf.setWorldPosition(o.length>.001?a.add(o.normalize().uniformScale(2)):a);let l=ss(a,s);this.tf.setWorldRotation(l);let h=l.multiplyVec3(vec3.right()),u=l.multiplyVec3(vec3.up());for(let f=0;f<this.stars.length;f++){let d=n.length>0?n[f%n.length].sub(t):vec3.zero();this.stars[f].x=d.dot(h),this.stars[f].y=d.dot(u)}this.from=r}render(t){let e=t-this.from,n=De.sparkleS,s=De.checkS,r=e>=0&&e<n;if(this.sparkle.show(r),r){let o=Rt.wipe,l=e/n,h=rn(l);for(let u=0;u<this.stars.length;u++){let f=this.stars[u],d=o.startRadiusCm+(o.endRadiusCm-o.startRadiusCm)*f.reach*h,p=f.size*(1-sn((l-.35)/.65)*.8);f.t.setLocalPosition(new vec3(f.x+f.cos*d,f.y+f.sin*d,0)),f.t.setLocalRotation(quat.angleAxis(f.spin*(1+l),vec3.forward())),f.t.setLocalScale(new vec3(p,p,1))}this.sparkleTint.set(this.style.cleanCyan,1-sn((l-.55)/.45))}let a=e>=0&&e<s;if(this.tick.show(a),a){let o=.4+.6*zs(e/.32);this.tickT.setLocalScale(new vec3(o,o,1)),this.tickTint.set(this.style.cleanCyan,sn((s-e)/De.checkFadeS))}}};c(Uf,"RawprintWipeView");var Ic=Uf;var GM=10,WM=.35,XM=1.1,qM=.15,kf=class kf{constructor(t,e,n,s){this.style=s;this.glows=[];this.lastHand="clean";this.turnedAt=-1/0;let r=Rt.aim,a=Vg.neutralText;this.aimColor=new vec4(a[0],a[1],a[2],1),this.aimTint=new Se(we(n,this.aimColor));let o=me(t,"AimRing",new Me("flat").lit(_n(r.ringRadiusCm,48),r.lineCm,!0).mesh("aim"),this.aimTint.mat);this.aim=new xe(o),this.aimT=o.getSceneObject().getTransform(),this.glowTint=new Se(we(n,s.rawPink));let l=2*Rt.rawHand.glowRadiusCm,h=is(l,l,"glow");for(let u=0;u<GM;u++){let f=me(e,"RawHandGlow_"+u,h,this.glowTint.mat);this.glows.push({part:new xe(f),t:f.getSceneObject().getTransform()})}}render(t,e,n,s,r,a){t!==this.lastHand&&(this.lastHand=t,this.turnedAt=a);let o=t==="raw",l=n.point,h=l!==null&&n.targetId!==null;if(h&&l){let p=Ac(n.normal);this.aimT.setWorldPosition(l.add(p.uniformScale(Rt.aim.liftCm))),this.aimT.setWorldRotation(o0(p)),this.aimTint.set(o?this.style.rawPink:this.aimColor,Rt.aim.alpha)}this.aim.show(h);let u=a-this.turnedAt,f=o?rn(u/WM)*(1-(1-qM)*sn(e)):1-sn(u/XM),d=f>0?Math.min(s.length,this.glows.length):0;this.glowTint.set(o?this.style.rawPink:this.style.cleanCyan,Rt.rawHand.alpha*f);for(let p=0;p<this.glows.length;p++){let m=this.glows[p];if(m.part.show(p<d),p>=d)continue;let y=r.sub(s[p]),g=y.length;m.t.setWorldPosition(g>.001?s[p].add(y.uniformScale(Rt.rawHand.liftCm/g)):s[p]),m.t.setWorldRotation(ss(s[p],r))}}};c(kf,"RawprintHandMarksView");var Lc=kf;var ZM=requireAsset("../Textures/RawprintMarks.png"),YM=.1,zf={width:6.4,height:8.6,y:13},u0=.5,Qt=class extends BaseScriptComponent{constructor(){super(...arguments);this.rawPink=new vec4(1,.3098,.5451,1);this.cleanCyan=new vec4(.2471,.8784,1,1);this.readyGreen=new vec4(.3569,.8784,.5412,1);this.warningAmber=new vec4(1,.702,.251,1);this.dimOpacity=.55;this.rawPrintOpacity=.8;this.ready=!1;this.listener=null;this.lastNow=-1;this.cardFrom=-1}onAwake(){let e=this.missingInputs();if(e.length>0){print("RawprintOverlay: not ready, @input not wired: "+e.join(", ")+" (the overlay stays dark).");return}let n=this.printMaterial.clone();n.mainPass.baseTex=ZM;let s=c(r=>this.emit(r),"emit");this.own=this.buildOwnParts(n),this.views={wash:new Pc(this.washRing,n,this,s),wipe:new Ic(this.wipeFx,n,this),hands:new Lc(this.aimHighlight,this.rawHandMark,n,this),prints:new Ec(this.prints,n,this,s),path:new Cc(this.dottedPath,n,this),arrow:new Rc(this.edgeArrow,this.edgeArrowShape,this.edgeArrowLabel,this.camera,n,this)},this.createEvent("OnStartEvent").bind(()=>this.views.wash.start()),this.createEvent("OnDestroyEvent").bind(()=>this.views.wash.release()),this.ready=!0}setTouchListener(e){this.listener=e}placeZone(e,n){if(!this.ready||!n)return;let s=this.eye();e==="rawZone"?(this.rawZone.getTransform().setWorldPosition(n),Zg(Ra(this.rawZone,Rr.rawZoneLabel),n)):e==="washSpot"?(this.washZone.getTransform().setWorldPosition(n),Wg(Ra(this.washZone,Rr.countTag),n,s),this.views.wash.setPlaced()):(this.saladZone.getTransform().setWorldPosition(n),qg(Ra(this.saladZone,Rr.saladRingLabel),n,s))}render(e,n,s,r){if(!this.ready||!e)return;let a=this.lastNow<0?0:Math.min(YM,Math.max(0,r-this.lastNow));this.lastNow=r;let o=this.eye(),l=this.views;this.renderOwnParts(e,r),l.wash.render(e,r),l.prints.sync(e.prints,e.wipe,o,r),e.path.visible?l.path.show(e.path.points,e.path.drawFraction,e.path.alpha,o):l.path.hide(),l.arrow.update(this.arrowTarget(e),r,a),l.hands.render(e.hand,e.wash.progress,n,s,o,r),l.wipe.render(r)}playWipe(e,n){if(!this.ready)return;let s=this.views.prints.getWorldPosition(e.id)||new vec3(e.point.x,e.point.y,e.point.z),r=e.marks.map(a=>new vec3(a.point.x,a.point.y,a.point.z));this.views.wipe.play(s,new vec3(e.normal.x,e.normal.y,e.normal.z),r,this.eye(),n)}placeClearCard(){this.ready&&Yg(Ra(this.washZone,Rr.kitchenClearCard),this.camera.getTransform())}buildOwnParts(e){let n=Rt.rawZone,s=n.widthCm/2,r=n.depthCm/2,a=new Me("flat").lit(n0(n.widthCm,n.depthCm,n.cornerRadiusCm),n.lineCm,!0);for(let E=0;E<4;E++){let A=E===0||E===3?-1:1,C=E<2?1:-1,b=[{x:A*(s-n.cornerCm),y:C*r},{x:A*s,y:C*r},{x:A*s,y:C*(r-n.cornerCm)}];a.lit(ks(b,n.cornerRadiusCm),n.cornerLineCm)}let o=new Se(we(e,this.rawPink)),l=me(this.rawZoneFrame,"RawZoneFrameVisual",a.mesh("rawZone"),o.mat),h=Rt.saladRing,u=new Me("flat").lit(_n(h.radiusCm),h.lineCm,!0),f=h.radiusCm+h.lineCm/2+h.tickGapCm;for(let E=0;E<h.tickCount;E++){let A=2*Math.PI*E/h.tickCount,C={x:Math.sin(A),y:Math.cos(A)};u.line([{x:C.x*f,y:C.y*f},{x:C.x*(f+h.tickLengthCm),y:C.y*(f+h.tickLengthCm)}],h.tickCm)}let d=new Se(we(e,this.readyGreen)),p=me(this.saladRing,"SaladRingVisual",u.mesh("saladRing"),d.mat),m=Ra(this.washZone,Rr.kitchenClearCard),y=Jn(m,"KitchenClearMark");y.getTransform().setLocalPosition(new vec3(0,zf.y,0));let g=we(e,this.cleanCyan);g.mainPass.depthTest=!1;let x=Rt.print.spanOfCell,M=me(y,"KitchenClearMarkVisual",is(zf.width/x,zf.height/x,"tipLoop"),g);return M.setRenderOrder(50),{frame:new xe(l),frameTint:o,salad:new xe(p),saladT:this.saladRing.getTransform(),saladTint:d,cardT:m.getTransform(),cardMark:new xe(M),cardMarkT:y.getTransform()}}missingInputs(){let e=[["camera",this.camera],["printMaterial",this.printMaterial],["rawZone",this.rawZone],["rawZoneFrame",this.rawZoneFrame],["washZone",this.washZone],["washRing",this.washRing],["saladZone",this.saladZone],["saladRing",this.saladRing],["prints",this.prints],["dottedPath",this.dottedPath],["edgeArrow",this.edgeArrow],["edgeArrowShape",this.edgeArrowShape],["edgeArrowLabel",this.edgeArrowLabel],["rawHandMark",this.rawHandMark],["aimHighlight",this.aimHighlight],["wipeFx",this.wipeFx]],n=[];for(let s=0;s<e.length;s++)(!e[s][1]||isNull(e[s][1]))&&n.push(e[s][0]);return n}emit(e){this.listener&&this.listener(e)}eye(){return this.camera.getTransform().getWorldPosition()}renderOwnParts(e,n){let s=this.own;s.frame.show(e.setup.rawZone),e.setup.rawZone&&s.frameTint.set(this.rawPink,e.cooking?this.dimOpacity:1);let r=e.saladRing;if(s.salad.show(r!=="hidden"),r==="green")s.saladTint.set(this.readyGreen,e.cooking?this.dimOpacity:1),s.saladT.setLocalScale(vec3.one());else if(r!=="hidden"){let a=r==="amber"?Lr(n,De.warnPeriodS):0,o=1+Rt.saladRing.warnGrow*a;s.saladTint.set(r==="amber"?this.warningAmber:this.rawPink,r==="amber"?.75+.25*a:1),s.saladT.setLocalScale(new vec3(o,1,o))}if(s.cardMark.show(e.card.visible),!e.card.visible)this.cardFrom=-1;else{this.cardFrom<0&&(this.cardFrom=n);let a=Math.max(.02,zs((n-this.cardFrom)/u0));s.cardMarkT.setLocalScale(new vec3(a,a,1));let o=.88+.12*zs((n-this.cardFrom)/(u0*.7));s.cardT.setLocalScale(new vec3(o,o,o))}}arrowTarget(e){let n=e.arrow.visible?e.arrow.target:null;return n?this.views.prints.getWorldPosition(n.id)||new vec3(n.point.x,n.point.y,n.point.z):null}};c(Qt,"RawprintOverlay"),ft([input,widget(new ColorWidget)],Qt.prototype,"rawPink",2),ft([input,widget(new ColorWidget)],Qt.prototype,"cleanCyan",2),ft([input,widget(new ColorWidget)],Qt.prototype,"readyGreen",2),ft([input,widget(new ColorWidget)],Qt.prototype,"warningAmber",2),ft([input,widget(new SliderWidget(.1,1,.05))],Qt.prototype,"dimOpacity",2),ft([input,widget(new SliderWidget(.2,1,.05)),hint("Prints while hands are raw: there if you look, quiet if you cook")],Qt.prototype,"rawPrintOpacity",2),ft([input],Qt.prototype,"camera",2),ft([input],Qt.prototype,"printMaterial",2),ft([input],Qt.prototype,"rawZone",2),ft([input],Qt.prototype,"rawZoneFrame",2),ft([input],Qt.prototype,"washZone",2),ft([input],Qt.prototype,"washRing",2),ft([input],Qt.prototype,"saladZone",2),ft([input],Qt.prototype,"saladRing",2),ft([input],Qt.prototype,"prints",2),ft([input],Qt.prototype,"dottedPath",2),ft([input],Qt.prototype,"edgeArrow",2),ft([input],Qt.prototype,"edgeArrowShape",2),ft([input],Qt.prototype,"edgeArrowLabel",2),ft([input],Qt.prototype,"rawHandMark",2),ft([input],Qt.prototype,"aimHighlight",2),ft([input],Qt.prototype,"wipeFx",2),Qt=ft([component],Qt);function Ra(i,t){for(let e=0;e<i.getChildrenCount();e++)if(i.getChild(e).name===t)return i.getChild(e);return print("RawprintOverlay: no '"+t+"' under "+i.name),i}c(Ra,"partOf");var KM=[requireAsset("../GeneratedSFX/PrintNote1.wav"),requireAsset("../GeneratedSFX/PrintNote2.wav"),requireAsset("../GeneratedSFX/PrintNote3.wav"),requireAsset("../GeneratedSFX/PrintNote4.wav"),requireAsset("../GeneratedSFX/PrintNote5.wav"),requireAsset("../GeneratedSFX/PrintNote6.wav"),requireAsset("../GeneratedSFX/PrintNote7.wav"),requireAsset("../GeneratedSFX/PrintNote8.wav")],cn=class extends BaseScriptComponent{constructor(){super(...arguments);this.sfxVolume=.5;this.emitters={};this.notes=[];this.notesPlayed=0;this.playCounts={SaladChime:0,OffViewPing:0,WashCompleteTone:0,WipeTick:0,KitchenClearChord:0};this.warned={}}onAwake(){let e={SaladChime:this.saladChime,OffViewPing:this.offViewPing,WashCompleteTone:this.washCompleteTone,WipeTick:this.wipeTick,KitchenClearChord:this.kitchenClearChord};for(let n of Bg){let s=n,r=e[s];r||print(`RawprintAudio: @input ${s.charAt(0).toLowerCase()}${s.slice(1)} is not wired (Assets/GeneratedSFX/${s}.wav) \u2014 ${s} stays silent; the other cues still play.`),this.emitters[s]=this.buildEmitter(pf(s),r)}this.notes=KM.map((n,s)=>this.buildEmitter(pf("PrintNote"+(s+1)),n))}buildEmitter(e,n){let s=global.scene.createSceneObject(e);s.setParent(this.getSceneObject());let r=s.createComponent("Component.AudioComponent");return r.playbackMode=Audio.PlaybackMode.LowLatency,n&&(r.audioTrack=n),r.volume=this.sfxVolume,this.makeSpatial(r),{audio:r,transform:s.getTransform()}}play(e,n){try{this.playCounts[e]=(this.playCounts[e]||0)+1;let s=this.emitters[e];if(!s){this.warnOnce(e,`RawprintAudio: no emitter for cue "${e}" (unknown cue, or play() before onAwake) \u2014 counted, not played.`);return}if(!s.audio.audioTrack){this.warnOnce(e,`RawprintAudio: ${e} requested but its track is not wired \u2014 counted, not played.`);return}this.sound(s,n)}catch(s){this.warnOnce("error:"+e,`RawprintAudio: play(${e}) failed: ${s}`)}}playNote(e,n){if(!(!(e>=0)||this.notes.length===0)){this.notesPlayed++;try{let s=this.notes[e%this.notes.length];s.audio.audioTrack&&this.sound(s,n)}catch(s){this.warnOnce("error:note",`RawprintAudio: playNote(${e}) failed: ${s}`)}}}getNoteCount(){return this.notesPlayed}sound(e,n){n&&e.transform.setWorldPosition(n),e.audio.isPlaying()&&e.audio.stop(!1),e.audio.play(1)}getPlayCount(e){return this.playCounts[e]||0}makeSpatial(e){try{e.spatialAudio.enabled=!0,e.spatialAudio.positionEffect.enabled=!0}catch(n){try{e.spatialAudio.enabled=!1}catch{}this.warnOnce("spatial",`RawprintAudio: spatial audio unavailable (${n}) \u2014 cues play non-spatially.`)}}warnOnce(e,n){this.warned[e]||(this.warned[e]=!0,print(n))}};c(cn,"RawprintAudio"),ft([input,widget(new SliderWidget(0,1,.05))],cn.prototype,"sfxVolume",2),ft([input,allowUndefined,hint("Assets/GeneratedSFX/SaladChime.wav")],cn.prototype,"saladChime",2),ft([input,allowUndefined,hint("Assets/GeneratedSFX/OffViewPing.wav")],cn.prototype,"offViewPing",2),ft([input,allowUndefined,hint("Assets/GeneratedSFX/WashCompleteTone.wav")],cn.prototype,"washCompleteTone",2),ft([input,allowUndefined,hint("Assets/GeneratedSFX/WipeTick.wav")],cn.prototype,"wipeTick",2),ft([input,allowUndefined,hint("Assets/GeneratedSFX/KitchenClearChord.wav")],cn.prototype,"kitchenClearChord",2),cn=ft([component],cn);var rs={kind:"tip",right:0,ahead:0,turn:0,width:1.65,length:2.3},JM={Worktop:[{kind:"finger",right:0,ahead:0,turn:0,width:1.7,length:7.6},{kind:"finger",right:-2.1,ahead:-.9,turn:8,width:1.65,length:6.8},{kind:"finger",right:2.2,ahead:-.3,turn:-3,width:1.6,length:7.1},{kind:"finger",right:4.3,ahead:-1.8,turn:-10,width:1.4,length:5.7},{kind:"thumb",right:-5.4,ahead:-7.9,turn:42,width:2.1,length:2.9},{kind:"palm",right:1,ahead:-9,turn:0,width:8.4,length:8.8}],Towel:[{...rs,width:1.7,length:2.4},{...rs,right:-2.5,ahead:-.7,turn:7},{...rs,right:2.4,ahead:-.6,turn:-6,width:1.6},{kind:"thumb",right:-5.2,ahead:-5.2,turn:40,width:2,length:2.8}]},$M={SaltShaker:[{kind:"thumb",around:-38,up:0,turn:-30,width:1.9,length:2.6},{kind:"tip",around:58,up:1.1,turn:-25,width:1.6,length:2.3},{kind:"tip",around:60,up:-.9,turn:-22,width:1.6,length:2.3}],PepperMill:[{kind:"thumb",around:-38,up:0,turn:-30,width:1.9,length:2.6},{kind:"tip",around:58,up:1.6,turn:-25,width:1.6,length:2.3},{kind:"tip",around:60,up:-.5,turn:-22,width:1.6,length:2.3},{kind:"tip",around:58,up:-2.6,turn:-18,width:1.5,length:2.2}],FridgeHandle:[{kind:"tip",around:8,up:3.2,turn:0,width:1.65,length:2.3},{kind:"tip",around:5,up:1.05,turn:0,width:1.7,length:2.4},{kind:"tip",around:6,up:-1.1,turn:0,width:1.6,length:2.3},{kind:"tip",around:10,up:-3.1,turn:0,width:1.35,length:1.9}]},jM={FaucetLever:1.8},Nc=Math.PI/180,d0=10,f0=.7;function p0(i,t,e,n,s){let r=$M[i.id];if(r&&i.surfaceParts){let o=iw(i.surfaceParts,r,t,s);if(o.length>0)return o}let a=JM[i.id];return a&&e.y>f0?sw(i,a,t,e,s):rw(i,t,e,n,s)}c(p0,"gripMarks");var QM=.8,tw=1.8,ew=2.2;function m0(i,t,e,n){let s=c(u=>(u.x-t.x)*e.x+(u.y-t.y)*e.y+(u.z-t.z)*e.z,"height"),r=c(u=>{let f=s(u);return{x:u.x-e.x*f,y:u.y-e.y*f,z:u.z-e.z*f}},"drop"),a=c((u,f,d,p,m)=>({point:u,normal:{x:e.x,y:e.y,z:e.z},along:f,kind:d,widthCm:p,lengthCm:m,axis:null,radiusCm:0,left:i.left}),"mark"),o=[],l=1/0;for(let u of i.fingers){let f=s(u.tip);if(Math.abs(f)>n)continue;l=Math.min(l,f);let d=r(u.tip),p=u.kind==="tip"&&s(u.mid)-f<=tw,m=r(p?u.mid:u.upper),y={x:d.x-m.x,y:d.y-m.y,z:d.z-m.z},g=Math.sqrt(Nr(y,y));if(!(g>.001))continue;let x=Pa(y);if(p){let M=g*1.45,E=M/2;o.push(a({x:d.x-x.x*E,y:d.y-x.y*E,z:d.z-x.z*E},x,"finger",1.65,M))}else{let M=QM,E=u.kind==="thumb";o.push(a({x:d.x-x.x*M,y:d.y-x.y*M,z:d.z-x.z*M},x,u.kind,E?2:rs.width,E?2.8:rs.length))}}let h=i.palm;if(h&&o.length>0&&s(h.centre)-l<=ew){let u=Nr(h.ahead,e),f={x:h.ahead.x-e.x*u,y:h.ahead.y-e.y*u,z:h.ahead.z-e.z*u};Nr(f,f)>1e-6&&o.push(a(r(h.centre),Pa(f),"palm",8.4,8.8))}return o}c(m0,"handMarks");function nw(i,t){let e=null,n=1/0;for(let s of i){if(s.kind!=="cylinder"||s.axis!==1)continue;let r=s.centre?s.centre.y:0,a=r-s.length/2,o=r+s.length/2,l=t<a?a-t:t>o?t-o:0;l<n&&(n=l,e={part:s,y:Math.min(o,Math.max(a,t))})}return e}c(nw,"partAtHeight");function iw(i,t,e,n){let s=n?Math.atan2(n.x,n.z):0,r=[];for(let a of t){let o=nw(i,e.y+a.up);if(!o)continue;let l=o.part.centre||{x:0,y:0,z:0},h=s+a.around*Nc,u={x:Math.sin(h),y:0,z:Math.cos(h)},f=a.around>=0?1:-1,d=a.turn*Nc;r.push({point:{x:l.x+u.x*o.part.radius,y:o.y,z:l.z+u.z*o.part.radius},normal:u,along:{x:f*u.z*Math.cos(d),y:Math.sin(d),z:-f*u.x*Math.cos(d)},kind:a.kind,widthCm:a.width,lengthCm:a.length,axis:{x:0,y:1,z:0},radiusCm:o.part.radius})}return r}c(iw,"wrapHand");function sw(i,t,e,n,s){let r=Bf(g0(e,s),d0),a={x:-r.z,y:0,z:r.x},o=[];for(let l of t){let h={x:e.x+a.x*l.right+r.x*l.ahead,y:e.y,z:e.z+a.z*l.right+r.z*l.ahead};o.length>0&&!lw(i,h,Math.min(l.width,l.length)/2)||o.push({point:h,normal:{x:n.x,y:n.y,z:n.z},along:Bf(r,l.turn),kind:l.kind,widthCm:l.width,lengthCm:l.length,axis:null,radiusCm:0})}return o}c(sw,"layHand");function rw(i,t,e,n,s){let r=aw(i,n,e),a=Bf(g0(t,s),d0),o;r?(o=Pa(cw(r.axis,e)),Nr(o,a)+.3*o.y<0&&(o={x:-o.x,y:-o.y,z:-o.z})):o=Math.abs(e.y)>f0?a:{x:0,y:1,z:0};let l=c(f=>({point:f,normal:{x:e.x,y:e.y,z:e.z},along:{x:o.x,y:o.y,z:o.z},kind:rs.kind,widthCm:rs.width,lengthCm:rs.length,axis:r?{x:r.axis.x,y:r.axis.y,z:r.axis.z}:null,radiusCm:r?r.part.radius:0}),"tip"),h=[l({x:t.x,y:t.y,z:t.z})],u=jM[i.id];if(u&&r){let f=r.part.centre||{x:0,y:0,z:0},d=r.axis,p=(t.x-f.x)*d.x+(t.y-f.y)*d.y+(t.z-f.z)*d.z,m=p>0?-u:u;Math.abs(p+m)<=r.part.length/2&&h.push(l({x:t.x+d.x*m,y:t.y+d.y*m,z:t.z+d.z*m}))}return h}c(rw,"fingertips");function aw(i,t,e){let n=i.collider,s=t&&i.surfaceParts?i.surfaceParts[t.part]:n.kind==="cylinder"?{kind:"cylinder",axis:n.axis,radius:n.radius,length:n.length,centre:n.centre}:null;if(!s||s.kind!=="cylinder")return null;let r=ow(s.axis);return Math.abs(Nr(r,e))<.1?{part:s,axis:r}:null}c(aw,"cylinderAt");function ow(i){return typeof i=="number"?{x:i===0?1:0,y:i===1?1:0,z:i===2?1:0}:Pa(i)}c(ow,"axisOf");function g0(i,t){let e=t?{x:i.x-t.x,y:0,z:i.z-t.z}:{x:0,y:0,z:-1},n=Math.sqrt(e.x*e.x+e.z*e.z);return n>1e-6?Pa({x:e.x/n/2,y:0,z:e.z/n-.5}):{x:0,y:0,z:-1}}c(g0,"aheadOf");function Bf(i,t){let e=Math.cos(t*Nc),n=Math.sin(t*Nc);return{x:i.x*e+i.z*n,y:i.y,z:-i.x*n+i.z*e}}c(Bf,"turned");function lw(i,t,e){let n=i.collider;if(n.kind!=="box")return!0;let s=n.centre||{x:0,y:0,z:0};if(Math.abs(t.x-s.x)>n.size.x/2-e||Math.abs(t.z-s.z)>n.size.z/2-e)return!1;for(let r of i.holes||[])if(Math.abs(t.x-r.x)<r.width/2+e&&Math.abs(t.z-r.z)<r.depth/2+e)return!1;return!0}c(lw,"onTop");function Nr(i,t){return i.x*t.x+i.y*t.y+i.z*t.z}c(Nr,"dot");function cw(i,t){return{x:i.y*t.z-i.z*t.y,y:i.z*t.x-i.x*t.z,z:i.x*t.y-i.y*t.x}}c(cw,"cross");function Pa(i){let t=Math.sqrt(Nr(i,i));return{x:i.x/t,y:i.y/t,z:i.z/t}}c(Pa,"unit");var Ia="Target";function wt(i,t,e){return{x:i,y:t,z:e}}c(wt,"v");function x0(i){return i.map(([t,e,n],s)=>({kind:"cylinder",axis:1,radius:t,length:n-e,centre:wt(0,(e+n)/2,0),openLow:!0,openHigh:s<i.length-1}))}c(x0,"stack");function v0(i,t){let e=[];for(let n=0;n+1<i.length;n++){let s=i[n],r=i[n+1],a=wt(r.x-s.x,r.y-s.y,r.z-s.z),o=Math.sqrt(a.x*a.x+a.y*a.y+a.z*a.z);e.push({kind:"cylinder",axis:wt(a.x/o,a.y/o,a.z/o),radius:t[n],length:o,centre:wt((s.x+r.x)/2,(s.y+r.y)/2,(s.z+r.z)/2),openLow:!0,openHigh:n+2<i.length})}return e}c(v0,"tube");var La={rootName:"PreviewKitchen (stand-in)",touchables:[{name:"CuttingBoardTarget",id:"CuttingBoard",position:wt(0,-70,-50),yawDeg:0,collider:{kind:"box",size:wt(40,5.6,28),centre:wt(0,2.8,0)},surfaceParts:[{kind:"box",size:wt(40,2.5,28),centre:wt(0,1.25,0)},{kind:"cylinder",axis:1,radius:5.4,length:2.6,centre:wt(-10,3.8,-4),openLow:!0},{kind:"cylinder",axis:1,radius:5.5,length:2.8,centre:wt(4,3.9,4.4),openLow:!0},{kind:"cylinder",axis:1,radius:4.8,length:2.4,centre:wt(12.8,3.7,-6.2),openLow:!0}]},{name:"FaucetTarget",id:"Faucet",position:wt(73,-70,-77.5),yawDeg:0,collider:{kind:"box",size:wt(5.5,38.2,23.6),centre:wt(0,19.1,8.95)},surfaceParts:[{kind:"cylinder",axis:1,radius:2.7,length:.7,centre:wt(0,.35,0),openLow:!0},{kind:"cylinder",axis:1,radius:2.05,length:10.1,centre:wt(0,5.75,0),openLow:!0},...v0([wt(0,10.8,0),wt(0,27,.13),wt(0,30.5,.93),wt(0,33.15,2.42),wt(0,35.25,4.68),wt(0,36.55,7.41),wt(0,36.8,9.94),wt(0,36.1,12.64),wt(0,34.5,15.18),wt(0,32.2,17.12),wt(0,29.3,18.33),wt(0,24.55,19.09),wt(0,23,19.2)],[1.25,1.25,1.25,1.25,1.25,1.25,1.25,1.25,1.25,1.25,1.25,1.25]),{kind:"cylinder",axis:1,radius:1.5,length:3.2,centre:wt(0,21.4,19.2),openHigh:!0}]},{name:"FaucetLeverTarget",id:"FaucetLever",position:wt(73,-70,-77.5),yawDeg:0,collider:{kind:"box",size:wt(9.4,7.4,4.2),centre:wt(6.4,8.95,.3)},surfaceParts:[{kind:"cylinder",axis:0,radius:1.65,length:3.3,centre:wt(3.45,7,0),openLow:!0},...v0([wt(5.1,7.25,.15),wt(7.3,8.64,.81),wt(10.5,11.8,1.6)],[.68,.58])]},{name:"SaladBowlTarget",id:"SaladBowl",position:wt(-52,-70,-53),yawDeg:0,collider:{kind:"cylinder",axis:1,radius:14,length:8.8,centre:wt(0,4.4,0)}},{name:"SaltShakerTarget",id:"SaltShaker",position:wt(31.2,-70,-60),yawDeg:0,collider:{kind:"cylinder",axis:1,radius:2.6,length:10,centre:wt(0,5,0)},surfaceParts:x0([[2.45,0,5.4],[2.2,5.4,8.6],[1.6,8.6,9.6]])},{name:"PepperMillTarget",id:"PepperMill",position:wt(38.5,-70,-77.5),yawDeg:0,collider:{kind:"cylinder",axis:1,radius:3,length:20.2,centre:wt(0,10.1,0)},surfaceParts:x0([[2.9,0,2.4],[2.45,2.4,4.4],[2,4.4,6.6],[1.82,6.6,9.8],[2.15,9.8,11.4],[2.42,11.4,13.1],[2.22,13.1,13.8],[2.4,13.8,14.9],[2.05,14.9,16.2],[2.25,16.2,18],[1.6,18,18.9],[.65,18.9,20.1]])},{name:"PhoneTarget",id:"Phone",position:wt(33.5,-70,-32.5),yawDeg:-7,collider:{kind:"box",size:wt(7.15,.85,15),centre:wt(0,.425,0)}},{name:"TowelTarget",id:"Towel",position:wt(112.5,-70,-50),yawDeg:4,collider:{kind:"box",size:wt(15.5,2.75,25),centre:wt(0,1.375,0)}},{name:"FridgeHandleTarget",id:"FridgeHandle",position:wt(133,-57,-16),yawDeg:0,collider:{kind:"box",size:wt(3.2,50,6.4),centre:wt(0,0,-1.8)},surfaceParts:[{kind:"cylinder",axis:1,radius:1.05,length:50},{kind:"cylinder",axis:2,radius:.75,length:4.2,centre:wt(0,-21,-2.1),openLow:!0,openHigh:!0},{kind:"cylinder",axis:2,radius:.75,length:4.2,centre:wt(0,21,-2.1),openLow:!0,openHigh:!0}]},{name:"WorktopTarget",id:"Worktop",position:wt(0,-70,-53),yawDeg:0,collider:{kind:"box",size:wt(250,3,68),centre:wt(0,-1.5,0)},holes:[{x:73,z:4,width:52,depth:40}]}],anchors:{rawZone:{name:"RawZoneAnchor",position:wt(0,-67.5,-50),yawDeg:0},washSpot:{name:"WashSpotAnchor",position:wt(73,-70,-49),yawDeg:0},bowl:{name:"SaladAnchor",position:wt(-52,-61.2,-53),yawDeg:0}}};function y0(i,t){if(!i)return!1;for(let e of i)if(Math.abs(t.x-e.x)<e.width/2&&Math.abs(t.z-e.z)<e.depth/2)return!0;return!1}c(y0,"inHole");function Hf(i){return i.length>Ia.length&&i.endsWith(Ia)?i.substring(0,i.length-Ia.length):i}c(Hf,"idFromTargetName");function _0(i){let t=[];if(!i||!Array.isArray(i.touchables))return["layout has no touchables list"];i.rootName||t.push("rootName is empty");let e=new Set,n=new Set;i.touchables.forEach((r,a)=>{let o=r&&r.name?r.name:"touchables["+a+"]";if(!r||!r.name)return void t.push(o+": no name");e.has(r.name)&&t.push(o+": duplicate name"),e.add(r.name),(!r.name.endsWith(Ia)||r.name.length<=Ia.length)&&t.push(o+": name must be <id>Target"),r.id!==Hf(r.name)&&t.push(o+": id '"+r.id+"' is not the name without 'Target'"),n.has(r.id)&&t.push(o+": duplicate id '"+r.id+"'"),n.add(r.id),Dc(r.position)||t.push(o+": position is not finite"),isFinite(r.yawDeg)||t.push(o+": yawDeg is not finite");let l=hw(r.collider);if(!l)return void t.push(o+": collider needs positive finite sizes (box size, or cylinder axis 0/1/2, radius, length)");(r.surfaceParts||[]).forEach((h,u)=>{let f=uw(h);f?dw(f,l)||t.push(o+": surfaceParts["+u+"] reaches outside the collider"):t.push(o+": surfaceParts["+u+"] needs positive finite sizes and a valid axis")}),(r.holes||[]).forEach((h,u)=>{(!h||![h.x,h.z,h.width,h.depth].every(f=>isFinite(f))||!(h.width>0&&h.depth>0))&&t.push(o+": holes["+u+"] needs a finite centre and positive sizes")})});let s=["rawZone","washSpot","bowl"];for(let r of s){let a=i.anchors?i.anchors[r]:void 0;if(!a||!a.name){t.push("anchor "+r+" is missing");continue}e.has(a.name)&&t.push("anchor "+r+": name '"+a.name+"' is used twice"),e.add(a.name),(!Dc(a.position)||!isFinite(a.yawDeg))&&t.push("anchor "+r+": position / yawDeg not finite")}return t}c(_0,"validateKitchenLayout");function hw(i){return i?i.kind==="box"?S0(i.size,i.centre):i.kind!=="cylinder"||i.axis!==0&&i.axis!==1&&i.axis!==2?null:Vf(i.axis,i.radius,i.length,i.centre):null}c(hw,"colliderBounds");function uw(i){return i?i.kind==="box"?S0(i.size,i.centre):i.kind!=="cylinder"?null:typeof i.axis=="number"?i.axis===0||i.axis===1||i.axis===2?Vf(i.axis,i.radius,i.length,i.centre):null:Vf(i.axis,i.radius,i.length,i.centre):null}c(uw,"partBounds");function S0(i,t){return!i||!Dc(i)||!(i.x>0&&i.y>0&&i.z>0)?null:b0(t,[i.x/2,i.y/2,i.z/2])}c(S0,"boxBounds");function Vf(i,t,e,n){if(!(isFinite(t)&&t>0&&isFinite(e)&&e>0))return null;let s=[0,0,0];if(typeof i=="number")s[i]=1;else{let r=Dc(i)?Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z):0;if(!(r>1e-6))return null;s=[i.x/r,i.y/r,i.z/r]}return b0(n,s.map(r=>e/2*Math.abs(r)+t*Math.sqrt(Math.max(0,1-r*r))))}c(Vf,"cylBounds");function b0(i,t){let e=i?[i.x,i.y,i.z]:[0,0,0];return e.every(n=>isFinite(n))?{min:e.map((n,s)=>n-t[s]),max:e.map((n,s)=>n+t[s])}:null}c(b0,"around");function dw(i,t){for(let n=0;n<3;n++)if(i.min[n]<t.min[n]-.001||i.max[n]>t.max[n]+.001)return!1;return!0}c(dw,"inside");function Dc(i){return!!i&&isFinite(i.x)&&isFinite(i.y)&&isFinite(i.z)}c(Dc,"finiteVec");function Hs(i){return!!i&&isFinite(i.x)&&isFinite(i.y)&&isFinite(i.z)&&i.x*i.x+i.y*i.y+i.z*i.z>=1e-6}c(Hs,"usableNormal");function Wf(i,t){let e=i&&$n(i)&&$n(t)?Vs(i,t):null;return e&&Hs(e)?Oc(e):{x:0,y:1,z:0}}c(Wf,"normalTowardEye");function Da(i){return i?i.kind==="box"?!!i.size&&$n(i.size)&&i.size.x>0&&i.size.y>0&&i.size.z>0:i.kind==="cylinder"&&(i.axis===0||i.axis===1||i.axis===2)&&isFinite(i.radius)&&i.radius>0&&isFinite(i.length)&&i.length>=0:!1}c(Da,"shapeIsValid");function A0(i,t,e){return!Da(i)||!$n(e)?null:(t&&$n(t)&&Hs(Vs(e,t))?E0(i,t,Vs(e,t)):null)||fw(i,e)}c(A0,"touchSurface");function E0(i,t,e){if(!Da(i)||!$n(t)||!$n(e))return null;let n=as(t),s=as(e);return i.kind==="box"?vw(Fc(i.size),n,s):_w(i.axis,i.radius,i.length/2,n,s)}c(E0,"rayEntry");function fw(i,t){return!Da(i)||!$n(t)?null:i.kind==="box"?yw(Fc(i.size),as(t)):Sw(i.axis,i.radius,i.length/2,as(t))}c(fw,"closestOnSurface");function C0(i,t,e){if(!i||!$n(e))return null;let n=i.map(o=>o?pw(o):null),s={best:null,d:1/0},r=t&&$n(t)&&Hs(Vs(e,t))?t:null;if(r){let o=Vs(e,r);for(let l=0;l<n.length;l++){let h=n[l],u=h?E0(h.shape,Na(h,r,!0),Na(h,o,!1)):null;h&&u&&!mw(h,u.normal)&&M0(s,h,l,u,r)}if(s.best)return s.best}let a=[[null,!0],[null,!1]];r&&a.unshift([r,!0]);for(let o=0;o<a.length&&!s.best;o++){let[l,h]=a[o];for(let u=0;u<n.length;u++){let f=n[u],d=c(m=>!h||!!f&&!gw(n,u,Gf(f,On(m),!0)),"ok"),p=f?xw(f,l?as(Na(f,l,!0)):null,as(Na(f,e,!0)),d):null;f&&p&&M0(s,f,u,p,e)}}return s.best}c(C0,"touchParts");function pw(i){let t=i.centre?{x:i.centre.x,y:i.centre.y,z:i.centre.z}:{x:0,y:0,z:0};if(!$n(t))return null;if(i.kind==="box"){if(!i.size)return null;let r={kind:"box",size:{x:i.size.x,y:i.size.y,z:i.size.z}};return Da(r)?{shape:r,c:t,rows:null,openLow:!1,openHigh:!1}:null}let e=1,n=null;if(typeof i.axis=="number")e=i.axis;else{if(!Hs(i.axis))return null;let r=Oc(i.axis),a=Oc(T0(Math.abs(r.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0},r));n=[a,r,T0(a,r)]}let s={kind:"cylinder",axis:e,radius:i.radius,length:i.length};return Da(s)?{shape:s,c:t,rows:n,openLow:!!i.openLow,openHigh:!!i.openHigh}:null}c(pw,"frameOf");function Na(i,t,e){let n=e?Vs(t,i.c):{x:t.x,y:t.y,z:t.z},s=i.rows;return s?{x:Bs(n,s[0]),y:Bs(n,s[1]),z:Bs(n,s[2])}:n}c(Na,"toFrame");function Gf(i,t,e){let n=i.rows,s=n?{x:t.x*n[0].x+t.y*n[1].x+t.z*n[2].x,y:t.x*n[0].y+t.y*n[1].y+t.z*n[2].y,z:t.x*n[0].z+t.y*n[1].z+t.z*n[2].z}:{x:t.x,y:t.y,z:t.z};return e?{x:s.x+i.c.x,y:s.y+i.c.y,z:s.z+i.c.z}:s}c(Gf,"fromFrame");function M0(i,t,e,n,s){let r=Gf(t,n.point,!0),a=P0(r,s);a<i.d&&(i.d=a,i.best={point:r,normal:Oc(Gf(t,n.normal,!1)),via:n.via,part:e})}c(M0,"keepPart");function mw(i,t){if(i.shape.kind!=="cylinder")return!1;let e=as(t)[i.shape.axis];return e>.5?i.openHigh:e<-.5?i.openLow:!1}c(mw,"openEnd");function gw(i,t,e){for(let n=0;n<i.length;n++){let s=i[n];if(!s||n===t)continue;let r=as(Na(s,e,!0)),a=s.shape;if(a.kind==="box"){let o=Fc(a.size);if(Math.abs(r[0])<o[0]-1e-4&&Math.abs(r[1])<o[1]-1e-4&&Math.abs(r[2])<o[2]-1e-4)return!0}else if(Math.hypot(r[(a.axis+1)%3],r[(a.axis+2)%3])<a.radius-1e-4&&Math.abs(r[a.axis])<=a.length/2+1e-4)return!0}return!1}c(gw,"covered");function xw(i,t,e,n){let s=i.shape,r={best:null,d:1/0,ok:n};if(s.kind==="box"){let b=Fc(s.size);for(let v=0;v<6;v++){let w=v%3,D=[Sn(e[0],-b[0],b[0]),Sn(e[1],-b[1],b[1]),Sn(e[2],-b[2],b[2])];D[w]=(v<3?-1:1)*b[w],w0(r,D,Dr(w,v<3?-1:1),t,e)}return r.best}let a=s.axis,o=(a+1)%3,l=(a+2)%3,h=s.radius,u=s.length/2,f=c((b,v)=>{let w=[0,0,0];return w[a]=v,w[o]=Math.cos(b)*h,w[l]=Math.sin(b)*h,R0(r,w,qf(a,Math.cos(b),Math.sin(b)),e)},"side"),d=t?Math.atan2(t[l],t[o]):0,p=Math.hypot(e[o],e[l])>1e-9?Math.atan2(e[l],e[o]):d,m=t?Math.hypot(t[o],t[l]):0,y=.7,g=h*(1-y*y),x=(m-h)*Math.sqrt(1-y*y)/y,M=c(b=>{if(!t)return f(p,b);let v=t[a]-b,w=(g+y*Math.sqrt(Math.max(0,m*m+v*v-h*g)))/m;return m>h&&w<=1?f(d+Sn(bw(p-d),-Math.acos(w),Math.acos(w)),b):m>h&&Math.abs(t[a])<=u+x?f(d,Sn(b,t[a]-x,t[a]+x)):!0},"sideAt"),E=Sn(e[a],-u,u),A=E>0?-1:1,C=Math.max(.001,Math.min(.1,u/4));for(let b=E;Math.abs(b)<=u+1e-9&&!M(Sn(b,-u,u));b+=A*C);for(let b=-1;b<=1;b+=2){if(b<0?i.openLow:i.openHigh)continue;let v=[e[0],e[1],e[2]];Xf(v,o,l,h),v[a]=b*u,w0(r,v,Dr(a,b),t,e)}return r.best}c(xw,"partClosest");function w0(i,t,e,n,s){let r=n?{x:n[0]-t[0],y:n[1]-t[1],z:n[2]-t[2]}:null,a=r?Math.sqrt(Bs(r,r)):0;(!r||a>1e-9&&Bs(e,r)/a>=.7-1e-9)&&R0(i,t,e,s)}c(w0,"offerFacing");function R0(i,t,e,n){if(i.ok&&!i.ok(t))return!1;let s=P0(On(t),On(n));return s<i.d&&(i.d=s,i.best={point:On(t),normal:e,via:"closest"}),!0}c(R0,"offer");function vw(i,t,e){let n=-1/0,s=1/0,r=-1,a=1;for(let l=0;l<3;l++){if(Math.abs(e[l])<1e-9){if(t[l]<-i[l]||t[l]>i[l])return null;continue}let h=(-i[l]-t[l])/e[l],u=(i[l]-t[l])/e[l];Math.min(h,u)>n&&(n=Math.min(h,u),r=l,a=e[l]>0?-1:1),s=Math.min(s,Math.max(h,u))}if(r<0||!(n>=0)||n>s)return null;let o=[t[0]+e[0]*n,t[1]+e[1]*n,t[2]+e[2]*n];for(let l=0;l<3;l++)o[l]=Sn(o[l],-i[l],i[l]);return o[r]=a*i[r],{point:On(o),normal:Dr(r,a),via:"ray"}}c(vw,"rayBox");function yw(i,t){let e=[Sn(t[0],-i[0],i[0]),Sn(t[1],-i[1],i[1]),Sn(t[2],-i[2],i[2])],n=-1,s=0;for(let o=0;o<3;o++){let l=Math.abs(t[o])-i[o];l>s&&(s=l,n=o)}let r=n;if(r<0){let o=[1,2,0];r=1;for(let l=1;l<3;l++)i[o[l]]-Math.abs(t[o[l]])<i[r]-Math.abs(t[r])&&(r=o[l])}let a=n>=0?t[r]>0?1:-1:t[r]>=0?1:-1;return e[r]=a*i[r],{point:On(e),normal:Dr(r,a),via:"closest"}}c(yw,"closestBox");function _w(i,t,e,n,s){let r=(i+1)%3,a=(i+2)%3,o=-1/0,l=1/0,h=!1,u=1,f=s[r]*s[r]+s[a]*s[a],d=n[r]*n[r]+n[a]*n[a]-t*t;if(f<1e-9*1e-9){if(d>0)return null}else{let m=2*(n[r]*s[r]+n[a]*s[a]),y=m*m-4*f*d;if(y<0)return null;let g=Math.sqrt(y);o=(-m-g)/(2*f),l=(-m+g)/(2*f),h=!0}if(Math.abs(s[i])<1e-9){if(n[i]<-e||n[i]>e)return null}else{let m=(-e-n[i])/s[i],y=(e-n[i])/s[i];Math.min(m,y)>o&&(o=Math.min(m,y),h=!1,u=s[i]>0?-1:1),l=Math.min(l,Math.max(m,y))}if(!(o>=0)||!isFinite(o)||o>l)return null;let p=[n[0]+s[0]*o,n[1]+s[1]*o,n[2]+s[2]*o];if(h){let m=Math.sqrt(p[r]*p[r]+p[a]*p[a]),y=m>0?p[r]/m:1,g=m>0?p[a]/m:0;return p[r]=y*t,p[a]=g*t,p[i]=Sn(p[i],-e,e),{point:On(p),normal:qf(i,y,g),via:"ray"}}return Xf(p,r,a,t),p[i]=u*e,{point:On(p),normal:Dr(i,u),via:"ray"}}c(_w,"rayCylinder");function Sw(i,t,e,n){let s=(i+1)%3,r=(i+2)%3,a=Math.sqrt(n[s]*n[s]+n[r]*n[r]),o=a>1e-9?n[s]/a:1,l=a>1e-9?n[r]/a:0,h=n[i]>=0?1:-1,u=a-t,f=Math.abs(n[i])-e,d=[n[0],n[1],n[2]],p;return u>0||f>0?(p=u>=f,d[i]=Sn(n[i],-e,e),u>0&&(d[s]=o*t,d[r]=l*t)):p=t-a<=e-Math.abs(n[i]),p?(d[s]=o*t,d[r]=l*t,{point:On(d),normal:qf(i,o,l),via:"closest"}):(Xf(d,s,r,t),d[i]=h*e,{point:On(d),normal:Dr(i,h),via:"closest"})}c(Sw,"closestCylinder");function Xf(i,t,e,n){let s=Math.sqrt(i[t]*i[t]+i[e]*i[e]);s>n&&(i[t]=i[t]/s*n,i[e]=i[e]/s*n)}c(Xf,"clampRadial");function $n(i){return isFinite(i.x)&&isFinite(i.y)&&isFinite(i.z)}c($n,"finite");function Vs(i,t){return{x:i.x-t.x,y:i.y-t.y,z:i.z-t.z}}c(Vs,"sub");function Bs(i,t){return i.x*t.x+i.y*t.y+i.z*t.z}c(Bs,"dot");function P0(i,t){let e=Vs(i,t);return Bs(e,e)}c(P0,"dist2");function T0(i,t){return{x:i.y*t.z-i.z*t.y,y:i.z*t.x-i.x*t.z,z:i.x*t.y-i.y*t.x}}c(T0,"cross");function Oc(i){let t=Math.sqrt(Bs(i,i));return{x:i.x/t,y:i.y/t,z:i.z/t}}c(Oc,"unit");function as(i){return[i.x,i.y,i.z]}c(as,"arr");function On(i){return{x:i[0],y:i[1],z:i[2]}}c(On,"vec");function Fc(i){return[i.x/2,i.y/2,i.z/2]}c(Fc,"half");function Sn(i,t,e){return i<t?t:i>e?e:i}c(Sn,"clamp");function bw(i){return i-2*Math.PI*Math.round(i/(2*Math.PI))}c(bw,"wrapAngle");function Dr(i,t){let e=[0,0,0];return e[i]=t<0?-1:1,On(e)}c(Dr,"axisNormal");function qf(i,t,e){let n=[0,0,0];return n[(i+1)%3]=t,n[(i+2)%3]=e,On(n)}c(qf,"radialNormal");var I0="RawprintKitchenLayout",Mw=Math.PI/180,ww=1e-4,Uc=["rawZone","washSpot","bowl"];function D0(i,t,e,n=La){let s=_0(n);Ew(n,s),i.name!==n.rootName&&s.push("the touch source sits on '"+i.name+"', not on '"+n.rootName+"'");let r=t.filter(d=>!!d&&!isNull(d)),a=new Set;for(let d of n.touchables)a.add(d.name);for(let d of Uc)a.add(n.anchors[d].name);let o=new Map;O0(i,a,o);let l=[],h=0;for(let d of n.touchables){let p=L0(o,d.name,r.filter(m=>m.name===d.name)[0]||null,n.rootName,s);p&&(N0(p,d.position,d.yawDeg,d.collider.centre),Tw(p,d.collider,d.name,s)&&h++,l.push({so:p,id:d.id,parts:d.surfaceParts?Aw(d.surfaceParts,d.collider.centre):null,touchable:d}))}for(let d of r)l.some(p=>p.so===d)||n.touchables.some(p=>p.name===d.name)||(s.push(d.name+" is wired in targets but not in the layout: listened to, not placed"),l.push({so:d,id:Hf(d.name),parts:null,touchable:null}));let u={rawZone:null,washSpot:null,bowl:null},f=0;for(let d of Uc){let p=n.anchors[d],m=e[d]&&!isNull(e[d])?e[d]:null,y=L0(o,p.name,m,n.rootName,s);y&&(N0(y,p.position,p.yawDeg,void 0),u[d]=y,f++)}print(I0+": "+h+"/"+n.touchables.length+" touchables and "+f+"/"+Uc.length+" anchors placed and sized from the table"+(s.length>0?" ("+s.length+" problems follow).":"."));for(let d of s)print(I0+": "+d);return{targets:l,anchors:u}}c(D0,"placeKitchen");function kc(i){let t=i.shape;if(!t||isNull(t))return null;let e=String(t.getTypeName());if(e.indexOf("BoxShape")>=0){let n=t.size;return n?{kind:"box",size:{x:n.x,y:n.y,z:n.z}}:null}if(e.indexOf("CylinderShape")>=0){let n=t;return{kind:"cylinder",axis:Cw(n.axis),radius:n.radius,length:n.length}}return null}c(kc,"colliderShapeOf");function O0(i,t,e){let n=i.getChildrenCount();for(let s=0;s<n;s++){let r=i.getChild(s);if(t.has(r.name)){let a=e.get(r.name)||[];a.push(r),e.set(r.name,a)}O0(r,t,e)}}c(O0,"collect");function L0(i,t,e,n,s){let r=i.get(t)||[];if(r.length===1)return r[0];let a=r.length===0?"not found":"found "+r.length+" times";return s.push(t+" "+a+" under '"+n+"'; "+(e?"using the wired @input object":"skipped")),e}c(L0,"pick");function N0(i,t,e,n){let s=quat.angleAxis(e*Mw,vec3.up()),r=n?s.multiplyVec3(new vec3(n.x,n.y,n.z)):new vec3(0,0,0),a=i.getTransform();a.setWorldPosition(new vec3(t.x+r.x,t.y+r.y,t.z+r.z)),a.setWorldRotation(s)}c(N0,"place");function Tw(i,t,e,n){let s=i.getComponents("Physics.ColliderComponent");if(s.length===0)return n.push(e+" has no collider; not sized"),!1;s.length>1&&n.push(e+" has "+s.length+" colliders; only the first is sized");let r=s[0];if(t.kind==="box"){let l=Shape.createBoxShape();l.size=new vec3(t.size.x,t.size.y,t.size.z),r.shape=l}else{let l=Shape.createCylinderShape();l.axis=t.axis===0?Axis.X:t.axis===2?Axis.Z:Axis.Y,l.radius=t.radius,l.length=t.length,r.shape=l}r.fitVisual=!1,r.intangible=!1;let a=kc(r),o=!!a&&a.kind===t.kind&&(a.kind==="box"&&t.kind==="box"?Oa(a.size.x,t.size.x)&&Oa(a.size.y,t.size.y)&&Oa(a.size.z,t.size.z):a.kind==="cylinder"&&t.kind==="cylinder"&&a.axis===t.axis&&Oa(a.radius,t.radius)&&Oa(a.length,t.length));return o||n.push(e+": its collider does not read back as the table's "+t.kind),o}c(Tw,"sizeCollider");function Aw(i,t){return!t||t.x===0&&t.y===0&&t.z===0?i:i.map(e=>{let n=e.centre||{x:0,y:0,z:0},s={x:n.x-t.x,y:n.y-t.y,z:n.z-t.z};return e.kind==="box"?{kind:"box",size:e.size,centre:s}:{kind:"cylinder",axis:e.axis,radius:e.radius,length:e.length,centre:s,openLow:e.openLow,openHigh:e.openHigh}})}c(Aw,"inObjectFrame");function Ew(i,t){let e=i.touchables.map(s=>s.id).sort().join(", "),n=Ug.slice().sort().join(", ");e!==n&&t.push("touch ids ["+e+"] differ from STAND_IN_TARGET_IDS ["+n+"]");for(let s of Uc)i.anchors[s].name!==df[s]&&t.push("anchor "+s+" '"+i.anchors[s].name+"' differs from ANCHOR_NAMES ("+df[s]+")")}c(Ew,"checkContracts");function Oa(i,t){return Math.abs(i-t)<=ww*Math.max(1,Math.abs(t))}c(Oa,"near");function Cw(i){if(typeof Axis<"u")return i===Axis.X?0:i===Axis.Z?2:1;let t=Number(i);return t===0?0:t===2?2:1}c(Cw,"axisIndex");var F0=.22,U0=.16,Rw=210,Pw=Math.PI/180,Zf=class Zf{constructor(t){this.on=!1;this.since=-1/0;this.stream=k0(t,Aa.stream,Aa.spoutCm),this.ripple=k0(t,Aa.ripple,Aa.floorCm),this.show(!1)}run(t,e){t!==this.on&&(this.on=t,this.since=e);let n=e-this.since,s=t||n<U0;if(this.show(s),!s)return;let r=t?Math.min(1,n/F0):1,a=t?1:1-n/U0;if(this.stream){let o=this.stream.getTransform(),l=1+.05*Math.sin(e*23)+.03*Math.sin(e*41);o.setLocalScale(new vec3(a*l,r*r,a*l)),o.setLocalRotation(quat.angleAxis(e*Rw*Pw,vec3.up()))}if(this.ripple){let l=(t?Math.min(1,Math.max(0,n-F0*.8)/.3):a)*(1+.07*Math.sin(e*17)+.04*Math.sin(e*29));this.ripple.getTransform().setLocalScale(new vec3(Math.max(.01,l),1,Math.max(.01,l))),this.ripple.getTransform().setLocalRotation(quat.angleAxis(e*.9,vec3.up()))}}show(t){this.stream&&this.stream.enabled!==t&&(this.stream.enabled=t),this.ripple&&this.ripple.enabled!==t&&(this.ripple.enabled=t)}};c(Zf,"RawprintTapWater");var zc=Zf;function k0(i,t,e){let n=z0(i,t);if(!n)return null;let s=global.scene.createSceneObject(t+"Pivot");return s.setParent(i),s.getTransform().setWorldPosition(new vec3(e[0],e[1],e[2])),s.getTransform().setWorldRotation(quat.quatIdentity()),n.setParentPreserveWorldTransform(s),s}c(k0,"pivoted");function z0(i,t){for(let e=0;e<i.getChildrenCount();e++){let n=i.getChild(e),s=n.name===t?n:z0(n,t);if(s)return s}return null}c(z0,"find");var an="RawprintPreviewTouchSource",Iw="Worktop",Lw=1.5;function Li(i){return new vec3(i.x,i.y,i.z)}c(Li,"copyVec");function Fa(){return new vec3(0,1,0)}c(Fa,"upVec");function Gs(i){return new vec3(i.x,i.y,i.z)}c(Gs,"fromPlain");function Ua(){return{point:null,normal:null,targetId:null}}c(Ua,"emptyAim");var bn=class extends BaseScriptComponent{constructor(){super(...arguments);this.aimPlaneY=-70;this.route="preview";this.sourceActive=!0;this.listener=null;this.targetOf=new Map;this.colliderOf=new Map;this.anchorBySlot={rawZone:null,washSpot:null,bowl:null};this.touches=new Map;this.hoverStack=[];this.unsubscribers=[];this.water=null;this.aimTime=-1;this.aimCache=Ua();this.aimWarned=!1;this.eyeProvider=null;this.eyeWarned=!1}onAwake(){let e=this.targets;if(!e||e.length===0)print(an+": @input targets is empty; the layout table finds them by name.");else for(let n=0;n<e.length;n++)(!e[n]||isNull(e[n]))&&print(an+": @input targets["+n+"] is not wired; skipped.");(!this.rawZoneAnchor||isNull(this.rawZoneAnchor))&&print(an+": @input rawZoneAnchor is not wired; CuttingBoard touches carry anchor null."),(!this.washSpotAnchor||isNull(this.washSpotAnchor))&&print(an+": @input washSpotAnchor is not wired; Faucet touches carry anchor null."),(!this.saladAnchor||isNull(this.saladAnchor))&&print(an+": @input saladAnchor is not wired; SaladBowl touches carry anchor null."),this.createEvent("OnStartEvent").bind(()=>this.wireTargets()),this.createEvent("OnDestroyEvent").bind(()=>this.releaseAll())}setActive(e){this.sourceActive=e,e||(this.touches.clear(),this.hoverStack.length=0),this.aimTime=-1}setTouchListener(e){this.listener=e}getAim(){let e=getTime();return e!==this.aimTime&&(this.aimTime=e,this.aimCache=this.computeAim()),this.aimCache}getHandPoints(){let e=this.getAim().point;return e?[Li(e)]:[]}getTipPoints(){return this.getHandPoints()}setWashing(e){this.water&&this.water.run(e,Fs())}wireTargets(){let e={rawZone:this.rawZoneAnchor||null,washSpot:this.washSpotAnchor||null,bowl:this.saladAnchor||null},n=global.deviceInfoSystem.isEditor(),s=n?D0(this.getSceneObject(),this.targets||[],e):null;n&&(this.water=new zc(this.getSceneObject())),this.anchorBySlot=s?s.anchors:e;let r=s?s.targets:(this.targets||[]).map(u=>({so:u,id:u&&!isNull(u)?kg(u.name):"",parts:null,touchable:null})),a=0,o=0,l=[];for(let u=0;u<r.length;u++){let f=r[u].so;if(!f||isNull(f))continue;let d=this.findInteractable(f);if(!d){print(an+": "+f.name+" has no Interactable; skipped.");continue}if(this.targetOf.has(d)){print(an+": "+f.name+" repeats a listed Interactable; skipped.");continue}this.targetOf.set(d,r[u]),r[u].id===Iw&&(d.targetingMode=Ls.Indirect);let p=r[u].parts;p&&p.length>0&&(o+=p.length,l.push(r[u].id));let m=f.getComponent("Physics.ColliderComponent");m&&!isNull(m)&&this.colliderOf.set(d,m),m&&!isNull(m)&&kc(m)?a++:print(an+": "+f.name+" has no box or cylinder collider; its near-field touches keep the pinch point."),this.listen(d,r[u].id,f)}print(an+": listening on "+this.targetOf.size+"/"+r.length+" stand-in targets.");let h=this.eyePosition();print(an+": near-field touches resolve onto "+a+"/"+this.targetOf.size+" target colliders, "+(h?"along the world camera's ray.":"closest surface point only.")),l.length>0&&print(an+": every touch on "+l.join(", ")+" lands on their "+o+" visible surface parts (camera ray, else the closest user-facing point).")}findInteractable(e){let n=e.getComponent(Ve.getTypeName());if(n&&!isNull(n))return n;try{let s=Ns.InteractionManager.getInteractableBySceneObject(e);return s&&!isNull(s)?s:null}catch(s){return print(an+": InteractionManager lookup failed for "+e.name+": "+String(s)),null}}listen(e,n,s){this.unsubscribers.push(e.onTriggerStart.add(r=>this.onBegin(e,n,s,r)),e.onTriggerUpdate.add(r=>this.onMove(e,"update",r)),e.onTriggerEnd.add(r=>this.onMove(e,"end",r)),e.onTriggerEndOutside.add(r=>this.onMove(e,"end",r)),e.onTriggerCanceled.add(r=>this.onMove(e,"end",r)),e.onHoverEnter.add(r=>this.onHover(e,n,!0,r)),e.onHoverExit.add(r=>this.onHover(e,n,!1,r)))}onBegin(e,n,s,r){if(r.target!==e||!this.sourceActive||!this.listener)return;let a=r.interactor,o=this.hitOf(a),l,h=null;if(o&&o.interactable===e)l=this.landing(o,n),h=l.at.point.sub(o.point);else{let f=this.rayPlane(a,new vec3(0,this.aimPlaneY,0),Fa(),!1),d=!f||this.isShaped(e)?this.surfaceOf(e,f||Li(s.getTransform().getWorldPosition()),null):{point:f,normal:Fa(),part:-1,seen:!0};l={it:e,id:n,at:d}}let u=l.at;this.overHole(l.it,u.point)||(this.touches.set(e,{id:l.id,interactor:a,beginPoint:u.point,beginNormal:u.normal,lastPoint:u.point,lastNormal:u.normal,offset:h}),this.emit(l.id,"begin",u.point,u.normal,this.marksAt(l.it,u)))}onMove(e,n,s){if(s.target!==e)return;let r=this.touches.get(e);if(!r||s.interactor&&r.interactor&&s.interactor!==r.interactor)return;let a=this.isShaped(e),o=this.hitOf(s.interactor);if(o&&o.interactable===e)o.nearField||a?(a&&!r.offset&&(r.offset=r.beginPoint.sub(o.point)),r.lastPoint=r.offset?o.point.add(r.offset):o.point,r.lastNormal=r.beginNormal):(r.lastPoint=o.point,r.lastNormal=o.normal);else{let l=this.rayPlane(s.interactor,r.beginPoint,r.beginNormal,!1);l&&(r.lastPoint=l,r.lastNormal=r.beginNormal)}n==="end"&&this.touches.delete(e),this.emit(r.id,n,r.lastPoint,r.lastNormal)}onHover(e,n,s,r){if(r.target!==e||!this.sourceActive)return;if(s){this.hoverStack.push(n);return}let a=this.hoverStack.lastIndexOf(n);a>=0&&this.hoverStack.splice(a,1)}emit(e,n,s,r,a){let o=this.listener;if(!this.sourceActive||!o)return;let l={targetId:e,phase:n,point:Li(s),normal:Li(r),anchor:this.anchorFor(e),marks:a};try{o(l)}catch(h){print(an+": touch listener threw on "+e+" "+n+": "+String(h))}}computeAim(){if(!this.sourceActive)return Ua();let e=[];try{e=Ns.InteractionManager.getTargetingInteractors()||[]}catch(a){return this.aimWarned||print(an+": getTargetingInteractors failed ("+String(a)+"); aim stays empty."),this.aimWarned=!0,Ua()}let n=null;for(let a=0;a<e.length&&!n;a++)e[a]&&e[a].isTriggering&&(n=e[a]);for(let a=0;a<e.length&&!n;a++)e[a]&&e[a].targetHitInfo&&(n=e[a]);if(!n&&e.length>0&&(n=e[0]),!n)return Ua();let s=this.hitOf(n);if(s){let a=this.targetOf.get(s.interactable);if(!a)return{point:s.point,normal:s.normal,targetId:null};let o=this.landing(s,a.id);return{point:o.at.point,normal:o.at.normal,targetId:this.overHole(o.it,o.at.point)?null:o.id}}let r=this.rayPlane(n,new vec3(0,this.aimPlaneY,0),Fa(),!0);return r?{point:r,normal:Fa(),targetId:this.hoveredId()}:Ua()}hoveredId(){let e=this.hoverStack.length;return e>0?this.hoverStack[e-1]:null}isShaped(e){let n=this.targetOf.get(e);return!!n&&!!n.parts&&n.parts.length>0}hitOf(e){let n=e?e.targetHitInfo:null;if(!e||!n||!n.hit||!n.hit.position)return null;let s=n.hit.normal,r=s?Li(s):Fa(),a=(e.activeTargetingMode&Ls.Direct)!==0||!Hs(s),o=n.hit.collider&&!isNull(n.hit.collider)?n.hit.collider:null;return{interactable:n.interactable,point:Li(n.hit.position),normal:r,nearField:a,collider:o}}landing(e,n){let s=e.interactable;if(!e.nearField&&!this.isShaped(s))return{it:s,id:n,at:{point:e.point,normal:e.normal,part:-1,seen:!0}};let r={it:s,id:n,at:this.surfaceOf(s,e.point,e.collider)},a=this.eyePosition();if(e.nearField||r.at.seen||!a)return r;let o=e.point.sub(a).normalize(),l=null,h=1/0;return this.targetOf.forEach((u,f)=>{let d=f===s?r.at:this.surfaceOf(f,e.point,null),p=d.point.sub(a).dot(o);d.point.distance(a.add(o.uniformScale(p)))>Lw||p>=h||this.overHole(f,d.point)||(h=p,l={it:f,id:u.id,at:d})}),l||r}surfaceOf(e,n,s){let r=this.eyePosition(),a=this.targetOf.get(e),o=a&&a.parts&&a.parts.length>0?a.parts:null,l=this.colliderOf.get(e),h=l&&!isNull(l)?l:s,u=!o&&h&&!isNull(h)?kc(h):null,f=o&&a?a.so:u&&h?h.getSceneObject():null;if(f&&!isNull(f)){let d=f.getTransform(),p=d.getInvertedWorldTransform(),m=r?p.multiplyPoint(r):null,y=o?C0(o,m,p.multiplyPoint(n)):null,g=y||(u?A0(u,m,p.multiplyPoint(n)):null);if(g){let x=d.getWorldTransform().multiplyPoint(Gs(g.point)),M=p.transpose().multiplyDirection(Gs(g.normal));return{point:x,normal:Hs(M)?M.normalize():Gs(Wf(r,x)),part:y?y.part:-1,seen:g.via==="ray"}}}return{point:Li(n),normal:Gs(Wf(r,n)),part:-1,seen:!1}}marksAt(e,n){let s=this.targetOf.get(e);if(!s||!s.touchable||isNull(s.so))return;let r=s.so.getTransform(),a=r.getInvertedWorldTransform(),o=this.centreOf(s),l=this.eyePosition(),h=a.multiplyPoint(n.point).add(o),u=a.multiplyDirection(n.normal).normalize(),f=n.part>=0?{point:h,normal:u,via:"ray",part:n.part}:null,d=p0(s.touchable,h,u,f,l?a.multiplyPoint(l).add(o):null),p=r.getWorldTransform(),m=c(y=>p.multiplyDirection(Gs(y)).normalize(),"dir");return d.map(y=>({point:p.multiplyPoint(Gs(y.point).sub(o)),normal:m(y.normal),along:m(y.along),kind:y.kind,widthCm:y.widthCm,lengthCm:y.lengthCm,axis:y.axis?m(y.axis):null,radiusCm:y.radiusCm}))}overHole(e,n){let s=this.targetOf.get(e);return!s||!s.touchable||!s.touchable.holes||isNull(s.so)?!1:y0(s.touchable.holes,s.so.getTransform().getInvertedWorldTransform().multiplyPoint(n).add(this.centreOf(s)))}centreOf(e){let n=e.touchable?e.touchable.collider.centre:void 0;return n?Gs(n):new vec3(0,0,0)}eyePosition(){try{this.eyeProvider||(this.eyeProvider=wa.getInstance());let e=this.eyeProvider.getWorldPosition();return e?Li(e):null}catch(e){return this.eyeWarned||print(an+": world camera unavailable ("+String(e)+"); near-field touches use the closest surface point."),this.eyeWarned=!0,null}}rayPlane(e,n,s,r){if(!e||!e.startPoint||!e.direction)return null;let a=e.startPoint,o=e.direction,l=Math.sqrt(o.x*o.x+o.y*o.y+o.z*o.z);if(l<1e-6)return null;let h=o.x/l,u=o.y/l,f=o.z/l,d=h*s.x+u*s.y+f*s.z;if(r?d>-1e-4:Math.abs(d)<1e-4)return null;let p=((n.x-a.x)*s.x+(n.y-a.y)*s.y+(n.z-a.z)*s.z)/d;return p>0?new vec3(a.x+h*p,a.y+u*p,a.z+f*p):null}anchorFor(e){let n=e===ne.rawZone?"rawZone":e===ne.washSpot||e===ne.washSpotLever?"washSpot":e===ne.bowl?"bowl":null,s=n?this.anchorBySlot[n]:null;return!s||isNull(s)?null:Li(s.getTransform().getWorldPosition())}releaseAll(){for(let e=0;e<this.unsubscribers.length;e++)try{this.unsubscribers[e]()}catch{}this.unsubscribers=[],this.targetOf.clear(),this.colliderOf.clear(),this.touches.clear(),this.hoverStack.length=0,this.listener=null,this.water=null}};c(bn,"RawprintPreviewTouchSource"),ft([input,widget(new SpinBoxWidget(-200,200,.5)),hint("Worktop top (world cm), used when the aim ray hits no collider")],bn.prototype,"aimPlaneY",2),ft([input,hint("The <Name>Target objects (fallback: the preview route finds them by name); touch id = name without 'Target'")],bn.prototype,"targets",2),ft([input,allowUndefined],bn.prototype,"rawZoneAnchor",2),ft([input,allowUndefined],bn.prototype,"washSpotAnchor",2),ft([input,allowUndefined],bn.prototype,"saladAnchor",2),bn=ft([component],bn);var B0="[RawprintDeviceTouchSource]",Nw=4,Dw=.001,Ow=1,Fw=.4,Uw=.7,kw=-10;function Mn(i){return new vec3(i.x,i.y,i.z)}c(Mn,"copyVec");function V0(){return{pending:!1,req:0,since:0,tip:vec3.zero()}}c(V0,"newProbe");var Ni=class extends BaseScriptComponent{constructor(){super(...arguments);this.contactCm=1.5;this.route="device";this.active=!1;this.listener=null;this.hands=[];this.handsWarned=!1;this.covered=!1;this.session=null;this.sessionFailed=!1;this.updateEvt=null;this.probes=[V0(),V0()];this.owner=-1;this.lastPoint=vec3.zero();this.lastNormal=vec3.up();this.anchor=null;this.beganAt=0}onAwake(){this.updateEvt=this.createEvent("UpdateEvent"),this.updateEvt.bind(()=>this.tick()),this.updateEvt.enabled=!1,this.createEvent("OnStartEvent").bind(()=>this.resolveHands()),this.createEvent("OnDestroyEvent").bind(()=>this.teardown())}setActive(e){e!==this.active&&(this.active=e,e?(this.coverWithHands(),this.ensureSession()&&this.runSession(!0)):(this.runSession(!1),this.dropPending(),this.endContact()),this.updateEvt&&(this.updateEvt.enabled=this.active&&this.session!==null))}setTouchListener(e){this.listener=e}getAim(){let e=null;for(let n of this.resolveHands())n.isTracked()&&(e===null||n.isDominantHand)&&(e=n);return{point:e?Mn(e.indexTip.position):null,normal:null,targetId:null}}getHandPoints(){let e=[];for(let n of this.resolveHands())n.isTracked()&&e.push(Mn(n.indexTip.position));return e}setWashing(e){}getTipPoints(){let e=[];for(let n of this.resolveHands())n.isTracked()&&e.push(Mn(n.thumbTip.position),Mn(n.indexTip.position),Mn(n.middleTip.position),Mn(n.ringTip.position),Mn(n.pinkyTip.position));return e}resolveHands(){if(this.hands.length>0)return this.hands;try{let e=Ns.HandInputData.getHand("left"),n=Ns.HandInputData.getHand("right");e&&n&&(this.hands=[e,n])}catch(e){this.handsWarned||print(B0+" InteractionKit hand data is unavailable: "+String(e)),this.handsWarned=!0}return this.hands}coverWithHands(){if(!this.covered)for(let e of this.resolveHands()){let n=e.getHandVisuals();n&&(this.covered=!0,n.onReady.add(()=>{n.handMeshFull&&n.handMeshFull.setRenderOrder(kw)}),n.meshType=Qd.Full)}}ensureSession(){if(this.session!==null||this.sessionFailed)return this.session!==null;try{let e=wx("LensStudio:WorldQueryModule"),n=HitTestSessionOptions.create();n.filter=!0;let s=e.createHitTestSessionWithOptions(n);if(!s)throw new Error("no hit test session");this.session=s}catch(e){this.failSession(e)}return this.session!==null}runSession(e){let n=this.session;try{n!==null&&e?n.start():n!==null&&n.stop()}catch(s){this.failSession(s)}}failSession(e){this.session=null,this.updateEvt&&(this.updateEvt.enabled=!1),this.dropPending(),this.endContact(),this.sessionFailed||print(B0+" World Query is unavailable here ("+String(e)+"); device touches stay off."),this.sessionFailed=!0}tick(){let e=this.session;if(!this.active||e===null)return;let n=this.resolveHands();for(let s=0;s<n.length;s++){let r=n[s],a=this.probes[s];if(!r.isTracked()){this.owner===s&&this.endContact();continue}let o=getTime();if(a.pending&&o-a.since<Ow)continue;let l=r.indexTip.position,h=l.sub(r.indexUpperJoint.position),u=h.length;if(u<Dw)continue;let f=h.uniformScale(Nw/u),d=++a.req;a.pending=!0,a.since=o,a.tip=Mn(l);try{e.hitTest(l.sub(f),l.add(f),p=>this.onHit(s,d,p))}catch(p){return this.failSession(p)}}}onHit(e,n,s){let r=this.probes[e];if(n!==r.req||(r.pending=!1,!this.active))return;let a=this.hands[e],o=this.contactCm>0?this.contactCm:1.5;s&&a&&a.isTracked()&&s.position.distance(r.tip)<=o?(this.owner===-1||this.owner===e)&&this.touch(e,s.position,s.normal):this.owner===e&&this.endContact()}touch(e,n,s){this.lastPoint=Mn(n),this.lastNormal=s.length>1e-6?s.normalize():vec3.up();let r=this.owner!==e;r&&(this.owner=e,this.anchor=Mn(n),this.beganAt=getTime());let a=r||getTime()-this.beganAt<=Fw;this.emit(r?"begin":"update",a?this.marksOf(this.hands[e]):void 0)}marksOf(e){let n=c((a,o,l,h)=>({kind:a,tip:o,upper:l,mid:h}),"finger"),s=e.getPalmCenter(),r=m0({fingers:[n("tip",e.indexTip.position,e.indexUpperJoint.position,e.indexMidJoint.position),n("tip",e.middleTip.position,e.middleUpperJoint.position,e.middleMidJoint.position),n("tip",e.ringTip.position,e.ringUpperJoint.position,e.ringMidJoint.position),n("tip",e.pinkyTip.position,e.pinkyUpperJoint.position,e.pinkyMidJoint.position),n("thumb",e.thumbTip.position,e.thumbMidJoint.position,e.thumbKnuckle.position)],palm:s?{centre:s,ahead:e.middleKnuckle.position.sub(e.wrist.position)}:null,left:e.handType==="left"},this.lastPoint,this.lastNormal,(this.contactCm>0?this.contactCm:1.5)+Uw);return r.length>0?r:void 0}endContact(){this.owner!==-1&&(this.owner=-1,this.emit("end"),this.anchor=null)}emit(e,n){if(!this.listener)return;let s=this.anchor?Mn(this.anchor):null,r={targetId:ne.world,phase:e,point:Mn(this.lastPoint),normal:Mn(this.lastNormal),anchor:s,marks:n};this.listener(r)}dropPending(){for(let e of this.probes)e.req++,e.pending=!1}teardown(){this.listener=null,this.active&&this.runSession(!1),this.active=!1,this.dropPending(),this.session=null}};c(Ni,"RawprintDeviceTouchSource"),ft([input,widget(new SliderWidget(.5,4,.1)),hint("Fingertip-to-surface distance that counts as a touch (cm)")],Ni.prototype,"contactCm",2),Ni=ft([component],Ni);var zw=requireAsset("../Fonts/Rubik-SemiBold.ttf"),Bw=50,ce={neutral:new vec4(.9569,.9686,.9804,1),raw:new vec4(1,.3098,.5451,1),clean:new vec4(.2471,.8784,1,1)};function Ye(i){let t=wn(i.name,i.parent);t.getTransform().setLocalPosition(new vec3(i.x||0,i.y||0,0));let e=t.createComponent("Component.Text");return e.font=zw,e.text=i.text,e.size=Math.min(800,Math.max(2,i.heightCm*43.886)),e.horizontalAlignment=HorizontalAlignment.Center,e.verticalAlignment=VerticalAlignment.Center,e.horizontalOverflow=HorizontalOverflow.Shrink,e.verticalOverflow=VerticalOverflow.Overflow,e.layoutRect=Rect.create(-i.boxWidthCm/2,i.boxWidthCm/2,-i.heightCm*.7,i.heightCm*.7),e.depthTest=i.floating!==!0,i.floating&&e.setRenderOrder(Bw),hn(e,i.color,1),e}c(Ye,"createLightText");function hn(i,t,e){i.textFill.color=new vec4(t.x,t.y,t.z,Math.min(1,Math.max(0,e)))}c(hn,"inkText");function Fn(i,t){i.text!==t&&(i.text=t)}c(Fn,"writeText");function wn(i,t){let e=global.scene.createSceneObject(i);return e.layer=t.layer,e.setParent(t),e}c(wn,"childWithLayer");function os(i){return isFinite(i)?Math.max(0,Math.round(i)):0}c(os,"wholeCount");var Di=[{slot:"rawZone",text:"Touch the cutting board"},{slot:"washSpot",text:"Touch the faucet"},{slot:"bowl",text:"Touch the salad bowl"}],Vw=2.9,Hw=48,H0=3.4,Gw=2.2,Ww=-3.1,Xw=.35,ls=class extends BaseScriptComponent{constructor(){super(...arguments);this.host=null;this.line=null;this.beads=[]}onAwake(){let e=wn("SetupHintVisual",this.sceneObject);this.line=Ye({name:"SetupHintText",parent:e,text:Di[0].text,heightCm:Vw,color:ce.neutral,boxWidthCm:Hw,floating:!0});for(let n=0;n<Di.length;n++)this.beads.push(Ye({name:"SetupHintBead_"+n,parent:e,text:"\u2022",heightCm:H0,color:ce.neutral,x:(n-(Di.length-1)/2)*Gw,y:Ww,boxWidthCm:H0,floating:!0}));this.host=e,this.render()}setProgress(e){let n=this.done;n&&n.rawZone===e.rawZone&&n.washSpot===e.washSpot&&n.bowl===e.bowl||(this.done={rawZone:e.rawZone,washSpot:e.washSpot,bowl:e.bowl},this.render())}showSetupHint(){this.isShown()||(this.hidden=!1,this.render())}hideSetupHint(){this.isShown()&&(this.hidden=!0,this.render())}isShown(){return this.hidden!==!0}getText(){return this.isShown()?Di[this.step()].text:""}step(){for(let e=0;e<Di.length;e++)if(!this.done||!this.done[Di[e].slot])return e;return Di.length-1}render(){if(!this.host||!this.line)return;let e=this.step();Fn(this.line,Di[e].text);for(let n=0;n<this.beads.length;n++)this.done!==void 0&&this.done[Di[n].slot]?hn(this.beads[n],ce.clean,1):hn(this.beads[n],ce.neutral,n===e?1:Xw);this.host.enabled=this.isShown()}};c(ls,"RawprintSetupHintUI"),ls=ft([component],ls);var qw=2.6,Zw=7,Yw=.7,cs=class extends BaseScriptComponent{constructor(){super(...arguments);this.host=null;this.word=null}onAwake(){let e=wn("RawZoneLabelVisual",this.sceneObject);this.word=Ye({name:"RawZoneLabelText",parent:e,text:"Raw",heightCm:qw,color:ce.neutral,boxWidthCm:Zw}),this.host=e,this.render()}showRawLabel(){this.shown=!0,this.render()}setRawLabelDimmed(e){e!==this.isDimmed()&&(this.dimmed=e,this.render())}isShown(){return this.shown===!0}isDimmed(){return this.dimmed===!0}render(){!this.host||!this.word||(hn(this.word,ce.neutral,this.isDimmed()?Yw:1),this.host.enabled=this.isShown())}};c(cs,"RawprintRawLabelUI"),cs=ft([component],cs);var Yf={green:"Ready to eat",amber:"Wash first",raw:"Touched"},Kw=2.6,Jw=22,$w=.7,hs=class extends BaseScriptComponent{constructor(){super(...arguments);this.host=null;this.words=null}onAwake(){let e=wn("SaladRingLabelVisual",this.sceneObject);this.words=Ye({name:"SaladRingLabelText",parent:e,text:Yf.green,heightCm:Kw,color:ce.neutral,boxWidthCm:Jw}),this.host=e,this.render()}showSafeLabel(){this.shown=!0,this.render()}setSafeLabelState(e){e!==this.getState()&&(this.state=e,this.render())}setSafeLabelDimmed(e){e!==this.isDimmed()&&(this.dimmed=e,this.render())}isShown(){return this.shown===!0}getState(){return this.state||"green"}isDimmed(){return this.dimmed===!0}getText(){return this.isShown()?Yf[this.getState()]:""}render(){!this.host||!this.words||(Fn(this.words,Yf[this.getState()]),hn(this.words,ce.neutral,this.isDimmed()&&this.getState()==="green"?$w:1),this.host.enabled=this.isShown())}};c(hs,"RawprintSafeLabelUI"),hs=ft([component],hs);var jw=7.2,Qw=2.5,tT=1.7,eT=-2.9,G0=24,us=class extends BaseScriptComponent{constructor(){super(...arguments);this.host=null;this.figure=null;this.words=null}onAwake(){let e=wn("CountTagVisual",this.sceneObject);this.figure=Ye({name:"CountTagNumber",parent:e,text:"",heightCm:jw,color:ce.clean,y:tT,boxWidthCm:G0}),this.words=Ye({name:"CountTagWords",parent:e,text:"",heightCm:Qw,color:ce.neutral,y:eT,boxWidthCm:G0}),this.host=e,this.render()}showStatus(e){let n=os(e.value);this.status&&this.status.kind===e.kind&&this.status.value===n||(this.status={kind:e.kind,value:n},this.render())}getText(){let e=this.status;return!e||e.kind==="hidden"?"":e.kind==="toWipe"||e.kind==="washing"?e.value+" "+Kf(e):Kf(e)}isShown(){return this.status!==void 0&&this.status.kind!=="hidden"}render(){if(!this.host||!this.figure||!this.words)return;let e=this.status;this.host.enabled=this.isShown(),!(!e||e.kind==="hidden")&&(Fn(this.figure,String(e.value)),Fn(this.words,Kf(e)),hn(this.figure,e.kind==="wash"||e.kind==="washAgain"?ce.raw:ce.clean,1))}};c(us,"RawprintCountTagUI"),us=ft([component],us);function Kf(i){switch(i.kind){case"wash":return"Wash your hands";case"washAgain":return"Wash again";case"washing":return i.value===1?"second to go":"seconds to go";case"toWipe":return i.value===1?"spot to wipe":"spots to wipe";default:return""}}c(Kf,"wordsOf");var nT=3.3,iT=5,ds=class extends BaseScriptComponent{constructor(){super(...arguments);this.host=null;this.label=null}onAwake(){let e=wn("EdgeArrowLabelVisual",this.sceneObject);this.label=Ye({name:"EdgeArrowLabelText",parent:e,text:"",heightCm:nT,color:ce.neutral,boxWidthCm:iT,floating:!0}),this.host=e,this.render()}setOffViewCount(e){let n=os(e);n!==(this.count||0)&&(this.count=n,this.render())}hideEdgeLabel(){this.setOffViewCount(0)}isShown(){return(this.count||0)>0}getText(){return this.isShown()?"+"+this.count:""}render(){!this.host||!this.label||(this.isShown()&&Fn(this.label,this.getText()),this.host.enabled=this.isShown())}};c(ds,"RawprintEdgeLabelUI"),ds=ft([component],ds);var W0="Kitchen clear",sT=4.6,rT=6.4,aT=2.1,oT=5.4,lT=-.6,cT=-4.8,Jf=14,$f={width:44,height:18,depth:1},hT=.92,Ws=[{key:"spotsWiped",one:"spot wiped",many:"spots wiped"},{key:"saladSaves",one:"salad saved",many:"salads saved"},{key:"washSeconds",one:"sec washed",many:"sec washed"}],fs=class extends BaseScriptComponent{constructor(){super(...arguments);this.hovered=!1;this.host=null;this.title=null;this.numbers=[];this.words=[];this.interactable=null;this.collider=null}get onCloseKitchenClear(){return this.closeApi===void 0&&(this.closeApi=this.close().publicApi()),this.closeApi}onAwake(){let e=wn("KitchenClearVisual",this.sceneObject);this.title=Ye({name:"KitchenClearTitle",parent:e,text:W0,heightCm:sT,color:ce.neutral,y:oT,boxWidthCm:40,floating:!0});for(let n=0;n<Ws.length;n++)this.numbers.push(Ye({name:"KitchenClearNumber_"+n,parent:e,text:"",heightCm:rT,color:ce.clean,boxWidthCm:Jf,floating:!0})),this.words.push(Ye({name:"KitchenClearWords_"+n,parent:e,text:"",heightCm:aT,color:ce.neutral,boxWidthCm:Jf,floating:!0}));this.host=e,this.render(),this.createEvent("OnStartEvent").bind(()=>this.setUpTarget())}showKitchenClear(e){this.stats={spotsWiped:os(e.spotsWiped),saladSaves:os(e.saladSaves),washSeconds:os(e.washSeconds)},this.render()}hideKitchenClear(){this.stats=null,this.hovered=!1,this.render()}isShown(){return!!this.stats}getText(){let e=this.stats;return e?[W0].concat(X0(e).map(n=>e[n.key]+" "+(e[n.key]===1?n.one:n.many))).join(`
`):""}render(){if(!this.host||!this.title)return;let e=this.stats;if(e){let s=this.hovered?1:hT;hn(this.title,ce.neutral,s);let r=X0(e);for(let a=0;a<Ws.length;a++){let o=e[Ws[a].key],l=r.indexOf(Ws[a]),h=(l-(r.length-1)/2)*Jf;this.numbers[a].getSceneObject().enabled=l>=0,this.words[a].getSceneObject().enabled=l>=0,this.numbers[a].getTransform().setLocalPosition(new vec3(h,lT,0)),this.words[a].getTransform().setLocalPosition(new vec3(h,cT,0)),Fn(this.numbers[a],String(o)),Fn(this.words[a],o===1?Ws[a].one:Ws[a].many),hn(this.numbers[a],ce.clean,s),hn(this.words[a],ce.neutral,s)}}let n=this.isShown();this.host.enabled=n,this.interactable&&this.interactable.enabled!==n&&(this.interactable.enabled=n),this.collider&&this.collider.enabled!==n&&(this.collider.enabled=n)}setUpTarget(){this.collider=this.sceneObject.getComponent("Physics.ColliderComponent"),(!this.collider||isNull(this.collider))&&(this.collider=this.sceneObject.createComponent("Physics.ColliderComponent"),this.collider.fitVisual=!1);let e=Shape.createBoxShape();e.size=new vec3($f.width,$f.height,$f.depth),this.collider.shape=e;let n=this.sceneObject.getComponent(Ve.getTypeName()),s=n&&!isNull(n)?n:this.sceneObject.createComponent(Ve.getTypeName());s.onTriggerStart.add(()=>{this.isShown()&&this.close().invoke()}),s.onHoverEnter.add(()=>this.setHovered(!0)),s.onHoverExit.add(()=>this.setHovered(!1)),this.interactable=s,this.render()}close(){return this.closeEvent===void 0&&(this.closeEvent=new Dn),this.closeEvent}setHovered(e){this.hovered!==e&&(this.hovered=e,this.render())}};c(fs,"RawprintKitchenClearUI"),fs=ft([component],fs);function X0(i){return Ws.filter(t=>i[t.key]>0)}c(X0,"columnsOf");var Z0=36.5,uT=52,za=Math.PI/180,Qn=c((i,t)=>{let e=new _a(i);return t&&e.setParent(t),e},"object"),xi=Qn("Camera Object"),Xs=new je(Z0,16/9,5,1500);xi.node.add(Xs);ef.transform=xi.getTransform();var jf=c(()=>{let i=Math.tan(Xs.fov*za/2);return{h:i,w:i*Xs.aspect}},"halfView"),Bc={getSceneObject:c(()=>xi,"getSceneObject"),getTransform:c(()=>xi.getTransform(),"getTransform"),isSphereVisible(i,t){let e=xi.getTransform().getInvertedWorldTransform().multiplyPoint(i),{h:n,w:s}=jf();return e.z>0?!1:Math.abs(e.y)<=-e.z*n+t*Math.hypot(1,n)&&Math.abs(e.x)<=-e.z*s+t*Math.hypot(1,s)},screenSpaceToWorldSpace(i,t){let{h:e,w:n}=jf(),s=new Le((i.x*2-1)*n,(1-i.y*2)*e,-1).normalize();return xi.getTransform().getWorldTransform().multiplyPoint(s.uniformScale(t))},worldSpaceToScreenSpace(i){let t=xi.getTransform().getInvertedWorldTransform().multiplyPoint(i),{h:e,w:n}=jf();return new Er(.5+t.x/-t.z/n/2,.5-t.y/-t.z/e/2)}};function Y0(i){let t=Math.tan(uT*za/2)/i;Xs.aspect=i,Xs.fov=Math.max(Z0,2*Math.atan(t)/za),Xs.updateProjectionMatrix()}c(Y0,"setAspect");function K0(i,t,e){let n=xi.getTransform();n.setWorldPosition(new Le(i.x,i.y,i.z)),n.setWorldRotation(Qi.angleAxis(t*za,Le.up()).multiply(Qi.angleAxis(e*za,Le.right())))}c(K0,"setHead");var J0=c(()=>xi.getTransform(),"headTransform");function $0(i,t){let e=xi.getTransform().getWorldPosition();return{origin:e,direction:Bc.screenSpaceToWorldSpace(new Er(i,t),1).sub(e).normalize()}}c($0,"rayThrough");function j0(i,t,e){let{x:n,y:s}=Bc.worldSpaceToScreenSpace(new Le(i,t,e));return{x:n,y:s}}c(j0,"windowPoint");var Ba=Qn("PreviewKitchen (stand-in)"),dT=La.touchables.map(i=>{let t=Qn(i.name,Ba);return t.createComponent("Physics.ColliderComponent").shape=Shape.createBoxShape(),t.createComponent(Ve.getTypeName()),t}),Qf=c(i=>Qn(La.anchors[i].name,Ba),"anchor"),tp={rawZone:Qf("rawZone"),washSpot:Qf("washSpot"),bowl:Qf("bowl")},fT=Qn("PreviewWaterModel",Ba),ep=Qn("RawprintMain"),pT=Qn("DeviceTouchSource",ep),mT=Qn("RawprintAudio",ep),Q0=Qn("RawprintOverlay"),be={},q0=c((i,t=Q0)=>be[i]=Qn(i,t),"addPart");for(let[i,...t]of[["RawZone","RawZoneFrame","RawZoneLabel"],["WashZone","WashRing","CountTag","KitchenClearCard"],["SaladZone","SaladRing","SaladRingLabel"],["SetupHint"],["Prints"],["DottedPath"],["EdgeArrow","EdgeArrowShape","EdgeArrowLabel"],["RawHandMark"],["AimHighlight"],["WipeFx"]]){q0(i);for(let e of t)q0(e,be[i])}var tx=[],jn=c((i,t,e={})=>{let n=Object.assign(i.addScript(new t),e);return tx.push(n),n},"attach"),ka=c(i=>requireAsset(`../GeneratedSFX/${i}.wav`),"sfx"),Va=jn(ep,ie,{camera:Bc,previewKitchenRoot:Ba,setupHint:jn(be.SetupHint,ls),rawZoneLabel:jn(be.RawZoneLabel,cs),saladRingLabel:jn(be.SaladRingLabel,hs),countTag:jn(be.CountTag,us),edgeArrowLabel:jn(be.EdgeArrowLabel,ds),kitchenClearCard:jn(be.KitchenClearCard,fs),previewSource:jn(Ba,bn,{targets:dT,rawZoneAnchor:tp.rawZone,washSpotAnchor:tp.washSpot,saladAnchor:tp.bowl}),deviceSource:jn(pT,Ni),audio:jn(mT,cn,{saladChime:ka("SaladChime"),offViewPing:ka("OffViewPing"),washCompleteTone:ka("WashCompleteTone"),wipeTick:ka("WipeTick"),kitchenClearChord:ka("KitchenClearChord")}),overlay:jn(Q0,Qt,{camera:Bc,printMaterial:new dc(requireAsset("../Textures/RawprintMarks.png")),rawZone:be.RawZone,rawZoneFrame:be.RawZoneFrame,washZone:be.WashZone,washRing:be.WashRing,saladZone:be.SaladZone,saladRing:be.SaladRing,prints:be.Prints,dottedPath:be.DottedPath,edgeArrow:be.EdgeArrow,edgeArrowShape:be.EdgeArrowShape,edgeArrowLabel:be.EdgeArrowLabel,rawHandMark:be.RawHandMark,aimHighlight:be.AimHighlight,wipeFx:be.WipeFx})});function ex(i,t){Qn(i,fT).node.add(t)}c(ex,"addWater");function nx(i){mc.add(i)}c(nx,"addRoom");function ix(){for(let i of tx)i.onAwake();zd("OnStartEvent")}c(ix,"startLens");function np(i){Bd.time+=i,Rg(),zd("UpdateEvent")}c(np,"stepLens");function ip(i){Tg(),i.render(mc,Xs)}c(ip,"paint");var gT=["SaladChime","OffViewPing","WashCompleteTone","WipeTick","KitchenClearChord",...Array.from({length:8},(i,t)=>"PrintNote"+(t+1))];async function sx(i){let t=0,e=c(async h=>{let u=await fetch(h);if(!u.ok)throw new Error(`${h}: ${u.status}`);let f=[];for(let d=u.body.getReader();;){let{done:p,value:m}=await d.read();if(p)break;f.push(m),i(Math.min(1,(t+=m.length)/9105625))}return new Blob(f,{type:u.headers.get("content-type")||""})},"get"),n=c(async h=>{let u=new Image,f=URL.createObjectURL(await e(h));u.src=f,await u.decode(),URL.revokeObjectURL(f);let d=kd(new ze(u));return d.needsUpdate=!0,d},"picture"),[s,r]=await Promise.all([n("Assets/Textures/RawprintMarks.png"),e("web/kitchen.bin").then(h=>h.arrayBuffer()),Ag("Assets/Fonts/Rubik-SemiBold.ttf")]);wg("../Textures/RawprintMarks.png",s);let a=xT(r),o=[...new Set(a.map(h=>h.picture))],l=Object.fromEntries(await Promise.all(o.map(async h=>{let u=await n("Assets/PreviewKitchen/Textures/"+h);return u.flipY=!1,[h,u]})));for(let{name:h,geometry:u,box:f,picture:d,bothSides:p,water:m}of a){let y=new on(u,new qi({map:l[d],side:p?ln:hi,transparent:m,depthWrite:!m,toneMapped:!1}));y.name=h,y.position.fromArray(f.min),y.scale.fromArray(f.size),m?ex(h,y):nx(y)}}c(sx,"loadKitchen");function xT(i){let t=new Uint32Array(i,0,1)[0],e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t;return e.map(s=>{let r=new Ln;return r.setAttribute("position",new Qe(new Uint16Array(i,n+s.position,s.vertices*4),4,!0)),r.setAttribute("uv",new Qe(new Uint16Array(i,n+s.uv,s.vertices*2),2,!0)),r.setIndex(new Qe(new Uint16Array(i,n+s.index,s.indices),1)),r.boundingSphere=new Xi(new z(.5,.5,.5),Math.sqrt(.75)),{...s,geometry:r}})}c(xT,"unpack");async function rx(){let i=Be.context=new AudioContext;Be.out=i.createGain(),Be.out.connect(i.destination),await Promise.all(gT.map(async t=>{let e=await fetch(`Assets/GeneratedSFX/${t}.wav`);Be.tracks[`../GeneratedSFX/${t}.wav`]=await i.decodeAudioData(await e.arrayBuffer())}))}c(rx,"loadSounds");var ax={eye:[0,0,0],look:[6,-69,-52]},sp={eye:[12,38,74],look:[15,-74,-45]},vT={eye:[15,48,108],look:[15,-74,-45]},yT=50,ox=48,ps={left:62,right:78,down:24,up:42},_T=.05,ST=1/27,lx=.8,bT=4,Ke=c(i=>document.getElementById(i),"$"),ti=Ke("stage"),qs=c((i,t,e)=>Math.min(e,Math.max(t,i)),"clamp"),rp=c(i=>i*i*(3-2*i),"ease"),ap=matchMedia("(prefers-reduced-motion: reduce)").matches,Ha=c(i=>new z(...i),"v3"),yi={to:sp,moved:0,yaw:0,pitch:0,closer:0,closerNow:0,focus:Ha(sp.look),sway:new Ht,turning:{x:0,y:0},update(i,t){Zs&&(this.moved=Math.min(1,this.moved+i/(ap?.01:2.4)));let e=rp(this.moved);if(this.yaw=qs(this.yaw-this.turning.x*ox*i,-ps.right,ps.left),this.pitch=qs(this.pitch+this.turning.y*ox*i,-ps.down,ps.up),this.closerNow+=(this.closer-this.closerNow)*(1-Math.exp(-i/.16)),!ap&&t.kind==="mouse"&&!t.down){let u=t.inside?new Ht(t.x-.5,t.y-.5):new Ht;this.sway.lerp(u,1-Math.exp(-i/.35))}let n=Ha(ax.eye).lerp(Ha(this.to.eye),e),s=Ha(ax.look).lerp(Ha(this.to.look),e),r=this.focus.clone().add(n.clone().sub(this.focus).setLength(yT)),a=rp(this.closerNow);n.lerp(r,a),s.lerp(this.focus,a);let o=s.sub(n),l=Math.atan2(-o.x,-o.z)*180/Math.PI+this.yaw,h=Math.atan2(o.y,Math.hypot(o.x,o.z))*180/Math.PI+this.pitch;n.x+=this.sway.x*9,n.y-=this.sway.y*5,K0(n,l-this.sway.x*2.5,qs(h-this.sway.y*1.5,-89,80))},lean(i){let t=Ze.targetHitInfo&&Ze.targetHitInfo.hit.position;i>0&&t&&this.focus.lerp(new z(t.x,t.y,t.z),this.closer<.05?1:.35),this.closer=qs(this.closer+i,0,1)},turn(i,t){this.yaw=qs(this.yaw+i,-ps.right,ps.left),this.pitch=qs(this.pitch+t,-ps.down,ps.up)}},ve={x:.5,y:.5,inside:!1,down:!1,looking:!1,kind:matchMedia("(pointer: coarse)").matches?"touch":"mouse"},vi=new Map,op=0,cx=c(i=>{ve.x=i.clientX/innerWidth,ve.y=i.clientY/innerHeight,ve.inside=!0,ve.kind=i.pointerType==="touch"?"touch":"mouse"},"place"),hx=c(()=>{if(!ve.inside||ve.looking)return nf(null);let{origin:i,direction:t}=$0(ve.x,ve.y);nf(i,t)},"aim"),hp=c(()=>{ve.down&&Ig(),ve.down=ve.looking=!1,ti.classList.remove("looking")},"letGo"),ux=c(()=>{let[i,t]=[...vi.values()];return Math.hypot(i.x-t.x,i.y-t.y)},"spread");ti.addEventListener("pointerdown",i=>{if(Zs){if(Be.context&&Be.context.state!=="running"&&Be.context.resume(),ti.setPointerCapture(i.pointerId),vi.set(i.pointerId,{x:i.clientX,y:i.clientY}),vi.size===2){hp(),ve.looking=!0,op=ux();return}cx(i),hx(),i.button===0&&Pg()?ve.down=!0:ve.looking=!0,ti.classList.toggle("looking",ve.looking)}});ti.addEventListener("pointermove",i=>{let t=vi.get(i.pointerId);if(t&&vi.set(i.pointerId,{x:i.clientX,y:i.clientY}),ve.looking&&t){let e=62/innerWidth/vi.size;if(yi.turn((i.clientX-t.x)*e,(i.clientY-t.y)*e),vi.size===2){let n=ux();yi.lean((n-op)/260),op=n}}vi.size<2&&cx(i)});var dx=c(i=>{vi.delete(i.pointerId),vi.size===0&&hp(),i.pointerType==="touch"&&(ve.inside=!1)},"lift");ti.addEventListener("pointerup",dx);ti.addEventListener("pointercancel",dx);ti.addEventListener("pointerleave",()=>{ve.down||(ve.inside=!1)});ti.addEventListener("contextmenu",i=>i.preventDefault());ti.addEventListener("wheel",i=>{i.preventDefault(),Zs&&yi.lean(qs(-i.deltaY/450,-.25,.25))},{passive:!1});var lp={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]},Vc=new Set,up=c(()=>{yi.turning=[...Vc].reduce((i,t)=>({x:i.x+lp[t][0],y:i.y+lp[t][1]}),{x:0,y:0})},"steer");addEventListener("keydown",i=>{!Zs||i.ctrlKey||i.metaKey||i.altKey||(lp[i.code]&&(Vc.add(i.code),up(),i.preventDefault()),i.code==="KeyW"&&yi.lean(.12),i.code==="KeyS"&&yi.lean(-.12),!i.repeat&&(i.code==="KeyF"&&fx(!Hc),i.code==="KeyM"&&px(!dp)))});addEventListener("keyup",i=>{Vc.delete(i.code)&&up()});addEventListener("blur",()=>{Vc.clear(),up(),hp()});for(let[i,t]of[["left",-1],["right",1]]){let e=c(n=>()=>{yi.turning={x:n?t:0,y:0}},"turn");Ke(i).addEventListener("pointerdown",e(!0));for(let n of["pointerup","pointercancel","pointerleave"])Ke(i).addEventListener(n,e(!1))}var Hc=!1,fx=c(i=>{Hc=i,Ke("fast").setAttribute("aria-pressed",i)},"setFast");Ke("fast").addEventListener("click",()=>fx(!Hc));var dp=!1,px=c(i=>{dp=i,Ke("sound").setAttribute("aria-pressed",!i),Be.out&&Be.out.gain.setTargetAtTime(i?0:1,Be.context.currentTime,.02)},"setMuted");Ke("sound").addEventListener("click",()=>px(!dp));ve.kind==="touch"&&(Ke("hand").textContent="your finger is the hand");var mx=new oc(Ke("cover")),MT=new lc(Ke("guide"),Va,()=>ve.kind),Oi=null,gx=!1,Zs=!1,Or=0,cp=0,wT=performance.now(),Wa=Math.min(2,devicePixelRatio||1),Ga=0;function Xa(){Zs||mx.layout(innerWidth,innerHeight,Math.min(1.5,Wa),[...Ke("welcome").children].map(t=>t.getBoundingClientRect()).filter(t=>t.width)),Oi&&(Oi.setPixelRatio(Wa),Oi.setSize(innerWidth,innerHeight));let i=innerWidth/innerHeight;Y0(i),yi.to=i<1?vT:sp}c(Xa,"resize");addEventListener("resize",Xa);function xx(i){requestAnimationFrame(xx);let t=(i-cp)/1e3,e=Math.min(_T,t);if(cp=i,Or<1&&mx.draw((i-wT)/1e3),!gx||!Zs)return;Or<1?AT(e):TT(Math.min(.4,t)),yi.update(e,ve),hx();let n=Va.washHeldSeconds>0&&Va.handState==="raw";for(let s=Hc&&n?bT:1;s>0;s--)np(e);Eg(J0()),ip(Oi),MT.update()}c(xx,"frame");function TT(i){Ga=i>ST?Ga+i:Math.max(0,Ga-i),!(Ga<1.2||Wa<=lx)&&(Ga=0,Wa=Math.max(lx,Wa*.8),Xa())}c(TT,"keepUp");function AT(i){Or=Math.min(1,Or+i/(ap?.01:1.1));let t=1-rp(Or)**.8;Ke("front").style.clipPath=`circle(${t*75}vmax at 50% 62%)`,Or===1&&Ke("front").remove()}c(AT,"open");async function ET(){await Promise.all([document.fonts.load("800 40px Rubik"),document.fonts.load("600 40px Rubik")]),Xa(),requestAnimationFrame(xx),Oi=new nc({canvas:ti,antialias:!0,powerPreference:"high-performance"}),Oi.outputColorSpace=Ms,Oi.setClearColor(3160122),Xa();let i=Ke("start");await sx(t=>i.style.setProperty("--loaded",t)),ix(),yi.update(0,ve),np(0),ip(Oi),gx=!0,i.disabled=!1,i.textContent="Start cooking",i.addEventListener("click",()=>{Zs=!0,cp=performance.now(),document.body.classList.add("started"),rx().catch(t=>console.warn("No sound: "+t.message))},{once:!0})}c(ET,"boot");globalThis.rawprint={lens:Va,sound:Be,windowPoint:j0,memory:c(()=>Oi.info.memory,"memory")};ET().catch(i=>{console.error(i),Ke("start").hidden=!0,Ke("trouble").hidden=!1,Xa()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

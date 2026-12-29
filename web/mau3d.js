(()=>{var Bf=Object.defineProperty;var zf=(i,t)=>{for(var e in t)Bf(i,e,{get:t[e],enumerable:!0})};var Vu=0,Hl=1,Gu=2;var bs=1,Hu=2,hr=3,es=0,gn=1,Tn=2,ws=0,ur=1,Wl=2,Xl=3,ql=4,Wu=5;var As=100,Xu=101,qu=102,Yu=103,Zu=104,Ju=200,$u=201,Ku=202,Qu=203,Yl=204,Zl=205,ju=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,ad=213,od=214,xo=0,_o=1,vo=2,tr=3,yo=4,Mo=5,So=6,bo=7,Jo=0,cd=1,ld=2,yi=0,Jl=1,$l=2,Kl=3,Ql=4,jl=5,th=6,va=7,Pl="attached",hd="detached",eh=300,Ui=301,ns=302,ya=303,Ma=304,Yi=1e3,hi=1001,wo=1002,He=1003,$o=1004;var nh=1005;var pn=1006,ud=1007;var Fi=1008;var Nn=1009,ih=1010,sh=1011,is=1012,Ko=1013,ri=1014,En=1015,Vn=1016,Qo=1017,jo=1018,Ts=1020,rh=35902,ah=35899,oh=1021,ch=1022,Un=1023,ui=1026,Mi=1027,tc=1028,ec=1029,ss=1030,nc=1031;var dr=1033,Sa=33776,ba=33777,wa=33778,Aa=33779,ic=35840,sc=35841,rc=35842,ac=35843,oc=36196,cc=37492,lc=37496,hc=37488,uc=37489,Ta=37490,dc=37491,fc=37808,pc=37809,mc=37810,gc=37811,xc=37812,_c=37813,vc=37814,yc=37815,Mc=37816,Sc=37817,bc=37818,wc=37819,Ac=37820,Tc=37821,Ec=36492,Rc=36494,Cc=36495,Ic=36283,Pc=36284,Ea=36285,Lc=36286;var Br=2300,Ao=2301,mo=2302,Ll=2303,Dl=2400,Nl=2401,Ul=2402;var dd=3200,lh=3201;var Ra=0,fd=1,Oi="",an="srgb",zr="srgb-linear",kr="linear",Be="srgb";var go=7680;var pd=519,md=512,gd=513,xd=514,hh=515,_d=516,vd=517,uh=518,dh=519,yd=35044;var fh="300 es",Wn=2e3,er=2001;function kf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Vf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vf.Float16Array=Float16Array);function Gf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Md(){let i=Vr("canvas");return i.style.display="block",i}var nu={},nr=null;function ph(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function Sd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function re(...i){i=Sd(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=Sd(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xn(...i){let t=i.join(" ");t in nu||(nu[t]=!0,re(...i))}function bd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wd={[xo]:xo,[vo]:So,[yo]:yo,[tr]:Mo,[_o]:_o,[So]:vo,[bo]:bo,[Mo]:tr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nl=Math.PI/180,To=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function Hf(i,t){return(i%t+t)%t}function il(i,t,e){return(1-e)*i+e*t}function Dc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function mh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],x=r[a+2],y=r[a+3];if(d!==y||c!==u||l!==f||h!==x){let p=c*u+l*f+h*x+d*y;p<0&&(u=-u,f=-f,x=-x,y=-y,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,c=c*g+u*o,l=l*g+f*o,h=h*g+x*o,d=d*g+y*o}else{c=c*g+u*o,l=l*g+f*o,h=h*g+x*o,d=d*g+y*o;let _=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=_,l*=_,h*=_,d*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*d+c*f-l*u,t[e+1]=c*x+h*u+l*d-o*f,t[e+2]=l*x+h*f+o*u-c*d,t[e+3]=h*x-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*x,this._y=l*f*d-u*h*x,this._z=l*h*x+u*f*d,this._w=l*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+l*f*x,this._y=l*f*d-u*h*x,this._z=l*h*x-u*f*d,this._w=l*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-l*f*x,this._y=l*f*d+u*h*x,this._z=l*h*x+u*f*d,this._w=l*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-l*f*x,this._y=l*f*d+u*h*x,this._z=l*h*x-u*f*d,this._w=l*h*d+u*f*x;break;case"YZX":this._x=u*h*d+l*f*x,this._y=l*f*d+u*h*x,this._z=l*h*x-u*f*d,this._w=l*h*d-u*f*x;break;case"XZY":this._x=u*h*d-l*f*x,this._y=l*f*d-u*h*x,this._z=l*h*x+u*f*d,this._w=l*h*d+u*f*x;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sl.copy(this).projectOnVector(t),this.sub(sl)}reflect(t){return this.sub(sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sl=new U,iu=new ke,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],x=n[8],y=s[0],p=s[3],g=s[6],_=s[1],S=s[4],b=s[7],v=s[2],M=s[5],m=s[8];return r[0]=a*y+o*_+c*v,r[3]=a*p+o*S+c*M,r[6]=a*g+o*b+c*m,r[1]=l*y+h*_+d*v,r[4]=l*p+h*S+d*M,r[7]=l*g+h*b+d*m,r[2]=u*y+f*_+x*v,r[5]=u*p+f*S+x*M,r[8]=u*g+f*b+x*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,x=e*d+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=d*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rl.makeScale(t,e)),this}rotate(t){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rl.makeRotation(-t)),this}translate(t,e){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rl=new de,su=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){let i={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Be&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zr]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var Ee=qf();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,Eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=Vr("canvas")),zs.width=t.width,zs.height=t.height;let s=zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yf=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(al(s[a].image)):r.push(al(s[a]))}else r=al(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var Zf=0,ol=new U,mn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=pn,a=Fi,o=Un,c=Nn,l=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Es(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=eh;mn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],x=c[9],y=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(x+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,b=(f+1)/2,v=(g+1)/2,M=(h+u)/4,m=(d+y)/4,w=(x+p)/4;return S>b&&S>v?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=m/n):b>v?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=w/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=m/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-x)*(p-x)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-x)/_,this.y=(d-y)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ro=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,h,d,u,f,x,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,f,x,y,p)}set(t,e,n,s,r,a,o,c,l,h,d,u,f,x,y,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=x,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),a=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,x=o*h,y=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+x*l,e[5]=u-y*l,e[9]=-o*c,e[2]=y-u*l,e[6]=x+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,x=l*h,y=l*d;e[0]=u+y*o,e[4]=x*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=y+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,x=l*h,y=l*d;e[0]=u-y*o,e[4]=-a*d,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,f=a*d,x=o*h,y=o*d;e[0]=c*h,e[4]=x*l-f,e[8]=u*l+y,e[1]=c*d,e[5]=y*l+u,e[9]=f*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,x=o*c,y=o*l;e[0]=c*h,e[4]=y-u*d,e[8]=x*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+x,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*c,f=a*l,x=o*c,y=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-x,e[2]=x*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jf,t,$f)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Hi.crossVectors(n,Fn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Hi.crossVectors(n,Fn)),Hi.normalize(),za.crossVectors(Fn,Hi),s[0]=Hi.x,s[4]=za.x,s[8]=Fn.x,s[1]=Hi.y,s[5]=za.y,s[9]=Fn.y,s[2]=Hi.z,s[6]=za.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],x=n[2],y=n[6],p=n[10],g=n[14],_=n[3],S=n[7],b=n[11],v=n[15],M=s[0],m=s[4],w=s[8],R=s[12],E=s[1],I=s[5],O=s[9],D=s[13],F=s[2],B=s[6],$=s[10],k=s[14],J=s[3],V=s[7],q=s[11],dt=s[15];return r[0]=a*M+o*E+c*F+l*J,r[4]=a*m+o*I+c*B+l*V,r[8]=a*w+o*O+c*$+l*q,r[12]=a*R+o*D+c*k+l*dt,r[1]=h*M+d*E+u*F+f*J,r[5]=h*m+d*I+u*B+f*V,r[9]=h*w+d*O+u*$+f*q,r[13]=h*R+d*D+u*k+f*dt,r[2]=x*M+y*E+p*F+g*J,r[6]=x*m+y*I+p*B+g*V,r[10]=x*w+y*O+p*$+g*q,r[14]=x*R+y*D+p*k+g*dt,r[3]=_*M+S*E+b*F+v*J,r[7]=_*m+S*I+b*B+v*V,r[11]=_*w+S*O+b*$+v*q,r[15]=_*R+S*D+b*k+v*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],x=t[3],y=t[7],p=t[11],g=t[15],_=c*f-l*u,S=o*f-l*d,b=o*u-c*d,v=a*f-l*h,M=a*u-c*h,m=a*d-o*h;return e*(y*_-p*S+g*b)-n*(x*_-p*v+g*M)+s*(x*S-y*v+g*m)-r*(x*b-y*M+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],x=t[12],y=t[13],p=t[14],g=t[15],_=e*o-n*a,S=e*c-s*a,b=e*l-r*a,v=n*c-s*o,M=n*l-r*o,m=s*l-r*c,w=h*y-d*x,R=h*p-u*x,E=h*g-f*x,I=d*p-u*y,O=d*g-f*y,D=u*g-f*p,F=_*D-S*O+b*I+v*E-M*R+m*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(o*D-c*O+l*I)*B,t[1]=(s*O-n*D-r*I)*B,t[2]=(y*m-p*M+g*v)*B,t[3]=(u*M-d*m-f*v)*B,t[4]=(c*E-a*D-l*R)*B,t[5]=(e*D-s*E+r*R)*B,t[6]=(p*b-x*m-g*S)*B,t[7]=(h*m-u*b+f*S)*B,t[8]=(a*O-o*E+l*w)*B,t[9]=(n*E-e*O-r*w)*B,t[10]=(x*M-y*b+g*_)*B,t[11]=(d*b-h*M-f*_)*B,t[12]=(o*R-a*I-c*w)*B,t[13]=(e*I-n*R+s*w)*B,t[14]=(y*S-x*v-p*_)*B,t[15]=(h*v-d*S+u*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,x=r*d,y=a*h,p=a*d,g=o*d,_=c*l,S=c*h,b=c*d,v=n.x,M=n.y,m=n.z;return s[0]=(1-(y+g))*v,s[1]=(f+b)*v,s[2]=(x-S)*v,s[3]=0,s[4]=(f-b)*M,s[5]=(1-(u+g))*M,s[6]=(p+_)*M,s[7]=0,s[8]=(x+S)*m,s[9]=(p-_)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),c=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let l=1/a,h=1/o,d=1/c;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,e.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Wn,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),x,y;if(c)x=r/(a-r),y=a*r/(a-r);else if(o===Wn)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===er)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),x,y;if(c)x=1/(a-r),y=a/(a-r);else if(o===Wn)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===er)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ks=new U,Kn=new he,Jf=new U(0,0,0),$f=new U(1,1,1),Hi=new U,za=new U,Fn=new U,au=new he,ou=new ke,fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kf=0,cu=new U,Vs=new ke,Ti=new he,ka=new U,Er=new U,Qf=new U,jf=new ke,lu=new U(1,0,0),hu=new U(0,1,0),uu=new U(0,0,1),du={type:"added"},tp={type:"removed"},Gs={type:"childadded",child:null},cl={type:"childremoved",child:null},ll=!0,hl=!0,An=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new fi,n=new ke,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new de}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=ll,this.matrixWorldAutoUpdate=hl,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ka.copy(t):ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Er,ka,this.up):Ti.lookAt(ka,Er,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tp),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,Qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ll}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ll=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl=t}};An.DEFAULT_UP=new U(0,1,0);var wn=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},ep={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),g=this._getHandJoint(l,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;l.inputState.pinching&&u>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=Hf(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ul(a,r,t+1/3),this.g=ul(a,r,t),this.b=ul(a,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Ee.workingToColorSpace(Sn.copy(this),t),Math.round(Se(Sn.r*255,0,255))*65536+Math.round(Se(Sn.g*255,0,255))*256+Math.round(Se(Sn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=an){Ee.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(hs),Qn.s===0&&(Qn.h=hs.h),hs.s===0&&(hs.h=Qn.h);let n=il(Qn.h,hs.h,e),s=il(Qn.s,hs.s,e),r=il(Qn.l,hs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new oe;oe.NAMES=Ad;var Zi=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new U,Ei=new U,dl=new U,Ri=new U,Hs=new U,Ws=new U,fu=new U,fl=new U,pl=new U,ml=new U,gl=new Pe,xl=new Pe,_l=new Pe,Wr=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ei.subVectors(n,e),dl.subVectors(t,e);let a=jn.dot(jn),o=jn.dot(Ei),c=jn.dot(dl),l=Ei.dot(Ei),h=Ei.dot(dl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,x=(a*h-o*c)*u;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(o,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return gl.setScalar(0),xl.setScalar(0),_l.setScalar(0),gl.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,n),_l.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gl,r.x),a.addScaledVector(xl,r.y),a.addScaledVector(_l,r.z),a}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ei.subVectors(t,e),jn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),jn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Ws.subVectors(r,n),fl.subVectors(t,n);let c=Hs.dot(fl),l=Ws.dot(fl);if(c<=0&&l<=0)return e.copy(n);pl.subVectors(t,s);let h=Hs.dot(pl),d=Ws.dot(pl);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Hs,a);ml.subVectors(t,r);let f=Hs.dot(ml),x=Ws.dot(ml);if(x>=0&&f<=x)return e.copy(r);let y=f*l-c*x;if(y<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(Ws,o);let p=h*x-f*d;if(p<=0&&d-h>=0&&f-x>=0)return fu.subVectors(r,s),o=(d-h)/(d-h+(f-x)),e.copy(s).addScaledVector(fu,o);let g=1/(p+y+u);return a=y*g,o=u*g,e.copy(n).addScaledVector(Hs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rr),Ga.subVectors(this.max,Rr),Xs.subVectors(t.a,Rr),qs.subVectors(t.b,Rr),Ys.subVectors(t.c,Rr),!vl(np,Xs,qs,Ys,Ga)))return!1;Wi.subVectors(qs,Xs),Xi.subVectors(Ys,qs),us.subVectors(Xs,Ys);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-us.z,us.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,us.z,0,-us.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-us.y,us.x,0];return vl(e,Xs,qs,Ys,Ga)?(Ha.crossVectors(Wi,Xi),e=[Ha.x,Ha.y,Ha.z],vl(e,Xs,qs,Ys,Ga)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new U,new U,new U,new U,new U,new U,new U,new U],ti=new U,Va=new ni,Xs=new U,qs=new U,Ys=new U,Wi=new U,Xi=new U,us=new U,Rr=new U,Ga=new U,Ha=new U,ds=new U,np=[1,0,0,0,1,0,0,0,1];function vl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),c=t.dot(ds),l=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var rn=new U,Wa=new bt,ip=0,Qt=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yd,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xf(t,this.array)}};var Xr=class extends Qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends Qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends Qt{constructor(t,e,n){super(new Float32Array(t),e,n)}},sp=new ni,Cr=new U,yl=new U,pi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(yl)),this.expandByPoint(Cr.copy(t.center).sub(yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rp=0,Hn=new he,Ml=new An,Zs=new U,On=new ni,Ir=new ni,ci=new U,Xa=new U,qa=new U,Je=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kf(t)?qr:Xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return Ml.lookAt(t),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,On.min),qa.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Xa.addVectors(On.min,Ir.min),qa.addVectors(On.max,Ir.max),On.expandByPoint(Xa),On.expandByPoint(qa)):(On.expandByPoint(Ir.min),On.expandByPoint(Ir.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ci.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ci));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ci.fromBufferAttribute(o,l),c&&(Zs.fromBufferAttribute(t,l),ci.add(Zs)),s=Math.max(s,n.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new U,c[R]=new U;let h=new U,d=new U,u=new U,f=new bt,x=new bt,y=new bt,p=new U,g=new U;function _(R,E,I){l[R]=l[E]=l[I]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),x.fromBufferAttribute(r,E),y.fromBufferAttribute(r,I),d.sub(h),u.sub(h),x.sub(f),y.sub(f);let O=1/(x.x*y.y-y.x*x.y);isFinite(O)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-x.y).multiplyScalar(O),g.copy(u).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar(O),o[R].add(p),o[E].add(p),o[I].add(p),c[R].add(g),c[E].add(g),c[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,E=S.length;R<E;++R){let I=S[R],O=I.start,D=I.count;for(let F=O,B=Math.min(t.count,O+D);F<B;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new U,v=new U,M=new U,m=new U;function w(R){M.fromBufferAttribute(s,R),m.copy(M);let E=o[R];b.copy(E),b.sub(M.multiplyScalar(M.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),v.crossVectors(m,E);let O=v.dot(c[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,O)}for(let R=0,E=n.count;R<E;++R)l[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let x=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ci.fromBufferAttribute(t,e),ci.normalize(),t.setXYZ(e,ci.x,ci.y,ci.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,x=0;for(let y=0,p=c.length;y<p;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let g=0;g<h;g++)u[x++]=l[f++]}return new Qt(u,h,d)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sl=new U,ap=new U,op=new de,ei=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sl.subVectors(n,e).cross(ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||op.getNormalMatrix(t),s=this.coplanarPoint(Sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cp=0,mi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=ur,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ii=new U,bl=new U,Ya=new U,Za=new U,Yr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bl.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(bl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),o=Za.dot(this.direction),c=-Za.dot(Ya),l=Za.lengthSq(),h=Math.abs(1-a*a),d,u,f,x;if(h>0)if(d=a*c-o,u=a*o-c,x=r*h,d>=0)if(u>=-x)if(u<=x){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=x?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bl).addScaledVector(Ya,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,x=e.x-a.x,y=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,S=n.z-a.z,b=Math.abs(c),v=Math.abs(l),M=Math.abs(h),m,w,R,E,I,O,D,F,B,$,k,J;if(b>=v&&b>=M?(R=c,O=d,B=x,J=g,c>=0?(m=l,w=h,E=u,I=f,D=y,F=p,$=_,k=S):(m=h,w=l,E=f,I=u,D=p,F=y,$=S,k=_)):v>=M?(R=l,O=u,B=y,J=_,l>=0?(m=h,w=c,E=f,I=d,D=p,F=x,$=S,k=g):(m=c,w=h,E=d,I=f,D=x,F=p,$=g,k=S)):(R=h,O=f,B=p,J=S,h>=0?(m=c,w=l,E=d,I=u,D=x,F=y,$=g,k=_):(m=l,w=c,E=u,I=d,D=y,F=x,$=_,k=g)),R===0)return null;let V=m/R,q=w/R,dt=1/R,ft=E-V*O,K=I-q*O,z=D-V*B,tt=F-q*B,ct=$-V*J,Ct=k-q*J,j=ct*tt-Ct*z,Lt=ft*Ct-K*ct,qt=z*K-tt*ft;if(s){if(j<0||Lt<0||qt<0)return null}else if((j<0||Lt<0||qt<0)&&(j>0||Lt>0||qt>0))return null;let Vt=j+Lt+qt;if(Vt===0)return null;let zt=dt*(j*O+Lt*B+qt*J);return(Vt>0?zt<0:zt>0)?null:this.at(zt/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gs=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new he,fs=new Yr,Ja=new pi,mu=new U,$a=new U,Ka=new U,Qa=new U,gu=new U,xu=new U,_u=new U,ja=new bt,to=new bt,eo=new bt,wl=new Pe,no=new Pe,vu=new U,io=new U,Mt=class extends An{constructor(t=new Je,e=new gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){no.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(wl.fromBufferAttribute(a[l],e),o?no.addScaledVector(wl,d):no.addScaledVector(wl.sub(n),d))}n.add(no)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(Ja.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Ja,mu)===null||fs.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),fs.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=u.length;x<y;x++){let p=u[x],g=a[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,v=S;b<v;b+=3){let M=o.getX(b),m=o.getX(b+1),w=o.getX(b+2);s=so(this,g,t,n,l,h,d,M,m,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=x,g=y;p<g;p+=3){let _=o.getX(p),S=o.getX(p+1),b=o.getX(p+2);s=so(this,a,t,n,l,h,d,_,S,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,y=u.length;x<y;x++){let p=u[x],g=a[p.materialIndex],_=Math.max(p.start,f.start),S=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,v=S;b<v;b+=3){let M=b,m=b+1,w=b+2;s=so(this,g,t,n,l,h,d,M,m,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let p=x,g=y;p<g;p+=3){let _=p,S=p+1,b=p+2;s=so(this,a,t,n,l,h,d,_,S,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function lp(i,t,e,n,s,r,a,o){let c;if(t.side===gn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===es,o),c===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(io);return l<e.near||l>e.far?null:{distance:l,point:io.clone(),object:i}}function so(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,$a),i.getVertexAttribute("position",c,Ka),i.getVertexAttribute("position",l,Qa);let h=lp(i,t,e,n,$a,Ka,Qa,vu);if(h){let d=new U;Wr.getBarycoord(vu,$a,Ka,Qa,d),s&&(i.getVertexAttribute("uv",o,ja),i.getVertexAttribute("uv",c,to),i.getVertexAttribute("uv",l,eo),h.uv=new bt().addScaledVector(ja,d.x).addScaledVector(to,d.y).addScaledVector(eo,d.z)),r&&(i.getVertexAttribute("uv1",o,ja),i.getVertexAttribute("uv1",c,to),i.getVertexAttribute("uv1",l,eo),h.uv1=new bt().addScaledVector(ja,d.x).addScaledVector(to,d.y).addScaledVector(eo,d.z)),a&&(i.getVertexAttribute("normal",o,gu),i.getVertexAttribute("normal",c,xu),i.getVertexAttribute("normal",l,_u),h.normal=new U().addScaledVector(gu,d.x).addScaledVector(xu,d.y).addScaledVector(_u,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new U,materialIndex:0};Wr.getNormal($a,Ka,Qa,u.normal),h.face=u,h.barycoord=d}return h}var Pr=new Pe,yu=new Pe,Mu=new Pe,Su=new Pe,Lr=new Pe,ro=new U,Al=new pi,bu=new he,Tl=new Yr,Zr=class extends Mt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pl,this.bindMatrix=new he,this.bindMatrixInverse=new he,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ni),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ro),this.boundingBox.expandByPoint(ro)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ro),this.boundingSphere.expandByPoint(ro)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(s),t.ray.intersectsSphere(Al)!==!1&&(bu.copy(s).invert(),Tl.copy(t.ray).applyMatrix4(bu),!(this.boundingBox!==null&&Tl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Tl)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Lr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Lr),n.x=Lr.x,n.y=Lr.y,n.z=Lr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Pe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Pl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;yu.fromBufferAttribute(s.attributes.skinIndex,t),Mu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Pr.copy(e),e.set(0,0,0,0)):(Pr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Pr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Mu.getComponent(r);if(a!==0){let o=yu.getComponent(r);Su.copy(Pr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Su,a)}}return e.isVector4&&(e.w=Pr.w),e.applyMatrix4(this.bindMatrixInverse)}},rr=class extends An{constructor(){super(),this.isBone=!0,this.type="Bone"}},gi=class extends mn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=He,h=He,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wu=new he,hp=new he,Jr=class i{constructor(t=[],e=[]){this.uuid=Es(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new he;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:hp;wu.multiplyMatrices(o,e[r]),wu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new gi(e,t,t,Un,En);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(re("Skeleton: No bone found with UUID:",r),a=new rr),this.bones.push(a),this.boneInverses.push(new he().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},xs=class extends Qt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new he,Au=new he,ao=[],Tu=new ni,up=new he,Dr=new Mt,Nr=new pi,$r=class extends Mt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,up)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Tu.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(Tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Js),Nr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Au.multiplyMatrices(n,Js),Dr.matrixWorld=Au,Dr.raycast(t,ao);for(let a=0,o=ao.length;a<o;a++){let c=ao[a];c.instanceId=r,c.object=this,e.push(c)}ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gi(new Float32Array(s*this.count),s,this.count,tc,En));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new pi,dp=new bt(.5,.5),oo=new U,Ji=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],x=r[8],y=r[9],p=r[10],g=r[11],_=r[12],S=r[13],b=r[14],v=r[15];if(s[0].setComponents(l-a,f-h,g-x,v-_).normalize(),s[1].setComponents(l+a,f+h,g+x,v+_).normalize(),s[2].setComponents(l+o,f+d,g+y,v+S).normalize(),s[3].setComponents(l-o,f-d,g-y,v-S).normalize(),n)s[4].setComponents(c,u,p,b).normalize(),s[5].setComponents(l-c,f-u,g-p,v-b).normalize();else if(s[4].setComponents(l-c,f-u,g-p,v-b).normalize(),e===Wn)s[5].setComponents(l+c,f+u,g+p,v+b).normalize();else if(e===er)s[5].setComponents(c,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=dp.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oo.x=s.normal.x>0?t.max.x:t.min.x,oo.y=s.normal.y>0?t.max.y:t.min.y,oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eu=new he,Io=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Kr=class extends mn{constructor(t=[],e=Ui,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Li=class extends mn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends mn{constructor(t,e,n=ri,s,r,a,o=He,c=He,l,h=ui,d=1){if(h!==ui&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends Di{constructor(t,e=ri,n=Ui,s,r,a=He,o=He,c,l=ui){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bn=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2));function x(y,p,g,_,S,b,v,M,m,w,R){let E=b/m,I=v/w,O=b/2,D=v/2,F=M/2,B=m+1,$=w+1,k=0,J=0,V=new U;for(let q=0;q<$;q++){let dt=q*I-D;for(let ft=0;ft<B;ft++){let K=ft*E-O;V[y]=K*_,V[p]=dt*S,V[g]=F,l.push(V.x,V.y,V.z),V[y]=0,V[p]=0,V[g]=M>0?1:-1,h.push(V.x,V.y,V.z),d.push(ft/m),d.push(1-q/w),k+=1}}for(let q=0;q<w;q++)for(let dt=0;dt<m;dt++){let ft=u+dt+B*q,K=u+dt+B*(q+1),z=u+(dt+1)+B*(q+1),tt=u+(dt+1)+B*q;c.push(ft,K,tt),c.push(K,z,tt),J+=6}o.addGroup(f,J,R),f+=J,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_s=class i extends Je{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,x=n*2+r,y=s+1,p=new U,g=new U;for(let _=0;_<=x;_++){let S=0,b=0,v=0,M=0;if(_<=n){let R=_/n,E=R*Math.PI/2;b=-h-t*Math.cos(E),v=t*Math.sin(E),M=-t*Math.cos(E),S=R*d}else if(_<=n+r){let R=(_-n)/r;b=-h+R*e,v=t,M=0,S=d+R*u}else{let R=(_-n-r)/n,E=R*Math.PI/2;b=h+t*Math.sin(E),v=t*Math.cos(E),M=t*Math.sin(E),S=d+u+R*d}let m=Math.max(0,Math.min(1,S/f)),w=0;_===0?w=-.5/s:_===x&&(w=.5/s);for(let R=0;R<=s;R++){let E=R/s,I=E*Math.PI*2,O=Math.sin(I),D=Math.cos(I);g.x=-v*D,g.y=b,g.z=v*O,o.push(g.x,g.y,g.z),p.set(-v*D,M,v*O),p.normalize(),c.push(p.x,p.y,p.z),l.push(E+w,m)}if(_>0){let R=(_-1)*y;for(let E=0;E<s;E++){let I=R+E,O=R+E+1,D=_*y+E,F=_*y+E+1;a.push(I,O,D),a.push(O,F,D)}}}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ta=class i extends Je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new U,h=new bt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_e=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],x=0,y=[],p=n/2,g=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(f,2));function _(){let b=new U,v=new U,M=0,m=(e-t)/n;for(let w=0;w<=r;w++){let R=[],E=w/r,I=E*(e-t)+t;for(let O=0;O<=s;O++){let D=O/s,F=D*c+o,B=Math.sin(F),$=Math.cos(F);v.x=I*B,v.y=-E*n+p,v.z=I*$,d.push(v.x,v.y,v.z),b.set(B,m,$).normalize(),u.push(b.x,b.y,b.z),f.push(D,1-E),R.push(x++)}y.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let E=y[R][w],I=y[R+1][w],O=y[R+1][w+1],D=y[R][w+1];(t>0||R!==0)&&(h.push(E,I,D),M+=3),(e>0||R!==r-1)&&(h.push(I,O,D),M+=3)}l.addGroup(g,M,0),g+=M}function S(b){let v=x,M=new bt,m=new U,w=0,R=b===!0?t:e,E=b===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,p*E,0),u.push(0,E,0),f.push(.5,.5),x++;let I=x;for(let O=0;O<=s;O++){let F=O/s*c+o,B=Math.cos(F),$=Math.sin(F);m.x=R*$,m.y=p*E,m.z=R*B,d.push(m.x,m.y,m.z),u.push(0,E,0),M.x=B*.5+.5,M.y=$*.5*E+.5,f.push(M.x,M.y),x++}for(let O=0;O<s;O++){let D=v+O,F=I+O;b===!0?h.push(F,F+1,D):h.push(F+1,F,D),w+=3}l.addGroup(g,w,b===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ea=class i extends _e{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new bt:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,c=new he;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ar=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Po=class extends ar{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ru=new U,Cu=new U,El=new gh,Rl=new gh,Cl=new gh,xi=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Cu.subVectors(s[0],s[1]).add(s[0]),l=Cu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ru.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ru),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),x<1e-4&&(x=y),p<1e-4&&(p=y),El.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,x,y,p),Rl.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,x,y,p),Cl.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,x,y,p)}else this.curveType==="catmullrom"&&(El.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Rl.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Cl.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(El.calc(c),Rl.calc(c),Cl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Iu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function fp(i,t){let e=1-i;return e*e*t}function pp(i,t){return 2*(1-i)*i*t}function mp(i,t){return i*i*t}function Fr(i,t,e,n){return fp(i,t)+pp(i,e)+mp(i,n)}function gp(i,t){let e=1-i;return e*e*e*t}function xp(i,t){let e=1-i;return 3*e*e*i*t}function _p(i,t){return 3*(1-i)*i*i*t}function vp(i,t){return i*i*i*t}function Or(i,t,e,n,s){return gp(i,t)+xp(i,e)+_p(i,n)+vp(i,s)}var na=class extends zn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(t,s.x,r.x,a.x,o.x),Or(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends zn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(t,s.x,r.x,a.x,o.x),Or(t,s.y,r.y,a.y,o.y),Or(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends zn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends zn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends zn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(t,s.x,r.x,a.x),Fr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends zn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(t,s.x,r.x,a.x),Fr(t,s.y,r.y,a.y),Fr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Iu(o,c.x,l.x,h.x,d.x),Iu(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},No=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:xi,CubicBezierCurve:na,CubicBezierCurve3:Lo,EllipseCurve:ar,LineCurve:ia,LineCurve3:Do,QuadraticBezierCurve:sa,QuadraticBezierCurve3:ra,SplineCurve:aa}),Uo=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new No[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new No[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oa=class extends Uo{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ia(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sa(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new na(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new ar(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vs=class extends oa{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new oa().fromJSON(s))}return this}};function yp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Td(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Ap(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,d=c;for(let u=e;u<s;u+=e){let f=i[u],x=i[u+1];f<o&&(o=f),x<c&&(c=x),f>h&&(h=f),x>d&&(d=x)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return ca(r,a,e,o,c,l,0),a}function Td(i,t,e,n,s){let r;if(s===Fp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Pu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Pu(a/n|0,i[a],i[a+1],r);return r&&or(r,r.next)&&(ha(r),r=r.next),r}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(or(e,e.next)||Ke(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ca(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ip(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Sp(i,n,s,r):Mp(i)){t.push(c.i,i.i,l.i),ha(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=bp(ys(i),t),ca(i,t,e,n,s,r,2)):a===2&&wp(i,t,e,n,s,r):ca(ys(i),t,e,n,s,r,1);break}}}function Mp(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=f&&Ur(s,o,r,c,a,l,x.x,x.y)&&Ke(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Sp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ke(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),x=Math.min(h,d,u),y=Math.max(o,c,l),p=Math.max(h,d,u),g=Fl(f,x,t,e,n),_=Fl(y,p,t,e,n),S=i.prevZ,b=i.nextZ;for(;S&&S.z>=g&&b&&b.z<=_;){if(S.x>=f&&S.x<=y&&S.y>=x&&S.y<=p&&S!==s&&S!==a&&Ur(o,h,c,d,l,u,S.x,S.y)&&Ke(S.prev,S,S.next)>=0||(S=S.prevZ,b.x>=f&&b.x<=y&&b.y>=x&&b.y<=p&&b!==s&&b!==a&&Ur(o,h,c,d,l,u,b.x,b.y)&&Ke(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=y&&S.y>=x&&S.y<=p&&S!==s&&S!==a&&Ur(o,h,c,d,l,u,S.x,S.y)&&Ke(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=y&&b.y>=x&&b.y<=p&&b!==s&&b!==a&&Ur(o,h,c,d,l,u,b.x,b.y)&&Ke(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function bp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!or(n,s)&&Rd(n,e,e.next,s)&&la(n,s)&&la(s,n)&&(t.push(n.i,e.i,s.i),ha(e),ha(e.next),e=i=s),e=e.next}while(e!==i);return ys(e)}function wp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dp(a,o)){let c=Cd(a,o);a=ys(a,a.next),c=ys(c,c.next),ca(a,t,e,n,s,r,0),ca(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ap(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Td(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Lp(l))}s.sort(Tp);for(let r=0;r<s.length;r++)e=Ep(s[r],e);return e}function Tp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ep(i,t){let e=Rp(i,t);if(!e)return t;let n=Cd(e,i);return ys(n,n.next),ys(e,e.next)}function Rp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(or(i,e))return e;do{if(or(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ed(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);la(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Cp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Cp(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function Ip(i,t,e,n){let s=i;do s.z===0&&(s.z=Fl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pp(s)}function Pp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Fl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Lp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ed(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ur(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ed(i,t,e,n,s,r,a,o)}function Dp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Np(i,t)&&(la(i,t)&&la(t,i)&&Up(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||or(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function or(i,t){return i.x===t.x&&i.y===t.y}function Rd(i,t,e,n){let s=lo(Ke(i,t,e)),r=lo(Ke(i,t,n)),a=lo(Ke(e,n,i)),o=lo(Ke(e,n,t));return!!(s!==r&&a!==o||s===0&&co(i,e,t)||r===0&&co(i,n,t)||a===0&&co(e,i,n)||o===0&&co(e,t,n))}function co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function lo(i){return i>0?1:i<0?-1:0}function Np(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function la(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function Up(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cd(i,t){let e=Ol(i.i,i.x,i.y),n=Ol(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pu(i,t,e,n){let s=Ol(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ol(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Bl=class{static triangulate(t,e,n=2){return yp(t,e,n)}},ms=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Lu(t),Du(n,t);let a=t.length;e.forEach(Lu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Du(n,e[c]);let o=Bl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Lu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Du(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var cr=class i extends Je{constructor(t=new vs([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Op,S,b=!1,v,M,m,w;if(g){S=g.getSpacedPoints(h),b=!0,u=!1;let et=g.isCatmullRomCurve3?g.closed:!1;v=g.computeFrenetFrames(h,et),M=new U,m=new U,w=new U}u||(p=0,f=0,x=0,y=0);let R=o.extractPoints(l),E=R.shape,I=R.holes;!ms.isClockWise(E)&&(E=E.reverse());for(let et=0,xt=I.length;et<xt;et++){let pt=I[et];ms.isClockWise(pt)&&(I[et]=pt.reverse())}function D(et){let pt=10000000000000001e-36,At=et[0];for(let _t=1;_t<=et.length;_t++){let Ut=_t%et.length,Ot=et[Ut],ce=Ot.x-At.x,fe=Ot.y-At.y,xe=ce*ce+fe*fe,P=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(At.x),Math.abs(At.y)),le=pt*P*P;if(xe<=le){et.splice(Ut,1),_t--;continue}At=Ot}}D(E),I.forEach(D);let F=I.length,B=E;for(let et=0;et<F;et++){let xt=I[et];E=E.concat(xt)}function $(et,xt,pt){return xt||ae("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(xt,pt)}let k=E.length;function J(et,xt,pt){let At,_t,Ut,Ot=et.x-xt.x,ce=et.y-xt.y,fe=pt.x-et.x,xe=pt.y-et.y,P=Ot*Ot+ce*ce,le=Ot*xe-ce*fe;if(Math.abs(le)>Number.EPSILON){let kt=Math.sqrt(P),me=Math.sqrt(fe*fe+xe*xe),gt=xt.x-ce/kt,ye=xt.y+Ot/kt,Ft=pt.x-xe/me,Yt=pt.y+fe/me,C=((Ft-gt)*xe-(Yt-ye)*fe)/(Ot*xe-ce*fe);At=gt+Ot*C-et.x,_t=ye+ce*C-et.y;let A=At*At+_t*_t;if(A<=2)return new bt(At,_t);Ut=Math.sqrt(A/2)}else{let kt=!1;Ot>Number.EPSILON?fe>Number.EPSILON&&(kt=!0):Ot<-Number.EPSILON?fe<-Number.EPSILON&&(kt=!0):Math.sign(ce)===Math.sign(xe)&&(kt=!0),kt?(At=-ce,_t=Ot,Ut=Math.sqrt(P)):(At=Ot,_t=ce,Ut=Math.sqrt(P/2))}return new bt(At/Ut,_t/Ut)}let V=[];for(let et=0,xt=B.length,pt=xt-1,At=et+1;et<xt;et++,pt++,At++)pt===xt&&(pt=0),At===xt&&(At=0),V[et]=J(B[et],B[pt],B[At]);let q=[],dt,ft=V.concat();for(let et=0,xt=F;et<xt;et++){let pt=I[et];dt=[];for(let At=0,_t=pt.length,Ut=_t-1,Ot=At+1;At<_t;At++,Ut++,Ot++)Ut===_t&&(Ut=0),Ot===_t&&(Ot=0),dt[At]=J(pt[At],pt[Ut],pt[Ot]);q.push(dt),ft=ft.concat(dt)}let K;if(p===0)K=ms.triangulateShape(B,I);else{let et=[],xt=[];for(let pt=0;pt<p;pt++){let At=pt/p,_t=f*Math.cos(At*Math.PI/2),Ut=x*Math.sin(At*Math.PI/2)+y;for(let Ot=0,ce=B.length;Ot<ce;Ot++){let fe=$(B[Ot],V[Ot],Ut);Lt(fe.x,fe.y,-_t),At===0&&et.push(fe)}for(let Ot=0,ce=F;Ot<ce;Ot++){let fe=I[Ot];dt=q[Ot];let xe=[];for(let P=0,le=fe.length;P<le;P++){let kt=$(fe[P],dt[P],Ut);Lt(kt.x,kt.y,-_t),At===0&&xe.push(kt)}At===0&&xt.push(xe)}}K=ms.triangulateShape(et,xt)}let z=K.length,tt=x+y;for(let et=0;et<k;et++){let xt=u?$(E[et],ft[et],tt):E[et];b?(m.copy(v.normals[0]).multiplyScalar(xt.x),M.copy(v.binormals[0]).multiplyScalar(xt.y),w.copy(S[0]).add(m).add(M),Lt(w.x,w.y,w.z)):Lt(xt.x,xt.y,0)}for(let et=1;et<=h;et++)for(let xt=0;xt<k;xt++){let pt=u?$(E[xt],ft[xt],tt):E[xt];b?(m.copy(v.normals[et]).multiplyScalar(pt.x),M.copy(v.binormals[et]).multiplyScalar(pt.y),w.copy(S[et]).add(m).add(M),Lt(w.x,w.y,w.z)):Lt(pt.x,pt.y,d/h*et)}for(let et=p-1;et>=0;et--){let xt=et/p,pt=f*Math.cos(xt*Math.PI/2),At=x*Math.sin(xt*Math.PI/2)+y;for(let _t=0,Ut=B.length;_t<Ut;_t++){let Ot=$(B[_t],V[_t],At);Lt(Ot.x,Ot.y,d+pt)}for(let _t=0,Ut=I.length;_t<Ut;_t++){let Ot=I[_t];dt=q[_t];for(let ce=0,fe=Ot.length;ce<fe;ce++){let xe=$(Ot[ce],dt[ce],At);b?Lt(xe.x,xe.y+S[h-1].y,S[h-1].x+pt):Lt(xe.x,xe.y,d+pt)}}}ct(),Ct();function ct(){let et=s.length/3;if(u){let xt=0,pt=k*xt;for(let At=0;At<z;At++){let _t=K[At];qt(_t[2]+pt,_t[1]+pt,_t[0]+pt)}xt=h+p*2,pt=k*xt;for(let At=0;At<z;At++){let _t=K[At];qt(_t[0]+pt,_t[1]+pt,_t[2]+pt)}}else{for(let xt=0;xt<z;xt++){let pt=K[xt];qt(pt[2],pt[1],pt[0])}for(let xt=0;xt<z;xt++){let pt=K[xt];qt(pt[0]+k*h,pt[1]+k*h,pt[2]+k*h)}}n.addGroup(et,s.length/3-et,0)}function Ct(){let et=s.length/3,xt=0;j(B,xt),xt+=B.length;for(let pt=0,At=I.length;pt<At;pt++){let _t=I[pt];j(_t,xt),xt+=_t.length}n.addGroup(et,s.length/3-et,1)}function j(et,xt){let pt=et.length;for(;--pt>=0;){let At=pt,_t=pt-1;_t<0&&(_t=et.length-1);for(let Ut=0,Ot=h+p*2;Ut<Ot;Ut++){let ce=k*Ut,fe=k*(Ut+1),xe=xt+At+ce,P=xt+_t+ce,le=xt+_t+fe,kt=xt+At+fe;Vt(xe,P,le,kt)}}}function Lt(et,xt,pt){c.push(et),c.push(xt),c.push(pt)}function qt(et,xt,pt){zt(et),zt(xt),zt(pt);let At=s.length/3,_t=_.generateTopUV(n,s,At-3,At-2,At-1);Gt(_t[0]),Gt(_t[1]),Gt(_t[2])}function Vt(et,xt,pt,At){zt(et),zt(xt),zt(At),zt(xt),zt(pt),zt(At);let _t=s.length/3,Ut=_.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Gt(Ut[0]),Gt(Ut[1]),Gt(Ut[3]),Gt(Ut[1]),Gt(Ut[2]),Gt(Ut[3])}function zt(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function Gt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new No[s.type]().fromJSON(s)),new i(n,t.options)}},Op={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new bt(r,a),new bt(o,c),new bt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],x=t[s*3+2],y=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new bt(a,1-c),new bt(l,1-d),new bt(u,1-x),new bt(y,1-g)]:[new bt(o,1-c),new bt(h,1-d),new bt(f,1-x),new bt(p,1-g)]}};function Bp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ms=class i extends Je{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,d=new U,u=new bt,f=new U,x=new U,y=new U,p=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-p,f.z=g*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(x)}for(let _=0;_<=e;_++){let S=n+_*h*s,b=Math.sin(S),v=Math.cos(S);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*b,d.y=t[M].y,d.z=t[M].x*v,a.push(d.x,d.y,d.z),u.x=_/e,u.y=M/(t.length-1),o.push(u.x,u.y);let m=c[3*M+0]*b,w=c[3*M+1],R=c[3*M+0]*v;l.push(m,w,R)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let b=S+_*t.length,v=b,M=b+t.length,m=b+t.length+1,w=b+1;r.push(v,M,w),r.push(m,w,M)}this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ii=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],x=[],y=[],p=[];for(let g=0;g<h;g++){let _=g*u-a;for(let S=0;S<l;S++){let b=S*d-r;x.push(b,-_,0),y.push(0,0,1),p.push(S/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let S=_+l*g,b=_+l*(g+1),v=_+1+l*(g+1),M=_+1+l*g;f.push(S,b,M),f.push(b,v,M)}this.setIndex(f),this.setAttribute("position",new Ce(x,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var si=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new U,u=new U,f=[],x=[],y=[],p=[];for(let g=0;g<=n;g++){let _=[],S=g/n,b=a+S*o,v=t*Math.cos(b),M=Math.sqrt(t*t-v*v),m=0;g===0&&a===0?m=.5/e:g===n&&c===Math.PI&&(m=-.5/e);for(let w=0;w<=e;w++){let R=w/e,E=s+R*r;d.x=-M*Math.cos(E),d.y=v,d.z=M*Math.sin(E),x.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(R+m,1-S),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let S=h[g][_+1],b=h[g][_],v=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&f.push(S,b,M),(g!==n-1||c<Math.PI)&&f.push(b,v,M)}this.setIndex(f),this.setAttribute("position",new Ce(x,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _i=class i extends Je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new U,f=new U,x=new U;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),x.subVectors(f,u).normalize(),h.push(x.x,x.y,x.z),d.push(g/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let g=(s+1)*y+p-1,_=(s+1)*(y-1)+p-1,S=(s+1)*(y-1)+p,b=(s+1)*y+p;c.push(g,_,b),c.push(_,S,b)}this.setIndex(c),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ni=class i extends Je{constructor(t=new ra(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,c=new U,l=new bt,h=new U,d=[],u=[],f=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(f,2));function y(){for(let S=0;S<e;S++)p(S);p(r===!1?e:0),_(),g()}function p(S){h=t.getPointAt(S/e,h);let b=a.normals[S],v=a.binormals[S];for(let M=0;M<=s;M++){let m=M/s*Math.PI*2,w=Math.sin(m),R=-Math.cos(m);c.x=R*b.x+w*v.x,c.y=R*b.y+w*v.y,c.z=R*b.z+w*v.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let b=1;b<=s;b++){let v=(s+1)*(S-1)+(b-1),M=(s+1)*S+(b-1),m=(s+1)*S+b,w=(s+1)*(S-1)+b;x.push(v,M,w),x.push(M,m,w)}}function _(){for(let S=0;S<=e;S++)for(let b=0;b<=s;b++)l.x=S/e,l.y=b/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new No[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ua=class extends mi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new oe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nu(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var Id={clone:Rs,merge:Rn},kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fo=class extends qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},we=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vi=class extends we{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var da=class extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$i=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oo=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ho(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nl:r=t,o=2*e-n;break;case Ul:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nl:a=t,c=2*n-e;break;case Ul:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),y=x*x,p=y*x,g=-u*p+2*u*y-u*x,_=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*x+1,S=(-1-f)*p+(1.5+f)*y+.5*x,b=f*p-f*y;for(let v=0;v!==o;++v)r[v]=g*a[h+v]+_*a[l+v]+S*a[c+v]+b*a[d+v];return r}},zo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},ko=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vo=class extends Ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-e)/(s-e),y=1-x;for(let p=0;p!==o;++p)r[p]=a[l+p]*y+a[c+p]*x;return r}let u=o*2,f=t-1;for(let x=0;x!==o;++x){let y=a[l+x],p=a[c+x],g=f*u+x*2,_=d[g],S=d[g+1],b=t*u+x*2,v=h[b],M=h[b+1],m=Hp(n,e,_,v,s);r[x]=Pd(m,y,S,M,p)}return r}};function Pd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Gp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Hp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Pd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Gp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ho(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case Ao:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break;case Ll:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ho(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ho(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ae("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ae("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Gf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ae("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let x=0;x!==n;++x){let y=e[d+x];if(y!==e[u+x]||y!==e[f+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Ao;var Qi=class extends kn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Br;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="color";var Ho=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="number";var Wo=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ke.slerpFlat(r,0,a,l-o,a,l,c);return r}},fa=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends kn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Br;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="vector";var qo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],x=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ld=new qo,Yo=class{constructor(t){this.manager=t!==void 0?t:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Il=new he,Ou=new U,Bu=new U,ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Il,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uo=new U,fo=new ke,li=new U,ga=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uo,fo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(uo,fo,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new U,zu=new bt,ku=new bt,bn=class extends ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,zu,ku),e.subVectors(ku,zu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zl=class extends ma{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},xa=class extends pa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ts=class extends ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kl=class extends ma{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new kl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _a=class extends Je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ks=-90,Qs=1,lr=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Ks,Qs,t,e);s.layers=this.layers,this.add(s);let r=new bn(Ks,Qs,t,e);r.layers=this.layers,this.add(r);let a=new bn(Ks,Qs,t,e);a.layers=this.layers,this.add(a);let o=new bn(Ks,Qs,t,e);o.layers=this.layers,this.add(o);let c=new bn(Ks,Qs,t,e);c.layers=this.layers,this.add(c);let l=new bn(Ks,Qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Zo=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _h="\\[\\]\\.:\\/",Wp=new RegExp("["+_h+"]","g"),vh="[^"+_h+"]",Xp="[^"+_h.replace("\\.","")+"]",qp=/((?:WC+[\/:])*)/.source.replace("WC",vh),Yp=/(WCOD+)?/.source.replace("WCOD",Xp),Zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),Jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),$p=new RegExp("^"+qp+Yp+Zp+Jp+"$"),Kp=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],Vl=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wp,"")}static parseTrackName(t){let e=$p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(n)||po.includes(e.objectIndex)||po.includes(s)||po.includes(r)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Vl;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var Gl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function yh(i,t,e,n){let s=Qp(n);switch(e){case oh:return i*t;case tc:return i*t/s.components*s.byteLength;case ec:return i*t/s.components*s.byteLength;case ss:return i*t*2/s.components*s.byteLength;case nc:return i*t*2/s.components*s.byteLength;case ch:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case dr:return i*t*4/s.components*s.byteLength;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:case ac:return Math.max(i,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(t,8)/2;case oc:case cc:case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lc:case Ta:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qp(i){switch(i){case Nn:case ih:return{byteLength:1,components:1};case is:case sh:case Vn:return{byteLength:2,components:1};case Qo:case jo:return{byteLength:2,components:4};case ri:case Ko:case En:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tm(i){let t=new WeakMap;function e(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let x=1;x<u.length;x++){let y=u[f],p=u[x];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,u[f]=p)}u.length=f+1;for(let x=0,y=u.length;x<y;x++){let p=u[x];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qm=`#ifdef USE_ANISOTROPY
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,Qm=`uniform sampler2D dfgLUT;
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
}`,jm=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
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
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`float getShadowMask() {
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
}`,k0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform float backgroundBlurriness;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,lg=`#define DISTANCE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,Sg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Tg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Rg=`uniform float size;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Lg=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:em,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:am,aomap_fragment:om,aomap_pars_fragment:cm,batching_pars_vertex:lm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:dm,bsdfs:fm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:vm,color_fragment:ym,color_pars_fragment:Mm,color_pars_vertex:Sm,color_vertex:bm,common:wm,defaultnormal_vertex:Am,displacementmap_pars_vertex:Tm,displacementmap_vertex:Em,emissivemap_fragment:Rm,emissivemap_pars_fragment:Cm,colorspace_fragment:Im,colorspace_pars_fragment:Pm,envmap_fragment:Lm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Nm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:qm,envmap_vertex:Fm,fog_vertex:Om,fog_pars_vertex:Bm,fog_fragment:zm,fog_pars_fragment:km,gradientmap_pars_fragment:Vm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:Ym,lights_toon_pars_fragment:Zm,lights_phong_fragment:Jm,lights_phong_pars_fragment:$m,lights_physical_fragment:Km,lights_physical_pars_fragment:Qm,lights_fragment_begin:jm,lights_fragment_maps:t0,lights_fragment_end:e0,lightprobes_pars_fragment:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:r0,logdepthbuf_vertex:a0,map_fragment:o0,map_pars_fragment:c0,map_particle_fragment:l0,map_particle_pars_fragment:h0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:d0,morphinstance_vertex:f0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:g0,morphtarget_vertex:x0,normal_fragment_begin:_0,normal_fragment_maps:v0,normal_pars_fragment:y0,normal_pars_vertex:M0,normal_vertex:S0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:T0,iridescence_pars_fragment:E0,opaque_fragment:R0,packing:C0,premultiplied_alpha_fragment:I0,project_vertex:P0,dithering_fragment:L0,dithering_pars_fragment:D0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:U0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:O0,shadowmap_vertex:B0,shadowmask_pars_fragment:z0,skinbase_vertex:k0,skinning_pars_vertex:V0,skinning_vertex:G0,skinnormal_vertex:H0,specularmap_fragment:W0,specularmap_pars_fragment:X0,tonemapping_fragment:q0,tonemapping_pars_fragment:Y0,transmission_fragment:Z0,transmission_pars_fragment:J0,uv_pars_fragment:$0,uv_pars_vertex:K0,uv_vertex:Q0,worldpos_vertex:j0,background_vert:tg,background_frag:eg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:ag,depth_frag:og,distance_vert:cg,distance_frag:lg,equirect_vert:hg,equirect_frag:ug,linedashed_vert:dg,linedashed_frag:fg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:xg,meshmatcap_vert:_g,meshmatcap_frag:vg,meshnormal_vert:yg,meshnormal_frag:Mg,meshphong_vert:Sg,meshphong_frag:bg,meshphysical_vert:wg,meshphysical_frag:Ag,meshtoon_vert:Tg,meshtoon_frag:Eg,points_vert:Rg,points_frag:Cg,shadow_vert:Ig,shadow_frag:Pg,sprite_vert:Lg,sprite_frag:Dg},Pa=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:ws});r.uniforms.tEquirect.value=e;let a=new Mt(s,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=pn),new lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new Mt(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oc(i,t,e){return new Pa(i,{minFilter:Fi,generateMipmaps:t,type:Vn,colorSpace:zr,depthBuffer:e})}function mr(i,t,e){return new qn({name:i,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:gn,blending:ws,depthTest:!1,depthWrite:!1})}function Dd(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nd(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ng=256,Ud=256,Ug=512,bh=class{constructor(t){this._cubeMapGenerator=new Fc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Dc(6/r),16),Ng),o=Math.min(2*a,Ud),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Oc(a,!1,!1),n.texture.minFilter=pn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Fg());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dc(s),Ud),Ug);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Fg(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Bt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},bi={basic:{uniforms:Rn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Rn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Rn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Rn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Rn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new oe(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Rn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Rn([Bt.points,Bt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Rn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Rn([Bt.common,Bt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Rn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Rn([Bt.sprite,Bt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:Rn([Bt.common,Bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:Rn([Bt.lights,Bt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};bi.physical={uniforms:Rn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Nc={r:0,b:0,g:0},Og=new he,ef=new de;ef.set(-1,0,0,0,1,0,0,0,1);function Bg(i,t,e,n,s,r){let a=new oe(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,x=null;function y(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let m=M.mapping;(m===Ui||m===ns||m===ya||m===Ma)&&v.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(v):M=t.get(M)}return M}function p(v){let M=v.background,m=f.get(v);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(v,m));let w=v.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==w){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new bh(i)),m.renderTarget=x.fromTexture(M,w,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function g(v){let M=!1,m=y(v);m===null?S(a,o):m&&m.isColor&&(S(m,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,M){let m=y(M);m&&m.isCubeTexture?(l===void 0&&(l=new Mt(new Bn(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Rs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ef),l.material.toneMapped=Ee.getTransfer(m.colorSpace)!==Be,(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new Mt(new ii(2,2),new qn({name:"BackgroundMaterial",uniforms:Rs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(m.colorSpace)!==Be,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function S(v,M){v.getRGB(Nc,xh(i)),e.buffers.color.setClear(Nc.r,Nc.g,Nc.b,M,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,S(a,o)},render:g,addToRenderList:_,dispose:b}}function zg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,O,D,F,B){let $=!1,k=d(I,F,D,O);r!==k&&(r=k,l(r.object)),$=f(I,F,D,B),$&&x(I,F,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(I,O,D,F),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,O,D,F){let B=F.wireframe===!0,$=n[O.id];$===void 0&&($={},n[O.id]=$);let k=I.isInstancedMesh===!0?I.id:0,J=$[k];J===void 0&&(J={},$[k]=J);let V=J[D.id];V===void 0&&(V={},J[D.id]=V);let q=V[B];return q===void 0&&(q=u(c()),V[B]=q),q}function u(I){let O=[],D=[],F=[];for(let B=0;B<e;B++)O[B]=0,D[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:F,object:I,attributes:{},index:null}}function f(I,O,D,F){let B=r.attributes,$=O.attributes,k=0,J=D.getAttributes();for(let V in J)if(J[V].location>=0){let dt=B[V],ft=$[V];if(ft===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(ft=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(ft=I.instanceColor)),dt===void 0||dt.attribute!==ft||ft&&dt.data!==ft.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function x(I,O,D,F){let B={},$=O.attributes,k=0,J=D.getAttributes();for(let V in J)if(J[V].location>=0){let dt=$[V];dt===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(dt=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(dt=I.instanceColor));let ft={};ft.attribute=dt,dt&&dt.data&&(ft.data=dt.data),B[V]=ft,k++}r.attributes=B,r.attributesNum=k,r.index=F}function y(){let I=r.newAttributes;for(let O=0,D=I.length;O<D;O++)I[O]=0}function p(I){g(I,0)}function g(I,O){let D=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;D[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),B[I]!==O&&(i.vertexAttribDivisor(I,O),B[I]=O)}function _(){let I=r.newAttributes,O=r.enabledAttributes;for(let D=0,F=O.length;D<F;D++)O[D]!==I[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function S(I,O,D,F,B,$,k){k===!0?i.vertexAttribIPointer(I,O,D,B,$):i.vertexAttribPointer(I,O,D,F,B,$)}function b(I,O,D,F){y();let B=F.attributes,$=D.getAttributes(),k=O.defaultAttributeValues;for(let J in $){let V=$[J];if(V.location>=0){let q=B[J];if(q===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let dt=q.normalized,ft=q.itemSize,K=t.get(q);if(K===void 0)continue;let z=K.buffer,tt=K.type,ct=K.bytesPerElement,Ct=tt===i.INT||tt===i.UNSIGNED_INT||q.gpuType===Ko;if(q.isInterleavedBufferAttribute){let j=q.data,Lt=j.isInterleavedBuffer===!0?j.stride:j.itemSize,qt=q.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let Vt=0;Vt<V.locationSize;Vt++)g(V.location+Vt,j.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Vt=0;Vt<V.locationSize;Vt++)p(V.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Vt=0;Vt<V.locationSize;Vt++)S(V.location+Vt,ft/V.locationSize,tt,dt,Lt*ct,(qt+ft/V.locationSize*Vt)*ct,Ct)}else{if(q.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)g(V.location+j,q.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let j=0;j<V.locationSize;j++)p(V.location+j);i.bindBuffer(i.ARRAY_BUFFER,z);for(let j=0;j<V.locationSize;j++)S(V.location+j,ft/V.locationSize,tt,dt,ft*ct,ft/V.locationSize*j*ct,Ct)}}else if(k!==void 0){let dt=k[J];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(V.location,dt);break;case 3:i.vertexAttrib3fv(V.location,dt);break;case 4:i.vertexAttrib4fv(V.location,dt);break;default:i.vertexAttrib1fv(V.location,dt)}}}}_()}function v(){R();for(let I in n){let O=n[I];for(let D in O){let F=O[D];for(let B in F){let $=F[B];for(let k in $)h($[k].object),delete $[k];delete F[B]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let O=n[I.id];for(let D in O){let F=O[D];for(let B in F){let $=F[B];for(let k in $)h($[k].object),delete $[k];delete F[B]}}delete n[I.id]}function m(I){for(let O in n){let D=n[O];for(let F in D){let B=D[F];if(B[I.id]===void 0)continue;let $=B[I.id];for(let k in $)h($[k].object),delete $[k];delete B[I.id]}}}function w(I){for(let O in n){let D=n[O],F=I.isInstancedMesh===!0?I.id:0,B=D[F];if(B!==void 0){for(let $ in B){let k=B[$];for(let J in k)h(k[J].object),delete k[J];delete B[$]}delete D[F],Object.keys(D).length===0&&delete n[O]}}}function R(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function kg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Un&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Nn&&m!==En&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(re("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:b,maxSamples:v,samples:M}}function Gg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,o=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,S=_*4,b=g.clippingState||null;c.value=b,b=h(x,u,S,f);for(let v=0;v!==S;++v)b[v]=e[v];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,x){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=c.value,x!==!0||p===null){let g=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,b=f;S!==y;++S,b+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var Fd=256,Hg=3,Wg=20,nf=256,sf=16,Xg=3,qg=new U,Yg=new oe,pr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=qg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,x=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Yg));let p=new lr(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=x,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fd,Dc(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===ns?this._setSize(t.image.length===0?Fd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Oc(t,!1,!1),n=Math.log2(t)-Hg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zg(),this._integrationMaterial=Jg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Xg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(nf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$g());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Zg(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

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
	`)}function Jg(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sf}},`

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
	`)}function $g(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wg}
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
	`)}function Kg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ya||f===Ma)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new Pa(x.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===ya||f===Ma,y=f===Ui||f===ns;if(x||y){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new pr(i)),p=x?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return x&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new pr(i)),p=x?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===ya?u.mapping=Ui:f===Ma&&(u.mapping=ns),u}function c(u){let f=0,x=6;for(let y=0;y<x;y++)u[y]!==void 0&&f++;return f===x}function l(u){let f=u.target;f.removeEventListener("dispose",l);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Qg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function jg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(x){let y=x.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function d(x){let y=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let _=y!==null?y.count:p.count-1,S=p.count>=65535?qr:Xr,b=new S(Math.ceil(_/3)*6,1),v=b.array;if(y!==null){let m=y.array;g=y.version;for(let w=0,R=0;w<_;w+=3){let E=m[w+0],I=m[w+1],O=m[w+2];v[R++]=E,v[R++]=I,v[R++]=I,v[R++]=O,v[R++]=O,v[R++]=E}}else{g=p.version;for(let m=0,w=0;m<_;m+=3){let R=m+0,E=m+1,I=m+2;v[w++]=R,v[w++]=E,v[w++]=E,v[w++]=I,v[w++]=I,v[w++]=R}}b.version=g;let M=r.get(x);M&&t.remove(M),r.set(x,b)}function u(x){let y=r.get(x);if(y){let p=x.index;p!==null&&y.version<p.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function tx(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ex(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nx(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let R=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;f===!0&&(S=1),x===!0&&(S=2),y===!0&&(S=3);let b=o.attributes.position.count*S,v=1;b>t.maxTextureSize&&(v=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*v*4*d),m=new Gr(M,b,v,d);m.type=En,m.needsUpdate=!0;let w=S*4;for(let E=0;E<d;E++){let I=p[E],O=g[E],D=_[E],F=b*v*4*E;for(let B=0;B<I.count;B++){let $=B*w;f===!0&&(s.fromBufferAttribute(I,B),M[F+$+0]=s.x,M[F+$+1]=s.y,M[F+$+2]=s.z,M[F+$+3]=0),x===!0&&(s.fromBufferAttribute(O,B),M[F+$+4]=s.x,M[F+$+5]=s.y,M[F+$+6]=s.z,M[F+$+7]=0),y===!0&&(s.fromBufferAttribute(D,B),M[F+$+8]=s.x,M[F+$+9]=s.y,M[F+$+10]=s.z,M[F+$+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new bt(b,v)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let x=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ix(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var sx={[Jl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[Kl]:"CINEON_TONE_MAPPING",[Ql]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[va]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function rx(i,t,e,n,s,r){let a=new Ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Je;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let d=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Mt(h,d),f=new ts(-1,1,1,-1,0,1),x=null,y=null,p=!1,g,_=null,S=[],b=!1,v=performance.now();this.setSize=function(M,m){a.setSize(M,m),o!==null&&o.setSize(M,m),c!==null&&c.setSize(M,m);for(let w=0;w<S.length;w++){let R=S[w];R.setSize&&R.setSize(M,m)}},this.setEffects=function(M){S=M,b=S.length>0&&S[0].isRenderPass===!0;let m=a.width,w=a.height;S.length>0&&o===null&&(o=new Ln(m,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(m,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&l===null&&(l=new Di(m,w),r===!0&&(l.format=Mi,l.type=Ts)),a.dispose(),a.depthTexture=R?l:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<S.length;E++){let I=S[E];I.setSize&&I.setSize(m,w),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(M,m){if(p||M.toneMapping===yi&&S.length===0)return!1;if(_=m,m!==null){let w=m.width,R=m.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return b===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=yi,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,p=!0;let m=performance.now(),w=(m-v)/1e3;v=m;let R=a,E=o;for(let I=0;I<S.length;I++){let O=S[I];O.enabled!==!1&&(O.render(M,E,R,w),O.needsSwap!==!1&&(R=E,E=E===o?c:o))}if(x!==M.outputColorSpace||y!==M.toneMapping){x=M.outputColorSpace,y=M.toneMapping,d.defines={},Ee.getTransfer(x)===Be&&(d.defines.SRGB_TRANSFER="");let I=sx[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(_),M.render(u,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var rf=new mn,af=new Di(1,1),of=new Qr(1),cf=new Gr,lf=new Co,hf=new Kr,Od=[],Bd=[],zd=new Float32Array(16),kd=new Float32Array(9),Vd=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Od[s];if(r===void 0&&(r=new Float32Array(s),Od[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zc(i,t){let e=Bd[t];e===void 0&&(e=new Int32Array(t),Bd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;Vd.set(n),i.uniformMatrix2fv(this.addr,!1,Vd),hn(e,n)}}function ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;kd.set(n),i.uniformMatrix3fv(this.addr,!1,kd),hn(e,n)}}function dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;zd.set(n),i.uniformMatrix4fv(this.addr,!1,zd),hn(e,n)}}function fx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function kc(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kc(af):r=rf,e.setTexture2D(t||r,s)}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lf,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kc(of):r=hf,e.setTextureCube(t||r,s)}function wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cf,s)}function Ax(i){switch(i){case 5126:return ax;case 35664:return ox;case 35665:return cx;case 35666:return lx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return wx}}function Tx(i,t){i.uniform1fv(this.addr,t)}function Ex(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function Rx(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function Cx(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ix(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Px(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lx(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dx(i,t){i.uniform1iv(this.addr,t)}function Nx(i,t){i.uniform2iv(this.addr,t)}function Ux(i,t){i.uniform3iv(this.addr,t)}function Fx(i,t){i.uniform4iv(this.addr,t)}function Ox(i,t){i.uniform1uiv(this.addr,t)}function Bx(i,t){i.uniform2uiv(this.addr,t)}function zx(i,t){i.uniform3uiv(this.addr,t)}function kx(i,t){i.uniform4uiv(this.addr,t)}function Vx(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kc(af):a=rf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Gx(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lf,r[a])}function Hx(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=kc(of):a=hf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Wx(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cf,r[a])}function Xx(i){switch(i){case 5126:return Tx;case 35664:return Ex;case 35665:return Rx;case 35666:return Cx;case 35674:return Ix;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ax(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xx(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Gd(i,t){i.seq.push(t),i.map[t.id]=t}function qx(i,t,e){let n=i.name,s=n.length;for(Mh.lastIndex=0;;){let r=Mh.exec(n),a=Mh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Gd(e,l===void 0?new wh(o,i,t):new Ah(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Th(o),Gd(e,d)),e=d}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);qx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Hd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yx=37297,Zx=0;function Jx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Wd=new de;function $x(i){Ee._getMatrix(Wd,Ee.workingColorSpace,i);let t=`mat3( ${Wd.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Jx(i.getShaderSource(t),o)}else return r}function Kx(i,t){let e=$x(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qx={[Jl]:"Linear",[$l]:"Reinhard",[Kl]:"Cineon",[Ql]:"ACESFilmic",[th]:"AgX",[va]:"Neutral",[jl]:"Custom"};function jx(i,t){let e=Qx[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uc=new U;function t_(){Ee.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function n_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ia(i){return i!==""}function qd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(s_,r_)}function r_(i,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eh(e)}var a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(i){return i.replace(a_,o_)}function o_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var c_={[bs]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function l_(i){return c_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h_={[ns]:"ENVMAP_MODE_REFRACTION"};function u_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":h_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d_={[Jo]:"ENVMAP_BLENDING_MULTIPLY",[cd]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};function f_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":d_[i.combine]||"ENVMAP_BLENDING_NONE"}function p_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=l_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=u_(e),d=f_(e),u=e_(e),f=n_(r),x=s.createProgram(),y,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ia).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(y=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[Jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?be.tonemapping_pars_fragment:"",e.toneMapping!==yi?jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Kx("linearToOutputTexel",e.outputColorSpace),t_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),a=Eh(a),a=qd(a,e),a=Yd(a,e),o=Eh(o),o=qd(o,e),o=Yd(o,e),a=Zd(a),o=Zd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+y+a,S=g+p+o,b=Hd(s,s.VERTEX_SHADER,_),v=Hd(s,s.FRAGMENT_SHADER,S);s.attachShader(x,b),s.attachShader(x,v),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(v)||"",F=I.trim(),B=O.trim(),$=D.trim(),k=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,v);else{let V=Xd(s,b,"vertex"),q=Xd(s,v,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+V+`
`+q)}else F!==""?re("WebGLProgram: Program Info Log:",F):(B===""||$==="")&&(J=!1);J&&(E.diagnostics={runnable:k,programLog:F,vertexShader:{log:B,prefix:y},fragmentShader:{log:$,prefix:p}})}s.deleteShader(b),s.deleteShader(v),m=new fr(s,x),w=i_(s,x)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,Yx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=v,this}var m_=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ch(t),e.set(t,n)),n}},Ch=class{constructor(t){this.id=m_++,this.code=t,this.usedTimes=0}};function g_(i){return i===ss||i===Ta||i===Ea}function x_(i,t,e,n,s,r){let a=new Hr,o=new Rh,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}function x(m,w,R,E,I,O){let D=E.fog,F=I.geometry,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,$=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,k=t.get(m.envMap||B,$),J=u[m.type],V=n.precision;m.precision!==null&&(V=n.getMaxPrecision(m.precision),V!==m.precision&&re("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=q!==void 0?q.length:0,ft=0;F.morphAttributes.position!==void 0&&(ft=1),F.morphAttributes.normal!==void 0&&(ft=2),F.morphAttributes.color!==void 0&&(ft=3);let K,z,tt,ct;if(J){let Nt=bi[J];K=Nt.vertexShader,z=Nt.fragmentShader}else{K=m.vertexShader,z=m.fragmentShader;let Nt=o.getVertexShaderStage(m),ie=o.getFragmentShaderStage(m);o.update(m,Nt,ie),tt=Nt.id,ct=ie.id}let Ct=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),Lt=I.isInstancedMesh===!0,qt=I.isBatchedMesh===!0,Vt=!!m.map,zt=!!m.matcap,Gt=!!k,et=Gt&&k.isPMREMTexture===!0,xt=!!m.aoMap,pt=!!m.lightMap,At=!!m.bumpMap&&m.wireframe===!1,_t=!!m.normalMap,Ut=!!m.displacementMap,Ot=!!m.emissiveMap,ce=!!m.metalnessMap,fe=!!m.roughnessMap,xe=m.anisotropy>0,P=m.clearcoat>0,le=m.diffuseRoughness>0,kt=m.dispersion>0,me=m.retroreflectivity>0,gt=m.iridescence>0,ye=m.sheen>0,Ft=m.transmission>0,Yt=xe&&!!m.anisotropyMap,C=P&&!!m.clearcoatMap,A=P&&!!m.clearcoatNormalMap,W=P&&!!m.clearcoatRoughnessMap,ut=le&&!!m.diffuseRoughnessMap,st=gt&&!!m.iridescenceMap,St=gt&&!!m.iridescenceThicknessMap,yt=ye&&!!m.sheenColorMap,nt=ye&&!!m.sheenRoughnessMap,it=!!m.specularMap,Rt=!!m.specularColorMap,Ht=!!m.specularIntensityMap,L=Ft&&!!m.transmissionMap,Q=Ft&&!!m.thicknessMap,ot=!!m.gradientMap,ht=!!m.alphaMap,Tt=m.alphaTest>0,Pt=!!m.alphaHash,jt=!!m.extensions,mt=yi;m.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(mt=i.toneMapping);let pe=et?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Jt={shaderID:J,shaderType:m.type,shaderName:m.name,vertexShader:K,fragmentShader:z,defines:m.defines,customVertexShaderID:tt,customFragmentShaderID:ct,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:qt,batchingColor:qt&&I._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&I.instanceColor!==null,instancingMorph:Lt&&I.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Vt,matcap:zt,envMap:Gt,envMapMode:Gt&&k.mapping,envMapPMREM:et,envMapMaxLod:et?pe.length-1:null,envMapSize:et?pe[0].width:null,aoMap:xt,lightMap:pt,bumpMap:At,normalMap:_t,displacementMap:Ut,emissiveMap:Ot,normalMapObjectSpace:_t&&m.normalMapType===fd,normalMapTangentSpace:_t&&m.normalMapType===Ra,packedNormalMap:_t&&m.normalMapType===Ra&&g_(m.normalMap.format),metalnessMap:ce,roughnessMap:fe,anisotropy:xe,anisotropyMap:Yt,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:le,diffuseRoughnessMap:ut,dispersion:kt,retroreflection:me,iridescence:gt,iridescenceMap:st,iridescenceThicknessMap:St,sheen:ye,sheenColorMap:yt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:Rt,specularIntensityMap:Ht,transmission:Ft,transmissionMap:L,thicknessMap:Q,gradientMap:ot,opaque:m.transparent===!1&&m.blending===ur&&m.alphaToCoverage===!1,alphaMap:ht,alphaTest:Tt,alphaHash:Pt,combine:m.combine,mapUv:Vt&&f(m.map.channel),aoMapUv:xt&&f(m.aoMap.channel),lightMapUv:pt&&f(m.lightMap.channel),bumpMapUv:At&&f(m.bumpMap.channel),normalMapUv:_t&&f(m.normalMap.channel),displacementMapUv:Ut&&f(m.displacementMap.channel),emissiveMapUv:Ot&&f(m.emissiveMap.channel),metalnessMapUv:ce&&f(m.metalnessMap.channel),roughnessMapUv:fe&&f(m.roughnessMap.channel),anisotropyMapUv:Yt&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(m.sheenRoughnessMap.channel),specularMapUv:it&&f(m.specularMap.channel),specularColorMapUv:Rt&&f(m.specularColorMap.channel),specularIntensityMapUv:Ht&&f(m.specularIntensityMap.channel),transmissionMapUv:L&&f(m.transmissionMap.channel),thicknessMapUv:Q&&f(m.thicknessMap.channel),alphaMapUv:ht&&f(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(_t||xe),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Vt||ht),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&_t===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:ft,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Vt&&m.map.isVideoTexture===!0&&Ee.getTransfer(m.map.colorSpace)===Be,decodeVideoTextureEmissive:Ot&&m.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(m.emissiveMap.colorSpace)===Be,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Tn,flipSided:m.side===gn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:jt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&m.extensions.multiDraw===!0||qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function y(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)w.push(R),w.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(p(w,m),g(w,m)),w.push(m.customProgramCacheKey),w.join()}function p(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function g(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function _(m){let w=u[m.type],R;if(w){let E=bi[w];R=Id.clone(E.uniforms)}else R=m.uniforms;return R}function S(m,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new p_(i,w,m,s),l.push(R),h.set(w,R)),R}function b(m){if(--m.usedTimes===0){let w=l.indexOf(m);l[w]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function v(m){o.remove(m)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:v,programs:l,dispose:M}}function __(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $d(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,x,y,p,g){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:g},i[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=x,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=p,_.group=g),t++,_}function c(u,f,x,y,p,g,_){_.reversedDepth===!0&&(p=-p);let S=o(u,f,x,y,p,g);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):e.push(S)}function l(u,f,x,y,p,g){let _=o(u,f,x,y,p,g);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||v_),n.length>1&&n.sort(f||$d),s.length>1&&s.sort(f||$d)}function d(){for(let u=t,f=i.length;u<f;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function y_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Kd,i.set(n,[a])):s>=r.length?(a=new Kd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function M_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new oe};break;case"SpotLight":e={position:new U,direction:new U,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function S_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var b_=0;function w_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A_(i){let t=new M_,e=S_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new he,a=new he;function o(l){let h=0,d=0,u=0,f=0,x=0,y=0,p=0,g=0,_=0,S=0,b=0,v=0,M=0,m=0,w=0,R=0;l.sort(w_);for(let I=0,O=l.length;I<O;I++){let D=l[I],F=D.color,B=D.intensity,$=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ss?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*B,d+=F.g*B,u+=F.b*B;else if(D.isSunLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,q=e.get(D);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[x]=q,n.sunShadowMap[x]=k;let dt=V.getViewportCount();for(let ft=0;ft<dt;ft++)n.sunShadowMatrix[y+ft]=V.getMatrix(ft),n.sunShadowCascade[y+ft]=V._cascadeData[ft];y+=dt,x++}n.sun[f]=J,f++}else if(D.isDirectionalLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,q=e.get(D);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=D.shadow.matrix,v++}n.directional[p]=J,p++}else if(D.isSpotLight){let J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(F).multiplyScalar(B),J.distance=$,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[_]=J;let V=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,V.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[_]=V.matrix,D.castShadow){let q=e.get(D);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=k,m++}_++}else if(D.isRectAreaLight){let J=t.get(D);J.color.copy(F).multiplyScalar(B),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=J,S++}else if(D.isPointLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let V=D.shadow,q=e.get(D);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=J,g++}else if(D.isHemisphereLight){let J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(B),J.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[b]=J,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==S||E.hemiLength!==b||E.numSunShadows!==x||E.numDirectionalShadows!==v||E.numPointShadows!==M||E.numSpotShadows!==m||E.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=p,E.pointLength=g,E.spotLength=_,E.rectAreaLength=S,E.hemiLength=b,E.numSunShadows=x,E.numDirectionalShadows=v,E.numPointShadows=M,E.numSpotShadows=m,E.numSpotMaps=w,n.version=b_++)}function c(l,h){let d=0,u=0,f=0,x=0,y=0,p=0,g=h.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){let b=l[_];if(b.isSunLight){let v=n.sun[d];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(b.isSpotLight){let v=n.spot[x];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),x++}else if(b.isRectAreaLight){let v=n.rectArea[y];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function Qd(i){let t=new A_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function T_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qd(i),t.set(s,[o])):r>=a.length?(o=new Qd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`,C_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],I_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],jd=new he,Ca=new U,Sh=new U;function P_(i,t,e){let n=new Ji,s=new bt,r=new bt,a=new Pe,o=new $i,c=new Oo,l={},h=e.maxTextureSize,d={[es]:gn,[gn]:es,[Tn]:Tn},u=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:E_,fragmentShader:R_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new Je;x.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Mt(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let g=this.type;this.render=function(M,m,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Hu&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ws),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=g!==this.type;D&&m.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=M.length;F<B;F++){let $=M[F],k=$.shadow;if(k===void 0){re("WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let J=k.getFrameExtents();s.multiply(J),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===hr){if($.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ln(s.x,s.y,{format:ss,type:Vn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),k.map.texture.name=$.name+".shadowMap",k.map.depthTexture=new Di(s.x,s.y,En),k.map.depthTexture.name=$.name+".shadowMapDepth",k.map.depthTexture.format=ui,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He}else $.isPointLight?(k.map=new Pa(s.x),k.map.depthTexture=new Qr(s.x,ri)):(k.map=new Ln(s.x,s.y),k.map.depthTexture=new Di(s.x,s.y,ri)),k.map.depthTexture.name=$.name+".shadowMap",k.map.depthTexture.format=ui,this.type===bs?(k.map.depthTexture.compareFunction=V?uh:hh,k.map.depthTexture.minFilter=pn,k.map.depthTexture.magFilter=pn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();$.isPointLight!==!0&&k.updateMatrices($,w);let dt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let ft=0;ft<q;ft++){let K=k.getCamera(ft);if($.isPointLight){let z=k.camera,tt=k.matrix,ct=$.distance||z.far;ct!==z.far&&(z.far=ct,z.updateProjectionMatrix()),Ca.setFromMatrixPosition($.matrixWorld),z.position.copy(Ca),Sh.copy(z.position),Sh.add(C_[ft]),z.up.copy(I_[ft]),z.lookAt(Sh),z.updateMatrixWorld(),tt.makeTranslation(-Ca.x,-Ca.y,-Ca.z),jd.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(jd,z.coordinateSystem,z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(k.map),i.clear());let z=k.getViewport(ft);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),O.viewport(a)}n=k.getFrustum(ft),b(m,w,K,$,dt,this.type)}k.isPointLightShadow!==!0&&this.type===hr&&_(k,w),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,E,I)};function _(M,m){let w=t.update(y);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ln(s.x,s.y,{format:ss,type:Vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,w,u,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,w,f,y,null)}function S(M,m,w,R){let E=null,I=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)E=I;else if(E=w.isPointLight===!0?c:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let O=E.uuid,D=m.uuid,F=l[O];F===void 0&&(F={},l[O]=F);let B=F[D];B===void 0&&(B=E.clone(),F[D]=B,m.addEventListener("dispose",v)),E=B}if(E.visible=m.visible,E.wireframe=m.wireframe,R===hr?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:d[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=i.properties.get(E);O.light=w}return E}function b(M,m,w,R,E,I){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===hr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let F=t.update(M),B=M.material;if(Array.isArray(B)){let $=F.groups;for(let k=0,J=$.length;k<J;k++){let V=$[k],q=B[V.materialIndex];if(q&&q.visible){let dt=S(M,q,R,I);M.onBeforeShadow(i,M,m,w,F,dt,V),i.renderBufferDirect(w,null,F,dt,M,V),M.onAfterShadow(i,M,m,w,F,dt,V)}}}else if(B.visible){let $=S(M,B,R,I);M.onBeforeShadow(i,M,m,w,F,$,null),i.renderBufferDirect(w,null,F,$,M,null),M.onAfterShadow(i,M,m,w,F,$,null)}}let D=M.children;for(let F=0,B=D.length;F<B;F++)b(D[F],m,w,R,E,I)}function v(M){M.target.removeEventListener("dispose",v);for(let w in l){let R=l[w],E=M.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function L_(i,t){function e(){let L=!1,Q=new Pe,ot=null,ht=new Pe(0,0,0,0);return{setMask:function(Tt){ot!==Tt&&!L&&(i.colorMask(Tt,Tt,Tt,Tt),ot=Tt)},setLocked:function(Tt){L=Tt},setClear:function(Tt,Pt,jt,mt,pe){pe===!0&&(Tt*=mt,Pt*=mt,jt*=mt),Q.set(Tt,Pt,jt,mt),ht.equals(Q)===!1&&(i.clearColor(Tt,Pt,jt,mt),ht.copy(Q))},reset:function(){L=!1,ot=null,ht.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,ot=null,ht=null,Tt=null;return{setReversed:function(Pt){if(Q!==Pt){let jt=t.get("EXT_clip_control");Pt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Q=Pt;let mt=Tt;Tt=null,this.setClear(mt)}},getReversed:function(){return Q},setTest:function(Pt){Pt?j(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(Pt){ot!==Pt&&!L&&(i.depthMask(Pt),ot=Pt)},setFunc:function(Pt){if(Q&&(Pt=wd[Pt]),ht!==Pt){switch(Pt){case xo:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case yo:i.depthFunc(i.EQUAL);break;case Mo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Pt}},setLocked:function(Pt){L=Pt},setClear:function(Pt){Tt!==Pt&&(Tt=Pt,Q&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){L=!1,ot=null,ht=null,Tt=null,Q=!1}}}function s(){let L=!1,Q=null,ot=null,ht=null,Tt=null,Pt=null,jt=null,mt=null,pe=null;return{setTest:function(Jt){L||(Jt?j(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Jt){Q!==Jt&&!L&&(i.stencilMask(Jt),Q=Jt)},setFunc:function(Jt,Nt,ie){(ot!==Jt||ht!==Nt||Tt!==ie)&&(i.stencilFunc(Jt,Nt,ie),ot=Jt,ht=Nt,Tt=ie)},setOp:function(Jt,Nt,ie){(Pt!==Jt||jt!==Nt||mt!==ie)&&(i.stencilOp(Jt,Nt,ie),Pt=Jt,jt=Nt,mt=ie)},setLocked:function(Jt){L=Jt},setClear:function(Jt){pe!==Jt&&(i.clearStencil(Jt),pe=Jt)},reset:function(){L=!1,Q=null,ot=null,ht=null,Tt=null,Pt=null,jt=null,mt=null,pe=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],y=null,p=!1,g=null,_=null,S=null,b=null,v=null,M=null,m=null,w=new oe(0,0,0),R=0,E=!1,I=null,O=null,D=null,F=null,B=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=J>=2);let q=null,dt={},ft=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),z=new Pe().fromArray(ft),tt=new Pe().fromArray(K);function ct(L,Q,ot,ht){let Tt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(L,Pt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<ot;jt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(Q+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Pt}let Ct={};Ct[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(tr),_t(!1),Ut(Hl),j(i.CULL_FACE),pt(ws);function j(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Lt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function qt(L,Q){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Q&&u[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),u[i.DRAW_FRAMEBUFFER]=Q,u[i.READ_FRAMEBUFFER]=Q,!0):u[L]===Q?!1:(i.bindFramebuffer(L,Q),u[L]=Q,!0)}function Vt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function zt(L,Q){let ot=x,ht=!1;if(L){ot=f.get(Q),ot===void 0&&(ot=[],f.set(Q,ot));let Tt=L.textures;if(ot.length!==Tt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,jt=Tt.length;Pt<jt;Pt++)ot[Pt]=i.COLOR_ATTACHMENT0+Pt;ot.length=Tt.length,ht=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,ht=!0);ht&&i.drawBuffers(ot)}function Gt(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let et={[As]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};et[Yu]=i.MIN,et[Zu]=i.MAX;let xt={[Ju]:i.ZERO,[$u]:i.ONE,[Ku]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[Zl]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(L,Q,ot,ht,Tt,Pt,jt,mt,pe,Jt){if(L===ws){p===!0&&(Lt(i.BLEND),p=!1);return}if(p===!1&&(j(i.BLEND),p=!0),L!==Wu){if(L!==g||Jt!==E){if((_!==As||v!==As)&&(i.blendEquation(i.FUNC_ADD),_=As,v=As),Jt)switch(L){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",L);break}else switch(L){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",L);break}S=null,b=null,M=null,m=null,w.set(0,0,0),R=0,g=L,E=Jt}return}Tt=Tt||Q,Pt=Pt||ot,jt=jt||ht,(Q!==_||Tt!==v)&&(i.blendEquationSeparate(et[Q],et[Tt]),_=Q,v=Tt),(ot!==S||ht!==b||Pt!==M||jt!==m)&&(i.blendFuncSeparate(xt[ot],xt[ht],xt[Pt],xt[jt]),S=ot,b=ht,M=Pt,m=jt),(mt.equals(w)===!1||pe!==R)&&(i.blendColor(mt.r,mt.g,mt.b,pe),w.copy(mt),R=pe),g=L,E=!1}function At(L,Q){L.side===Tn?Lt(i.CULL_FACE):j(i.CULL_FACE);let ot=L.side===gn;Q&&(ot=!ot),_t(ot),L.blending===ur&&L.transparent===!1?pt(ws):pt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ht=L.stencilWrite;o.setTest(ht),ht&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ce(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function Ut(L){L!==Vu?(j(i.CULL_FACE),L!==O&&(L===Hl?i.cullFace(i.BACK):L===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),O=L}function Ot(L){L!==D&&(k&&i.lineWidth(L),D=L)}function ce(L,Q,ot){L?(j(i.POLYGON_OFFSET_FILL),(F!==Q||B!==ot)&&(F=Q,B=ot,a.getReversed()&&(Q=-Q,ot=-ot),i.polygonOffset(Q,ot))):Lt(i.POLYGON_OFFSET_FILL)}function fe(L){L?j(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function xe(L){L===void 0&&(L=i.TEXTURE0+$-1),q!==L&&(i.activeTexture(L),q=L)}function P(L,Q,ot){ot===void 0&&(q===null?ot=i.TEXTURE0+$-1:ot=q);let ht=dt[ot];ht===void 0&&(ht={type:void 0,texture:void 0},dt[ot]=ht),(ht.type!==L||ht.texture!==Q)&&(q!==ot&&(i.activeTexture(ot),q=ot),i.bindTexture(L,Q||Ct[L]),ht.type=L,ht.texture=Q)}function le(){let L=dt[q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function gt(){try{i.texSubImage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function ye(){try{i.texSubImage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function A(){try{i.texStorage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function W(){try{i.texImage2D(...arguments)}catch(L){ae("WebGLState:",L)}}function ut(){try{i.texImage3D(...arguments)}catch(L){ae("WebGLState:",L)}}function st(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function St(L,Q){d[L]!==Q&&(i.pixelStorei(L,Q),d[L]=Q)}function yt(L){z.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),z.copy(L))}function nt(L){tt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),tt.copy(L))}function it(L,Q){let ot=l.get(Q);ot===void 0&&(ot=new WeakMap,l.set(Q,ot));let ht=ot.get(L);ht===void 0&&(ht=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,ht,ht),ot.set(L,ht))}function Rt(L,Q,ot){let Tt=l.get(Q).get(L);c[Tt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,ot),c[Tt]=ot)}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,dt={},u={},c={},f=new WeakMap,x=[],y=null,p=!1,g=null,_=null,S=null,b=null,v=null,M=null,m=null,w=new oe(0,0,0),R=0,E=!1,I=null,O=null,D=null,F=null,B=null,z.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:Lt,bindFramebuffer:qt,getBoundFramebuffer:Vt,drawBuffers:zt,useProgram:Gt,setBlending:pt,setMaterial:At,setFlipSided:_t,setCullFace:Ut,setLineWidth:Ot,setPolygonOffset:ce,setScissorTest:fe,activeTexture:xe,bindTexture:P,unbindTexture:le,compressedTexImage2D:kt,compressedTexImage3D:me,texImage2D:W,texImage3D:ut,pixelStorei:St,getParameter:st,updateUBOMapping:it,uniformBlockBinding:Rt,texStorage2D:C,texStorage3D:A,texSubImage2D:gt,texSubImage3D:ye,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Yt,scissor:yt,viewport:nt,reset:Ht}}function D_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,y=new FinalizationRegistry(C=>x.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,A){return p?new OffscreenCanvas(C,A):Vr("canvas")}function _(C,A,W){let ut=1,st=Yt(C);if((st.width>W||st.height>W)&&(ut=W/Math.max(st.width,st.height)),ut<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let St=Math.floor(ut*st.width),yt=Math.floor(ut*st.height);u===void 0&&(u=g(St,yt));let nt=A?g(St,yt):u;return nt.width=St,nt.height=yt,nt.getContext("2d").drawImage(C,0,0,St,yt),re("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+St+"x"+yt+")."),nt}else return"data"in C&&re("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function S(C){return C.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,A,W,ut,st,St=!1){if(C!==null){if(i[C]!==void 0)return i[C];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let yt;ut&&(yt=t.get("EXT_texture_norm16"),yt||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=A;if(A===i.RED&&(W===i.FLOAT&&(nt=i.R32F),W===i.HALF_FLOAT&&(nt=i.R16F),W===i.UNSIGNED_BYTE&&(nt=i.R8),W===i.UNSIGNED_SHORT&&yt&&(nt=yt.R16_EXT),W===i.SHORT&&yt&&(nt=yt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.R8UI),W===i.UNSIGNED_SHORT&&(nt=i.R16UI),W===i.UNSIGNED_INT&&(nt=i.R32UI),W===i.BYTE&&(nt=i.R8I),W===i.SHORT&&(nt=i.R16I),W===i.INT&&(nt=i.R32I)),A===i.RG&&(W===i.FLOAT&&(nt=i.RG32F),W===i.HALF_FLOAT&&(nt=i.RG16F),W===i.UNSIGNED_BYTE&&(nt=i.RG8),W===i.UNSIGNED_SHORT&&yt&&(nt=yt.RG16_EXT),W===i.SHORT&&yt&&(nt=yt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RG8UI),W===i.UNSIGNED_SHORT&&(nt=i.RG16UI),W===i.UNSIGNED_INT&&(nt=i.RG32UI),W===i.BYTE&&(nt=i.RG8I),W===i.SHORT&&(nt=i.RG16I),W===i.INT&&(nt=i.RG32I)),A===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),W===i.UNSIGNED_INT&&(nt=i.RGB32UI),W===i.BYTE&&(nt=i.RGB8I),W===i.SHORT&&(nt=i.RGB16I),W===i.INT&&(nt=i.RGB32I)),A===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),W===i.UNSIGNED_INT&&(nt=i.RGBA32UI),W===i.BYTE&&(nt=i.RGBA8I),W===i.SHORT&&(nt=i.RGBA16I),W===i.INT&&(nt=i.RGBA32I)),A===i.RGB&&(W===i.UNSIGNED_SHORT&&yt&&(nt=yt.RGB16_EXT),W===i.SHORT&&yt&&(nt=yt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),A===i.RGBA){let it=St?kr:Ee.getTransfer(st);W===i.FLOAT&&(nt=i.RGBA32F),W===i.HALF_FLOAT&&(nt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(nt=it===Be?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&yt&&(nt=yt.RGBA16_EXT),W===i.SHORT&&yt&&(nt=yt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function m(C,A){let W;return C?A===null||A===ri||A===Ts?W=i.DEPTH24_STENCIL8:A===En?W=i.DEPTH32F_STENCIL8:A===is&&(W=i.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ri||A===Ts?W=i.DEPTH_COMPONENT24:A===En?W=i.DEPTH_COMPONENT32F:A===is&&(W=i.DEPTH_COMPONENT16),W}function w(C,A){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==He&&C.minFilter!==pn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function R(C){let A=new WeakRef(C);n.get(C).__ref=A,x.add(A),y.register(C,A,A)}function E(C){let A=n.get(C).__ref;A!==void 0&&(x.delete(A),y.unregister(A))}function I(C){D(C.target)}function O(C){F(C.target)}function D(C){C.removeEventListener("dispose",I),E(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function F(C){C.removeEventListener("dispose",O),E(C),J(C)}function B(){for(let C of x){let A=C.deref();A!==void 0&&(A.isRenderTarget===!0?F(A):D(A))}x.clear(),d.clear()}function $(C){let A=n.get(C);if(A.__webglInit===void 0)return;let W=C.source,ut=f.get(W);if(ut){let st=ut[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&k(C),Object.keys(ut).length===0&&f.delete(W)}n.remove(C)}function k(C){let A=n.get(C);i.deleteTexture(A.__webglTexture);let W=C.source,ut=f.get(W);delete ut[A.__cacheKey],a.memory.textures--}function J(C){let A=n.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&D(W),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let St=0;St<A.__webglFramebuffer[st].length;St++)i.deleteFramebuffer(A.__webglFramebuffer[st][St]);else i.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)i.deleteFramebuffer(A.__webglFramebuffer[st]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ut=C.textures;for(let st=0,St=ut.length;st<St;st++){let yt=n.get(ut[st]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(ut[st])}n.remove(C)}let V=0;function q(){V=0}function dt(){return V}function ft(C){V=C}function K(){let C=V;return C>=s.maxTextures&&re("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function z(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function tt(C,A){let W=n.get(C);if(C.isVideoTexture&&ye(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let ut=C.image;if(ut===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(W,C,A);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+A)}function ct(C,A){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){pt(W,C,A);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+A)}function Ct(C,A){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){pt(W,C,A);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+A)}function j(C,A){let W=n.get(C);if(C.version>0&&W.__version!==C.version){At(W,C,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+A)}let Lt={[Yi]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},qt={[He]:i.NEAREST,[$o]:i.NEAREST_MIPMAP_NEAREST,[nh]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[ud]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Vt={[md]:i.NEVER,[dh]:i.ALWAYS,[gd]:i.LESS,[hh]:i.LEQUAL,[xd]:i.EQUAL,[uh]:i.GEQUAL,[_d]:i.GREATER,[vd]:i.NOTEQUAL};function zt(C,A){let W=A.magFilter,ut=A.minFilter;if(A.type===En&&A.format!==ui&&A.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((W!==He||ut!==He&&ut!==$o)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=He,ut=ut!==He&&ut!==pn&&A.mipmaps.length>0?$o:He),i.texParameteri(C,i.TEXTURE_WRAP_S,Lt[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Lt[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Lt[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,qt[W]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,qt[ut]),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===He||A.minFilter!==nh&&A.minFilter!==Fi||A.type===En&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Gt(C,A){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",I),R(A));let ut=A.source,st=f.get(ut);st===void 0&&(st={},f.set(ut,st));let St=z(A);if(St!==C.__cacheKey){st[St]===void 0&&(st[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),st[St].usedTimes++;let yt=st[C.__cacheKey];yt!==void 0&&(st[C.__cacheKey].usedTimes--,yt.usedTimes===0&&k(A)),C.__cacheKey=St,C.__webglTexture=st[St].texture}return W}function et(C,A,W){return Math.floor(Math.floor(C/W)/A)}function xt(C,A,W,ut){let St=C.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,W,ut,A.data);else{St.sort((Ht,L)=>Ht.start-L.start);let yt=0;for(let Ht=1;Ht<St.length;Ht++){let L=St[yt],Q=St[Ht],ot=L.start+L.count,ht=et(Q.start,A.width,4),Tt=et(L.start,A.width,4);Q.start<=ot+1&&ht===Tt&&et(Q.start+Q.count-1,A.width,4)===ht?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++yt,St[yt]=Q)}St.length=yt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ht=0,L=St.length;Ht<L;Ht++){let Q=St[Ht],ot=Math.floor(Q.start/4),ht=Math.ceil(Q.count/4),Tt=ot%A.width,Pt=Math.floor(ot/A.width),jt=ht,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Pt,jt,mt,W,ut,A.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function pt(C,A,W){let ut=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ut=i.TEXTURE_3D);let st=Gt(C,A),St=A.source;e.bindTexture(ut,C.__webglTexture,i.TEXTURE0+W);let yt=n.get(St);if(St.version!==yt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let mt=Ee.getPrimaries(Ee.workingColorSpace),pe=A.colorSpace===Oi?null:Ee.getPrimaries(A.colorSpace),Jt=A.colorSpace===Oi||mt===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let it=_(A.image,!1,s.maxTextureSize);it=Ft(A,it);let Rt=r.convert(A.format,A.colorSpace),Ht=r.convert(A.type),L=M(A.internalFormat,Rt,Ht,A.normalized,A.colorSpace,A.isVideoTexture);zt(ut,A);let Q,ot=A.mipmaps,ht=A.isVideoTexture!==!0,Tt=yt.__version===void 0||st===!0,Pt=St.dataReady,jt=w(A,it);if(A.isDepthTexture)L=m(A.format===Mi,A.type),Tt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,L,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,L,it.width,it.height,0,Rt,Ht,null));else if(A.isDataTexture)if(ot.length>0){ht&&Tt&&e.texStorage2D(i.TEXTURE_2D,jt,L,ot[0].width,ot[0].height);for(let mt=0,pe=ot.length;mt<pe;mt++)Q=ot[mt],ht?Pt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Q.width,Q.height,Rt,Ht,Q.data):e.texImage2D(i.TEXTURE_2D,mt,L,Q.width,Q.height,0,Rt,Ht,Q.data);A.generateMipmaps=!1}else ht?(Tt&&e.texStorage2D(i.TEXTURE_2D,jt,L,it.width,it.height),Pt&&xt(A,it,Rt,Ht)):e.texImage2D(i.TEXTURE_2D,0,L,it.width,it.height,0,Rt,Ht,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ht&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,L,ot[0].width,ot[0].height,it.depth);for(let mt=0,pe=ot.length;mt<pe;mt++)if(Q=ot[mt],A.format!==Un)if(Rt!==null)if(ht){if(Pt)if(A.layerUpdates.size>0){let Jt=yh(Q.width,Q.height,A.format,A.type);for(let Nt of A.layerUpdates){let ie=Q.data.subarray(Nt*Jt/Q.data.BYTES_PER_ELEMENT,(Nt+1)*Jt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Nt,Q.width,Q.height,1,Rt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,Q.width,Q.height,it.depth,Rt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,L,Q.width,Q.height,it.depth,0,Q.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,Q.width,Q.height,it.depth,Rt,Ht,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,L,Q.width,Q.height,it.depth,0,Rt,Ht,Q.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ht&&Tt&&e.texStorage2D(i.TEXTURE_2D,jt,L,ot[0].width,ot[0].height);for(let mt=0,pe=ot.length;mt<pe;mt++)Q=ot[mt],A.format!==Un?Rt!==null?ht?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,Q.width,Q.height,Rt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,L,Q.width,Q.height,0,Q.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Pt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Q.width,Q.height,Rt,Ht,Q.data):e.texImage2D(i.TEXTURE_2D,mt,L,Q.width,Q.height,0,Rt,Ht,Q.data)}else if(A.isDataArrayTexture)if(ht){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,L,it.width,it.height,it.depth),Pt)if(A.layerUpdates.size>0){let mt=yh(it.width,it.height,A.format,A.type);for(let pe of A.layerUpdates){let Jt=it.data.subarray(pe*mt/it.data.BYTES_PER_ELEMENT,(pe+1)*mt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,it.width,it.height,1,Rt,Ht,Jt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Rt,Ht,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,it.width,it.height,it.depth,0,Rt,Ht,it.data);else if(A.isData3DTexture)ht?(Tt&&e.texStorage3D(i.TEXTURE_3D,jt,L,it.width,it.height,it.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Rt,Ht,it.data)):e.texImage3D(i.TEXTURE_3D,0,L,it.width,it.height,it.depth,0,Rt,Ht,it.data);else if(A.isFramebufferTexture){if(Tt)if(ht)e.texStorage2D(i.TEXTURE_2D,jt,L,it.width,it.height);else{let mt=it.width,pe=it.height;for(let Jt=0;Jt<jt;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,L,mt,pe,0,Rt,Ht,null),mt>>=1,pe>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==mt){mt.appendChild(it),d.add(A),mt.onpaint=ie=>{let Re=ie.changedElements;for(let In of d)Re.includes(In.image)&&(In.needsUpdate=!0)},mt.requestPaint();return}let pe;try{pe=mt.getElementImageDefaultSize(it)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;mt.requestPaint();return}let Jt=Math.ceil(pe.width),Nt=Math.ceil(pe.height);if(Jt===0||Nt===0)return;(Tt||C.__width!==Jt||C.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Jt,C.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:Jt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ht&&Tt){let mt=Yt(ot[0]);e.texStorage2D(i.TEXTURE_2D,jt,L,mt.width,mt.height)}for(let mt=0,pe=ot.length;mt<pe;mt++)Q=ot[mt],ht?Pt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Rt,Ht,Q):e.texImage2D(i.TEXTURE_2D,mt,L,Rt,Ht,Q);A.generateMipmaps=!1}else if(ht){if(Tt){let mt=Yt(it);e.texStorage2D(i.TEXTURE_2D,jt,L,mt.width,mt.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Ht,it)}else e.texImage2D(i.TEXTURE_2D,0,L,Rt,Ht,it);S(A)&&A.mipmapsAutoUpdate===!0&&b(ut),yt.__version=St.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function At(C,A,W){if(A.image.length!==6)return;let ut=Gt(C,A),st=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let St=n.get(st);if(st.version!==St.__version||ut===!0){e.activeTexture(i.TEXTURE0+W);let yt=Ee.getPrimaries(Ee.workingColorSpace),nt=A.colorSpace===Oi?null:Ee.getPrimaries(A.colorSpace),it=A.colorSpace===Oi||yt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Rt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ht=A.image[0]&&A.image[0].isDataTexture,L=[];for(let Nt=0;Nt<6;Nt++)!Rt&&!Ht?L[Nt]=_(A.image[Nt],!0,s.maxCubemapSize):L[Nt]=Ht?A.image[Nt].image:A.image[Nt],L[Nt]=Ft(A,L[Nt]);let Q=L[0],ot=r.convert(A.format,A.colorSpace),ht=r.convert(A.type),Tt=M(A.internalFormat,ot,ht,A.normalized,A.colorSpace),Pt=A.isVideoTexture!==!0,jt=St.__version===void 0||ut===!0,mt=st.dataReady,pe=w(A,Q);zt(i.TEXTURE_CUBE_MAP,A);let Jt;if(A.isDepthTexture){if(Tt=m(A.format===Mi,A.type),jt)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,Q.width,Q.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Tt,Q.width,Q.height,0,ot,ht,null)}else if(Rt){Pt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Tt,Q.width,Q.height);for(let Nt=0;Nt<6;Nt++){Jt=L[Nt].mipmaps;for(let ie=0;ie<Jt.length;ie++){let Re=Jt[ie];A.format!==Un?ot!==null?Pt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ie,0,0,Re.width,Re.height,ot,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ie,Tt,Re.width,Re.height,0,Re.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ie,0,0,Re.width,Re.height,ot,ht,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ie,Tt,Re.width,Re.height,0,ot,ht,Re.data)}}}else{if(Jt=A.mipmaps,Pt&&jt){Jt.length>0&&pe++;let Nt=Yt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Tt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Ht){Pt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,L[Nt].width,L[Nt].height,ot,ht,L[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Tt,L[Nt].width,L[Nt].height,0,ot,ht,L[Nt].data);for(let ie=0;ie<Jt.length;ie++){let In=Jt[ie].image[Nt].image;Pt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ie+1,0,0,In.width,In.height,ot,ht,In.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ie+1,Tt,In.width,In.height,0,ot,ht,In.data)}}else{Pt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ot,ht,L[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Tt,ot,ht,L[Nt]);for(let ie=0;ie<Jt.length;ie++){let Re=Jt[ie];Pt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ie+1,0,0,ot,ht,Re.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ie+1,Tt,ot,ht,Re.image[Nt])}}}S(A)&&A.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),St.__version=st.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function _t(C,A,W,ut,st,St){let yt=r.convert(W.format,W.colorSpace),nt=r.convert(W.type),it=M(W.internalFormat,yt,nt,W.normalized,W.colorSpace),Rt=n.get(A),Ht=n.get(W);if(Ht.__renderTarget=A,!Rt.__hasExternalTextures){let L=Math.max(1,A.width>>St),Q=Math.max(1,A.height>>St);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,St,it,L,Q,A.depth,0,yt,nt,null):e.texImage2D(st,St,it,L,Q,0,yt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,st,Ht.__webglTexture,0,me(A)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,st,Ht.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(C,A,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer){let ut=A.depthTexture,st=ut&&ut.isDepthTexture?ut.type:null,St=m(A.stencilBuffer,st),yt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(A),St,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(A),St,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,St,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,C)}else{let ut=A.textures;for(let st=0;st<ut.length;st++){let St=ut[st],yt=r.convert(St.format,St.colorSpace),nt=r.convert(St.type),it=M(St.internalFormat,yt,nt,St.normalized,St.colorSpace);gt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(A),it,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(A),it,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,it,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(C,A,W){let ut=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(A.depthTexture);st.__renderTarget=A;let St=ut?A.depthTexture.image[0]:A.depthTexture.image;(!st.__webglTexture||St.width!==A.width||St.height!==A.height)&&(St.width=A.width,St.height=A.height,A.depthTexture.needsUpdate=!0),ut?j(A.depthTexture,0):tt(A.depthTexture,0);let yt=st.__webglTexture,nt=me(A),it=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Rt=A.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ui)gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,it,yt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,it,yt,0);else if(A.depthTexture.format===Mi)gt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,it,yt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,it,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(C){let A=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let ut=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ut){let st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ut.removeEventListener("dispose",st)};ut.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=ut}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let ut=0;ut<6;ut++)Ot(A.__webglFramebuffer[ut],C,ut);else C.texture.mipmaps.length>0?Ot(A.__webglFramebuffer[0],C,0):Ot(A.__webglFramebuffer,C,0);else if(W){A.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ut]),A.__webglDepthbuffer[ut]===void 0)A.__webglDepthbuffer[ut]=i.createRenderbuffer(),Ut(A.__webglDepthbuffer[ut],C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,St)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ut(A.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(C,A,W){let ut=n.get(C);A!==void 0&&_t(ut.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ce(C)}function xe(C){let A=C.texture,W=n.get(C),ut=n.get(A);C.addEventListener("dispose",O),R(C);let st=C.textures,St=C.isWebGLCubeRenderTarget===!0,yt=st.length>1;if(yt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=A.version,a.memory.textures++),St){W.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(A.mipmaps.length>0){W.__webglFramebuffer[nt]=[];for(let it=0;it<A.mipmaps.length;it++)W.__webglFramebuffer[nt][it]=i.createFramebuffer()}else W.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let nt=0;nt<A.mipmaps.length;nt++)W.__webglFramebuffer[nt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(yt)for(let nt=0,it=st.length;nt<it;nt++){let Rt=n.get(st[nt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&gt(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let nt=0;nt<st.length;nt++){let it=st[nt];W.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[nt]);let Rt=r.convert(it.format,it.colorSpace),Ht=r.convert(it.type),L=M(it.internalFormat,Rt,Ht,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),Q=me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,W.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),zt(i.TEXTURE_CUBE_MAP,A);for(let nt=0;nt<6;nt++)if(A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)_t(W.__webglFramebuffer[nt][it],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else _t(W.__webglFramebuffer[nt],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);S(A)?b(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let nt=0,it=st.length;nt<it;nt++){let Rt=st[nt],Ht=n.get(Rt),L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Ht.__webglTexture),zt(L,Rt),_t(W.__webglFramebuffer,C,Rt,i.COLOR_ATTACHMENT0+nt,L,0),S(Rt)&&b(L)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,ut.__webglTexture),zt(nt,A),A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)_t(W.__webglFramebuffer[it],C,A,i.COLOR_ATTACHMENT0,nt,it);else _t(W.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,nt,0);S(A)?b(nt):A.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ce(C)}function P(C){let A=C.textures;for(let W=0,ut=A.length;W<ut;W++){let st=A[W];if(S(st)&&st.mipmapsAutoUpdate===!0){let St=v(C),yt=n.get(st).__webglTexture;e.bindTexture(St,yt),b(St),e.unbindTexture()}}}let le=[];function kt(C){if(C.samples>0){if(gt(C)===!1){let A=C.textures,W=C.width,ut=C.height,st=i.COLOR_BUFFER_BIT,St=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(C),nt=A.length>1;if(nt)for(let Rt=0;Rt<A.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Rt=0;Rt<A.length;Rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Rt]);let Ht=n.get(A[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,W,ut,0,0,W,ut,st,i.NEAREST),c===!0&&(le.length=0,le.push(i.COLOR_ATTACHMENT0+Rt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&le.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Rt=0;Rt<A.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Rt]);let Ht=n.get(A[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function me(C){return Math.min(s.maxSamples,C.samples)}function gt(C){let A=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ye(C){let A=a.render.frame;h.get(C)!==A&&(h.set(C,A),C.update())}function Ft(C,A){let W=C.colorSpace,ut=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==zr&&W!==Oi&&(Ee.getTransfer(W)===Be?(ut!==Un||st!==Nn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",W)),A}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=q,this.getTextureUnits=dt,this.setTextureUnits=ft,this.setTexture2D=tt,this.setTexture2DArray=ct,this.setTexture3D=Ct,this.setTextureCube=j,this.rebindTextures=fe,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=gt,this.dispose=B}function N_(i,t){function e(n,s=Oi){let r,a=Ee.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===is)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Un)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===tc)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===dr)return i.RGBA_INTEGER;if(n===Sa||n===ba||n===wa||n===Aa)if(a===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===cc||n===lc||n===hc||n===uc||n===Ta||n===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===cc)return a===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Ac||n===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Rc||n===Cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return a===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===Pc||n===Ea||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qn({vertexShader:U_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Mt(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,x=null,y=typeof XRWebGLBinding<"u",p=new Ih,g={},_=e.getContextAttributes(),S=null,b=null,v=[],M=[],m=new bt,w=null,R=null,E=new bn;E.viewport=new Pe;let I=new bn;I.viewport=new Pe;let O=[E,I],D=new Zo,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let tt=v[z];return tt===void 0&&(tt=new sr,v[z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(z){let tt=v[z];return tt===void 0&&(tt=new sr,v[z]=tt),tt.getGripSpace()},this.getHand=function(z){let tt=v[z];return tt===void 0&&(tt=new sr,v[z]=tt),tt.getHandSpace()};function $(z){let tt=M.indexOf(z.inputSource);if(tt===-1)return;let ct=v[tt];ct!==void 0&&(ct.update(z.inputSource,z.frame,l||a),ct.dispatchEvent({type:z.type,data:z.inputSource}))}function k(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",J);for(let z=0;z<v.length;z++){let tt=M[z];tt!==null&&(M[z]=null,v[z].disconnect(tt))}F=null,B=null,p.reset();for(let z in g)delete g[z];if(t.setRenderTarget(S),f=null,u=null,d=null,s=null,b=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(m.width,m.height,!1),R!==null){let z=R.camera;z.fov=R.fov,z.zoom=R.zoom,z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",k),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Ct=null,j=null;_.depth&&(j=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=_.stencil?Mi:ui,Ct=_.stencil?Ts:ri);let Lt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Ln(u.textureWidth,u.textureHeight,{format:Un,type:Nn,depthTexture:new Di(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ln(f.framebufferWidth,f.framebufferHeight,{format:Un,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(z){for(let tt=0;tt<z.removed.length;tt++){let ct=z.removed[tt],Ct=M.indexOf(ct);Ct>=0&&(M[Ct]=null,v[Ct].disconnect(ct))}for(let tt=0;tt<z.added.length;tt++){let ct=z.added[tt],Ct=M.indexOf(ct);if(Ct===-1){for(let Lt=0;Lt<v.length;Lt++)if(Lt>=M.length){M.push(ct),Ct=Lt;break}else if(M[Lt]===null){M[Lt]=ct,Ct=Lt;break}if(Ct===-1)break}let j=v[Ct];j&&j.connect(ct)}}function V(z,tt){tt===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(tt.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let tt=z.near,ct=z.far;p.texture!==null&&(p.depthNear>0&&(tt=p.depthNear),p.depthFar>0&&(ct=p.depthFar)),D.near=I.near=E.near=tt,D.far=I.far=E.far=ct,(F!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,B=D.far),D.layers.mask=z.layers.mask|6,E.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Ct=z.parent,j=D.cameras;V(D,Ct);for(let Lt=0;Lt<j.length;Lt++)V(j[Lt],Ct);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&z.isPerspectiveCamera&&(R={camera:z,fov:z.fov,zoom:z.zoom}),q(z,D,Ct)};function q(z,tt,ct){ct===null?z.matrix.copy(tt.matrixWorld):(z.matrix.copy(ct.matrixWorld),z.matrix.invert(),z.matrix.multiply(tt.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(tt.projectionMatrix),z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=To*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(z){return g[z]};let dt=null;function ft(z,tt){if(h=tt.getViewerPose(l||a),x=tt,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Ct=!1;ct.length!==D.cameras.length&&(D.cameras.length=0,Ct=!0);for(let Vt=0;Vt<ct.length;Vt++){let zt=ct[Vt],Gt=null;if(f!==null)Gt=f.getViewport(zt);else{let xt=d.getViewSubImage(u,zt);Gt=xt.viewport,Vt===0&&(t.setRenderTargetTextures(b,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(b))}let et=O[Vt];et===void 0&&(et=new bn,et.layers.enable(Vt),et.viewport=new Pe,O[Vt]=et),et.matrix.fromArray(zt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(zt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Vt===0&&(D.matrix.copy(et.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ct===!0&&D.cameras.push(et)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Vt=d.getDepthInformation(ct[0]);Vt&&Vt.isValid&&Vt.texture&&p.init(Vt,s.renderState)}if(j&&j.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Vt=0;Vt<ct.length;Vt++){let zt=ct[Vt].camera;if(zt){let Gt=g[zt];Gt||(Gt=new jr,g[zt]=Gt);let et=d.getCameraImage(zt);Gt.sourceTexture=et}}}}for(let ct=0;ct<v.length;ct++){let Ct=M[ct],j=v[ct];Ct!==null&&j!==void 0&&j.update(Ct,tt,l||a)}dt&&dt(z,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),x=null}let K=new tf;K.setAnimationLoop(ft),this.setAnimationLoop=function(z){dt=z},this.dispose=function(){}}},O_=new he,uf=new de;uf.set(-1,0,0,0,1,0,0,0,1);function B_(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,xh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,S,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),x(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,_,S):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===gn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===gn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),S=_.envMap,b=_.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(uf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,_,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z_(i,t,e,n){let s={},r={};function a(_,S){let b=S.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,S){let b=s[_.id];b===void 0&&(x(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",p));let v=S.program;n.updateUBOMapping(_,v);let M=t.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let S=i.createBuffer(),b=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,v),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(_){let S=s[_.id],b=_.uniforms,v=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,m=b.length;M<m;M++){let w=b[M];if(Array.isArray(w))for(let R=0,E=w.length;R<E;R++)h(w[R],M,R,v);else h(w,M,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,b,v){if(u(_,S,b,v)===!0){let M=_.__offset,m=_.value;if(Array.isArray(m)){let w=0;for(let R=0;R<m.length;R++){let E=m[R],I=y(E,!0);d(E,_.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function d(_,S,b){typeof _=="number"||typeof _=="boolean"?S[b]=_:_.isMatrix3?(S[b]=_.elements[0],S[b+1]=_.elements[1],S[b+2]=_.elements[2],S[b+3]=0,S[b+4]=_.elements[3],S[b+5]=_.elements[4],S[b+6]=_.elements[5],S[b+7]=0,S[b+8]=_.elements[6],S[b+9]=_.elements[7],S[b+10]=_.elements[8],S[b+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-b),b):_.toArray(S,b)}function u(_,S,b,v){let M=_.value,m=S+"_"+b;if(Array.isArray(M)){v[m]===void 0&&(v[m]=[]);let w=v[m],R=!1;for(let E=0;E<M.length;E++)f(M[E],w,E)===!0&&(R=!0);return R}return f(M,v,m)}function f(_,S,b){if(S[b]===void 0)return typeof _=="number"||typeof _=="boolean"?S[b]=_:ArrayBuffer.isView(_)?S[b]=_.slice():S[b]=_.clone(),!0;{let v=S[b];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return S[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(v.equals(_)===!1)return v.copy(_),!0}}return!1}function x(_){let S=_.uniforms,b=0,v=16;for(let m=0,w=S.length;m<w;m++){let R=Array.isArray(S[m])?S[m]:[S[m]];for(let E=0,I=R.length;E<I;E++){let O=R[E],D=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(S[m])||Array.isArray(O.value),B=b;for(let k=0,J=D.length;k<J;k++){let V=D[k],q=y(V,F),dt=b%v,ft=dt%q.boundary,K=dt+ft;b+=ft,K!==0&&v-K<q.storage&&(b+=v-K),k===0&&(B=b),b+=q.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((b-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let M=b%v;return M>0&&(b+=v-M),_.__size=b,_.__cache={},this}function y(_,S){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):re("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(_){let S=_.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var k_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function V_(){return Si===null&&(Si=new gi(k_,16,16,ss,Vn),Si.name="DFG_LUT",Si.minFilter=pn,Si.magFilter=pn,Si.wrapS=hi,Si.wrapT=hi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var Bc=class{constructor(t={}){let{canvas:e=Md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Nn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=f,p=new Set([dr,nc,ec]),g=new Set([Nn,ri,is,Ts,Qo,jo]),_=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,M=null,m=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,O=null,D=null,F=null,B=null;this._outputColorSpace=an;let $=0,k=0,J=null,V=-1,q=null,dt=new Pe,ft=new Pe,K=null,z=new oe(0),tt=0,ct=e.width,Ct=e.height,j=1,Lt=null,qt=null,Vt=new Pe(0,0,ct,Ct),zt=new Pe(0,0,ct,Ct),Gt=!1,et=new Ji,xt=new Io,pt=!1,At=!1,_t=new he,Ut=new U,Ot=new Pe,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function xe(){return J===null?j:1}let P=n;function le(T,N){return e.getContext(T,N)}let kt,me,gt,ye,Ft,Yt,C,A,W,ut,st,St,yt,nt,it,Rt,Ht,L,Q,ot,ht,Tt,Pt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),P===null){let N="webgl2";if(P=le(N,T),P===null)throw le(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(T){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ae("WebGLRenderer: "+T.message),T}function jt(){kt=new Qg(P),kt.init(),ht=new N_(P,kt),me=new Vg(P,kt,t,ht),gt=new L_(P,kt),me.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),D=P.createFramebuffer(),F=P.createFramebuffer(),B=P.createFramebuffer(),ye=new ex(P),Ft=new __,Yt=new D_(P,kt,gt,Ft,me,ht,ye),C=new Kg(E),A=new tm(P),Tt=new zg(P,A),W=new jg(P,A,ye,Tt),ut=new ix(P,W,A,Tt,ye),L=new nx(P,me,Yt),it=new Gg(Ft),st=new x_(E,C,kt,me,Tt,it),St=new B_(E,Ft),yt=new y_,nt=new T_(kt),Ht=new Bg(E,C,gt,ut,x,c),Rt=new P_(E,ut,me),Pt=new z_(P,ye,me,gt),Q=new kg(P,kt,ye),ot=new tx(P,kt,ye),ye.programs=st.programs,E.capabilities=me,E.extensions=kt,E.properties=Ft,E.renderLists=yt,E.shadowMap=Rt,E.state=gt,E.info=ye}y!==Nn&&(R=new rx(y,e.width,e.height,o,s,r));let mt=new Ph(E,P);this.xr=mt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(T){T===void 0||T===j||(j=T,this.setSize(ct,Ct,!1))},this.getSize=function(T){return T.set(ct,Ct)},this.setSize=function(T,N,Z=!0){if(mt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=T,Ct=N,e.width=Math.floor(T*j),e.height=Math.floor(N*j),Z===!0&&(e.style.width=T+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(ct*j,Ct*j).floor()},this.setDrawingBufferSize=function(T,N,Z){ct=T,Ct=N,j=Z,e.width=Math.floor(T*Z),e.height=Math.floor(N*Z),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(y===Nn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(dt)},this.getViewport=function(T){return T.copy(Vt)},this.setViewport=function(T,N,Z,H){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,N,Z,H),gt.viewport(dt.copy(Vt).multiplyScalar(xe()).round())},this.getScissor=function(T){return T.copy(zt)},this.setScissor=function(T,N,Z,H){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,N,Z,H),gt.scissor(ft.copy(zt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(T){gt.setScissorTest(Gt=T)},this.setOpaqueSort=function(T){Lt=T},this.setTransparentSort=function(T){qt=T},this.getClearColor=function(T){return T.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,Z=!0){let H=0;if(T){let X=!1;if(J!==null){let vt=J.texture.format;X=p.has(vt)}if(X){let vt=J.texture.type,It=g.has(vt),wt=Ht.getClearColor(),Dt=Ht.getClearAlpha(),Kt=wt.r,ee=wt.g,ge=wt.b;It?(_[0]=Kt,_[1]=ee,_[2]=ge,_[3]=Dt,P.clearBufferuiv(P.COLOR,0,_)):(S[0]=Kt,S[1]=ee,S[2]=ge,S[3]=Dt,P.clearBufferiv(P.COLOR,0,S))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),R!==null&&R.dispose(),Ht.dispose(),yt.dispose(),nt.dispose(),Yt.dispose(),Ft.dispose(),C.dispose(),ut.dispose(),W.dispose(),Tt.dispose(),Pt.dispose(),st.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",wr),mt.removeEventListener("sessionend",as),fn.stop()};function pe(T){T.preventDefault(),ph("WebGLRenderer: Context Lost."),I=!0}function Jt(){ph("WebGLRenderer: Context Restored."),I=!1;let T=ye.autoReset,N=Rt.enabled,Z=Rt.autoUpdate,H=Rt.needsUpdate,X=Rt.type;jt(),ye.autoReset=T,Rt.enabled=N,Rt.autoUpdate=Z,Rt.needsUpdate=H,Rt.type=X}function Nt(T){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ie(T){let N=T.target;N.removeEventListener("dispose",ie),Re(N)}function Re(T){In(T),Ft.remove(T)}function In(T){let N=Ft.get(T).programs;N!==void 0&&(N.forEach(function(Z){st.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,Z,H,X,vt){N===null&&(N=ce);let It=X.isMesh&&X.matrixWorld.determinantAffine()<0,wt=ue(T,N,Z,H,X);gt.setMaterial(H,It);let Dt=Z.index,Kt=1;if(H.wireframe===!0){if(Dt=W.getWireframeAttribute(Z),Dt===void 0)return;Kt=2}let ee=Z.drawRange,ge=Z.attributes.position,Xt=ee.start*Kt,Me=(ee.start+ee.count)*Kt;vt!==null&&(Xt=Math.max(Xt,vt.start*Kt),Me=Math.min(Me,(vt.start+vt.count)*Kt)),Dt!==null?(Xt=Math.max(Xt,0),Me=Math.min(Me,Dt.count)):ge!=null&&(Xt=Math.max(Xt,0),Me=Math.min(Me,ge.count));let tn=Me-Xt;if(tn<0||tn===1/0)return;Tt.setup(X,H,wt,Z,Dt);let qe,Ge=Q;if(Dt!==null&&(qe=A.get(Dt),Ge=ot,Ge.setIndex(qe)),X.isMesh)H.wireframe===!0?(gt.setLineWidth(H.wireframeLinewidth*xe()),Ge.setMode(P.LINES)):Ge.setMode(P.TRIANGLES);else if(X.isLine){let vn=H.linewidth;vn===void 0&&(vn=1),gt.setLineWidth(vn*xe()),X.isLineSegments?Ge.setMode(P.LINES):X.isLineLoop?Ge.setMode(P.LINE_LOOP):Ge.setMode(P.LINE_STRIP)}else X.isPoints?Ge.setMode(P.POINTS):X.isSprite&&Ge.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Ge.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let vn=X._multiDrawStarts,Zt=X._multiDrawCounts,Pn=X._multiDrawCount,Fe=Dt?A.get(Dt).bytesPerElement:1,cs=Ft.get(H).currentProgram.getUniforms();for(let yn=0;yn<Pn;yn++)cs.setValue(P,"_gl_DrawID",yn),Ge.render(vn[yn]/Fe,Zt[yn])}else if(X.isInstancedMesh)Ge.renderInstances(Xt,tn,X.count);else if(Z.isInstancedBufferGeometry){let vn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Zt=Math.min(Z.instanceCount,vn);Ge.renderInstances(Xt,tn,Zt)}else Ge.render(Xt,tn)};function Gn(T,N,Z,H){O!==null&&T.isNodeMaterial&&O.setObject(H,T),pt===!0&&it.setState(T,Z,!1),T.transparent===!0&&T.side===Tn&&T.forceSinglePass===!1?(T.side=gn,T.needsUpdate=!0,rt(T,N,H),T.side=es,T.needsUpdate=!0,rt(T,N,H),T.side=Tn):rt(T,N,H)}this.compile=function(T,N,Z=null){Z===null&&(Z=T),O!==null&&O.renderStart(T,N,Z),M=nt.get(Z),M.init(N),w.push(M),Z.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),T!==Z&&T.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),At=this.localClippingEnabled,pt=it.init(this.clippingPlanes,At),pt===!0&&it.setGlobalState(this.clippingPlanes,N),O!==null&&Rt.render(M.state.shadowsArray,Z,N);let H=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){let wt=vt[It];Gn(wt,Z,N,X),H.add(wt)}else Gn(vt,Z,N,X),H.add(vt)}),M=w.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(T,N,Z=null){let H=this.compile(T,N,Z);return new Promise(X=>{function vt(){if(H.forEach(function(It){let Dt=Ft.get(It).currentProgram;(Dt===void 0||Dt.isReady())&&H.delete(It)}),H.size===0){X(T);return}setTimeout(vt,10)}kt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Os=null;function Oa(T){Os&&Os(T)}function wr(){fn.stop()}function as(){fn.start()}let fn=new tf;fn.setAnimationLoop(Oa),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(T){Os=T,mt.setAnimationLoop(T),T===null?fn.stop():fn.start()},mt.addEventListener("sessionstart",wr),mt.addEventListener("sessionend",as),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(T,N);let Z=mt.enabled===!0&&mt.isPresenting===!0,H=R!==null&&(J===null||Z)&&R.begin(E,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(N),N=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,N,J),M=nt.get(T,w.length),M.init(N),M.state.textureUnits=Yt.getTextureUnits(),w.push(M),_t.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?xt.setFromArrayCamera(N):et.setFromProjectionMatrix(_t,Wn,N.reversedDepth),At=this.localClippingEnabled,pt=it.init(this.clippingPlanes,At),v=yt.get(T,m.length),v.init(),m.push(v),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let It=E.xr.getDepthSensingMesh();It!==null&&Bs(It,N,-1/0,E.sortObjects)}Bs(T,N,0,E.sortObjects),v.finish(),O!==null&&O.updateLights(M.state.lightsArray),E.sortObjects===!0&&v.sort(Lt,qt),fe=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,fe&&Ht.addToRenderList(v,T),this.info.autoReset===!0&&this.info.reset(),pt===!0&&it.beginShadows();let X=M.state.shadowsArray;if(Rt.render(X,T,N),pt===!0&&it.endShadows(),(H&&R.hasRenderPass())===!1){let It=v.opaque,wt=v.transmissive;if(M.setupLights(),N.isArrayCamera){let Dt=N.cameras;if(wt.length>0)for(let Kt=0,ee=Dt.length;Kt<ee;Kt++){let ge=Dt[Kt];Tr(It,wt,T,ge)}fe&&Ht.render(T);for(let Kt=0,ee=Dt.length;Kt<ee;Kt++){let ge=Dt[Kt];Ar(v,T,ge,ge.viewport)}}else wt.length>0&&Tr(It,wt,T,N),fe&&Ht.render(T),Ar(v,T,N)}J!==null&&k===0&&(Yt.updateMultisampleRenderTarget(J),Yt.updateRenderTargetMipmap(J)),H&&R.end(E),T.isScene===!0&&T.onAfterRender(E,T,N),Tt.resetDefaultState(),V=-1,q=null,w.pop(),w.length>0?(M=w[w.length-1],Yt.setTextureUnits(M.state.textureUnits),pt===!0&&it.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?v=m[m.length-1]:v=null,O!==null&&O.renderEnd()};function Bs(T,N,Z,H){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let It=N.isArrayCamera?xt:et;if(!T.frustumCulled||T.intersectsFrustum(It)){H&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);let wt=ut.update(T),Dt=T.material;Dt.visible&&v.push(T,wt,Dt,Z,Ot.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let It=N.isArrayCamera?xt:et;if(!T.frustumCulled||T.intersectsFrustum(It)){let wt=ut.update(T),Dt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ot.copy(wt.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(Dt)){let Kt=wt.groups;for(let ee=0,ge=Kt.length;ee<ge;ee++){let Xt=Kt[ee],Me=Dt[Xt.materialIndex];Me&&Me.visible&&v.push(T,wt,Me,Z,Ot.z,Xt,N)}}else Dt.visible&&v.push(T,wt,Dt,Z,Ot.z,null,N)}}}let vt=T.children;for(let It=0,wt=vt.length;It<wt;It++)Bs(vt[It],N,Z,H)}function Ar(T,N,Z,H){let{opaque:X,transmissive:vt,transparent:It}=T;M.setupLightsView(Z),pt===!0&&it.setGlobalState(E.clippingPlanes,Z),H&&gt.viewport(dt.copy(H)),X.length>0&&os(X,N,Z),vt.length>0&&os(vt,N,Z),It.length>0&&os(It,N,Z),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Tr(T,N,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Xt=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Ln(1,1,{generateMipmaps:!0,type:Xt?Vn:Nn,minFilter:Fi,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let vt=M.state.transmissionRenderTarget[H.id],It=H.viewport||dt;vt.setSize(It.z*E.transmissionResolutionScale,It.w*E.transmissionResolutionScale);let wt=E.getRenderTarget(),Dt=E.getActiveCubeFace(),Kt=E.getActiveMipmapLevel();E.setRenderTarget(vt),E.getClearColor(z),tt=E.getClearAlpha(),tt<1&&E.setClearColor(16777215,.5),E.clear(),fe&&Ht.render(Z);let ee=E.toneMapping;E.toneMapping=yi;let ge=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),pt===!0&&it.setGlobalState(E.clippingPlanes,H),os(T,Z,H),Yt.updateMultisampleRenderTarget(vt),Yt.updateRenderTargetMipmap(vt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Me=0,tn=N.length;Me<tn;Me++){let qe=N[Me],{object:Ge,geometry:vn,material:Zt,group:Pn}=qe;if(Zt.side===Tn&&Ge.layers.test(H.layers)){let Fe=Zt.side;Zt.side=gn,Zt.needsUpdate=!0,on(Ge,Z,H,vn,Zt,Pn),Zt.side=Fe,Zt.needsUpdate=!0,Xt=!0}}Xt===!0&&(Yt.updateMultisampleRenderTarget(vt),Yt.updateRenderTargetMipmap(vt))}E.setRenderTarget(wt,Dt,Kt),E.setClearColor(z,tt),ge!==void 0&&(H.viewport=ge),E.toneMapping=ee}function os(T,N,Z){let H=N.isScene===!0?N.overrideMaterial:null;for(let X=0,vt=T.length;X<vt;X++){let It=T[X],{object:wt,geometry:Dt,group:Kt}=It,ee=It.material;ee.allowOverride===!0&&H!==null&&(ee=H),wt.layers.test(Z.layers)&&on(wt,N,Z,Dt,ee,Kt)}}function on(T,N,Z,H,X,vt){O!==null&&X.isNodeMaterial&&O.setObject(T,X),T.onBeforeRender(E,N,Z,H,X,vt),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(E,N,Z,H,T,vt),X.transparent===!0&&X.side===Tn&&X.forceSinglePass===!1?(X.side=gn,X.needsUpdate=!0,E.renderBufferDirect(Z,N,H,X,T,vt),X.side=es,X.needsUpdate=!0,E.renderBufferDirect(Z,N,H,X,T,vt),X.side=Tn):E.renderBufferDirect(Z,N,H,X,T,vt),T.onAfterRender(E,N,Z,H,X,vt)}function G(T){let N=0;for(let Z of T)Z.texture!==null&&N++;return N}function rt(T,N,Z){N.isScene!==!0&&(N=ce);let H=Ft.get(T),X=M.state.lights,vt=M.state.shadowsArray,It=X.state.version,wt=st.getParameters(T,X.state,vt,N,Z,M.state.lightProbeGridArray),Dt=st.getProgramCacheKey(wt),Kt=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let ee=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=C.get(T.envMap||H.environment,ee),H.envMapRotation=H.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Kt===void 0&&(T.addEventListener("dispose",ie),Kt=new Map,H.programs=Kt,H.programVariants=new Map);let ge=Kt.get(Dt);if(ge!==void 0){if(H.currentProgram===ge&&H.lightsStateVersion===It)return $t(T,wt),ge}else wt.uniforms=st.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,Z,wt),T.onBeforeCompile(wt,E),ge=st.acquireProgram(wt,Dt),Kt.set(Dt,ge),H.uniforms=wt.uniforms;let Xt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Xt.clippingPlanes=it.uniform),$t(T,wt),H.needsLights=Ae(T),H.lightsStateVersion=It,H.needsLights&&(Xt.ambientLightColor.value=X.state.ambient,Xt.sunLights.value=X.state.sun,Xt.sunLightShadows.value=X.state.sunShadow,Xt.directionalLights.value=X.state.directional,Xt.directionalLightShadows.value=X.state.directionalShadow,Xt.spotLights.value=X.state.spot,Xt.spotLightShadows.value=X.state.spotShadow,Xt.rectAreaLights.value=X.state.rectArea,Xt.ltc_1.value=X.state.rectAreaLTC1,Xt.ltc_2.value=X.state.rectAreaLTC2,Xt.pointLights.value=X.state.point,Xt.pointLightShadows.value=X.state.pointShadow,Xt.hemisphereLights.value=X.state.hemi,Xt.sunShadowMatrix.value=X.state.sunShadowMatrix,Xt.sunShadowCascade.value=X.state.sunShadowCascade,Xt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xt.spotLightMatrix.value=X.state.spotLightMatrix,Xt.spotLightMap.value=X.state.spotLightMap,Xt.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=G(M.state.lightProbeGridArray),H.currentProgram=ge,H.uniformsList=null,ge}function at(T,N,Z,H,X){let vt=Ft.get(T),It=vt.currentProgram.id+","+H+","+X,wt=vt.programVariants.get(It);return wt===void 0?(wt=rt(T,N,Z),vt.programVariants.set(It,wt)):(vt.currentProgram=wt,vt.uniformsList=null,vt.outputColorSpace=H,vt.toneMapping=X),wt}function Et(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=fr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function $t(T,N){let Z=Ft.get(T);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function ue(T,N,Z,H,X){N.isScene!==!0&&(N=ce),Yt.resetTextureUnits();let vt=N.fog,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,wt=J===null?E.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ee.workingColorSpace,Dt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Kt=C.get(H.envMap||It,Dt),ee=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ge=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Xt=!!Z.morphAttributes.position,Me=!!Z.morphAttributes.normal,tn=!!Z.morphAttributes.color,qe=yi;H.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(qe=E.toneMapping);let Ge=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vn=Ge!==void 0?Ge.length:0,Zt=Ft.get(H),Pn=M.state.lights;if(pt===!0&&(At===!0||T!==q)){let Ye=T===q&&H.id===V;it.setState(H,T,Ye)}let Fe=!1,cs=!1;H.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==Pn.state.version||X.isBatchedMesh&&Zt.batching===!1||!X.isBatchedMesh&&Zt.batching===!0||X.isBatchedMesh&&Zt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Zt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Zt.instancing===!1||!X.isInstancedMesh&&Zt.instancing===!0||X.isSkinnedMesh&&Zt.skinning===!1||!X.isSkinnedMesh&&Zt.skinning===!0||X.isInstancedMesh&&Zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Zt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Zt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Zt.instancingMorph===!1&&X.morphTexture!==null||Zt.envMap!==Kt||H.fog===!0&&Zt.fog!==vt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==it.numPlanes||Zt.numIntersection!==it.numIntersection)||Zt.vertexAlphas!==ee||Zt.vertexTangents!==ge||Zt.morphTargets!==Xt||Zt.morphNormals!==Me||Zt.morphColors!==tn||Zt.morphTargetsCount!==vn||Zt.numLightProbeGrids!==G(M.state.lightProbeGridArray)?Fe=!0:(Zt.outputColorSpace!==wt||Zt.toneMapping!==qe)&&(cs=!0):(Fe=!0,Zt.__version=H.version);let yn=Zt.currentProgram;(Fe===!0||cs===!0)&&(yn=cs===!0?at(H,N,X,wt,qe):rt(H,N,X),O&&H.isNodeMaterial&&O.onUpdateProgram(H,yn,Zt));let Ba=!1,Gi=!1,ls=!1,Le=yn.getUniforms(),un=Zt.uniforms;if(gt.useProgram(yn.program)&&(Ba=!0,Gi=!0,ls=!0),H.id!==V&&(V=H.id,Gi=!0),Ba||q!==T){gt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Le.setValue(P,"projectionMatrix",T.projectionMatrix),Le.setValue(P,"viewMatrix",T.matrixWorldInverse);let cn=Le.map.cameraPosition;cn!==void 0&&cn.setValue(P,Ut.setFromMatrixPosition(T.matrixWorld)),me.logarithmicDepthBuffer&&Le.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Le.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,Gi=!0,ls=!0)}if(Zt.needsLights&&(Pn.state.sunShadowMap.length>0&&Le.setValue(P,"sunShadowMap",Pn.state.sunShadowMap,Yt),Pn.state.directionalShadowMap.length>0&&Le.setValue(P,"directionalShadowMap",Pn.state.directionalShadowMap,Yt),Pn.state.spotShadowMap.length>0&&Le.setValue(P,"spotShadowMap",Pn.state.spotShadowMap,Yt),Pn.state.pointShadowMap.length>0&&Le.setValue(P,"pointShadowMap",Pn.state.pointShadowMap,Yt)),X.isSkinnedMesh){Le.setOptional(P,X,"bindMatrix"),Le.setOptional(P,X,"bindMatrixInverse");let Ye=X.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Le.setValue(P,"boneTexture",Ye.boneTexture,Yt))}X.isBatchedMesh&&(Le.setOptional(P,X,"batchingTexture"),Le.setValue(P,"batchingTexture",X._matricesTexture,Yt),Le.setOptional(P,X,"batchingIdTexture"),Le.setValue(P,"batchingIdTexture",X._indirectTexture,Yt),Le.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&Le.setValue(P,"batchingColorTexture",X._colorsTexture,Yt));let $n=Z.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&L.update(X,Z,yn),(Gi||Zt.receiveShadow!==X.receiveShadow)&&(Zt.receiveShadow=X.receiveShadow,Le.setValue(P,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(un.envMapIntensity.value=N.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=V_()),Gi){if(Le.setValue(P,"toneMappingExposure",E.toneMappingExposure),Zt.needsLights&&te(un,ls),vt&&H.fog===!0&&St.refreshFogUniforms(un,vt),St.refreshMaterialUniforms(un,H,j,Ct,M.state.transmissionRenderTarget[T.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Ye=b,cn=0;for(let oi of M.state.lightProbeGridArray)oi.texture!==null&&(Ye.textures[cn]=oi.texture,Ye.min[cn]=oi.boundingBox.min,Ye.max[cn]=oi.boundingBox.max,Ye.resolution[cn]=oi.resolution,Ye.intensity[cn]=oi.intensity,cn++);for(let oi in Ye)Ye[oi].length=cn;un.probesSH.value=Ye.textures,un.probesMin.value=Ye.min,un.probesMax.value=Ye.max,un.probesResolution.value=Ye.resolution,un.probesIntensity.value=Ye.intensity}fr.upload(P,Et(Zt),un,Yt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fr.upload(P,Et(Zt),un,Yt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Le.setValue(P,"center",X.center),Le.setValue(P,"modelViewMatrix",X.modelViewMatrix),Le.setValue(P,"normalMatrix",X.normalMatrix),Le.setValue(P,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let Ye=H.uniformsGroups;for(let cn=0,oi=Ye.length;cn<oi;cn++){let eu=Ye[cn];Pt.update(eu,yn),Pt.bind(eu,yn)}}return yn}function te(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Ae(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,N,Z){let H=Ft.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ft.get(T.texture).__webglTexture=N,Ft.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let Z=Ft.get(T);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,Z=0){J=T,$=N,k=Z;let H=null,X=!1,vt=!1;if(T){let wt=Ft.get(T);if(wt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(P.FRAMEBUFFER,wt.__webglFramebuffer),dt.copy(T.viewport),ft.copy(T.scissor),K=T.scissorTest,gt.viewport(dt),gt.scissor(ft),gt.setScissorTest(K),V=-1;return}else if(wt.__webglFramebuffer===void 0)Yt.setupRenderTarget(T);else if(wt.__hasExternalTextures)Yt.rebindTextures(T,Ft.get(T.texture).__webglTexture,Ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ee=T.depthTexture;if(wt.__boundDepthTexture!==ee){if(ee!==null&&Ft.has(ee)&&(T.width!==ee.image.width||T.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(vt=!0);let Kt=Ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Kt[N])?H=Kt[N][Z]:H=Kt[N],X=!0):T.samples>0&&Yt.useMultisampledRTT(T)===!1?H=Ft.get(T).__webglMultisampledFramebuffer:Array.isArray(Kt)?H=Kt[Z]:H=Kt,dt.copy(T.viewport),ft.copy(T.scissor),K=T.scissorTest}else dt.copy(Vt).multiplyScalar(j).round(),ft.copy(zt).multiplyScalar(j).round(),K=Gt;if(Z!==0&&(H=D),gt.bindFramebuffer(P.FRAMEBUFFER,H)&&gt.drawBuffers(T,H),gt.viewport(dt),gt.scissor(ft),gt.setScissorTest(K),X){let wt=Ft.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,wt.__webglTexture,Z)}else if(vt){let wt=N;for(let Dt=0;Dt<T.textures.length;Dt++){let Kt=Ft.get(T.textures[Dt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Dt,Kt.__webglTexture,Z,wt)}}else if(T!==null&&Z!==0){let wt=Ft.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wt.__webglTexture,Z)}V=-1};function Ne(T){let N=Ft.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=me.textureFormatReadable(T.format),N.__typeReadable=me.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,Z,H,X,vt,It,wt=0){if(!(T&&T.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Kt=gt.getBoundFramebuffer(P.READ_FRAMEBUFFER);gt.bindFramebuffer(P.READ_FRAMEBUFFER,Dt);try{let ee=T.textures[wt],ge=ee.format,Xt=ee.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+wt);let Me=Ne(ee);if(Me.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-H&&Z>=0&&Z<=T.height-X&&P.readPixels(N,Z,H,X,ht.convert(ge),ht.convert(Xt),vt)}finally{gt.bindFramebuffer(P.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(T,N,Z,H,X,vt,It,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(N>=0&&N<=T.width-H&&Z>=0&&Z<=T.height-X){let Kt=gt.getBoundFramebuffer(P.READ_FRAMEBUFFER);gt.bindFramebuffer(P.READ_FRAMEBUFFER,Dt);let ee=T.textures[wt],ge=ee.format,Xt=ee.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+wt);let Me=Ne(ee);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,tn),P.bufferData(P.PIXEL_PACK_BUFFER,vt.byteLength,P.STREAM_READ),P.readPixels(N,Z,H,X,ht.convert(ge),ht.convert(Xt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(P.READ_FRAMEBUFFER,Kt);let qe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await bd(P,qe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,tn),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,vt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(tn),P.deleteSync(qe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,Z=0){let H=Math.pow(2,-Z),X=Math.floor(T.image.width*H),vt=Math.floor(T.image.height*H),It=N!==null?N.x:0,wt=N!==null?N.y:0;Yt.setTexture2D(T,0),gt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,It,wt,X,vt),gt.unbindTexture()},this.copyTextureToTexture=function(T,N,Z=null,H=null,X=0,vt=0){let It,wt,Dt,Kt,ee,ge,Xt,Me,tn,qe=T.isCompressedTexture?T.mipmaps[vt]:T.image;if(Z!==null)It=Z.max.x-Z.min.x,wt=Z.max.y-Z.min.y,Dt=Z.isBox3?Z.max.z-Z.min.z:1,Kt=Z.min.x,ee=Z.min.y,ge=Z.isBox3?Z.min.z:0;else{let Le=Math.pow(2,-X);It=Math.floor(T.width*Le),wt=Math.floor(T.height*Le),T.isDataArrayTexture?Dt=qe.depth:T.isData3DTexture?Dt=Math.floor(qe.depth*Le):Dt=1,Kt=0,ee=0,ge=0}H!==null?(Xt=H.x,Me=H.y,tn=H.z):(Xt=0,Me=0,tn=0);let Ge=ht.convert(N.format),vn=ht.convert(N.type),Zt;N.isData3DTexture?(Yt.setTexture3D(N,0),Zt=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Yt.setTexture2DArray(N,0),Zt=P.TEXTURE_2D_ARRAY):(Yt.setTexture2D(N,0),Zt=P.TEXTURE_2D),gt.activeTexture(P.TEXTURE0),gt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),gt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),gt.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let Pn=gt.getParameter(P.UNPACK_ROW_LENGTH),Fe=gt.getParameter(P.UNPACK_IMAGE_HEIGHT),cs=gt.getParameter(P.UNPACK_SKIP_PIXELS),yn=gt.getParameter(P.UNPACK_SKIP_ROWS),Ba=gt.getParameter(P.UNPACK_SKIP_IMAGES);gt.pixelStorei(P.UNPACK_ROW_LENGTH,qe.width),gt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qe.height),gt.pixelStorei(P.UNPACK_SKIP_PIXELS,Kt),gt.pixelStorei(P.UNPACK_SKIP_ROWS,ee),gt.pixelStorei(P.UNPACK_SKIP_IMAGES,ge);let Gi=T.isDataArrayTexture||T.isData3DTexture,ls=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let Le=Ft.get(T),un=Ft.get(N),$n=Ft.get(Le.__renderTarget),Ye=Ft.get(un.__renderTarget);gt.bindFramebuffer(P.READ_FRAMEBUFFER,$n.__webglFramebuffer),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let cn=0;cn<Dt;cn++)Gi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ft.get(T).__webglTexture,X,ge+cn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ft.get(N).__webglTexture,vt,tn+cn)),P.blitFramebuffer(Kt,ee,Kt+It,ee+wt,Xt,Me,Xt+It,Me+wt,P.DEPTH_BUFFER_BIT,P.NEAREST);gt.bindFramebuffer(P.READ_FRAMEBUFFER,null),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Ft.has(T)){let Le=Ft.get(T),un=Ft.get(N);gt.bindFramebuffer(P.READ_FRAMEBUFFER,F),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,B);for(let $n=0;$n<Dt;$n++)Gi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Le.__webglTexture,X,ge+$n):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Le.__webglTexture,X),ls?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,un.__webglTexture,vt,tn+$n):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,un.__webglTexture,vt),X!==0?P.blitFramebuffer(Kt,ee,Kt+It,ee+wt,Xt,Me,Xt+It,Me+wt,P.COLOR_BUFFER_BIT,P.NEAREST):ls?P.copyTexSubImage3D(Zt,vt,Xt,Me,tn+$n,Kt,ee,It,wt):P.copyTexSubImage2D(Zt,vt,Xt,Me,Kt,ee,It,wt);gt.bindFramebuffer(P.READ_FRAMEBUFFER,null),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ls?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Zt,vt,Xt,Me,tn,It,wt,Dt,Ge,vn,qe.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Zt,vt,Xt,Me,tn,qe.width,qe.height,Dt,Ge,qe.data):P.texSubImage3D(Zt,vt,Xt,Me,tn,It,wt,Dt,Ge,vn,qe):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,vt,Xt,Me,It,wt,Ge,vn,qe.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,vt,Xt,Me,qe.width,qe.height,Ge,qe.data):P.texSubImage2D(P.TEXTURE_2D,vt,Xt,Me,It,wt,Ge,vn,qe);gt.pixelStorei(P.UNPACK_ROW_LENGTH,Pn),gt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Fe),gt.pixelStorei(P.UNPACK_SKIP_PIXELS,cs),gt.pixelStorei(P.UNPACK_SKIP_ROWS,yn),gt.pixelStorei(P.UNPACK_SKIP_IMAGES,Ba),vt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&P.generateMipmap(Zt),gt.unbindTexture()},this.initRenderTarget=function(T){Ft.get(T).__webglFramebuffer===void 0&&Yt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Yt.setTextureCube(T,0):T.isData3DTexture?Yt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Yt.setTexture2DArray(T,0):Yt.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){$=0,k=0,J=null,gt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var Vc=class extends Zi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Bn;t.deleteAttribute("uv");let e=new we({side:gn}),n=new we,s=new xa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Mt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new $r(t,n,6),o=new An;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Mt(t,xr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Mt(t,xr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Mt(t,xr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Mt(t,xr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Mt(t,xr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Mt(t,xr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function xr(i){return new da({color:0,emissive:16777215,emissiveIntensity:i})}var Vh={};zf(Vh,{A0:()=>We,CHA:()=>yf,IX:()=>Yc,J0:()=>en,N0:()=>xn,XG:()=>nn,anhnguoi:()=>Oh,coco:()=>Da,degiay:()=>Fh,docco:()=>Jc,docnguoi:()=>Zc,nguoi:()=>kh,xongco:()=>zh,xongnguoi:()=>Bh});var _r=2048,Qe=null;function df({P:i,Q:t,si:e,sw:n,n:s,S:r,dfine:a,dmax:o,mat:c,giu:l}){let h=Array.from({length:s},()=>[]),d=t.length/4;for(let v=0;v<d;v++)for(let M=0;M<4;M++){let m=t[v*4+M],w=t[v*4+(M+1)%4];h[m].includes(w)||h[m].push(w),h[w].includes(m)||h[w].push(m)}let u=new Uint32Array(s+1),f=0;for(let v=0;v<s;v++)u[v]=f,f+=h[v].length;u[s]=f;let x=new Uint16Array(f);for(let v=0,M=0;v<s;v++)for(let m of h[v])x[M++]=m;let y=[];for(let v=0;v<s;v++)l[v]<.98&&y.push(v);Qe={P:i,Q:t,si:e,sw:n,n:s,m:d,S:r,dfine:a,dmax:o,dau:u,ke:x,giu:l,dong:Uint16Array.from(y),a:new Float32Array(s*3),b:new Float32Array(s*3),N:new Float32Array(s*3),del:new Float32Array(s*3),p0:new Float32Array(s*3),x:new Float32Array(s),y:[0,1,2].map(()=>new Float32Array(r.n1)),N1:new Float32Array(r.n1*3),T:c,dv:new Float32Array(s*3)},Qe.p0.set(i),ff(Qe.p0),pf(Qe.a);let{a:p,N:g,del:_}=Qe,S=[0,0,0],b=[0,0,0];for(let v of Qe.dong){mf(p,g,v,S,b);let M=v*3,m=i[M]-p[M],w=i[M+1]-p[M+1],R=i[M+2]-p[M+2];_[M]=m*g[M]+w*g[M+1]+R*g[M+2],_[M+1]=m*S[0]+w*S[1]+R*S[2],_[M+2]=m*b[0]+w*b[1]+R*b[2]}return Qe}var G_=26;function ff(i){let{a:t,b:e,dau:n,ke:s,dong:r}=Qe;t.set(i),e.set(i);for(let a=0;a<G_;a++){for(let c=0;c<r.length;c++){let l=r[c],h=n[l],d=n[l+1],u=1/(d-h),f=0,x=0,y=0;for(let g=h;g<d;g++){let _=s[g]*3;f+=t[_],x+=t[_+1],y+=t[_+2]}let p=l*3;e[p]=f*u,e[p+1]=x*u,e[p+2]=y*u}let o=t;t=e,e=o}Qe.a=t,Qe.b=e}function pf(i){let{Q:t,m:e,N:n,n:s}=Qe;n.fill(0);for(let r=0;r<e;r++){let a=t[r*4]*3,o=t[r*4+1]*3,c=t[r*4+2]*3,l=t[r*4+3]*3,h=i[c]-i[a],d=i[c+1]-i[a+1],u=i[c+2]-i[a+2],f=i[l]-i[o],x=i[l+1]-i[o+1],y=i[l+2]-i[o+2],p=d*y-u*x,g=u*f-h*y,_=h*x-d*f;for(let S of[a,o,c,l])n[S]+=p,n[S+1]+=g,n[S+2]+=_}for(let r=0;r<s*3;r+=3){let a=1/(Math.sqrt(n[r]*n[r]+n[r+1]*n[r+1]+n[r+2]*n[r+2])||1);n[r]*=a,n[r+1]*=a,n[r+2]*=a}}function mf(i,t,e,n,s){let r=e*3,a=Qe.ke[Qe.dau[e]]*3,o=t[r],c=t[r+1],l=t[r+2],h=i[a]-i[r],d=i[a+1]-i[r+1],u=i[a+2]-i[r+2],f=h*o+d*c+u*l;h-=f*o,d-=f*c,u-=f*l;let x=1/(Math.sqrt(h*h+d*d+u*u)||1);n[0]=h*x,n[1]=d*x,n[2]=u*x,s[0]=c*n[2]-l*n[1],s[1]=l*n[0]-o*n[2],s[2]=o*n[1]-c*n[0]}var $e=new Float32Array(1536);function Lh(i,t,e){let{P:n,si:s,sw:r,n:a,p0:o,giu:c,del:l,dong:h}=Qe,d=i.length/4;for(let g=0;g<d;g++){let _=g*4,S=i[_],b=i[_+1],v=i[_+2],M=i[_+3],m=g*12;$e[m]=1-2*(b*b+v*v),$e[m+1]=2*(S*b-M*v),$e[m+2]=2*(S*v+M*b),$e[m+3]=t[g*3],$e[m+4]=2*(S*b+M*v),$e[m+5]=1-2*(S*S+v*v),$e[m+6]=2*(b*v-M*S),$e[m+7]=t[g*3+1],$e[m+8]=2*(S*v-M*b),$e[m+9]=2*(b*v+M*S),$e[m+10]=1-2*(S*S+b*b),$e[m+11]=t[g*3+2]}for(let g=0;g<a;g++){let _=g*3,S=n[_],b=n[_+1],v=n[_+2],M=0,m=0,w=0;for(let R=0;R<4;R++){let E=r[g*4+R];if(E===0)continue;let I=s[g*4+R]*12;M+=E*($e[I]*S+$e[I+1]*b+$e[I+2]*v+$e[I+3]),m+=E*($e[I+4]*S+$e[I+5]*b+$e[I+6]*v+$e[I+7]),w+=E*($e[I+8]*S+$e[I+9]*b+$e[I+10]*v+$e[I+11])}o[_]=M,o[_+1]=m,o[_+2]=w}ff(o);let u=Qe.a;pf(u);let f=Qe.N,x=[0,0,0],y=[0,0,0],p=Qe.b;p.set(o);for(let g=0;g<h.length;g++){let _=h[g];mf(u,f,_,x,y);let S=_*3,b=c[_],v=1-b;for(let M=0;M<3;M++)p[S+M]=o[S+M]*b+v*(u[S+M]+f[S+M]*l[S]+x[M]*l[S+1]+y[M]*l[S+2])}return e&&e.length&&H_(p,e),p}function H_(i,t){let{n:e,dv:n,dau:s,ke:r}=Qe,a=0;n.fill(0);for(let c of t){let l=c.inv,h=c.mat,[d,u,f]=c.b,x=c.r,y=d-x,p=u-x,g=f-x;for(let _=0;_<e;_++){let S=_*3,b=i[S],v=i[S+1],M=i[S+2],m=l[0]*b+l[4]*v+l[8]*M+l[12];if(m>d||m<-d)continue;let w=l[1]*b+l[5]*v+l[9]*M+l[13];if(w>u||w<-u)continue;let R=l[2]*b+l[6]*v+l[10]*M+l[14];if(R>f||R<-f)continue;let E=Math.abs(m)-y,I=Math.abs(w)-p,O=Math.abs(R)-g,D=Math.max(E,0),F=Math.max(I,0),B=Math.max(O,0),$=Math.hypot(D,F,B),k=$+Math.min(Math.max(E,I,O),0)-x;if(k>=0||k<-.075)continue;let J=0,V=0,q=0;$>1e-6?(J=D/$*Math.sign(m),V=F/$*Math.sign(w),q=B/$*Math.sign(R)):c.truc===1||I>=E&&I>=O?V=Math.sign(w):E>=O?J=Math.sign(m):q=Math.sign(R);let dt=-k+6e-4;n[S]+=(h[0]*J+h[4]*V+h[8]*q)*dt,n[S+1]+=(h[1]*J+h[5]*V+h[9]*q)*dt,n[S+2]+=(h[2]*J+h[6]*V+h[10]*q)*dt,a=1}}if(!a)return;let o=Qe.a;for(let c=0;c<2;c++){o.set(n);for(let l=0;l<e;l++){let h=l*3;if(n[h]||n[h+1]||n[h+2])continue;let d=0,u=0,f=0,x=0;for(let y=s[l];y<s[l+1];y++){let p=r[y]*3;d+=n[p],u+=n[p+1],f+=n[p+2],x++}o[h]=d/x*.55,o[h+1]=u/x*.55,o[h+2]=f/x*.55}n.set(o)}for(let c=0;c<e*3;c++)i[c]+=n[c]}function W_(i){let{S:t,x:e,y:n,n:s,dfine:r,dmax:a,T:o,N1:c}=Qe,l=t.n1,[h,d,u]=n;for(let y=0;y<3;y++){for(let p=0;p<s;p++)e[p]=i[p*3+y];t.out(e,n[y])}let f=()=>{c.fill(0);for(let y=0;y<o.length;y+=3){let p=o[y],g=o[y+1],_=o[y+2],S=h[g]-h[p],b=d[g]-d[p],v=u[g]-u[p],M=h[_]-h[p],m=d[_]-d[p],w=u[_]-u[p],R=b*w-v*m,E=v*M-S*w,I=S*m-b*M,O=p*3;c[O]+=R,c[O+1]+=E,c[O+2]+=I,O=g*3,c[O]+=R,c[O+1]+=E,c[O+2]+=I,O=_*3,c[O]+=R,c[O+1]+=E,c[O+2]+=I}for(let y=0;y<l*3;y+=3){let p=1/(Math.sqrt(c[y]*c[y]+c[y+1]*c[y+1]+c[y+2]*c[y+2])||1);c[y]*=p,c[y+1]*=p,c[y+2]*=p}};f();let x=a/127;for(let y=0;y<l;y++){let p=r[y]*x;p&&(h[y]+=c[y*3]*p,d[y]+=c[y*3+1]*p,u[y]+=c[y*3+2]*p)}f()}function*Gc(i){let t=Qe.S.n1,e=Math.ceil(t/_r),n=i.length,s=[9,9,9],r=[-9,-9,-9],a=[];for(let x of i){let y=Lh(x.q,x.t,x.dem).slice();a.push(y);for(let p=0;p<y.length;p++){let g=p%3;y[p]<s[g]&&(s[g]=y[p]),y[p]>r[g]&&(r[g]=y[p])}yield 0}s=s.map(x=>x-.03),r=r.map(x=>x+.03);let o=s.map((x,y)=>65535/(r[y]-x)),c=new Uint16Array(_r*e*n*4),[l,h,d]=Qe.y,u=Qe.N1;for(let x=0;x<n;x++){W_(a[x]);let y=x*_r*e*4;for(let p=0;p<t;p++,y+=4){c[y]=(l[p]-s[0])*o[0],c[y+1]=(h[p]-s[1])*o[1],c[y+2]=(d[p]-s[2])*o[2];let g=u[p*3],_=u[p*3+1],S=u[p*3+2],b=1/(Math.abs(g)+Math.abs(_)+Math.abs(S)||1),v=g*b,M=_*b;if(S<0){let m=v;v=(1-Math.abs(M))*(m>=0?1:-1),M=(1-Math.abs(m))*(M>=0?1:-1)}c[y+3]=((v*.5+.5)*255+.5|0)<<8|((M*.5+.5)*255+.5|0)}yield 1}let f=new gi(c,_r,e*n,dr,is);return f.internalFormat="RGBA16UI",f.minFilter=f.magFilter=He,f.generateMipmaps=!1,f.unpackAlignment=8,f.needsUpdate=!0,f.onUpdate=()=>{f.image.data=null},{tex:f,K:n,R:e,lo:s,co:r.map((x,y)=>x-s[y]),tho:a}}var Hc=`uniform highp usampler2D uG;uniform vec3 uLo,uCo3;uniform vec4 uGi;
vec3 giaima(uint p){vec2 e=vec2(float(p>>8u),float(p&255u))/127.5-1.;vec3 v=vec3(e,1.-abs(e.x)-abs(e.y));float t=max(-v.z,0.);v.x+=v.x>=0.?-t:t;v.y+=v.y>=0.?-t:t;return normalize(v);}
void layda(int i,out vec3 p,out vec3 n){int R=int(uGi.z);ivec2 a=ivec2(i%${_r},i/${_r});uvec4 A=texelFetch(uG,a+ivec2(0,int(uGi.x)*R),0),B=texelFetch(uG,a+ivec2(0,int(uGi.y)*R),0);p=uLo+mix(vec3(A.xyz),vec3(B.xyz),uGi.w)/65535.*uCo3;n=normalize(mix(giaima(A.w),giaima(B.w),uGi.w));}`;var X_=i=>{let t=atob(i),e=t.length,n=new Uint8Array(e);for(let s=0;s<e;s++)n[s]=t.charCodeAt(s);return n},vf=i=>{let t=X_(i.b).buffer,e={};for(let n in i.mang){let[s,r,a]=i.mang[n];e[n]=s==="u2"?new Uint16Array(t,r,a):s==="i1"?new Int8Array(t,r,a):new Uint8Array(t,r,a)}return e},qc=(i,t)=>{let e=i.length,n=new Float32Array(e);for(let s=0;s<e;s++){let r=s%3;n[s]=t.lo[r]+i[s]/65535*(t.hi[r]-t.lo[r])}return n},Nh=i=>{let t=i.length/2,e=new Float32Array(t*3);for(let n=0;n<t;n++){let s=i[n*2]/127,r=i[n*2+1]/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let c=s;s=(1-Math.abs(r))*(s>=0?1:-1),r=(1-Math.abs(c))*(r>=0?1:-1)}let o=Math.hypot(s,r,a)||1;e[n*3]=s/o,e[n*3+1]=r/o,e[n*3+2]=a/o}return e},gf=(i,t)=>{let e=new Float32Array(i.length);for(let n=0;n<t.length;n+=3){let s=t[n]*3,r=t[n+1]*3,a=t[n+2]*3,o=i[r]-i[s],c=i[r+1]-i[s+1],l=i[r+2]-i[s+2],h=i[a]-i[s],d=i[a+1]-i[s+1],u=i[a+2]-i[s+2],f=c*u-l*d,x=l*h-o*u,y=o*d-c*h;for(let p of[s,r,a])e[p]+=f,e[p+1]+=x,e[p+2]+=y}for(let n=0;n<e.length;n+=3){let s=Math.hypot(e[n],e[n+1],e[n+2])||1;e[n]/=s,e[n+1]/=s,e[n+2]/=s}return e};function q_(i,t){let e=i.length/4,n=new Float64Array(e*4);for(let v=0;v<e;v++)for(let M=0;M<4;M++){let m=i[v*4+M],w=i[v*4+(M+1)%4];n[v*4+M]=m<w?m*65536+w:w*65536+m}let s=n.slice().sort(),r=[];for(let v=0;v<s.length;v++)(v===0||s[v]!==s[v-1])&&r.push(s[v]);let a=r.length,o=new Map;r.forEach((v,M)=>o.set(v,M));let c=new Uint32Array(e*4),l=new Uint32Array(a),h=new Uint32Array(a),d=new Int32Array(a*2).fill(-1),u=new Uint8Array(a);for(let v=0;v<a;v++)l[v]=Math.floor(r[v]/65536),h[v]=r[v]%65536;for(let v=0;v<e*4;v++){let M=c[v]=o.get(n[v]);u[M]<2&&(d[M*2+u[M]]=v>>2),u[M]++}let f=new Uint16Array(t),x=new Uint16Array(t),y=new Uint8Array(t);for(let v=0;v<a;v++)f[l[v]]++,f[h[v]]++,u[v]===1&&(y[l[v]]=1,y[h[v]]=1);for(let v=0;v<i.length;v++)x[i[v]]++;let p=t+a+e,g=new Uint16Array(e*16),_=0;for(let v=0;v<4;v++)for(let M=0;M<e;M++)g[_++]=i[M*4+v],g[_++]=t+c[M*4+v],g[_++]=t+a+M,g[_++]=t+c[M*4+(v+3)%4];let S=new Float32Array(e);return{n1:p,q:g,out:(v,M)=>{for(let m=0;m<e;m++){let w=m*4;M[t+a+m]=S[m]=(v[i[w]]+v[i[w+1]]+v[i[w+2]]+v[i[w+3]])*.25}for(let m=0;m<t;m++)M[m]=y[m]?.75*v[m]:(f[m]-3)/f[m]*v[m];for(let m=0;m<e;m++)for(let w=0;w<4;w++){let R=i[m*4+w];y[R]||(M[R]+=S[m]/(f[R]*x[R]))}for(let m=0;m<a;m++){let w=l[m],R=h[m],E=(v[w]+v[R])*.5;u[m]===1?(M[t+m]=E,M[w]+=.125*v[R],M[R]+=.125*v[w]):M[t+m]=.5*E+.25*(S[d[m*2]]+S[d[m*2+1]]),y[w]||(M[w]+=2/(f[w]*f[w])*E),y[R]||(M[R]+=2/(f[R]*f[R])*E)}return M},e0:l,e1:h,ne:a}}var xf=i=>{let t=new Uint16Array(i.length/4*6);for(let e=0,n=0;e<i.length;e+=4)t[n++]=i[e],t[n++]=i[e+1],t[n++]=i[e+2],t[n++]=i[e],t[n++]=i[e+2],t[n++]=i[e+3];return t},xn,We,nn=[],yf=[],en={},Yc={},vr=null,Fh=()=>{if(vr)return vr;let i=xn.H.giay,t=We.giay_p.length/3,e=[];vr={L:[],R:[]};for(let n=0;n<t;n++){let s=[0,1,2].map(a=>i.lo[a]+We.giay_p[n*3+a]/65535*(i.hi[a]-i.lo[a]));if(s[1]>.05)continue;let r=0;for(let a=0;a<4;a++)/^toe/.test(nn[We.giay_si[n*4+a]])&&(r+=We.giay_sw[n*4+a]/255);e.push([r>.5?1:0,s])}for(let n of["L","R"]){let s=e.filter(o=>n==="L"?o[1][0]>0:o[1][0]<0),r=Math.min(...s.map(o=>o[1][2])),a=Math.max(...s.map(o=>o[1][2]));for(let o=0;o<9;o++){let c=s.filter(l=>Math.min(8,Math.floor((l[1][2]-r)/(a-r)*9))===o);if(c.length)for(let l of[h=>h[1][1],h=>h[1][1]*3+h[1][0],h=>h[1][1]*3-h[1][0],h=>h[1][1]*2+h[1][2]*(o<4?1:-1)]){let h=c.reduce((d,u)=>l(u)<l(d)?u:d);vr[n].some(d=>d[1].distanceTo(new U(...h[1]))<1e-4)||vr[n].push([h[0],new U(...h[1])])}}}return vr},Y_=i=>i.endsWith(".L")?i.slice(0,-2)+".R":i.endsWith(".R")?i.slice(0,-2)+".L":i,Oe={};function Zc(){if(xn)return;xn=window.NGUOI,We=vf(xn),nn=xn.xuong,yf=xn.cha,nn.forEach((v,M)=>{Yc[v]=M,en[v]=new U(...xn.J[v])});let i=xn.H,t=We.da_q,e=We.da_p.length/3,n=q_(t,e),s=qc(We.da_p,i.da),r=new Float32Array(n.n1*3),a=new Float32Array(e),o=new Float32Array(n.n1);for(let v=0;v<3;v++){for(let M=0;M<e;M++)a[M]=s[M*3+v];n.out(a,o);for(let M=0;M<n.n1;M++)r[M*3+v]=o[M]}let c=xf(n.q),l=gf(r,c),h=i.da.dmax*1.18/127;for(let v=0;v<n.n1;v++){let M=We.da_d[v]*h;r[v*3]+=l[v*3]*M,r[v*3+1]+=l[v*3+1]*M,r[v*3+2]+=l[v*3+2]*M}let d=nn.length,u=new Uint8Array(n.n1*4),f=new Float32Array(n.n1*4),x=new Float32Array(n.n1),y=v=>/^(head|neck03|wrist|finger|foot|toe)/.test(v)?1:/^neck02/.test(v)?.55:0,p=new Array(d);for(let v=0;v<e*4;v++){let M=We.da_sw[v];if(M){let m=We.da_si[v];(p[m]||(p[m]=new Float32Array(e)))[v>>2]+=M/255}}for(let v=0;v<d;v++){if(!p[v])continue;n.out(p[v],o);let M=y(nn[v]);for(let m=0;m<n.n1;m++){let w=o[m];if(w<.004)continue;x[m]+=w*M;let R=m*4;for(let E=1;E<4;E++)f[m*4+E]<f[R]&&(R=m*4+E);w>f[R]&&(f[R]=w,u[R]=v)}}for(let v=0;v<n.n1;v++){let M=v*4,m=f[M]+f[M+1]+f[M+2]+f[M+3]||1;for(let w=0;w<4;w++)f[M+w]/=m}let g=new Je;g.setAttribute("position",new Qt(r,3)),g.setAttribute("normal",new Qt(gf(r,c),3)),g.setIndex(new Qt(c,1)),g.setAttribute("skinIndex",new Qt(u,4)),g.setAttribute("skinWeight",new Qt(f,4)),g.setAttribute("color",new Qt(We.da_c,3,!0)),g.setAttribute("aAo",new Qt(We.da_ao,1,!0)),g.setAttribute("aDau",new Qt(x,1)),Oe.da=g,Oe.S=n,Oe.n=e;let _=new Je;_.setAttribute("position",new Qt(s,3)),_.setIndex(new Qt(xf(t),1)),_.setAttribute("skinIndex",new Qt(We.da_si,4));let S=new Float32Array(e*4);for(let v=0;v<e*4;v++)S[v]=We.da_sw[v]/255;_.setAttribute("skinWeight",new Qt(S,4)),Oe.bong=_;{let v=new Float32Array(e);for(let M=0;M<e*4;M++){let m=S[M];if(m){let w=nn[We.da_si[M]];v[M>>2]+=m*(/^(head|neck03|wrist|finger|foot|toe)/.test(w)?1:/^neck02/.test(w)?.5:0)}}Oe.D=df({P:s,Q:t,si:We.da_si,sw:S,n:e,S:n,dfine:We.da_d,dmax:i.da.dmax,mat:c,giu:v})}Z_(r,c,n.n1);let b=(v,M)=>{let m=new Je,w=qc(We[v+"_p"],i[v]);m.setAttribute("position",new Qt(w,3)),m.setAttribute("normal",new Qt(Nh(We[v+"_n"]),3));let R=new Float32Array(We[v+"_uv"].length);for(let E=0;E<R.length;E++)R[E]=We[v+"_uv"][E]/65535;if(m.setAttribute("uv",new Qt(R,2)),m.setIndex(new Qt(We[v+"_t"],1)),M){m.setAttribute("skinIndex",new Qt(We[v+"_si"],4));let E=new Float32Array(We[v+"_sw"].length);for(let I=0;I<E.length;I++)E[I]=We[v+"_sw"][I]/255;m.setAttribute("skinWeight",new Qt(E,4))}return m};for(let v of["may","mi"])Oe[v]=b(v);Oe.giay=b("giay",1)}var Wc=[[0,1.667],[22,1.669],[38,1.664],[52,1.652],[62,1.628],[70,1.6],[82,1.598],[96,1.602],[108,1.58],[125,1.556],[150,1.53],[180,1.522]],_f=i=>{let t=0;for(;t<Wc.length-2&&i>Wc[t+1][0];)t++;let[e,n]=Wc[t],[s,r]=Wc[t+1],a=Math.min(1,Math.max(0,(i-e)/(s-e)));return n+(r-n)*a*a*(3-2*a)},Dh=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e));function Z_(i,t,e){let n=new Float32Array(e),s=new Float32Array(e);for(let x=0;x<e;x++){let y=i[x*3],p=i[x*3+1],g=i[x*3+2];if(p<1.51)continue;let _=Math.atan2(Math.abs(y),g+.004)*180/Math.PI,S=Dh(-.002,.007,p-_f(_));Math.abs(y)>.0815&&p<1.634&&g>-.05&&g<.026&&(S=0),n[x]=S,s[x]=S*(.0022+.0105*Dh(1.64,1.69,p))*(.45+.55*Dh(0,.016,p-_f(_)))}Oe.da.setAttribute("aToc",new Qt(Uint8Array.from(n,x=>x*255),1,!0));let r=[],a=new Int32Array(e).fill(-1),o=[];for(let x=0;x<t.length;x+=3){let y=t[x],p=t[x+1],g=t[x+2];if(!(n[y]+n[p]+n[g]<.05))for(let _ of[y,p,g])a[_]<0&&(a[_]=o.length,o.push(_)),r.push(a[_])}let c=new _a,l=Oe.da.attributes.normal.array,h=new Float32Array(o.length*3),d=new Float32Array(o.length*3),u=new Float32Array(o.length);o.forEach((x,y)=>{for(let p=0;p<3;p++)h[y*3+p]=i[x*3+p],d[y*3+p]=l[x*3+p];u[y]=s[x]}),c.setAttribute("position",new Qt(h,3)),c.setAttribute("normal",new Qt(d,3)),c.setAttribute("aL",new Qt(u,1)),c.setIndex(r);let f=16;c.setAttribute("aH",new xs(Float32Array.from({length:f},(x,y)=>(y+.5)/f),1)),c.instanceCount=f,Oe.toc=c}var Ie,Da=()=>!!Ie;function Jc(){if(Ie)return;let i=window.CO3D;Ie=vf(i);let t=xn.H,e=qc(Ie.co_p,t.co),n=Nh(Ie.co_n),s=e.length/3,r=new Float32Array(s*2);for(let M=0;M<s*2;M++)r[M]=Ie.co_uv[M]/65535;let a=xn.co.length,o=new Float32Array(s*4);for(let M=0;M<s*4;M++)o[M]=Ie.co_sw[M]/255;let c=nn.map(M=>Yc[Y_(M)]),l=(M,m,w,R)=>{let E=M.slice(),I=m.slice(),O=new Uint8Array(w.length),D=new Uint16Array(R.length);for(let F=0;F<E.length;F+=3)E[F]=-E[F],I[F]=-I[F];for(let F=0;F<w.length;F++)O[F]=c[w[F]];for(let F=0;F<R.length;F+=3)D[F]=R[F],D[F+1]=R[F+2],D[F+2]=R[F+1];return[E,I,O,D]},[h,d,u,f]=l(e,n,Ie.co_si,Ie.co_t),x=new Uint8Array(s);for(let M=0;M<s;M++)x[M]=Ie.co_id[M]+a;Oe.co=[[e,n,Ie.co_si,Ie.co_t,Ie.co_id],[h,d,u,f,x]].map(([M,m,w,R,E])=>{let I=new Je;return I.setAttribute("position",new Qt(M,3)),I.setAttribute("normal",new Qt(m,3)),I.setAttribute("uv",new Qt(r,2)),I.setAttribute("skinIndex",new Qt(w,4)),I.setAttribute("skinWeight",new Qt(o,4)),I.setAttribute("aId",new Qt(E,1)),I.setAttribute("aB",new Qt(Ie.co_b,1,!0)),I.setIndex(new Qt(R,1)),I});let y=qc(Ie.xg_p,t.xg),p=Nh(Ie.xg_n),g=new Float32Array(Ie.xg_sw.length);for(let M=0;M<g.length;M++)g[M]=Ie.xg_sw[M]/255;let[_,S,b,v]=l(y,p,Ie.xg_si,Ie.xg_t);Oe.xg=[[y,p,Ie.xg_si,Ie.xg_t],[_,S,b,v]].map(([M,m,w,R])=>{let E=new Je;return E.setAttribute("position",new Qt(M,3)),E.setAttribute("normal",new Qt(m,3)),E.setAttribute("skinIndex",new Qt(w,4)),E.setAttribute("skinWeight",new Qt(g,4)),E.setAttribute("aK",new Qt(Ie.xg_k,1)),E.setAttribute("aAo",new Qt(Ie.xg_ao,1,!0)),E.setIndex(new Qt(R,1)),E});{let M=Ie.dc_i,m=Ie.dc_id.length,w=Ie.dc_g,R=new Uint16Array(M.length),E=Ie.dc_t,I=new Uint16Array(E.length),O=new Uint8Array(m),D=new Float32Array(m*2),F=Oe.da.attributes.position.array;for(let B=0;B<M.length;B++)R[B]=w[M[B]];for(let B=0;B<E.length;B+=3)I[B]=E[B],I[B+1]=E[B+2],I[B+2]=E[B+1];for(let B=0;B<m;B++)O[B]=Ie.dc_id[B]+a;for(let B=0;B<m*2;B++)D[B]=Ie.dc_uv[B]/65535;Oe.dan=[[M,E,Ie.dc_id],[R,I,O]].map(([B,$,k])=>{let J=new Je,V=new Float32Array(m*3);for(let q=0;q<m;q++){let dt=Ie.dc_b[q*2]/255,ft=Ie.dc_b[q*2+1]/255,K=1-dt-ft;for(let z=0;z<3;z++)V[q*3+z]=F[B[q*3]*3+z]*K+F[B[q*3+1]*3+z]*dt+F[B[q*3+2]*3+z]*ft}return J.setAttribute("position",new Qt(V,3)),J.setAttribute("aI",new Qt(Float32Array.from(B),3)),J.setAttribute("aBa",new Qt(Ie.dc_b,2,!0)),J.setAttribute("aS",new Qt(Ie.dc_s,1,!0)),J.setAttribute("uv",new Qt(D,2)),J.setAttribute("aId",new Qt(k,1)),J.setIndex(new Qt($,1)),J})}Oe.anhco={nor:Uh(i.anh.nor),ao:Uh(i.anh.ao)}}function Uh(i,t){let e=new mn;e.flipY=!1,e.generateMipmaps=!0,e.minFilter=Fi,e.magFilter=pn,e.anisotropy=8,t&&(e.colorSpace=an);let n=new Image;return e.cho=new Promise(s=>{n.onload=()=>{e.image=n,e.needsUpdate=!0,s()},n.onerror=s}),n.src=i,e}var La={},Oh=()=>{if(!La.toc){let i=xn.anh;for(let t in i)La[t]=Uh(i[t],1);for(let t in La)La[t].flipY=!0}return La},Bh=()=>Promise.all(Object.values(Oh()).map(i=>i.cho)),zh=()=>Promise.all([Oe.anhco.nor.cho,Oe.anhco.ao.cho]),Xc="uniform float uTho;float fTho(vec3 p){return smoothstep(1.02,1.2,p.y)*(1.-smoothstep(1.34,1.44,p.y))*(.35+.65*smoothstep(-.06,.06,p.z))*(1.-smoothstep(.12,.21,abs(p.x)));}",J_="float nhieu(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}",Bi=(i,t)=>(i.onBeforeCompile=e=>{for(let n in i.userData.u)e.uniforms[n]=i.userData.u[n];t(e)},i.customProgramCacheKey=()=>i.userData.ten,i),Ue=(i,t,e)=>i.replace(t,t+`
`+e),Mf="float vaiq(vec3 p){float cap=.950+.13*clamp(-p.z,0.,.12);return smoothstep(-.004,.004,cap-p.y)*smoothstep(-.004,.004,p.y-.632)*step(abs(p.x),.27);}",$_=(i,t="")=>{i.vertexShader=Ue(i.vertexShader,"#include <common>",Hc+Mf),i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`vec3 gP=position,gN=vec3(normal);
#ifndef USE_SKINNING
 layda(gl_VertexID,gP,gN);
#endif
 vec3 objectNormal=gN;
#ifdef USE_TANGENT
 vec3 objectTangent=vec3(tangent.xyz);
#endif`),i.vertexShader=i.vertexShader.replace("#include <begin_vertex>","vec3 transformed=gP;"+t)};function kh(){Zc();let i=Oh(),t=new wn,e=nn.length,n=nn.map(()=>{let K=new rr;return K.matrixAutoUpdate=!1,K}),s=new Jr(n,nn.map(()=>new he));s.computeBoneTexture(),s.update=()=>{};let r=new he,a={uTho:{value:0},uDa:{value:1},uSiet:{value:0},uCo:{value:null},uAo:{value:null},uMau:{value:new oe("#c98d69")},uCt:{value:en["wrist.L"].clone()},uCh:{value:en["wrist.L"].clone().sub(en["lowerarm01.L"]).normalize()},uG:{value:null},uGi:{value:new Pe(0,0,1,0)},uLo:{value:new U},uCo3:{value:new U(1,1,1)}},o=(K,z,tt=0)=>{let ct=new Zr(K,z);return ct.bindMode="detached",ct.bind(s,r),ct.frustumCulled=!1,ct.receiveShadow=!0,ct.renderOrder=tt,t.add(ct),ct},c=(K,z,tt=0)=>{let ct=new Mt(K,z);return ct.frustumCulled=!1,ct.receiveShadow=!0,ct.renderOrder=tt,ct.visible=!1,t.add(ct),ct},l=Oe.da,h=Bi(new vi({vertexColors:!0,roughness:.52,metalness:0,sheen:.3,sheenRoughness:.5,sheenColor:new oe("#8a3b24"),specularIntensity:.5}),K=>{$_(K,"transformed+=objectNormal*(fTho(position)*uTho+.0016*vaiq(position));vAo=aAo;vToc=aToc;vG=position;vLo=max(smoothstep(.45,.8,aDau),uDa);"),K.vertexShader=Ue(K.vertexShader,"#include <common>",Xc+"attribute float aAo,aDau,aToc;varying float vAo,vLo,vToc;uniform float uDa;varying vec3 vG;"),K.fragmentShader=Ue(K.fragmentShader,"#include <common>","varying float vAo,vLo,vToc;varying vec3 vG;uniform vec3 uMau;float vai;"+J_),K.fragmentShader=K.fragmentShader.replace("#include <color_fragment>",`if(vG.y<.155||vLo<nhieu(gl_FragCoord.xy)*.98+.01)discard;
  vec3 c=vColor.rgb;float so=clamp((c.r-c.b)*2.2,0.,1.);vec3 da=uMau*mix(vec3(1.),c*c*1.06,.80);da*=mix(vec3(1.),vec3(1.04,.94,.89),so*.5);da=mix(da,vec3(.020,.016,.014),vToc*.93);
  float cap=.950+.13*clamp(-vG.z,0.,.12),w1=cap-vG.y,w2=vG.y-.632,e1=fwidth(w1)+1e-5,e2=fwidth(w2)+1e-5;vai=smoothstep(-e1,e1,w1)*smoothstep(-e2,e2,w2)*step(abs(vG.x),.27);
  vec3 q=vec3(.028,.075,.175);float an=atan(vG.z+.012,abs(vG.x)-.030);float ea=fwidth(an)+1e-4;float soc=smoothstep(.115+ea,.115-ea,abs(an+.08))*step(vG.y,cap-.034);q=mix(q,vec3(.62,.74,.055),soc);float vien=smoothstep(.030+e1,.030-e1,w1);q=mix(q,vec3(.012,.032,.080),vien);float chi=smoothstep(.0011+e2,.0011-e2,abs(w2-.013))+smoothstep(.0009+e1,.0009-e1,abs(w1-.031));q=mix(q,q*1.9+.012,clamp(chi,0.,1.)*.55);
  diffuseColor.rgb=mix(da,q,vai);`),K.fragmentShader=Ue(K.fragmentShader,"#include <roughnessmap_fragment>","roughnessFactor=mix(roughnessFactor,.84,vai);roughnessFactor=mix(roughnessFactor,.9,vToc);"),K.fragmentShader=K.fragmentShader.replace("#include <aomap_fragment>","float ao1=mix(1.,vAo,.9);reflectedLight.indirectDiffuse*=mix(mix(vec3(1.,.55,.45),vec3(1.),vai)*ao1*.35+ao1*.65,vec3(1.),ao1);reflectedLight.directDiffuse*=mix(.66,1.,smoothstep(.0,.7,vAo));reflectedLight.indirectSpecular*=ao1*ao1*(1.-.7*vai);reflectedLight.directSpecular*=1.-.8*vai;")});h.userData={u:a,ten:"da4"};let d=o(l,h,2),u=c(l,h,2),f=new we;f.colorWrite=!1,f.depthWrite=!1;let x=o(Oe.bong,f);x.castShadow=!0,x.receiveShadow=!1;let y=c(Oe.bong,f);y.castShadow=!0,y.receiveShadow=!1,y.customDepthMaterial=Bi(new $i({depthPacking:lh}),K=>{K.vertexShader=Ue(K.vertexShader,"#include <common>",Hc),K.vertexShader=K.vertexShader.replace("#include <begin_vertex>","vec3 gP,gN;layda(gl_VertexID,gP,gN);vec3 transformed=gP-gN*.004;")}),y.customDepthMaterial.userData={u:a,ten:"bo4"};let p=Bi(new we({map:i.giay,roughness:.62}),K=>{K.vertexShader=Ue(K.vertexShader,"#include <common>","varying vec3 vG;"),K.vertexShader=Ue(K.vertexShader,"#include <begin_vertex>","vG=position;"),K.fragmentShader=Ue(K.fragmentShader,"#include <common>","varying vec3 vG;"),K.fragmentShader=Ue(K.fragmentShader,"#include <map_fragment>","float l=dot(diffuseColor.rgb,vec3(.333));float vo=smoothstep(.092,.097,vG.y);float de=1.-smoothstep(.016,.019,vG.y);vec3 up=mix(vec3(.86,.88,.90),vec3(1.),l)*(.62+.5*l);diffuseColor.rgb=mix(up,vec3(.93)*(.75+.35*l),vo);float so=smoothstep(.034,.037,vG.y)*(1.-smoothstep(.056,.059,vG.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.30,.62)*(.6+.6*l),so*(1.-vo));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.90,.10),de);")});p.userData={u:{},ten:"giay3"};let g=o(Oe.giay,p);g.castShadow=!0;let _=new wn;_.matrixAutoUpdate=!1,t.add(_);let S=(K,z)=>{let tt=new Mt(K,z);return tt.frustumCulled=!1,_.add(tt),tt},b=Bi(new we({color:"#ffffff",roughness:.62}),K=>{K.vertexShader=Ue(K.vertexShader,"#include <common>","attribute float aL,aH;varying vec3 vR;varying float vH,vL2;"),K.vertexShader=Ue(K.vertexShader,"#include <begin_vertex>","vR=position;vH=aH;vL2=aL;float tren=smoothstep(1.655,1.70,position.y);vec3 chai=mix(vec3(0.,-.9,-.35),vec3(.35*sign(position.x)*.4+.25,.15,.85),tren);chai-=objectNormal*dot(chai,objectNormal);transformed+=aL*(objectNormal*aH*(1.-.25*aH)+chai*aH*aH*.75);"),K.fragmentShader=Ue(K.fragmentShader,"#include <common>","varying vec3 vR;varying float vH,vL2;float bam(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}"),K.fragmentShader=K.fragmentShader.replace("#include <color_fragment>","vec3 q=vR*760.;q.xz+=sin(vR.yy*300.)*.4;vec3 o=floor(q),f=fract(q)-.5;float r=bam(o),r2=bam(floor(vR*210.)+7.);float dai=.35+.65*r;dai*=.72+.28*r2;float ban=length(f)*1.25;float th=smoothstep(0.,1.,vH/dai);float px=clamp(length(fwidth(q))*.55,0.,1.);float day=mix(step(ban,1.05-th*.95)*step(vH,dai),clamp(1.35-vH*1.55,0.,1.),px*.55);if(day<bam(vec3(gl_FragCoord.xy,vH*91.))*.98+.01||vL2<.0003)discard;diffuseColor.rgb=mix(vec3(.006,.005,.0045),vec3(.034,.027,.022),vH*(.55+.45*r));")});b.userData={u:{},ten:"toc4"};let v=S(Oe.toc,b);v.receiveShadow=!0,v.renderOrder=3;let M=Bi(new we({roughness:.1,envMapIntensity:1.1}),K=>{K.vertexShader=Ue(K.vertexShader,"#include <common>","varying vec3 vM;"),K.vertexShader=Ue(K.vertexShader,"#include <begin_vertex>","vM=normalize(position);"),K.fragmentShader=Ue(K.fragmentShader,"#include <common>","varying vec3 vM;"),K.fragmentShader=K.fragmentShader.replace("#include <color_fragment>","vec3 m=normalize(vM);float a=acos(clamp(dot(m,normalize(vec3(0.,-.05,1.))),-1.,1.));float e=fwidth(a)+.012;vec3 k=mix(vec3(.72,.67,.63),vec3(.78,.60,.54),smoothstep(.55,1.1,a));float g=atan(m.y,m.x);vec3 tr=mix(vec3(.075,.036,.018),vec3(.030,.014,.008),smoothstep(.16,.37,a))*(.85+.3*sin(g*37.)*sin(g*11.));tr=mix(vec3(.004),tr,smoothstep(.155-e,.155+e,a));k=mix(tr,k,smoothstep(.385-e,.385+e,a));k*=mix(1.,.38,smoothstep(.10,.55,m.y));diffuseColor.rgb=k;")});M.userData={u:{},ten:"mat4"};let m=new si(.0156,40,28);for(let K of[.0334,-.0334]){let z=S(m,M);z.position.set(K,1.6027,.086),z.rotation.y=K*1.2}for(let[K,z]of[["may",i.may],["mi",i.mi]]){let tt=new we({map:z,transparent:!0,depthWrite:!1,roughness:.9,color:"#1a1310",side:Tn,polygonOffset:!0,polygonOffsetFactor:-2}),ct=S(Oe[K],tt);ct.renderOrder=3}let w=new gi(new Float32Array(256*8),256,2,Un,En);w.minFilter=w.magFilter=He,a.uCo.value=w;let R=null,E=null,I=null,O=null,D=null,F=!1,B=new Set(xn.xuyen||[]);function $(){if(R||!Da())return;a.uAo.value=Oe.anhco.ao;let K="gM=texture2D(uAo,vU).rgb;float gan=smoothstep(.38,.62,gM.g);float on=step(.02,vCo.a);vec3 th=mix(vec3(.55,.36,.32),vCo.rgb,on);diffuseColor.rgb=mix(th,mix(vec3(.80,.74,.66),vec3(.93,.87,.76),on),gan*mix(.8,.86,on));vec2 ra=texture2D(normalMap,vNormalMapUv).xy*2.-1.;float ranh=smoothstep(.04,.42,length(ra));diffuseColor.rgb*=mix(1.12,.42,ranh*(1.-gan*.6));",z=Bi(new we({roughness:.42,normalMap:Oe.anhco.nor}),j=>{j.vertexShader=Ue(j.vertexShader,"#include <common>",Xc+"attribute float aId,aB;uniform sampler2D uCo;uniform float uSiet;varying vec4 vCo;varying vec2 vU;varying float vMo;"),j.vertexShader=Ue(j.vertexShader,"#include <begin_vertex>","vMo=abs(mod(aId,"+xn.co.length.toFixed(1)+")-"+xn.co.indexOf("thang_bung").toFixed(1)+")<.5?1.:0.;vCo=texture2D(uCo,vec2((aId+.5)/256.,.25));vU=uv;transformed+=objectNormal*(fTho(position)*uTho+aB*vCo.a*(uSiet-.25)*.0048);"),j.fragmentShader=Ue(j.fragmentShader,"#include <common>","varying vec4 vCo;varying vec2 vU;varying float vMo;uniform sampler2D uAo;uniform float uSiet;vec3 gM;"),j.fragmentShader=j.fragmentShader.replace("#include <color_fragment>",K),j.fragmentShader=Ue(j.fragmentShader,"#include <roughnessmap_fragment>","roughnessFactor=mix(.40,.55,gan);"),j.fragmentShader=j.fragmentShader.replace("#include <aomap_fragment>","float a1=mix(gM.r,max(gM.r,.88),vMo);reflectedLight.indirectDiffuse*=mix(.10,1.,a1);reflectedLight.directDiffuse*=mix(.30,1.,a1);reflectedLight.indirectSpecular*=a1*a1;reflectedLight.directSpecular*=a1;"),j.fragmentShader=Ue(j.fragmentShader,"#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*on*(.03+.05*uSiet)*(1.-gan);")});z.normalScale.set(1.7,1.7),z.userData={u:a,ten:"co5"},R=Oe.co.map(j=>o(j,z));let tt=j=>{let Lt=Bi(new we({roughness:.46,normalMap:Oe.anhco.nor,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),qt=>{qt.vertexShader=Ue(qt.vertexShader,"#include <common>",Xc+Hc+Mf+"attribute vec3 aI;attribute vec2 aBa;attribute float aId,aS;uniform sampler2D uCo;uniform float uSiet;varying vec4 vCo;varying vec2 vU;varying float vS,vTay,vRy;uniform vec3 uCt,uCh;"),qt.vertexShader=qt.vertexShader.replace("#include <beginnormal_vertex>","vec3 pa,pb,pc,na,nb,nc;layda(int(aI.x+.5),pa,na);layda(int(aI.y+.5),pb,nb);layda(int(aI.z+.5),pc,nc);vec3 ba=vec3(1.-aBa.x-aBa.y,aBa);vec3 objectNormal=normalize(na*ba.x+nb*ba.y+nc*ba.z);"),qt.vertexShader=qt.vertexShader.replace("#include <begin_vertex>","vCo=texture2D(uCo,vec2((aId+.5)/256.,.25));vU=uv;vS=aS;vRy=position.y;vTay=abs(position.x)>.33?dot(vec3(abs(position.x),position.yz)-uCt,uCh):-1.;vec3 transformed=pa*ba.x+pb*ba.y+pc*ba.z+objectNormal*(.0011+.0018*vaiq(position)+fTho(position)*uTho);"),qt.vertexShader=Ue(qt.vertexShader,"#include <project_vertex>","{vec4 zq=projectionMatrix*(mvPosition+vec4(0.,0.,.0065,0.));gl_Position.z=zq.z/zq.w*gl_Position.w;}if(vCo.a<.02||(vCo.a>=.75)!="+j+")gl_Position=vec4(0.,0.,-3.,1.);"),qt.fragmentShader=Ue(qt.fragmentShader,"#include <common>","varying vec4 vCo;varying vec2 vU;varying float vS,vTay,vRy;uniform sampler2D uAo;uniform float uSiet;vec3 gM;"),qt.fragmentShader=qt.fragmentShader.replace("#include <color_fragment>",K.replace("gan*mix(.8,.86,on)","gan*.16")+"diffuseColor.a=smoothstep(.12,.52,vS)*smoothstep(.006,-.03,vTay)*smoothstep(.186,.205,vRy)*.95;"),qt.fragmentShader=Ue(qt.fragmentShader,"#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*(.06+.08*uSiet);")});return Lt.normalScale.set(1.3,1.3),Lt.userData={u:a,ten:"dan5"+j},Lt};I=[!1,!0].flatMap((j,Lt)=>{let qt=tt(j);return Oe.dan.map(Vt=>c(Vt,qt,3+Lt*.5))});let ct=Bi(new we({roughness:.6,normalMap:Oe.anhco.nor,transparent:!0,depthWrite:!1}),j=>{j.vertexShader=Ue(j.vertexShader,"#include <common>","attribute float aId;uniform sampler2D uCo;varying vec4 vCo;"),j.vertexShader=Ue(j.vertexShader,"#include <begin_vertex>","vCo=texture2D(uCo,vec2((aId+.5)/256.,.25));float sau=texture2D(uCo,vec2((aId+.5)/256.,.75)).x;"),j.vertexShader=Ue(j.vertexShader,"#include <project_vertex>","{vec4 zq=projectionMatrix*(mvPosition+vec4(0.,0.,.050,0.));gl_Position.z=zq.z/zq.w*gl_Position.w;}if(vCo.a<.02||sau<.5)gl_Position=vec4(0.,0.,-3.,1.);"),j.fragmentShader=Ue(j.fragmentShader,"#include <common>","varying vec4 vCo;uniform float uDa;"),j.fragmentShader=j.fragmentShader.replace("#include <color_fragment>","diffuseColor=vec4(vCo.rgb,mix(.66,.58,uDa));"),j.fragmentShader=Ue(j.fragmentShader,"#include <emissivemap_fragment>","totalEmissiveRadiance+=vCo.rgb*.12;")});ct.normalScale.set(1.1,1.1),ct.userData={u:a,ten:"sau5"},O=Oe.co.map(j=>o(j,ct,4));let Ct=Bi(new we({roughness:.5}),j=>{j.vertexShader=Ue(j.vertexShader,"#include <common>",Xc+"attribute float aK,aAo;varying float vK,vAo;"),j.vertexShader=Ue(j.vertexShader,"#include <begin_vertex>","vK=aK;vAo=aAo;transformed+=objectNormal*fTho(position)*uTho;"),j.fragmentShader=Ue(j.fragmentShader,"#include <common>","varying float vK,vAo;"),j.fragmentShader=j.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vK<.5?vec3(.86,.80,.69):vK<1.5?vec3(.84,.79,.72):vK<2.5?vec3(.50,.33,.30):vec3(.86,.82,.75);"),j.fragmentShader=j.fragmentShader.replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=mix(.15,1.,vAo);reflectedLight.directDiffuse*=mix(.4,1.,vAo);reflectedLight.indirectSpecular*=vAo;")});Ct.userData={u:a,ten:"xg3"},E=Oe.xg.map(j=>o(j,Ct)),D&&ft.to(...D),k()}let k=()=>{let K=a.uDa.value<.5;if(E)for(let z of[...E,...R])z.visible=K;I&&I.forEach(z=>z.visible=!K&&F),u.visible=y.visible=F,d.visible=!F,x.castShadow=!F},J=xn.co.length,V=new oe("#cf1c12"),q=new oe("#ee8a1e"),dt=new oe("#22a7c9"),ft={nhom:t,sk:s,u:a,napco:$,nM:J,to(K,z){D=[K,z];let tt=w.image.data;tt.fill(0);let ct=new Uint8Array(256);for(let Ct in K){let j=Ct.slice(-1),Lt=j==="<"||j===">"?Ct.slice(0,-1):Ct,qt=xn.co.indexOf(Lt);if(qt<0){console.warn("khong co co",Lt);continue}let Vt=K[Ct],zt=z==="gian"?dt:Vt>=.75?V:q;for(let Gt of[0,1]){if(j==="<"&&Gt||j===">"&&!Gt)continue;let et=(qt+Gt*J)*4;tt[et]=zt.r,tt[et+1]=zt.g,tt[et+2]=zt.b,tt[et+3]=Vt,ct[qt+Gt*J]=1,B.has(Lt)&&(tt[1024+et]=1)}}w.needsUpdate=!0,k()},che(K){a.uDa.value=K?1:0,k()},luoi(K){K?(a.uG.value=K.tex,a.uLo.value.set(...K.lo),a.uCo3.value.set(...K.co),a.uGi.value.set(0,Math.min(1,K.K-1),K.R,0)):a.uG.value=null,F=!!K,k()},khung(K,z){let tt=Math.min(1,Math.max(0,K))*(z-1),ct=Math.min(z-2,Math.floor(tt));a.uGi.value.x=Math.max(0,ct),a.uGi.value.y=Math.min(z-1,ct+1),a.uGi.value.w=z>1?tt-ct:0},mauda(K){a.uMau.value.set(K)},dat(K,z){let tt=s.boneMatrices;for(let Ct=0;Ct<e;Ct++){let j=Ct*4,Lt=K[j],qt=K[j+1],Vt=K[j+2],zt=K[j+3],Gt=Ct*16,et=Lt+Lt,xt=qt+qt,pt=Vt+Vt,At=Lt*et,_t=Lt*xt,Ut=Lt*pt,Ot=qt*xt,ce=qt*pt,fe=Vt*pt,xe=zt*et,P=zt*xt,le=zt*pt;tt[Gt]=1-Ot-fe,tt[Gt+1]=_t+le,tt[Gt+2]=Ut-P,tt[Gt+3]=0,tt[Gt+4]=_t-le,tt[Gt+5]=1-At-fe,tt[Gt+6]=ce+xe,tt[Gt+7]=0,tt[Gt+8]=Ut+P,tt[Gt+9]=ce-xe,tt[Gt+10]=1-At-Ot,tt[Gt+11]=0,tt[Gt+12]=z[Ct*3],tt[Gt+13]=z[Ct*3+1],tt[Gt+14]=z[Ct*3+2],tt[Gt+15]=1}s.boneTexture.needsUpdate=!0;let ct=Yc.head*16;_.matrix.fromArray(tt,ct),_.matrixWorldNeedsUpdate=!0},huy(){for(let K of t.children)K.material&&K.material.dispose();w.dispose(),s.dispose();for(let K of _.children)K.material.dispose()}};return ft}var Y=(i=0,t=0,e=0)=>new U(i,t,e),ve=Math.PI/180,je=(i,t,e)=>Math.min(e,Math.max(t,i)),Dn=(i,t,e)=>i+(t-i)*e,dn=i=>new ke().setFromAxisAngle(Y(1),i*ve),zi=i=>new ke().setFromAxisAngle(Y(0,1),i*ve),Gh=i=>new ke().setFromAxisAngle(Y(0,0,1),i*ve),Yn=(i,t)=>new ke().setFromAxisAngle(i,t),Ve=(...i)=>{let t=i[0].clone();for(let e=1;e<i.length;e++)t.multiply(i[e]);return t},Cs=i=>i.clone().invert(),K_=new ke,Sf=(i,t)=>{let e=i.clone().normalize(),n=t.clone().addScaledVector(e,-t.dot(e)).normalize();return new he().makeBasis(e,n,e.clone().cross(n))},Is=(i,t,e,n)=>new ke().setFromRotationMatrix(Sf(e,n).multiply(Sf(i,t).transpose())),bf=(i,t)=>K_.clone().slerp(i.w<0?new ke(-i.x,-i.y,-i.z,-i.w):i,t),Hh=(i,t)=>{let e=i.x*t.x+i.y*t.y+i.z*t.z,n=2*Math.atan2(e,i.w);for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n},wf=(i,t)=>new ke().setFromUnitVectors(i.clone().normalize(),t.clone().normalize()),Q_={2:[8.4,20,34,37],3:[-7.7,30.5,44,46],4:[-17.5,32,34,37],5:[-23.4,14,24,28]},j_=[[-35,22.3,-7.9],[1.6,-11.9,16],[1.6,-2.9,-28.3]],Ls={},Ef,tv=[".L",".R"];function Kc(){if(!Ls.L){Ef=en["upperleg01.L"].clone().add(en["upperleg01.R"]).multiplyScalar(.5);for(let i of tv){let t=u=>en[u+i],e=(u,f)=>t(u).clone().sub(t(f)),n=i===".L",s=e("lowerarm01","upperarm01"),r=e("wrist","lowerarm01"),a=e("finger3-1","wrist").normalize(),o=e("finger2-1","finger5-1");o.addScaledVector(a,-o.dot(a)).normalize();let c=a.clone().cross(o);c.dot(e("finger3-3","finger3-1"))<0&&c.negate();let l=e("lowerleg01","upperleg01"),h=e("foot","lowerleg01");Ls[i[1]]={s:i,L:n,sg:n?1:-1,S:t("upperarm01"),E:t("lowerarm01"),W:t("wrist"),u:s,f:r,h:a,k:o,n:c,la:s.length(),lb:r.length(),cr:r.clone().addScaledVector(s,-r.dot(s)/s.lengthSq()).normalize(),hin:null,nam:a.clone().multiplyScalar(.083).addScaledVector(c,.035),gk:o.clone().multiplyScalar(Math.cos(12*ve)).addScaledVector(a,Math.sin(12*ve)),H:t("upperleg01"),K:t("lowerleg01"),A:t("foot"),B:t("toe"),t:l,c:h,lt:l.length(),lc:h.length(),fr:Y(0,0,1)};let d=Ls[i[1]];d.hin=s.clone().cross(r).normalize()}}}function Af(i,t,e,n,s){let r=Math.sign(i.h.clone().cross(i.k).dot(i.n)),a=e.clone().applyAxisAngle(t,n*ve),o=a.clone().multiplyScalar(-r).cross(t),c=t.clone().multiplyScalar(Math.cos(s)).addScaledVector(o,-Math.sin(s));return{h:t.clone().multiplyScalar(Math.sin(s)).addScaledVector(o,Math.cos(s)),k:c,n:a}}var Rf=i=>{let t=Y(...i.vt).normalize(),e=Y(...i.pm||i.vm);return e.addScaledVector(t,-e.dot(t)).normalize(),i.pm&&e.applyAxisAngle(t,-(i.gk||0)*ve),[t,e]},ev=i=>{let t=new ke(...i).normalize();return[Y(0,1,0).applyQuaternion(t),Y(0,0,1).applyQuaternion(t)]},Xh=i=>{let[t,e]=Rf(i),n=new ke().setFromRotationMatrix(new he().makeBasis(t.clone().cross(e),t,e));return[n.x,n.y,n.z,n.w]},nv=[["spine05",.17,.03,.14],["spine04",.21,.07,.2],["spine03",.22,.16,.24],["spine02",.21,.34,.26],["spine01",.19,.4,.16]],iv=[["neck01",.28],["neck02",.27],["neck03",.2],["head",.25]],wi={dau:.0694,than1:.1596,than2:.1633,than3:.1117,ua:.0271,la:.0162,tay:.0061,dui:.1416,cang:.0433,ban:.0137};function Tf(i,t,e,n,s){let r=t.clone().sub(i),a=r.length(),o=(e+n)*.9995;a>o&&(r.multiplyScalar(o/a),a=o),a=Math.max(a,Math.abs(e-n)+.02);let c=r.clone().normalize(),l=je((e*e+a*a-n*n)/(2*e*a),-1,1),h=e*Math.sqrt(1-l*l),d=s.clone().addScaledVector(c,-s.dot(c));return d.lengthSq()<1e-8&&d.set(0,0,1).addScaledVector(c,-c.z),d.normalize(),[i.clone().addScaledVector(c,e*l).addScaledVector(d,h),i.clone().addScaledVector(c,a)]}var Xe=(i,t,e)=>{let n=e==="R";if(n&&i[t+"r"]!==void 0)return Array.isArray(i[t+"r"])?Y(...i[t+"r"]):i[t+"r"];let s=i[t];return Array.isArray(s)?Y(n?-s[0]:s[0],s[1],s[2]):s},Ds={bat:0,v:{}},Wh=(i,t)=>{if(!Ds.bat)return t;let e=Ds.v[i];return e!==void 0&&(t+=2*Math.PI*Math.round((e-t)/(2*Math.PI))),Ds.v[i]=t,t},Ai=.008,Na=[-.03,-.096];function Ps(i,t){let e={},n={},s={},r=Ve(zi(i.yaw||0),dn(i.pit||0),zi(i.lan||0),Gh(i.rol||0)),a=Y(...i.at);a.y-=Ai,e.root=r,n.root=a.clone().add(en.root.clone().sub(Ef).applyQuaternion(r));let o=(_,S,b)=>{n[_]=n[S].clone().add(en[_].clone().sub(en[S]).applyQuaternion(e[S])),e[_]=b},c=r,l="root";for(let[_,S,b,v]of nv)c=Ve(c,zi((i.tw||0)*b),dn((i.sp||0)*S),Gh((i.sb||0)*v)),o(_,l,c),l=_;for(let[_,S]of iv)c=Ve(c,dn((i.nk||0)*S),zi((i.ny||0)*S)),o(_,l,c),l=_;let h={Q:e,X:n,Tr:s,nam:{},truc:{},long:{},S:{},E:{},W:{},H:{},K:{},A:{},B:{},goc:{}},d=e.spine01,u=Cs(d),f=null;if(i.vq||i.vt){let[_,S]=i.vq?ev(i.vq):Rf(i);if(f={R:_,F:S,...Af(Ls.R,_,S,i.gk||0,(i.ga??38)*ve)},i.lt>0){let b=Af(Ls.L,_,S.clone().negate(),-(i.gkl??0),(i.gal??38)*ve);f.L=b,f.Lp=Y(...i.hwr).addScaledVector(_,i.ld??.095)}}let x=_=>{let S=Ls[_],b=S.sg,v=n.root.clone().add(S.H.clone().sub(en.root).applyQuaternion(r)),M=_==="R"&&i.tr&&!i.ftr?null:Xe(i,"ft",_),m=Xe(i,"kp",_)||Y(b*.12,0,1),w=_==="R"?i.fsr??(M&&i.ftr?0:i.fs):i.fs,R,E,I,O;if(M){let D=M.clone();if(D.y-=Ai,!w&&(i.sy??0)>-5){let F=Ve(zi(i.fw||0),zi(b*(Xe(i,"fy",_)??8)),dn(Xe(i,"fp",_)||0)),B=Ve(F,dn(-(Xe(i,"to",_)||0))),$=-9;for(let[k,J]of Fh()[_]){let V=k?J.clone().sub(S.B).applyQuaternion(B).add(S.B.clone().sub(S.A).applyQuaternion(F)):J.clone().sub(S.A).applyQuaternion(F),q=i.be?V.z+D.z>i.be[1]?i.be[0]:0:i.sy??0;$=Math.max($,q-Ai-D.y-V.y)}($>0||i.cs&&$>-i.cs)&&(D.y+=$)}[R,E]=Tf(v,D,S.lt,S.lc,m),I=R.clone().sub(v).normalize(),O=E.clone().sub(R).normalize()}else I=Xe(i,"t",_).normalize(),O=Xe(i,"s",_).normalize(),R=v.clone().addScaledVector(I,S.lt),E=R.clone().addScaledVector(O,S.lc);return{H:v,K:R,A:E,T:I,Cg:O,ft:M,kp:m,fsb:w}};if(i.bam&&i.bam[0]==="hong"){let _=x("L").T.applyQuaternion(Cs(r)),S=Math.atan2(_.z,-_.y),b=i.bk??.045,v=.104+b,M=.08+b,m=S<.12?-.01:je((M-v*Math.cos(S))/Math.sin(S),-.012,.15);h.bh=Y(0,m,v).applyQuaternion(r).add(a)}for(let _ of["L","R"]){let S=Ls[_],b=S.sg,v=P=>P+S.s,M=t?t[_]:Xe(i,"hw",_);if(i.bam){let[P,le,kt,me]=i.bam;M=P==="hong"?h.bh.clone():P==="vai"?Y(0,n.neck01.y+kt,me):P==="goi"?(()=>{let gt=x("L"),ye=Y(0,gt.T.y,gt.T.z).normalize(),Ft=Y(0,ye.z,-ye.y);return gt.K.clone().addScaledVector(ye,-.085+me).addScaledVector(Ft,.12+kt)})():Y(0,kt??Na[0],me??Na[1]).applyQuaternion(e.spine01).add(n.neck01),M.x=b*le}if(i.bc&&_==="L"){let P=x("L"),le=P.T.clone().sub(P.Cg);le.addScaledVector(P.Cg,-le.dot(P.Cg)).normalize(),M=P.A.clone().addScaledVector(le,i.bc===1?.062:i.bc).addScaledVector(P.Cg,-.02)}let m=Xe(i,"u",_),w=Xe(i,"f",_),R=(i.tt&&Xe(i,"th",_)?Xe(i,"th",_).applyQuaternion(e.spine01):Xe(i,"th",_))||Y(-b,0,0),E=Xe(i,"wr",_)||0,I=Xe(i,"el",_),O=Xe(i,"pr",_)||0,D=Xe(i,"hd",_);i.tt&&(m&&m.applyQuaternion(e.spine01),w&&w.applyQuaternion(e.spine01));let F=t&&t.ep?t.ep[_]:Xe(i,"ep",_)||Y(0,-1,0),B=null;f&&(_==="R"?B=Is(S.h,S.k,f.h,f.k):f.L&&(B=Is(S.h,S.k,f.L.h,f.L.k),i.lt<1&&M?M=M.clone().lerp(f.Lp,i.lt):M=f.Lp)),n[v("clavicle")]=n.spine01.clone().add(en[v("clavicle")].clone().sub(en.spine01).applyQuaternion(d));let $,k,J,V,q;for(let P=0;P<(M?6:2);P++){let le=(P||!M)&&m?m.clone():Y(b*.3,-1,0),kt=le.applyQuaternion(u).normalize(),me=Math.acos(je(-kt.y,-1,1))/ve,gt=Math.sin(Math.min(me,90)*ve),ye=(I??0)+Math.max(0,me-25)*.15,Ft=je(kt.z,-1,1)*gt*(kt.z>0?11:14)-O,Yt=je(kt.x*b,-1,1),C=Ve(d,Gh(b*ye),zi(-b*Ft));if(e[v("clavicle")]=C,$=n[v("clavicle")].clone().add(S.S.clone().sub(en[v("clavicle")]).applyQuaternion(C)),M){let ht=V?S.nam.clone().applyQuaternion(V):(w||Y(0,1,0)).clone().normalize().multiplyScalar(.09);[k,J]=Tf($,M.clone().sub(ht),S.la,S.lb,F),m=k.clone().sub($).normalize(),w=J.clone().sub(k).normalize()}else m=m.clone().normalize(),w=w.clone().normalize(),k=$.clone().addScaledVector(m,S.la),J=k.clone().addScaledVector(w,S.lb);q=w.clone().addScaledVector(m,-w.dot(m));let A=q.length();if(A<.16){let ht=M?F.clone().negate():Xe(i,"cr",_)||Y(0,0,1);ht.addScaledVector(m,-ht.dot(m)).normalize(),q.normalize().multiplyScalar(A/.16).add(ht.multiplyScalar(1-A/.16))}let W=m.clone().cross(q).normalize(),ut=Is(S.f,S.hin,w,W),st=D||w,St=Xe(i,"xt",_);if(St!==void 0&&R.copy(S.k).applyQuaternion(ut).applyAxisAngle(w,b*St*ve),V=Is(S.h,S.k,st,R),!D&&St===void 0&&Xe(i,"th",_)&&(Xe(i,"g",_)??1)>.55){let ht=S.n.clone().applyQuaternion(V),Tt=S.gk.clone().applyQuaternion(V),Pt=R.clone().addScaledVector(ht,-R.dot(ht)).normalize(),jt=Math.atan2(ht.dot(Tt.clone().cross(Pt)),Tt.dot(Pt));V=Ve(Yn(ht,je(jt,-24*ve,24*ve)),V)}B&&(V=_==="R"?B:V.slerp(B,i.lt)),E&&(V=Ve(Yn(S.k.clone().applyQuaternion(V),(S.L?-1:1)*E*ve),V));let yt=S.f.clone().normalize(),nt=Wh("tw"+_,Hh(Ve(Cs(ut),V),yt));h.goc["xoay"+_]=nt/ve*b;{let ht=Ve(ut,Yn(yt,nt)),Tt=S.h.clone().applyQuaternion(V),Pt=S.h.clone().applyQuaternion(ht);h.goc["gap"+_]=Math.atan2(Tt.dot(S.n.clone().applyQuaternion(ht)),Tt.dot(Pt))/ve,h.goc["lech"+_]=Math.atan2(Tt.dot(S.k.clone().applyQuaternion(ht)),Tt.dot(Pt))/ve}e[v("lowerarm01")]=Ve(ut,Yn(yt,nt*.25)),e[v("lowerarm02")]=Ve(ut,Yn(yt,nt*.72)),e[v("wrist")]=V;let it=Is(S.u,S.cr,m,q),Rt=Ve(Cs(C),it),Ht=S.u.clone().normalize(),L=wf(Ht,Ht.clone().applyQuaternion(Rt)),Q=Ve(Cs(L),Rt),ot=Wh("ta"+_,(ht=>(ht>117?ht-360:ht<-243?ht+360:ht)*b*ve)(Hh(Q,Ht)*b/ve));h.goc["xoayvai"+_]=ot/ve*b,e[v("shoulder01")]=Ve(C,bf(L,.34)),e[v("upperarm01")]=Ve(C,L,Yn(Ht,ot*.32)),e[v("upperarm02")]=Ve(C,L,Yn(Ht,ot))}n[v("shoulder01")]=null,s[v("shoulder01")]=$.clone().sub(S.S.clone().applyQuaternion(e[v("shoulder01")])),n[v("upperarm01")]=$,n[v("upperarm02")]=$.clone().add(en[v("upperarm02")].clone().sub(S.S).applyQuaternion(e[v("upperarm01")])),s[v("upperarm02")]=$.clone().sub(S.S.clone().applyQuaternion(e[v("upperarm02")])),n[v("lowerarm01")]=k,n[v("lowerarm02")]=k.clone().add(en[v("lowerarm02")].clone().sub(S.E).applyQuaternion(e[v("lowerarm01")])),s[v("lowerarm02")]=k.clone().sub(S.E.clone().applyQuaternion(e[v("lowerarm02")])),n[v("wrist")]=J,h.S[_]=$,h.E[_]=k,h.W[_]=J,h.nam[_]=J.clone().add(S.nam.clone().applyQuaternion(V)),h.truc[_]=S.gk.clone().applyQuaternion(V),h.long[_]=S.n.clone().applyQuaternion(V),h.goc["khuyu"+_]=180-m.angleTo(w)/ve,h.goc["cotay"+_]=w.angleTo(S.h.clone().applyQuaternion(V))/ve,h.goc["dang"+_]=m.angleTo(Y(0,-1,0).applyQuaternion(d))/ve;let dt=Xe(i,"g",_)??1,ft=Xe(i,"gt",_)??dt,K=new U().crossVectors(S.h,S.n).normalize();for(let P=2;P<=5;P++){let le=v("wrist"),[kt,...me]=Q_[P];me.forEach((gt,ye)=>{let Ft=v(`finger${P}-${ye+1}`),Yt=Ve(e[le],Yn(K,gt*dt*ve));ye||(Yt=Ve(Yt,Yn(S.n,-S.sg*kt*Math.min(1,dt)*ve))),o(Ft,le,Yt),le=Ft})}{let P=v("wrist");j_.forEach((le,kt)=>{let me=v(`finger1-${kt+1}`),gt=Y().addScaledVector(S.h,le[0]).addScaledVector(S.n,le[1]).addScaledVector(S.k,le[2]),ye=gt.length();o(me,P,Ve(e[P],Yn(gt.multiplyScalar(1/ye),-S.sg*ye*Math.min(1.25,ft)*ve))),P=me})}let{H:z,K:tt,A:ct,T:Ct,Cg:j,ft:Lt,kp:qt,fsb:Vt}=x(_),zt=Ct.clone().sub(j);zt.addScaledVector(Ct,-zt.dot(Ct));let Gt=zt.length();if(Gt<.14){let P=qt.clone().addScaledVector(Ct,-qt.dot(Ct)).normalize();zt.normalize().multiplyScalar(Gt/.14).add(P.multiplyScalar(1-Gt/.14))}let et=Is(S.t,S.fr,Ct,zt),xt=Ve(Cs(r),et),pt=S.t.clone().normalize(),At=wf(pt,pt.clone().applyQuaternion(xt)),_t=Wh("t1"+_,Hh(Ve(Cs(At),xt),pt));e[v("pelvis")]=Ve(r,bf(At,.26)),s[v("pelvis")]=z.clone().sub(S.H.clone().applyQuaternion(e[v("pelvis")])),n[v("pelvis")]=null,e[v("upperleg01")]=Ve(r,At,Yn(pt,_t*.4)),e[v("upperleg02")]=Ve(r,At,Yn(pt,_t)),n[v("upperleg01")]=z,s[v("upperleg02")]=z.clone().sub(S.H.clone().applyQuaternion(e[v("upperleg02")])),n[v("upperleg02")]=null;let Ut=Ct.clone().sub(j);if(Ut.addScaledVector(j,-Ut.dot(j)),Ut.length()<.14){let P=qt.clone().addScaledVector(j,-qt.dot(j)).normalize(),le=Ut.length();Ut.normalize().multiplyScalar(le/.14).add(P.multiplyScalar(1-le/.14))}let Ot=Is(S.c,S.fr,j,Ut),ce=Xe(i,"fp",_)||0,fe=Xe(i,"fy",_)??8,xe=Vt?Ve(Ot,dn(ce)):Ve(zi(i.fw||0),zi(b*fe),dn(ce));e[v("lowerleg01")]=Ot,e[v("lowerleg02")]=Ot,n[v("lowerleg01")]=tt,n[v("lowerleg02")]=null,s[v("lowerleg02")]=tt.clone().sub(S.K.clone().applyQuaternion(Ot)),e[v("foot")]=xe,n[v("foot")]=ct,o(v("toe"),v("foot"),Ve(xe,dn(-(Xe(i,"to",_)||0)))),h.H[_]=z,h.K[_]=tt,h.A[_]=ct,h.B[_]=n[v("toe")],h.goc["goi"+_]=180-Ct.angleTo(j)/ve,h.goc["hong"+_]=Ct.clone().negate().angleTo(Y(0,1,0).applyQuaternion(r))/ve}let y=Y(),p=(_,S)=>y.addScaledVector(S,_),g=(_,S,b)=>_.clone().lerp(S,b);p(wi.dau,n.head.clone().add(Y(0,.07,.03).applyQuaternion(e.head))),p(wi.than1,n.spine01.clone().add(Y(0,.08,.055).applyQuaternion(e.spine01))),p(wi.than2,n.spine03.clone().add(Y(0,.09,.045).applyQuaternion(e.spine03))),p(wi.than3,a.clone().add(Y(0,.05,.01).applyQuaternion(r)));for(let _ of["L","R"])p(wi.ua,g(h.S[_],h.E[_],.577)),p(wi.la,g(h.E[_],h.W[_],.457)),p(wi.tay,h.nam[_]),p(wi.dui,g(h.H[_],h.K[_],.41)),p(wi.cang,g(h.K[_],h.A[_],.446)),p(wi.ban,g(h.A[_],h.B[_],.5));return h.tt=y,h.at=a,h}function qh(i,t,e){for(let n=0;n<nn.length;n++){let s=nn[n],r=i.Q[s],a=i.Tr[s]||i.X[s].clone().sub(en[s].clone().applyQuaternion(r));t[n*4]=r.x,t[n*4+1]=r.y,t[n*4+2]=r.z,t[n*4+3]=r.w,e[n*3]=a.x,e[n*3+1]=a.y+Ai,e[n*3+2]=a.z}}var sv=(i,t,e)=>Array.isArray(i)?i.map((n,s)=>typeof n=="number"?Dn(n,(t||i)[s],e):n):typeof i=="number"?Dn(i,t??i,e):i,rv=(i,t,e)=>{let n={};for(let s of new Set([...Object.keys(i),...Object.keys(t)]))n[s]=sv(i[s]??(typeof t[s]=="number"?0:t[s]),t[s]??(typeof i[s]=="number"?0:i[s]),e);return n};function av(i,t,e){let n=i.length,s=0;for(;s<n-2&&t>i[s+1][0];)s++;let r=i[s],a=i[s+1],o=a[0]-r[0],c=je((t-r[0])/o,0,1),l=new Set(i.flatMap(x=>Object.keys(x[1]))),h={},d=(x,y,p)=>{let g=i[y][1][x];return p===void 0?g:g[p]},u=(x,y,p)=>{let g=y===0||y===n-1;if(g&&!e)return 0;let _=g?d(x,n-2,p):d(x,y-1,p),S=g?d(x,0,p):d(x,y,p),b=g?d(x,1,p):d(x,y+1,p),v=((g?d(x,n-1,p):S)-_)/(g?i[n-1][0]-i[n-2][0]:i[y][0]-i[y-1][0]),M=(b-S)/(g?i[1][0]-i[0][0]:i[y+1][0]-i[y][0]);return v*M<=0?0:2*v*M/(v+M)*.5+(v+M)/2*.5},f=(x,y)=>{let p=d(x,s,y),g=d(x,s+1,y),_=c*c,S=_*c;return p*(2*S-3*_+1)+u(x,s,y)*o*(S-2*_+c)+g*(-2*S+3*_)+u(x,s+1,y)*o*(S-_)};for(let x of l){let y=d(x,s);h[x]=typeof y=="number"?f(x):Array.isArray(y)?y.map((p,g)=>f(x,g)):y}for(let[x,y]of[["ft","fp"],["ftr","fpr"]]){let p=r[1][x],g=a[1][x];if(!p||!g||p[1]>.106||g[1]>.106)continue;let _=Math.hypot(g[0]-p[0],g[2]-p[2]);if(_<.05)continue;let S=je((c-.12)/.76,0,1),b=S*S*(3-2*S),v=Math.sin(Math.PI*S);h[x]=[Dn(p[0],g[0],b),Dn(p[1],g[1],b)+Math.min(.09,.025+_*.16)*v*v,Dn(p[2],g[2],b)],h[y]=(h[y]||0)+(1-S)*26*v}return h}var ov=i=>{for(let t of new Set(i.flatMap(e=>Object.keys(e[1])))){let e=i.findIndex(s=>s[1][t]!==void 0),n=i[e][1][t];e>0&&/^(fpr?|tor?|sp|sb|nk|ny|tw|yaw|rol|pit|lan|pr|wr)$/.test(t)&&(n=0);for(let s of i)s[1][t]===void 0?s[1]={...s[1],[t]:n}:n=s[1][t]}if(i[0][1].vq){let t=null;i=i.map(([e,n])=>{let s=n.vq;return t&&s[0]*t[0]+s[1]*t[1]+s[2]*t[2]+s[3]*t[3]<0&&(s=s.map(r=>-r)),t=s,[e,{...n,vq:s}]})}return i},$c=(i,t)=>{let e=t;return ov(i.khoa.map(([n,s],r)=>{e=s?cv(e,s):{...t};let a=i.kq&&i.kq[r],o={...e,...a||{}};return o.vt&&!o.vq&&(o.vq=Xh(e)),delete o.vt,delete o.vm,delete o.pm,delete o.uf,[n,o]}))},cv=(i,t)=>{let e={...i};t.pm&&delete e.vm,t.vm&&delete e.pm;for(let n in t)e[n]=t[n];return e};function Yh(i,t,e){Kc();let n=e?{...i.p,...e.p||{}}:i.p,s,r=null;if(i.khoa){let o=e?$c(i,n):i._K||(i._K=$c(i,n));s=av(o,t,i.vong)}else{let o={...n,...i.a,...e?.a||{}},c={...n,...i.a,...i.b,...e?.b||{}};if(s=rv(o,c,t),i.giua){let l=4*t*(1-t);for(let h in i.giua){let d=i.giua[h];s[h]=Array.isArray(d)?s[h].map((u,f)=>u+d[f]*l):(s[h]||0)+d*l}}if(i.thang){let l=Ps(o),h=Ps(c);if(r={L:l.nam.L.lerp(h.nam.L,t),R:l.nam.R.lerp(h.nam.R,t),ep:{}},i.cong){let d=4*t*(1-t);for(let u of["L","R"])r[u].x+=i.cong[0]*d*(u==="L"?1:-1),r[u].y+=i.cong[1]*d,r[u].z+=i.cong[2]*d}for(let d of["L","R"]){let u=f=>{let x=f.W[d].clone().sub(f.S[d]).normalize(),y=f.E[d].clone().sub(f.S[d]);return y.addScaledVector(x,-y.dot(x)).normalize()};r.ep[d]=u(l).lerp(u(h),t).normalize(),r[d].y+=0}}}let a=Ps(s,r);if(s.gS||s.gE||s.gEL)for(let o=0;o<4;o++){let c=s.gEL?a.E.L:s.gE?a.E.L.clone().lerp(a.E.R,.5):a.S.L.clone().lerp(a.S.R,.5),l=c.y+Ai,h=s.gEL?[s.gEL[0]-c.x,s.gEL[1]-l,s.gEL[2]-c.z]:[0,(s.gE||s.gS)[0]-l,(s.gE||s.gS)[1]-c.z];if(Math.abs(h[0])+Math.abs(h[1])+Math.abs(h[2])<3e-4)break;s.at=s.at.map((d,u)=>d+h[u]),a=Ps(s,r)}if(i.can){let o=i.kg||0,c=66;for(let l=0;l<5;l++){let h=o?a.tt.clone().multiplyScalar(c).addScaledVector(a.nam.L,o/2).addScaledVector(a.nam.R,o/2).multiplyScalar(1/(c+o)):a.tt,d=i.can===2?a.A.L.clone().lerp(a.B.L,.45):a.A.L.clone().lerp(a.B.L,.45).add(a.A.R.clone().lerp(a.B.R,.45)).multiplyScalar(.5),u=(d.z-h.z)*.85,f=i.can===2?(d.x-h.x)*.85:0;if(Math.abs(u)+Math.abs(f)<4e-4)break;s.at=[s.at[0]+f,s.at[1],s.at[2]+u],r&&!i.codinh&&(r.L.z+=u,r.R.z+=u),a=Ps(s,r)}}return a.P=s,a}var Ua=new U;function Zn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ua.copy(t),Ua[n]=0,Ua.normalize();let l=.5*a/(a+o),h=1-Ua.angleTo(i)/c;return Math.sign(Ua[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Qc=class i extends Bn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new U,l=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,x=d.length/6,y=new U,p=.5/a;for(let g=0,_=0;g<d.length;g+=3,_+=2)switch(c.fromArray(d,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),d[g+0]=h.x*Math.sign(c.x)+l.x*r,d[g+1]=h.y*Math.sign(c.y)+l.y*r,d[g+2]=h.z*Math.sign(c.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/x)){case 0:y.set(1,0,0),f[_+0]=Zn(y,l,"z","y",r,n),f[_+1]=1-Zn(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),f[_+0]=1-Zn(y,l,"z","y",r,n),f[_+1]=1-Zn(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),f[_+0]=1-Zn(y,l,"x","z",r,t),f[_+1]=Zn(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),f[_+0]=1-Zn(y,l,"x","z",r,t),f[_+1]=1-Zn(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),f[_+0]=1-Zn(y,l,"x","y",r,t),f[_+1]=1-Zn(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),f[_+0]=Zn(y,l,"x","y",r,t),f[_+1]=1-Zn(y,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Mr=Y(0,1,0),Us=Y(),rs=Y(),Sr=Y(),t1=new ke,yr=new he,Jn=i=>i.isVector3?i:Y(...i),Cf,ne=()=>Cf||(Cf={khung:new vi({color:"#c22a1a",roughness:.36,metalness:.1,clearcoat:.55,clearcoatRoughness:.3}),xam:new vi({color:"#4b545e",roughness:.42,metalness:.35,clearcoat:.3}),den:new we({color:"#1b1e22",roughness:.72,metalness:.05}),dem:new vi({color:"#20242a",roughness:.58,sheen:.5,sheenRoughness:.4}),chi:new we({color:"#39404a",roughness:.7}),crom:new we({color:"#e3e7ea",roughness:.17,metalness:1}),thep:new we({color:"#aab2b9",roughness:.34,metalness:.95}),cap:new we({color:"#14171a",roughness:.45,metalness:.3}),day:new we({color:"#e9b10a",roughness:.75}),thung:new we({color:"#e7dfcf",roughness:.9}),bong:new we({color:"#2b6cb8",roughness:.48}),bongta:new we({color:"#1f2328",roughness:.82}),tham:new we({color:"#2a5c8c",roughness:.95}),nuoc:new vi({color:"#9fd3f2",roughness:.08,transparent:!0,opacity:.55}),nap:new we({color:"#1b5dab",roughness:.5}),go:new we({color:"#c9a06b",roughness:.7}),tuong:new we({color:"#c9d3dc",roughness:.95}),nhuadd:new we({color:"#dff03c",roughness:.85})}),Wt=()=>new wn,se=(i,t={})=>(i.castShadow=t.bong!==0,i.receiveShadow=!0,i),ai=i=>(i.userData.ro=1,i),Te=(i,t,e,n,s)=>se(new Mt(new Qc(i,t,e,3,Math.min(n,i/2.01,t/2.01,e/2.01)),s));function lt(i,t,e,n,s,r){t=Jn(t),e=Jn(e);let a=t.distanceTo(e);if(a<1e-4)return;let o=r?Te(n*2,a+n*.6,n*2,n*.28,s):se(new Mt(new _e(n,n,a,20),s));o.position.copy(t).lerp(e,.5);let c=e.clone().sub(t).normalize();if(r){let l=Math.abs(c.y)>.98?Y(0,0,1):Y(0,1,0),h=Y().crossVectors(c,l).normalize(),d=Y().crossVectors(h,c);o.quaternion.setFromRotationMatrix(yr.makeBasis(h,c,d))}else o.quaternion.setFromUnitVectors(Mr,c);return i.add(o),o}function Cn(i,t,e,n=20){let s=se(new Mt(new _e(t,t,1,n),e));return s.frustumCulled=!1,i.add(s),(r,a)=>{let o=Sr.copy(a).sub(r).length();s.visible=o>.001,s.visible&&(s.position.copy(r).lerp(a,.5),s.scale.set(1,o,1),s.quaternion.setFromUnitVectors(Mr,Sr.multiplyScalar(1/o)))}}var lv=(i,t={})=>{let e=document.createElement("canvas");e.width=e.height=256;let n=e.getContext("2d");n.fillStyle=t.nen||"#1b1e22",n.fillRect(0,0,256,256),n.translate(128,128),n.strokeStyle=t.vien||"#8d959c",n.lineWidth=5,n.beginPath(),n.arc(0,0,117,0,7),n.stroke(),n.fillStyle=t.mau||"#cfd6dc",n.font="800 40px Archivo,Arial,sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,0,-78),n.save(),n.rotate(Math.PI),n.fillText(i,0,-78),n.restore();let s=new Li(e);return s.colorSpace=an,s.anisotropy=8,s},Zh={};function Ns(i=.18,t=.038,e="10 KG",n){let s=Wt(),r=i+"|"+t+"|"+e;if(!Zh[r]){let d=[[.026,-t/2],[i*.3,-t/2],[i*.34,-t/2+.007],[i*.84,-t/2+.007],[i*.88,-t/2],[i*.985,-t/2],[i,-t/2+.005],[i,t/2-.005],[i*.985,t/2],[i*.88,t/2],[i*.84,t/2-.007],[i*.34,t/2-.007],[i*.3,t/2],[.026,t/2]].map(u=>new bt(...u));Zh[r]=[new Ms(d,56),new _e(i*.84,i*.84,8e-4,48),new we({map:lv(e,{vien:n}),roughness:.75})]}let[a,o,c]=Zh[r],l=se(new Mt(a,ne().den));l.rotation.z=Math.PI/2,s.add(l);for(let d of[-1,1]){let u=new Mt(o,c);u.rotation.z=-d*Math.PI/2,u.rotation.y=0,u.position.x=d*(t/2-.0066),u.receiveShadow=!0,s.add(u)}let h=se(new Mt(new _e(.036,.036,t+.004,24),ne().thep));return h.rotation.z=Math.PI/2,s.add(h),s}function If(i=1){let t=Wt(),e=.046+.017*i,n=.07+.034*i,s=new vs;for(let o=0;o<6;o++){let c=o*Math.PI/3+Math.PI/6;o?s.lineTo(Math.cos(c)*e,Math.sin(c)*e):s.moveTo(Math.cos(c)*e,Math.sin(c)*e)}s.closePath();let r=new cr(s,{depth:n-.016,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:3});r.translate(0,0,-(n-.016)/2);for(let o of[-1,1]){let c=se(new Mt(r,ne().den));c.rotation.y=Math.PI/2,c.position.x=o*(.066+n/2),t.add(c);let l=se(new Mt(new _e(.03,.034,.012,24),ne().thep));l.rotation.z=Math.PI/2,l.position.x=o*.062,t.add(l)}let a=se(new Mt(new Ms([[1e-4,-.066],[.0135,-.066],[.0145,-.045],[.0165,0],[.0145,.045],[.0135,.066],[1e-4,.066]].map(o=>new bt(...o)),20),ne().crom));return a.rotation.z=Math.PI/2,t.add(a),t}function Jh(i={}){let t=Wt(),e=ne(),n=(s,r,a,o)=>{let c=se(new Mt(new _e(s,s,r,24),o));c.rotation.z=Math.PI/2,c.position.x=a,t.add(c)};n(.014,1.31,0,e.crom);for(let s of[-1,1]){n(.025,.41,s*.86,e.thep),n(.037,.022,s*.655,e.thep);let r=.668;for(let[a,o,c,l]of i.dia||[[.18,.036,"10 KG","#d8c21c"]]){let h=Ns(a,o,c,l);h.position.x=s*(r+o/2),t.add(h),r+=o+.002}(i.dia||[1]).length&&n(.034,.026,s*(r+.014),e.den)}return t}function hv(){let i=Wt(),t=[[-.56,0],[-.36,0],[-.26,0],[-.17,-.034],[-.07,.012],[0,-.006],[.07,.012],[.17,-.034],[.26,0],[.36,0],[.56,0]].map(e=>Y(e[0],e[1],0));i.add(se(new Mt(new Ni(new xi(t,!1,"catmullrom",.25),90,.0135,12),ne().crom)));for(let e of[-1,1]){let n=se(new Mt(new _e(.025,.025,.2,20),ne().thep));n.rotation.z=Math.PI/2,n.position.x=e*.48,i.add(n);let s=Ns(.115,.03,"5 KG","#e8ecef");s.position.x=e*.42,i.add(s)}return i}function _n(i,t,e,n){let s=Wt(),r=Math.min(i,t,e)*.42,a=Te(i,t,e,r,n||ne().dem);if(a.userData.dem=[i,t,e],a.userData.ti={b:[i/2,t/2,e/2],r},s.add(a),!n&&t<=i&&t<=e){let o=new vs,c=i/2+8e-4,l=e/2+8e-4,h=r;o.moveTo(-c+h,-l),o.lineTo(c-h,-l),o.quadraticCurveTo(c,-l,c,-l+h),o.lineTo(c,l-h),o.quadraticCurveTo(c,l,c-h,l),o.lineTo(-c+h,l),o.quadraticCurveTo(-c,l,-c,l-h),o.lineTo(-c,-l+h),o.quadraticCurveTo(-c,-l,-c+h,-l);let d=new Mt(new cr(o,{depth:.0035,bevelEnabled:!1,curveSegments:8}),ne().chi);d.rotation.x=Math.PI/2,d.position.y=.002,d.receiveShadow=!0,s.add(d)}return s}var De=(i,t,e)=>(i.position.copy(Jn(t)),e&&i.quaternion.copy(e),i),ki=(i,t,e,n)=>{let s=Us.copy(e).normalize(),r=rs.copy(n||Mr);Math.abs(s.dot(r))>.97&&r.set(0,0,1);let a=Sr.crossVectors(s,r).normalize(),o=r.crossVectors(a,s);i.quaternion.setFromRotationMatrix(yr.makeBasis(s,o,a)),i.position.copy(t)},uv=(i,t,e,n,s)=>{lt(i,[0,.03,e],[0,.03,n],.026,s,1);for(let r of[e,n]){lt(i,[-t,.028,r],[t,.028,r],.026,s,1);for(let a of[-t,t]){let o=Te(.06,.056,.062,.012,ne().den);o.position.set(a,.028,r),i.add(o)}}},jc=i=>Us.copy(i.nam.L).add(i.nam.R).multiplyScalar(.5);function dv(i,t,e){let n=[];for(let[s,r]of i?.X?.do||[]){if(r?.day||!/^cap(thanh|tay)$/.test(s))continue;let a=Jn(r.p).clone();if(s==="capthanh")n.push(a);else if(r.mot)n.push(a);else{let o=a.clone();o.x*=-1,n.push(Math.hypot(a.x-t,a.z-e)<=Math.hypot(o.x-t,o.z-e)?a:o)}}return n}function Pf(i,t,e){let n=ne(),s=Wt(),r=se(new Mt(new _i(.04,.0095,14,36),n.den)),a=se(new Mt(new _e(.04,.04,.012,28),n.thep)),o=se(new Mt(new _e(.009,.009,.044,14),n.crom));a.rotation.x=o.rotation.x=Math.PI/2,s.add(r,a,o),s.position.copy(t),s.quaternion.setFromUnitVectors(Y(0,0,1),e),s.traverse(c=>{c.userData.rr=1}),i.add(s)}function Lf(i,t,e,n){let s=Sr.copy(t).sub(i).normalize(),r=n.crossVectors(e,s).normalize();return(r.y<-.35||Math.abs(r.y)<=.35&&r.dot(s)>1)&&r.negate(),s.y<-.6&&r.z*Math.sign(i.z||1)>0&&r.negate(),r.multiplyScalar(.046).add(i)}var tl={bang(i){let t=Wt(),e=ne(),n=i.h||.42,s=i.z,r=i.w||1.15;if(i.doc){let a=i.x||0,o=i.d||.28;t.add(De(_n(o,.08,r),[a,n-.04,s]));for(let c of[s-r/2+.16,s+r/2-.16])lt(t,[a,n-.08,c],[a,.05,c],.026,e.khung,1),lt(t,[a-.2,.028,c],[a+.2,.028,c],.026,e.khung,1);return lt(t,[a,.14,s-r/2+.16],[a,.14,s+r/2-.16],.022,e.khung,1),{nhom:t}}t.add(De(_n(r,.08,i.d||.3),[i.x||0,n-.04,s]));for(let a of[-r/2+.14,r/2-.14])lt(t,[a,n-.08,s],[a,.05,s],.026,e.khung,1),lt(t,[a,.028,s-.2],[a,.028,s+.2],.026,e.khung,1);return lt(t,[-r/2+.14,.14,s],[r/2-.14,.14,s],.022,e.khung,1),{nhom:t}},taycam(i){let t=Wt(),e=ne(),n=0;return{nhom:t,cap(s){if(!n++)for(let r of["L","R"]){let a=Wt(),o=se(new Mt(new _e(.016,.016,.13,18),e.den));o.rotation.z=Math.PI/2,a.add(ai(o)),ki(a,s.nam[r].clone(),s.truc[r].clone()),t.add(a);let c=s.nam[r].clone().addScaledVector(s.truc[r],(i.dau||-1)*.07),l=Jn(i.ve).clone();r==="R"&&(l.x*=-1),lt(t,c,l,.014,e.thep)}}}},bongbay(i,t){let e=Wt(),n=se(new Mt(new si(i.r||.11,40,28),i.m?ne()[i.m]:ne().bongta));e.add(n);let s=i.qd.map(([o,c,l])=>[o,c==="tay"?null:Jn(c).clone(),l]),r=Y(),a=Y();return{nhom:e,cap(o,c,l){let h=0;for(;h<s.length-2&&l>=s[h+1][0];)h++;let d=s[h],u=s[h+1];if(!d[1]&&!u[1]){n.position.copy(o.nam.L).add(o.nam.R).multiplyScalar(.5);return}r.copy(d[1]||t.tay(d[0])),a.copy(u[1]||t.tay(u[0]));let f=je((l-d[0])/(u[0]-d[0]),0,1);n.position.lerpVectors(r,a,f),n.position.y+=(d[2]||0)*4*f*(1-f),n.rotation.x=l*9}}},ghe(i){let t=Wt(),e=ne(),n=(i.a||0)*ve,s=i.h||.44,r=i.z||0,a=i.L||.8,o=i.w||.28,c=i.sl??.16,l=Wt();i.quay&&(l.rotation.y=Math.PI),t.add(l),i.ngoi!==0&&l.add(De(_n(o+.05,.075,c*2),[0,s-.0375,r+c]));let h=Y(0,Math.sin(n),-Math.cos(n));if(i.lung!==0){let f=Y(0,s-.0375*Math.cos(n),r-.0375*Math.sin(n)).addScaledVector(h,a/2+.012+.0375*Math.sin(n));l.add(De(_n(o,.075,a),f,dn(n/ve)));let x=Y(0,s-.09,r-.01).addScaledVector(Y(0,-Math.cos(n),-Math.sin(n)),0);lt(l,x,x.clone().addScaledVector(h,a*.72),.02,e.khung,1),n>.15&&lt(l,x.clone().addScaledVector(h,a*.45),Y(0,.06,r-.42),.018,e.crom)}let d=r+c*2-.06,u=r-(n>.9?.5:.62);return lt(l,[0,s-.09,d+.02],[0,s-.09,r-.05],.024,e.khung,1),lt(l,[0,s-.09,r+.04],[0,.05,r-.02],.026,e.khung,1),uv(l,.23,d+.12,u,e.khung),{nhom:t}},dem(i){let t=Wt(),e=ne()[i.m||"dem"];return t.add(De(_n(...i.s,i.m?e:null),i.p,dn(i.a||0))),{nhom:t}},cot(i){let t=Wt();if(lt(t,i.a,i.b,i.r||.028,ne()[i.m||"khung"],i.tron?0:1),i.de){let e=Te(.3,.02,.3,.006,ne()[i.m||"khung"]);e.position.set(i.a[0],.01,i.a[2]),t.add(e)}return{nhom:t}},tham(i){let t=Wt();return t.add(De(Te(i.w||.75,.014,i.L||1.9,.006,ne().tham),[i.x||0,.007,i.z||0])),{nhom:t}},buc(i){let t=Wt();return t.add(De(Te(i.w||.6,i.h||.16,i.d||.24,.018,ne().den),[i.x||0,(i.h||.16)/2,i.z])),t.add(De(Te((i.w||.6)-.02,.006,(i.d||.24)-.02,.003,ne().xam),[i.x||0,(i.h||.16)+.001,i.z])),{nhom:t}},thung(i){let t=Wt();return t.add(De(Te(i.s[0],i.s[1],i.s[2],.012,ne().go),i.p)),{nhom:t}},tuong(i){let t=Wt();return t.add(De(Te(...i.s||[.05,2.3,2.4],.006,ne().tuong),[i.x||0,(i.s||[0,2.3])[1]/2,i.z||0])),{nhom:t}},xa(i){let t=Wt(),e=ne(),n=i.y,s=i.z||0,r=n>1.6,a=r?.62:s,o=se(new Mt(new _e(.016,.016,r?1.3:1.42,20),e.crom));o.rotation.z=Math.PI/2,o.position.set(0,n,s),t.add(ai(o));let c=r?.65:.71;for(let l of[-c,c]){lt(t,[l,.05,a],[l,r?n+.09:n+.08,a],.034,e.khung,1),lt(t,[l,.035,a-(r?1.02:.45)],[l,.035,a+(r?.3:.45)],.032,e.khung,1);for(let h of[a-(r?1.02:.45),a+(r?.3:.45)])t.add(De(Te(.075,.05,.09,.012,e.den),[l,.028,h]));r&&(lt(t,[l,n+.02,a],[l,n+.02,s-.03],.026,e.khung,1),lt(t,[l,n-.02,a-.34],[l,n-.36,a],.02,e.khung,1))}if(r&&(lt(t,[-c,n+.06,a],[c,n+.06,a],.03,e.khung,1),lt(t,[-c,.035,a+.3],[c,.035,a+.3],.03,e.khung,1)),i.ss)for(let l of[-i.ss,i.ss]){lt(t,[l,n,s+.01],[l,n,s-.32],.0155,e.crom);let h=lt(t,[l,n,s-.1],[l,n,s-.31],.0175,e.den),d=se(new Mt(new si(.019,16,12),e.den));d.position.set(l,n,s-.32),t.add(d)}return{nhom:t}},smith(i,t){let e=Wt(),n=ne(),s=i.z,r=.8,a=Wt();for(let c of[-r,r]){lt(e,[c,.05,s],[c,2.18,s],.0165,n.crom),lt(e,[c,.05,s-.13],[c,2.24,s-.13],.034,n.khung,1),lt(e,[c,.035,s-.55],[c,.035,s+.55],.032,n.khung,1);for(let h of[s-.55,s+.55])e.add(De(Te(.075,.05,.09,.012,n.den),[c,.028,h]));for(let h of[.09,2.16])lt(e,[c,h,s-.13],[c,h,s+.015],.02,n.khung,1);for(let h=0;h<11;h++){let d=c-.04*Math.sign(c);lt(e,[d,.32+h*.16,s-.13],[d,.32+h*.16,s-.045],.0075,n.thep)}let l=se(new Mt(new _e(.034,.034,.13,24),n.thep));l.position.x=c,a.add(l),a.add(De(Te(.05,.05,.05,.01,n.den),[c,0,0]))}lt(e,[-r,2.24,s-.13],[r,2.24,s-.13],.034,n.khung,1),lt(e,[-r,.035,s-.55],[r,.035,s-.55],.03,n.khung,1),e.add(a);let o=Y();return{nhom:e,cap(c){(t?.X?.do||[]).some(h=>h[0]==="thanhlung")?o.set(0,...Na).applyQuaternion(c.Q.spine01).add(c.X.neck01):o.copy(jc(c)),a.position.set(0,o.y,s)}}},giado(i){let t=Wt(),e=ne();for(let n of[-.52,.52])lt(t,[n,.02,i.z],[n,i.y+.1,i.z],.03,e.khung,1),lt(t,[n,.03,i.z-.3],[n,.03,i.z+.2],.028,e.khung,1),lt(t,[n,i.y-.02,i.z],[n,i.y-.02,i.z+.07],.012,e.crom),lt(t,[n,i.y-.02,i.z+.07],[n,i.y+.02,i.z+.075],.012,e.crom);return lt(t,[-.52,.06,i.z],[.52,.06,i.z],.026,e.khung,1),{nhom:t}},dan(i,t){let e=Wt(),n=ne(),s=i.x||0,r=i.z,a=Wt();a.position.set(s,0,r),i.xoay&&(a.rotation.y=i.xoay*ve),e.add(a),a.updateMatrix();let o=i.lui??.16,c=i.cao||2.34;for(let b of[-.2,.2])lt(a,[b,.05,o],[b,c-.02,o],.034,n.khung,1),lt(a,[b*.55,.1,o],[b*.55,c-.06,o],.011,n.crom);lt(a,[-.2,c,o],[.2,c,o],.034,n.khung,1),a.add(De(Te(.56,.05,.46,.012,n.khung),[0,.025,o]));for(let b of[-.24,.24])for(let v of[-.18,.18])a.add(De(Te(.07,.02,.07,.006,n.den),[b,.008,o+v]));let l=o>0?-1:1,h=o+l*.13;lt(a,[0,.05,h],[0,c,h],.03,n.xam,1),lt(a,[0,c,h],[0,c,o],.026,n.khung,1);for(let b=0;b<11;b++)a.add(De(Te(.012,.012,.066,.003,n.den),[0,.3+b*.17,h]));let d=a.matrix.clone().invert();for(let b of dv(t,s,r)){let v=b.clone().applyMatrix4(d),M=Math.hypot(v.x,v.z-h),m=Math.min(c-.005,v.y+.1);if(M>.1){let w=Y(v.x,0,v.z-h).normalize(),R=Y(v.x+w.x*.06,m,v.z+w.z*.06);if(lt(a,[0,m,h],R,.026,n.khung,1),M>.32){let E=.34*M;lt(a,Y(w.x*E,m-.02,h+w.z*E),Y(0,m-Math.min(.42,E*1.2),h),.02,n.khung,1)}for(let E of[-1,1]){let I=Te(.006,.15,.055,.002,n.thep);I.position.set(v.x+w.z*E*.017,v.y+.03,v.z-w.x*E*.017),I.quaternion.setFromUnitVectors(Y(0,0,1),w),a.add(I)}lt(a,Y(v.x,v.y+.046,v.z),Y(0,v.y+.046,h+l*-0),.0035,n.cap)}else{let w=Te(.09,.16,.1,.012,n.thep);w.position.set(0,v.y,h),a.add(w)}}let u=13,f=i.tam??5,x=.045,y=Wt(),p=Wt();for(let b=0;b<u;b++){let v=Te(.27,x-.006,.13,.006,n.den);v.position.set(0,.14+b*x,o),(b<u-f?y:p).add(v)}let g=Te(.2,.05,.09,.01,n.thep);g.position.set(0,.14+u*x+.005,o),p.add(g),Cn(p,.0045,n.cap,8)(Y(0,.16+u*x,o),Y(0,c-.08,o)),a.add(y,p);let S=null;return{nhom:e,ta(b){S??=b,p.position.y=je((b-S)*(i.ti||.5),-.02,1.2)}}},capthanh(i){let t=Wt(),e=ne(),n=Jn(i.p),s=Cn(t,.0035,e.cap,8);Pf(t,n,Y(1,0,0));let r=i.kieu||"thang",a=Wt();t.add(a);let o,c=null,l=(_,S=.0135,b=80,v=.1)=>{c=new xi(_.map(m=>Y(m[0],m[1],m[2]||0)),!1,"catmullrom",v);let M=se(new Mt(new Ni(c,b,S,14),e.crom));return a.add(M),M},h=(_,S,b=.0165)=>lt(a,_,S,b,e.den);if(r==="xo"){let _=i.w||.56;l([[-_,-.085],[-_+.13,-.035],[-_+.24,0],[0,0],[_-.24,0],[_-.13,-.035],[_,-.085]]);for(let S of[-1,1])h([S*(_-.005),-.083,0],[S*(_-.115),-.041,0])}else if(r==="thang"){let _=i.w||.26,S=se(new Mt(new _e(.0135,.0135,_*2,18),e.crom));S.rotation.z=Math.PI/2,a.add(S);for(let b of[-1,1])h([b*_,0,0],[b*(_-.15),0,0])}else if(r==="v"){l([[-.15,-.072],[-.055,-.016],[0,.016],[.055,-.016],[.15,-.072]],.0125,50,.35);for(let _ of[-1,1])h([_*.147,-.07,0],[_*.06,-.019,0])}else if(r==="hep"){let _=i.w||.085,S=.066;for(let b of[-1,1]){lt(a,[b*_,0,-S-.012],[b*_,0,S+.012],.0125,e.crom),h([b*_,0,-S],[b*_,0,S],.0162);for(let v of[-1,1])lt(a,[b*_,0,v*(S+.012)],[0,.105,0],.0065,e.crom)}}else o=[Cn(t,.0125,e.thung,14),Cn(t,.0125,e.thung,14),...["L","R"].map(()=>{let _=se(new Mt(new si(.021,18,14),e.den));return t.add(_),_})];let d=se(new Mt(new _i(.016,.004,8,20),e.thep));t.add(d);let u=Y(),f=Y(),x=Y(),y=Y(),p=Y(1,0,0),g=_=>{if(!c)return 0;let S=0,b=9;for(let v=0;v<=120;v++){let M=c.getPoint(v/120),m=Math.abs(M.x-_);m<b&&(b=m,S=M.y)}return S};return{nhom:t,cap(_,S){if(u.copy(_.nam.L).add(_.nam.R).multiplyScalar(.5),o){x.copy(n).sub(u);let v=x.length();x.multiplyScalar(1/v),f.copy(u).addScaledVector(x,Math.min(i.dai||.16,v*.8)),o[0](f,_.nam.L),o[1](f,_.nam.R),["L","R"].forEach((M,m)=>{let w=Us.copy(_.nam[M]).sub(f).normalize();o[2+m].position.copy(_.nam[M]).addScaledVector(w,.062)}),Df(o[0],f,_.nam.L),Df(o[1],f,_.nam.R)}else{x.copy(_.nam.L).sub(_.nam.R);let v=x.length()/2;x.normalize();let M=f.copy(n).sub(u).normalize();if(r==="hep"){let m=rs.copy(_.truc.L).add(_.truc.R).normalize(),w=Sr.copy(M).addScaledVector(m,-M.dot(m)).normalize(),R=p.set(1,0,0).crossVectors(w,m).normalize();a.quaternion.setFromRotationMatrix(yr.makeBasis(R,w,m)),a.position.copy(u),p.set(1,0,0),f.copy(u).addScaledVector(w,.105)}else ki(a,u,x,M.clone()),y.set(0,1,0).applyQuaternion(a.quaternion),a.position.addScaledVector(y,-g(v)),f.copy(a.position).addScaledVector(y,r==="v"?.024:.012)}d.position.copy(f),s(f,Lf(n,f,p,y));let b=f.distanceTo(n);S&&S.forEach(v=>v.ta&&v.ta(b))}}},captay(i){let t=Wt(),e=ne(),n=[];for(let o of i.mot?[i.mot]:["L","R"]){let c=Jn(i.p).clone();o==="R"&&!i.mot&&(c.x*=-1),i.cheo&&!i.mot&&(c.x*=-1);let l=Cn(t,i.day?.0065:.0035,i.day?e.day:e.cap,10),h=i.rx?Y(0,0,1):Y(1,0,0);if(!i.day)Pf(t,c,h);else{let u=se(new Mt(new _i(.034,.0065,10,26),e.day));u.rotation.x=Math.PI/2,u.position.copy(c),t.add(u)}let d=Wt();if(i.co){let u=se(new Mt(new _i(.036,.012,10,28),e.den));u.rotation.y=Math.PI/2,d.add(u)}else{let u=se(new Mt(new _e(.0165,.0165,.115,18),e.den));u.rotation.z=Math.PI/2,d.add(u);let f=se(new Mt(new Ni(new xi([Y(-.062,0,0),Y(-.054,.07,0),Y(0,.125,0),Y(.054,.07,0),Y(.062,0,0)]),30,.0038,8),i.day?e.day:e.thep));d.add(f)}t.add(d),n.push([o,c,l,d,h])}let s=Y(),r=Y(),a=Y();return{nhom:t,cap(o,c){let l=0;for(let[h,d,u,f,x]of n)s.copy(i.co?o.W[h]:o.nam[h]),r.copy(d).sub(s).normalize(),i.co?ki(f,s,Us.copy(o.W[h]).sub(o.E[h]).clone(),r.clone()):ki(f,s,o.truc[h],r.clone()),i.co?s.addScaledVector(r,.04):(a.set(0,1,0).applyQuaternion(f.quaternion),s.addScaledVector(a,.122)),u(s,i.day?d:Lf(d,s,x,a)),l+=s.distanceTo(d);c&&c.forEach(h=>h.ta&&h.ta(l/n.length))}}},don(i){let t=Wt(),e={};for(let n of i.mot?[i.mot]:["L","R"])t.add(e[n]=If(i.kg??1));return{nhom:t,cap(n){for(let s in e)ki(e[s],n.nam[s],n.truc[s],rs.copy(n.long[s]))}}},thanh(i){let t=Wt(),e=Jh(i);t.add(e);let n=Y();return{nhom:t,cap(s){n.copy(s.nam.L).add(s.nam.R).multiplyScalar(.5),e.position.set(0,n.y+(i.o?i.o[1]:0),n.z+(i.o?i.o[2]:0)),i.dan&&s.dan&&s.dan(e)}}},ez(){let i=Wt(),t=hv();return i.add(t),{nhom:i,cap(e){let n=jc(e),s=rs.copy(e.long.L).add(e.long.R);s.x=0,s.normalize();let r=Math.abs(e.nam.L.x-e.nam.R.x)/2,a=0,o=9,c=t.children[0].geometry.parameters.path;for(let l=0;l<=160;l++){let h=c.getPoint(l/160),d=Math.abs(h.x-r);d<o&&(o=d,a=h.y)}t.rotation.set(Math.atan2(s.z,s.y),0,0),t.position.set(0,n.y-s.y*a,n.z-s.z*a)}}},thanhlung(i){let t=Wt(),e=Jh(i);t.add(e);let n=Y();return{nhom:t,cap(s){n.set(...i.o||[0,...Na]).applyQuaternion(s.Q.spine01).add(s.X.neck01),e.position.set(0,n.y,n.z)}}},thanhhong(i){let t=Wt(),e=Jh({dia:[[.225,.05,"20 KG","#2a62c4"]]}),n=se(new Mt(new _e(.045,.045,.42,24),ne().den));n.rotation.z=Math.PI/2,e.add(n),t.add(e);let s=Y();return{nhom:t,cap(r){s.copy(r.bh||r.at),e.position.set(0,s.y,s.z)}}},mottay(){let i=Wt(),t=If(1.5);return i.add(t),{nhom:i,cap(e){let n=jc(e);t.position.set(n.x,n.y-.1265,n.z),t.quaternion.setFromUnitVectors(Y(1,0,0),Mr)}}},chai(){let i=Wt(),t={};for(let e of["L","R"]){let n=Wt(),s=se(new Mt(new Ms([[0,-.12],[.032,-.12],[.036,-.112],[.036,-.03],[.031,-.02],[.031,.02],[.036,.03],[.036,.07],[.014,.105],[.014,.12],[0,.12]].map(a=>new bt(...a)),28),ne().nuoc));s.rotation.z=-Math.PI/2,n.add(s);let r=se(new Mt(new _e(.016,.016,.02,20),ne().nap));r.rotation.z=Math.PI/2,r.position.x=.125,n.add(r),i.add(t[e]=n)}return{nhom:i,cap(e){for(let n in t)ki(t[n],e.nam[n],e.truc[n])}}},bongtay(i){let t=Wt(),e=se(new Mt(new si(i.r||.12,40,28),ne().bongta));t.add(e);for(let n=0;n<3;n++){let s=new Mt(new _i((i.r||.12)*1.001,.0022,6,48),ne().xam);s.rotation.set(n===0?0:Math.PI/2,n===2?Math.PI/2:0,0),e.add(s)}return{nhom:t,cap(n,s,r){e.position.copy(jc(n))}}},bongchan(i){let t=Wt(),e=se(new Mt(new si(i.r,48,32),ne().bong));t.add(e);for(let s=1;s<8;s++){let r=Math.sin(s*Math.PI/8)*i.r,a=new Mt(new _i(r*1.0005,.0016,6,64),ne().nap);a.rotation.y=Math.PI/2,a.position.x=Math.cos(s*Math.PI/8)*i.r,e.add(a)}let n=null;return{nhom:t,cap(s){let r=(s.A.L.z+s.A.R.z)/2+(i.z||0);n??=r,e.position.set(0,i.r,r),e.rotation.x=(r-n)/i.r}}},miniong(i){let t=Wt(),e=ne(),n=Jn(i.p),s=r();function r(){let h=Wt(),d=(f,x,y,p)=>{let g=se(new Mt(new _e(f,f,x,20),p));g.rotation.z=Math.PI/2,g.position.x=y,h.add(g)};d(.014,i.dai||1.75,(i.dai||1.75)/2,e.crom),d(.025,.36,(i.dai||1.75)-.05,e.thep);let u=Ns(i.rd||.18,.04,"15 KG","#d8c21c");return u.position.x=i.vitri||1.45,h.add(u),h}t.add(s);let a=Te(.16,.05,.16,.01,e.khung);a.position.set(n.x,.025,n.z),t.add(a);let o=i.tay?["L","R"].map(h=>{let d=Wt(),u=se(new Mt(new _e(.0165,.0165,.13,18),e.den));return u.rotation.z=Math.PI/2,d.add(u),t.add(d),[h,d,Cn(t,.01,e.crom)]}):[],c=Y(),l=Y();return{nhom:t,cap(h){c.copy(i.mot?h.nam[i.mot]:h.nam.L).add(i.mot?h.nam[i.mot]:h.nam.R).multiplyScalar(.5),i.duoi&&(c.y+=i.duoi),l.copy(c).sub(n).normalize(),ki(s,n,l),i.tay&&o.forEach(([d,u,f],x)=>{ki(u,h.nam[d],h.truc[d]),f(h.nam[d],c)})}}},daytay(){let i=Wt(),t=Cn(i,.0075,ne().day);return{nhom:i,cap(e){t(e.nam.L,e.nam.R)}}},daygoi(){let i=Wt(),t=40,e=Array.from({length:t},()=>Cn(i,.0105,ne().day,10)),n=Y(),s=Y(),r=Array.from({length:t+1},()=>Y());return{nhom:i,cap(a){let o=n.copy(a.K.L).lerp(a.H.L,.16).clone(),c=s.copy(a.K.R).lerp(a.H.R,.16).clone(),l=o.clone().sub(c),h=l.clone().normalize(),d=Y(0,0,1).addScaledVector(h,-h.z).normalize(),u=l.length()/2,f=o.clone().add(c).multiplyScalar(.5),x=.098;for(let y=0;y<=t;y++){let p=y/t*2*Math.PI,g=Math.cos(p),_=Math.sin(p),S=.55;r[y].copy(f).addScaledVector(h,Math.sign(g)*(u*Math.min(1,Math.abs(g)*1.9))+g*x).addScaledVector(d,_*x*(.72+.28*Math.min(1,Math.abs(g)*1.6)))}for(let y=0;y<t;y++)e[y](r[y],r[y+1])}}},can(i){let t=Wt(),e=ne(),n=[],s=c=>i.mau?e[i.mau]:e.khung;for(let c of["L","R"]){let l=Jn(i.p).clone();c==="R"&&(l.x*=-1);let h=Wt(),d=se(new Mt(new _e(.0165,.0165,.15,18),e.den));d.rotation.z=Math.PI/2,h.add(d);for(let g of[-.078,.078]){let _=se(new Mt(new _e(.021,.021,.012,18),e.thep));_.rotation.z=Math.PI/2,_.position.x=g,h.add(_)}h.traverse(ai),t.add(h);let u=Cn(t,.017,e.thep),f=Cn(t,.028,s()),x=Cn(t,.028,s()),y=se(new Mt(new _e(.05,.05,.075,28),e.thep));y.rotation.z=Math.PI/2,y.position.copy(l),t.add(y);let p;if(i.dia){p=Wt();for(let g=0;g<(i.nd||2);g++){let _=Ns(.19,.036,"15 KG","#d8c21c");_.position.x=(c==="L"?1:-1)*(.05+g*.038),p.add(_)}t.add(p)}if(i.tru!==0){let g=i.tru??l.z-.12;lt(t,l.clone().add(Y((c==="L"?-1:1)*.055,0,0)),Y(l.x*1.04-(c==="L"?.055:-.055),.03,g),.032,e.khung,1),lt(t,Y(l.x*1.04-(c==="L"?.055:-.055),.03,g),Y(0,.03,g),.03,e.khung,1)}n.push([c,l,h,u,f,x,p])}let r=Y(),a=Y(),o=Y();return{nhom:t,cap(c,l){let h=0;for(let[d,u,f,x,y,p,g]of n){let _=d==="L"?1:-1,S=i.ngang?rs.set(1,0,0):rs.copy(c.truc[d]);S.x*_<0&&S.multiplyScalar(-1),r.copy(c.nam[d]);let b=S.clone();ki(f,r,b),a.copy(r).addScaledVector(b,i.ngoai||.085),i.nam===0?x(r,r):x(r,a),i.gap?(o.copy(u).lerp(a,.5).add(Us.set(i.gap[0]*_,i.gap[1],i.gap[2])),y(u,o),p(o,a)):(y(u,a),p(a,a)),g&&(o.copy(u).lerp(a,i.dia),g.position.copy(o)),h+=Math.atan2(a.y-u.y,a.z-u.z)}l&&l.forEach(d=>d.ta&&d.ta(1.2-Math.abs(h/2-(this.l0??=h/2))*.5))}}},canchan(i){let t=Wt(),e=ne(),n=Wt();for(let u of i.mot?[1]:[-1,1]){let f=ai(se(new Mt(new _s(.047,.15,8,24),e.dem)));f.rotation.z=Math.PI/2,f.position.x=u*.1,n.add(f)}let s=se(new Mt(new _e(.012,.012,.6,16),e.thep));s.rotation.z=Math.PI/2,n.add(s),t.add(n);let r=Cn(t,.026,e.khung),a=se(new Mt(new _e(.06,.06,.05,32),e.thep));a.rotation.z=Math.PI/2,t.add(a);let o=se(new Mt(new _e(.11,.11,.02,36),e.den));o.rotation.z=Math.PI/2,t.add(o);let c=Y(),l=Y(),h=Y(),d=Y();return{nhom:t,cap(u){let f=i.mot?0:.5;c.copy(u.A.L).lerp(u.A.R,f),l.copy(u.K.L).lerp(u.K.R,f),h.copy(c).sub(l).normalize(),d.set(0,h.z,-h.y).multiplyScalar(i.sau?-1:1),c.addScaledVector(d,i.sau?.098:.092).addScaledVector(h,-.035),c.x=i.mot?u.A.L.x:0,n.position.copy(c),c.x=.3,l.x=.3,r(c,l),a.position.copy(l),o.position.copy(l),o.position.x+=.035}}},dapdui(i){let t=Wt(),e=ne(),n=Math.SQRT1_2,s=Y(0,n,n),r=Y(0,n,-n),a=i.al*ve,o=i.ag*ve,c=Y(0,Math.sin(a),-Math.cos(a)),l=Y(0,Math.cos(a),Math.sin(a)),h=Y(0,Math.sin(o),Math.cos(o)),d=Y(0,Math.cos(o),-Math.sin(o)),u=Y(0,...i.H),f=i.dl||.094,x=i.dn||.094,y=l.y*d.z-l.z*d.y,p=(f*d.z-x*l.z)/y,g=(l.y*x-d.y*f)/y,_=u.clone().sub(Y(0,p,g)),S=i.dai||.9;t.add(De(_n(.46,.085,S),_.clone().addScaledVector(c,.018+S/2).addScaledVector(l,-.0425),dn(i.al))),t.add(De(_n(.44,.085,.36),_.clone().addScaledVector(h,.012+.18).addScaledVector(d,-.0425),dn(-i.ag)));let b=_.clone().addScaledVector(c,.06).addScaledVector(l,-.115),v=_.clone().addScaledVector(c,S-.06).addScaledVector(l,-.115),M=_.clone().addScaledVector(h,.02).addScaledVector(d,-.112),m=_.clone().addScaledVector(h,.32).addScaledVector(d,-.112);lt(t,b,v,.03,e.khung,1),lt(t,M,m,.028,e.khung,1),lt(t,v.clone().addScaledVector(c,-.1),Y(0,.035,v.z-.1),.03,e.khung,1),lt(t,b.clone().addScaledVector(c,.16),Y(0,.035,b.z-.02),.03,e.khung,1),lt(t,m.clone().addScaledVector(h,-.07),Y(0,.035,m.z-.02),.028,e.khung,1);let w=v.z-.16,R=.335,E=(i.ng||0)*ve,I=Y(0,Math.sin(Math.PI/4-E),Math.cos(Math.PI/4-E)),O=Y(0,Math.cos(Math.PI/4-E),-Math.sin(Math.PI/4-E)),D=Y(0,...i.A0).addScaledVector(I,.081).addScaledVector(O,.045),F=D.clone().addScaledVector(O,-.31).addScaledVector(I,.1),B=Wt();{let q=Wt();q.quaternion.setFromRotationMatrix(yr.makeBasis(Y(1,0,0),I.clone().negate(),O.clone().negate()).clone()),new U(1,0,0).cross(I.clone().negate()).dot(O.clone().negate())<0&&q.quaternion.setFromRotationMatrix(yr.makeBasis(Y(-1,0,0),I.clone().negate(),O.clone().negate()).clone()),q.add(ai(De(Te(.6,.026,.44,.01,e.xam),[0,-.014,0])));for(let ft=-4;ft<=4;ft++)q.add(ai(De(Te(.55,.005,.012,.002,e.den),[0,5e-4,ft*.045])));for(let ft of[-.27,.27])q.add(ai(De(Te(.03,.05,.44,.008,e.khung),[ft,-.05,0])));q.add(De(Te(.58,.05,.05,.01,e.khung),[0,-.06,.1])),q.add(De(Te(.58,.05,.05,.01,e.khung),[0,-.06,-.14]));for(let ft of[-R,R]){lt(q,[ft*.82,-.06,.1],[ft,-.1,.31],.024,e.khung,1),lt(q,[ft*.82,-.06,-.14],[ft,-.1,.31],.018,e.khung,1);let K=se(new Mt(new _e(.036,.036,.24,24),e.thep));K.position.set(ft,-.1,.31),K.quaternion.setFromUnitVectors(Mr,s.clone().negate().applyQuaternion(q.quaternion.clone().invert())),q.add(K)}let dt=-.27;for(let ft of[-1,1]){lt(q,[ft*.25,-.06,-.1],[ft*.25,dt,-.1],.022,e.khung,1);let K=se(new Mt(new _e(.0245,.0245,.36,22),e.thep));K.rotation.z=Math.PI/2,K.position.set(ft*.43,dt,-.1),q.add(K);for(let z=0;z<2;z++){let tt=Ns(.2,.04,"20 KG","#2a62c4");tt.position.set(ft*(.42+z*.042),dt,-.1),q.add(tt)}}lt(q,[-.25,dt,-.1],[.25,dt,-.1],.022,e.khung,1),B.add(q)}t.add(B);for(let q of[-R,R]){let dt=F.clone().addScaledVector(s,-.3),ft=F.clone().addScaledVector(s,i.L+.34);dt.x=ft.x=q,lt(t,dt,ft,.021,e.crom);let K=dt.clone().addScaledVector(s,-.02),z=ft.clone().addScaledVector(s,.02);lt(t,z,Y(q,.035,z.z),.034,e.khung,1),lt(t,K,Y(q,.035,K.z-.02),.03,e.khung,1),lt(t,[q,.035,w],[q,.035,z.z+.1],.032,e.khung,1);for(let tt of[dt,ft]){let ct=se(new Mt(new _e(.034,.034,.05,20),e.den));ct.position.copy(tt),ct.quaternion.setFromUnitVectors(Mr,s),t.add(ct)}for(let tt of[w,z.z+.1])t.add(De(Te(.075,.05,.09,.012,e.den),[q,.028,tt]))}let $=F.z+(i.L+.36)*n,k=F.y+(i.L+.36)*n;lt(t,[-R,k,$],[R,k,$],.03,e.khung,1);for(let q of[w,b.z-.02,m.z-.02,$])lt(t,[-R,.035,q],[R,.035,q],.028,e.khung,1);let J=Y(),V=Y();return{nhom:t,cap(q){J.copy(q.A.L).add(q.A.R).multiplyScalar(.5),V.set(0,...i.A0);let dt=J.sub(V).dot(s);B.position.copy(D).addScaledVector(s,dt)}}},hack(i){let t=Wt(),e=ne(),n=i.el*ve,s=Y(0,Math.sin(n),-Math.cos(n)),r=Y(0,Math.cos(n),Math.sin(n)),a=Y(0,...i.H),o=Wt(),c=new ke().setFromRotationMatrix(yr.makeBasis(Y(1,0,0),s,r).clone()),l=.37;o.quaternion.copy(c),o.add(De(_n(.4,.8,.075),[0,.34,-.094-.0375]));for(let S of[-1,1]){let b=_n(.115,.075,.23);b.position.set(S*.118,i.vai||.605,-.02),b.quaternion.copy(dn(i.nv||-14)),o.add(b),lt(o,[S*.118,(i.vai||.605)+.052,-.03],[S*.118,(i.vai||.605)+.052,-.19],.022,e.khung,1),lt(o,[S*.118,(i.vai||.605)+.06,.055],[S*.235,(i.vai||.605)+.075,.075],.015,e.thep),lt(o,[S*.235,(i.vai||.605)+.075,.075],[S*.235,(i.vai||.605)-.055,.115],.0165,e.den),lt(o,[S*l,-.02,-.215],[S*l,.72,-.215],.03,e.khung,1);for(let M of[0,.7]){let m=se(new Mt(new _e(.04,.04,.13,24),e.thep));m.position.set(S*l,M,-.265),o.add(m)}let v=se(new Mt(new _e(.0245,.0245,.26,20),e.thep));v.rotation.z=Math.PI/2,v.position.set(S*(l+.15),.62,-.215),o.add(v);for(let M=0;M<2;M++){let m=Ns(.19,.038,"15 KG","#d8c21c");m.position.set(S*(l+.085+M*.04),.62,-.215),o.add(m)}}for(let S of[-0,.36,.7])lt(o,[-l,S,-.215],[l,S,-.215],.026,e.khung,1);t.add(o);let h=a.clone().addScaledVector(r,-.265).addScaledVector(s,-i.L-.16),d=a.clone().addScaledVector(r,-.265).addScaledVector(s,.92),u=d.z-.05;for(let S of[-l,l]){let b=h.clone(),v=d.clone();b.x=v.x=S,lt(t,b,v,.022,e.crom),lt(t,v.clone().addScaledVector(s,.02),Y(S,.035,v.z-.02),.035,e.khung,1),lt(t,b.clone().addScaledVector(s,-.02),Y(S,.035,b.z+.02),.032,e.khung,1),lt(t,[S,.035,u],[S,.035,i.zt],.032,e.khung,1);for(let M of[u,i.zt])t.add(De(Te(.075,.05,.09,.012,e.den),[S,.028,M]))}lt(t,[-l,d.y+.02,d.z-.01],[l,d.y+.02,d.z-.01],.032,e.khung,1),lt(t,[-l,.035,u],[l,.035,u],.03,e.khung,1),lt(t,[-l,.035,i.zt],[l,.035,i.zt],.03,e.khung,1);let f=dn(-i.ab),x=Y(0,1,0).applyQuaternion(f),y=Y(0,0,1).applyQuaternion(f),p=Jn(i.bc),g=Te(.72,.026,.46,.01,e.xam);g.quaternion.copy(f),g.position.copy(p).addScaledVector(x,-.0135).addScaledVector(y,.02),t.add(ai(g));for(let S=-4;S<=4;S++){let b=Te(.66,.005,.012,.002,e.den);b.quaternion.copy(f),b.position.copy(g.position).addScaledVector(x,.0125).addScaledVector(y,S*.046),t.add(ai(b))}for(let S of[-.27,.27]){let b=p.clone().addScaledVector(x,-.04),v=b.clone().addScaledVector(y,.2),M=b.clone().addScaledVector(y,-.17);v.x=M.x=S,lt(t,v,Y(S,.035,v.z),.026,e.khung,1),M.y>.08&&lt(t,M,Y(S,.035,M.z),.026,e.khung,1),lt(t,M,v,.022,e.khung,1)}let _=Y();return{nhom:t,cap(S){let b=_.copy(S.at).sub(a).dot(s);o.position.copy(a).addScaledVector(s,b)}}},vai(i){let t=Wt(),e=ne(),n=Wt(),s=i.y??.052,r=i.z??-.03;for(let c of[-1,1]){let l=_n(.115,.08,.23);l.position.set(c*.118,s,r),n.add(l),lt(n,[c*.118,s+.055,r+.07],[c*.118,s+.055,-.4],.022,e.khung,1),lt(n,[c*.118,s+.055,r+.06],[c*.205,s+.045,r+.135],.013,e.thep),lt(n,[c*.205,s+.055,r+.135],[c*.205,s-.075,r+.15],.0165,e.den)}lt(n,[-.27,s+.055,-.4],[.27,s+.055,-.4],.03,e.khung,1);for(let c of[-1,1]){let l=Te(.075,.16,.1,.012,e.thep);l.position.set(c*.27,s+.055,-.42),n.add(l)}t.add(n);let a=i.tru;for(let c of[-.27,.27]){lt(t,[c,.05,a],[c,2.02,a],.03,e.khung,1),lt(t,[c,.035,a-.24],[c,.035,a+.86],.03,e.khung,1);for(let l of[a-.24,a+.86])t.add(De(Te(.07,.05,.08,.012,e.den),[c,.028,l]))}lt(t,[-.27,2.02,a],[.27,2.02,a],.03,e.khung,1),lt(t,[-.27,.035,a],[.27,.035,a],.028,e.khung,1);let o=Y();return{nhom:t,cap(c){o.copy(c.X.neck01),n.position.set(0,o.y,a+.42)}}},demnguc(i){let t=Wt(),e=_n(.28,.34,.07);t.add(e);let n=0;return{nhom:t,cap(s){n++||(e.position.set(0,i.y||.02,i.z||.165).applyQuaternion(s.Q.spine02).add(s.X.spine01),e.quaternion.copy(s.Q.spine02))}}},demgoi(i){let t=Wt(),e=ne(),n=Wt();for(let a of[-1,1]){let o=se(new Mt(new _s(.052,.17,8,28),e.dem));o.rotation.z=Math.PI/2,o.position.x=a*.15,n.add(o);let c=se(new Mt(new _e(.028,.028,.012,20),e.thep));c.rotation.z=Math.PI/2,c.position.x=a*.294,n.add(c)}let s=se(new Mt(new _e(.013,.013,.6,16),e.thep));s.rotation.z=Math.PI/2,n.add(s),t.add(n);let r=0;return{nhom:t,cap(a){if(r++)return;let o=a.K.L.clone().add(a.K.R).multiplyScalar(.5);o.lerp(a.at,i?.f??.26),o.y+=i?.cao??.134,o.x=0,n.position.copy(o);let c=o.z+0;lt(t,[0,o.y-.02,c],[0,.05,c],.022,e.khung,1),lt(t,[0,o.y-.09,c],[0,.24,c],.027,e.xam,1);for(let l=0;l<4;l++){let h=se(new Mt(new _e(.006,.006,.058,10),e.thep));h.rotation.z=Math.PI/2,h.position.set(0,o.y-.13-l*.045,c),t.add(h)}lt(t,[0,.035,c-.05],[0,.035,i?.toi??.98],.03,e.khung,1)}}},demduoigoi(i){let t=Wt(),e=ne(),n=Wt();return n.add(_n(.48,.07,.34)),lt(n,[0,-.05,-.1],[0,-.1,-.62],.03,e.khung,1),t.add(n),lt(t,[0,.02,i.z],[0,1.75,i.z],.045,e.khung,1),lt(t,[0,.03,i.z-.35],[0,.03,i.z+.6],.035,e.khung,1),lt(t,[-.4,.03,i.z+.6],[.4,.03,i.z+.6],.03,e.khung,1),{nhom:t,cap(s){let r=(s.K.L.y+s.K.R.y)/2;n.position.set(0,r-.084,(s.K.L.z+s.K.R.z)/2-.07)}}},demtrengoi(){let i=Wt(),t=ne(),e=Wt();for(let h of[-1,1]){let d=_n(.19,.075,.15);d.position.set(h*.115,0,0),e.add(d)}let n=Cn(i,.028,t.khung),s=se(new Mt(new _e(.045,.045,.1,28),t.thep));s.rotation.z=Math.PI/2,i.add(s),lt(e,[-.2,.052,0],[.2,.052,0],.018,t.thep);for(let h of[-1,1])lt(e,[h*.17,.052,0],[h*.17,.135,.045],.012,t.thep),lt(e,[h*.17,.135,.045],[h*.075,.135,.045],.0165,t.den);let r=se(new Mt(new _e(.0245,.0245,.34,20),t.thep));r.rotation.z=Math.PI/2,i.add(r);let a=[-1,1].map(h=>{let d=Ns(.16,.036,"10 KG","#2f9a55");return i.add(d),[h,d]}),o=null,c=Y(),l=Y();return i.add(e),{nhom:i,cap(h){let d=h.K.L.clone().add(h.K.R).multiplyScalar(.5),u=d.clone().sub(h.H.L);u.x=0,u.normalize();let f=Y(0,u.z,-u.y);if(e.position.copy(d).addScaledVector(u,-.085).addScaledVector(f,.114),e.position.x=0,e.quaternion.setFromUnitVectors(Y(0,0,1),u),!o){o=Y(0,.4,d.z+.62);for(let y of[-.09,.09])lt(i,[y,.05,o.z],[y,o.y,o.z],.026,t.khung,1);lt(i,[-.27,.035,o.z],[.27,.035,o.z],.03,t.khung,1),lt(i,[0,.035,-.45],[0,.035,o.z],.03,t.khung,1);for(let y of[-.27,.27])i.add(De(Te(.07,.05,.07,.012,t.den),[y,.028,o.z]));s.position.copy(o)}c.copy(e.position),c.y+=.052,n(c,o);let x=l.copy(o).sub(c).normalize();r.position.copy(c).addScaledVector(x,.3),r.position.y+=.045;for(let[y,p]of a)p.position.copy(r.position),p.position.x=y*.1}}},demkhuyu(){let i=Wt(),t=ne(),e=["L","R"].map(a=>{let o=se(new Mt(new _s(.036,.13,8,20),t.dem));return o.rotation.x=Math.PI/2,i.add(o),[a,o,Cn(i,.02,t.thep),Cn(i,.024,t.khung),Cn(i,.028,t.khung)]}),n=Y(),s=Y(),r=Y();return{nhom:i,cap(a){for(let[o,c,l,h,d]of e){let u=o==="L"?1:-1,f=Us.copy(a.E[o]).sub(a.S[o]).normalize(),x=rs.set(u*-f.y,Math.abs(f.x),0).normalize();n.copy(a.E[o]).addScaledVector(x,.088),c.position.copy(n),s.copy(n),s.z-=.24,r.copy(a.S[o]),r.x+=u*.03,r.y+=.02,r.z=s.z;let y=n.clone();y.z-=.09,l(y,s),h(s,r),d(r,Sr.set(u*.24,.03,r.z-.08).clone())}}}},tuatay(i){let t=Wt(),e=ne();return t.add(De(_n(.54,.075,i.L||.26),i.p,dn(i.a))),lt(t,[0,.03,i.p[2]+.06],[0,i.p[1]-.05,i.p[2]+.03],.03,e.khung,1),lt(t,[0,.03,-.5],[0,.03,i.p[2]+.1],.03,e.khung,1),lt(t,[-.12,.03,i.p[2]+.1],[.12,.03,i.p[2]+.1],.028,e.khung,1),{nhom:t}},ghenang(i){let t=Wt(),e=ne(),n=i.z||0,s=i.y;t.add(De(_n(.33,.72,.075),[0,s+.2,n-.185]));for(let r of[-1,1]){t.add(De(_n(.105,.06,.36),[r*.235,s,n+.08])),lt(t,[r*.235,s-.04,n+.08],[r*.33,s-.05,n-.2],.02,e.khung,1),lt(t,[r*.33,.03,n-.26],[r*.33,s+.1,n-.24],.036,e.khung,1),lt(t,[r*.33,.03,n-.55],[r*.33,.03,n+.42],.033,e.khung,1);let a=i.tay||[.235,.08,.262];lt(t,[r*a[0],s+a[1]-.062,n+a[2]-.004],[r*a[0],s+a[1]+.062,n+a[2]+.004],.0165,e.den),lt(t,[r*.235,s-.02,n+.2],[r*a[0],s+a[1]-.062,n+a[2]-.004],.013,e.thep)}return lt(t,[-.33,s+.05,n-.25],[.33,s+.05,n-.25],.03,e.khung,1),lt(t,[-.33,.03,n-.55],[.33,.03,n-.55],.03,e.khung,1),{nhom:t}},ghecheo(i){let t=Wt(),e=ne(),n=i.y,s=dn(-i.a),r=Y(0,1,0).applyQuaternion(s),a=Y(0,0,1).applyQuaternion(s);t.add(De(_n(.34,.075,.98),[0,n-.0375,-.28]));for(let c of[-.62,.02])lt(t,[0,n-.075,c],[0,.05,c],.03,e.khung,1);lt(t,[0,n-.095,-.7],[0,n-.095,.14],.026,e.khung,1),lt(t,[0,.035,-.74],[0,.035,i.toi||1],.032,e.khung,1),lt(t,[-.26,.032,-.74],[.26,.032,-.74],.03,e.khung,1);for(let c of[-.26,.26])t.add(De(Te(.07,.06,.07,.012,e.den),[c,.032,-.74]));let o=Jn(i.bc);for(let c of[-1,1]){let l=Te(.15,.022,.31,.008,e.xam);l.quaternion.copy(s),l.position.set(c*i.x,o.y,o.z).addScaledVector(r,-.0115).addScaledVector(a,.012),t.add(ai(l));for(let d=-4;d<=4;d++){let u=Te(.135,.004,.01,.002,e.den);u.quaternion.copy(s),u.position.copy(l.position).addScaledVector(r,.0125).addScaledVector(a,d*.031),t.add(ai(u))}let h=Te(.15,.055,.018,.006,e.xam);h.quaternion.copy(s),h.position.set(c*i.x,o.y,o.z).addScaledVector(a,-.148).addScaledVector(r,.014),t.add(h),lt(t,Y(c*i.x,o.y,o.z).addScaledVector(r,-.036),Y(0,o.y-.1,o.z+.13),.022,e.khung,1)}return lt(t,[0,.05,o.z+.13],[0,o.y-.07,o.z+.13],.03,e.khung,1),{nhom:t}},chandap(i){let t=Wt(),e=ne();for(let n of[-1,1]){let s=Te(.16,.02,.3,.006,e.xam);s.quaternion.copy(dn(i.a)),s.position.set(n*(i.x||.13),i.p[1],i.p[2]),t.add(s)}return lt(t,[-.24,i.p[1]-.03,i.p[2]+.04],[.24,i.p[1]-.03,i.p[2]+.04],.024,e.khung,1),lt(t,[0,.03,i.p[2]+.06],[0,i.p[1]-.03,i.p[2]+.05],.03,e.khung,1),{nhom:t}}};function Df(i,t,e){let n=Us.copy(e).sub(t).normalize();i(t,rs.copy(e).addScaledVector(n,.055).clone())}var ze,Of,sn,el,Vi=null;var br={truoc:[0,.1],cheo:[.72,.2],ngang:[Math.PI/2,.06],sau:[Math.PI-.42,.18],tren:[.55,1.02],cheosau:[2.3,.2]};function fv(i){if(ze)return;ze=new Bc({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!i}),ze.toneMapping=va,ze.toneMappingExposure=1.02,ze.shadowMap.enabled=!0,ze.shadowMap.type=bs;let t=ze.domElement;t.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;outline:0",t.setAttribute("role","img"),t.addEventListener("webglcontextrestored",()=>Vi&&Vi.lai());let e=new pr(ze);Of=e.fromScene(new Vc,.035).texture,e.dispose(),sn=kh(),el=pv()}function pv(){let e=new Ln(256,256,{type:Vn}),n=e.clone(),s=new ts(-3.2/2,3.2/2,3.2/2,-3.2/2,0,.42);s.rotation.x=Math.PI/2,s.layers.set(1);let r=new $i({side:Tn});r.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace(/gl_FragColor = vec4\( vec3\( 1\.0 - fragCoordZ \), opacity \);/,"gl_FragColor=vec4(vec3(0.),pow(1.-fragCoordZ,1.6));")},r.depthTest=!0,r.depthWrite=!0;let a=new Mt(new ii(2,2),new qn({uniforms:{t:{value:null},d:{value:new U}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec3 d;void main(){vec4 s=vec4(0.);float k=0.;for(int i=-5;i<=5;i++){float w=exp(-float(i*i)/12.);s+=texture2D(t,v+d.xy*float(i))*w;k+=w;}gl_FragColor=s/k;}",depthTest:!1,depthWrite:!1})),o=new Zi,c=new ts(-1,1,1,-1,0,1);o.add(a),a.frustumCulled=!1;let l=new Mt(new ii(3.2,3.2),new gs({map:e.texture,transparent:!0,opacity:.62,depthWrite:!1,toneMapped:!1}));return l.rotation.x=Math.PI/2,l.material.side=Tn,l.renderOrder=-1,l.position.y=.0035,{m:l,ve(h,d,u){let f=h.scale.x<0?-1:1;s.position.set(d*f,0,u),l.scale.x=f,l.position.x=d,l.position.z=u,s.updateMatrixWorld();let x=h.environment,y=h.background,p=h.overrideMaterial,g=ze.shadowMap.autoUpdate,_=ze.toneMapping;ze.toneMapping=0,h.overrideMaterial=r,h.background=null,ze.shadowMap.autoUpdate=!1,l.visible=!1;let S=ze.getClearAlpha();ze.setClearAlpha(0),ze.setRenderTarget(e),ze.clear(),ze.render(h,s),h.overrideMaterial=p;for(let[b,v]of[[1.5,1],[.8,1]])a.material.uniforms.t.value=e.texture,a.material.uniforms.d.value.set(b/256*1.3,0,0),ze.setRenderTarget(n),ze.render(o,c),a.material.uniforms.t.value=n.texture,a.material.uniforms.d.value.set(0,b/256*1.3,0),ze.setRenderTarget(e),ze.render(o,c);ze.setRenderTarget(null),ze.setClearAlpha(S),ze.toneMapping=_,l.visible=!0,ze.shadowMap.autoUpdate=g,h.background=y,h.environment=x}}}var Kh=["S","E","W","H","K","A","B","nam","truc","long"],Qh=["neck01","spine01","spine03","head"],Nf=["spine01","spine02","spine03","root","head","foot.L","foot.R","wrist.L","wrist.R"];function jh(i,t){let e=i.khoa?i.mau||160:44,n=nn.length,s=[];Ds.bat=1,Ds.v={};for(let r=0;r<=e;r++){let a=Yh(i,r/e,t),o=new Float32Array(n*4),c=new Float32Array(n*3);if(qh(a,o,c),r){let h=s[r-1].q;for(let d=0;d<n;d++){let u=d*4;if(h[u]*o[u]+h[u+1]*o[u+1]+h[u+2]*o[u+2]+h[u+3]*o[u+3]<0)for(let f=0;f<4;f++)o[u+f]*=-1}}let l=new Float32Array(n*3);for(let h=0;h<n;h++){let d=en[nn[h]],u=tu(o,h*4,d);l[h*3]=c[h*3]+u.x,l[h*3+1]=c[h*3+1]+u.y,l[h*3+2]=c[h*3+2]+u.z}for(let h of Kh)for(let d of["L","R"])/truc|long/.test(h)||(a[h][d].y+=Ai);for(let h of Qh)a.X[h].y+=Ai;a.at.y+=Ai,a.bh&&(a.bh.y+=Ai),s.push({q:o,x:l,o:a})}return Ds.bat=0,s}var mv=Y();function tu(i,t,e){let n=i[t],s=i[t+1],r=i[t+2],a=i[t+3],o=2*(s*e.z-r*e.y),c=2*(r*e.x-n*e.z),l=2*(n*e.y-s*e.x);return mv.set(e.x+a*o+s*l-r*c,e.y+a*c+r*o-n*l,e.z+a*l+n*c-s*o)}function gv(){let i=nn.length,t=new Float32Array(i*4),e=new Float32Array(i*3),n={X:{},Q:{},at:Y(),goc:{}};for(let s of Kh)n[s]={L:Y(),R:Y()};for(let s of Qh)n.X[s]=Y();for(let s of Nf)n.Q[s]=new ke;return{q:t,t:e,c:n,dat(s,r){let a=s.length-1,o=je(r,0,1)*a,c=Math.min(a-1,Math.floor(o)),l=o-c,h=s[c],d=s[c+1];for(let u=0;u<i;u++){let f=u*4,x=u*3,y=Dn(h.q[f],d.q[f],l),p=Dn(h.q[f+1],d.q[f+1],l),g=Dn(h.q[f+2],d.q[f+2],l),_=Dn(h.q[f+3],d.q[f+3],l),S=1/Math.sqrt(y*y+p*p+g*g+_*_);t[f]=y*S,t[f+1]=p*S,t[f+2]=g*S,t[f+3]=_*S;let b=tu(t,f,en[nn[u]]);e[x]=Dn(h.x[x],d.x[x],l)-b.x,e[x+1]=Dn(h.x[x+1],d.x[x+1],l)-b.y,e[x+2]=Dn(h.x[x+2],d.x[x+2],l)-b.z}for(let u of Kh)for(let f of["L","R"])n[u][f].lerpVectors(h.o[u][f],d.o[u][f],l);for(let u of Qh)n.X[u].lerpVectors(h.o.X[u],d.o.X[u],l);for(let u of Nf)n.Q[u].slerpQuaternions(h.o.Q[u],d.o.Q[u],l);n.at.lerpVectors(h.o.at,d.o.at,l),h.o.bh&&(n.bh??=Y()).lerpVectors(h.o.bh,d.o.bh,l);for(let u in h.o.goc)n.goc[u]=Dn(h.o.goc[u],d.o.goc[u],l);return n.u=r,n}}}var Fs={hong:(i,t)=>t.set(.1,0,0).applyQuaternion(i.Q.root).add(i.at),lung:(i,t)=>t.set(0,-.02,-.115).applyQuaternion(i.Q.spine03).add(i.X.spine03),bung:(i,t)=>t.set(0,-.02,.1).applyQuaternion(i.Q.spine03).add(i.X.spine03),nguc:(i,t)=>t.set(.05,.05,.17).applyQuaternion(i.Q.spine01).add(i.X.spine01),bavai:(i,t)=>t.set(.06,.1,-.06).applyQuaternion(i.Q.spine01).add(i.X.spine01),vai:(i,t)=>t.copy(i.S.L),khuyu:(i,t)=>t.copy(i.E.L),cotay:(i,t)=>t.copy(i.W.L),goi:(i,t)=>t.copy(i.K.L),got:(i,t)=>t.set(0,-.05,-.045).applyQuaternion(i.Q["foot.L"]).add(i.A.L),muichan:(i,t)=>t.copy(i.B.L),co:(i,t)=>t.copy(i.X.neck01),dau:(i,t)=>t.set(0,.1,.05).applyQuaternion(i.Q.head).add(i.X.head),khuyuR:(i,t)=>t.copy(i.E.R),vaiR:(i,t)=>t.copy(i.S.R),goiR:(i,t)=>t.copy(i.K.R),cotayR:(i,t)=>t.copy(i.W.R),gotR:(i,t)=>t.set(0,-.05,-.045).applyQuaternion(i.Q["foot.R"]).add(i.A.R),hongR:(i,t)=>t.set(-.1,0,0).applyQuaternion(i.Q.root).add(i.at),nam:(i,t)=>t.copy(i.nam.L),namR:(i,t)=>t.copy(i.nam.R)},xv={khuyu:i=>[i.E.L,i.S.L,i.W.L],goi:i=>[i.K.L,i.H.L,i.A.L],hong:i=>[i.H.L,i.X.neck01,i.K.L],khuyuR:i=>[i.E.R,i.S.R,i.W.R],goiR:i=>[i.K.R,i.H.R,i.A.R],hongR:i=>[i.H.R,i.X.neck01,i.K.R],vai:i=>[i.S.L,i.H.L,i.E.L],vaiR:i=>[i.S.R,i.H.R,i.E.R]},_v=new he().makeScale(-1,1,1),Uf=new Map,vv=i=>{let t=Uf.get(i);return t||(t=i.clone(),t.transparent=!0,t.opacity=.13,t.depthWrite=!1,"clearcoat"in t&&(t.clearcoat=0),"envMapIntensity"in t&&(t.envMapIntensity=.5),Uf.set(i,t)),t},Ff=i=>i*i*i*(10+i*(6*i-15)),Fa=null;function yv(){if(Fa)return Fa;let i=sn.nhom.children[0].geometry,t=i.attributes.position.array,e=i.attributes.skinIndex.array,n=i.attributes.skinWeight.array;Fa=[];for(let s=.955;s<1.5;s+=.075){let r=-1,a=9;for(let o=0;o<t.length;o+=3){if(t[o+2]>-.02)continue;let c=Math.abs(t[o])*2+Math.abs(t[o+1]-s);c<a&&(a=c,r=o/3)}Fa.push({p:Y(t[r*3],t[r*3+1],t[r*3+2]-.004),i:[0,1,2,3].map(o=>[e[r*4+o],n[r*4+o]])})}return Fa}function Mv(i,t,e={}){fv(e.giu),Kc(),Vi&&Vi.stop();let n=ze.domElement;i.prepend(n),n.setAttribute("aria-label",e.nhan||"M\xF4 ph\u1ECFng 3D \u0111\u1ED9ng t\xE1c");let s=new Zi;s.environment=Of;let r=t.san||e.san;s.environmentIntensity=r?.6:.5;let a=new bn(26,1,.1,60);a.layers.enableAll();let o=new Ss("#fff1df",2.75);o.castShadow=!0,o.shadow.mapSize.set(e.nhe?1024:2048,e.nhe?1024:2048),o.shadow.radius=3.2,o.shadow.bias=-3e-4,o.shadow.normalBias=.014;let c=new Ss("#cfe6ff",1.7),l=new Ss("#ffe9d6",.35);s.add(o,o.target,c,c.target,l,l.target);let h=new Mt(new ta(9,64),new ua({opacity:r?.32:.2,color:"#0c1a2c"}));h.rotation.x=-Math.PI/2,h.receiveShadow=!0,h.position.y=.002,s.add(h),s.add(el.m),!Da()&&window.CO3D&&Jc(),sn.napco(),s.add(sn.nhom),sn.nhom.position.set(0,0,0),r&&s.add(Sv(r));let d=new wn;s.add(d);let u=jh(t),f=u,x=-1,y=gv(),p={X:t,cam:()=>a,tay:G=>{let rt=u[Math.round(je(G,0,1)*(u.length-1))].o;return rt.nam.L.clone().add(rt.nam.R).multiplyScalar(.5)},F:()=>u},g=[];for(let[G,rt]of t.do||[]){if(!tl[G]){console.warn("thieu dung cu",G);continue}let at=tl[G](rt||{},p);d.add(at.nhom),at.k=G,g.push(at)}let _=g.filter(G=>G.ta);d.traverse(G=>G.layers.enable(1)),sn.nhom.traverse(G=>G.layers.disable(1)),sn.nhom.children.forEach(G=>{G.isSkinnedMesh&&(G.material.colorWrite===!1||G.material.userData?.ten==="giay3")&&G.layers.enable(1)});let S=()=>sn.to(t.co||{},t.kieu);S(),sn.che(e.da!==!1);let b=G=>{let rt=y.dat(u,G);for(let Et of g)Et.cap&&Et.cap(rt,_,G);d.updateMatrixWorld(!0);let at=[];return d.traverse(Et=>{let $t=Et.userData.ti;$t&&at.push({b:$t.b,r:$t.r,tr:$t.tr||0,mat:Et.matrixWorld.elements.slice(),inv:Et.matrixWorld.clone().invert().elements.slice()})}),{q:y.q.slice(),t:y.t.slice(),dem:at}},v=()=>{let G=u.length-1,rt=0;for(let at=0;at<nn.length;at++){if(/finger|toe/.test(nn[at]))continue;let Et=at*4;for(let $t=1;$t<=G;$t++){let ue=u[$t-1].q,te=u[$t].q,Ae=Math.abs(ue[Et]*te[Et]+ue[Et+1]*te[Et+1]+ue[Et+2]*te[Et+2]+ue[Et+3]*te[Et+3]);rt=Math.max(rt,2*Math.acos(Math.min(1,Ae))*G)}}return Math.round(je(rt/(8.5*ve),8,t.khoa?52:22))+1},M=null,m=null,w=-1,R=G=>{M&&M.tex.dispose(),M=G,sn.luoi(G)},E=()=>{if(e.xuong){R(null);return}if(e.tinh){w=-1;return}let G=v(),rt=[];for(let $t=0;$t<G;$t++)rt.push(b($t/(G-1)));let at=Gc([Ot||!Ut?rt[0]:b(Ut)]),Et;do Et=at.next();while(!Et.done);R(Et.value),m=Gc(rt)},I=G=>{let rt=performance.now();for(;m;){let at=m.next();if(at.done)return m=null,R(at.value),!0;if(performance.now()-rt>G)return!1}},O=[],D=/^(dan|smith|cot|giado|tuong|can|dapdui|hack|vai|demduoigoi|ghenang|ghecheo|xa|thanh|thanhlung|thanhhong|miniong|demtrengoi|canchan|tuatay|taycam|demkhuyu)$/;(()=>{let G=new Map,rt=(at,Et,$t)=>{let ue=G.get(at);ue||G.set(at,ue={ms:[],ng:$t}),ue.ms.push(Et);let te=Et.geometry;te.boundingBox||te.computeBoundingBox()};for(let at of g)at.nhom.traverse(Et=>{if(!Et.isMesh)return;let $t=Et.parent.children.some(te=>te.userData.ti)&&Et.parent!==at.nhom;if(Et.userData.ti||$t)return rt(Et.userData.ti&&Et.parent===at.nhom?Et:Et.parent,Et,.17);if(Et.userData.ro)return rt(Et.parent.uuid+"ro",Et,.17);if(Et.userData.rr)return rt(Et.parent,Et,0);if(!D.test(at.k))return;if(at.k==="dan")return rt(at,Et,0);Et.geometry.boundingBox||Et.geometry.computeBoundingBox();let ue=Et.geometry.boundingBox;/^(thanh|thanhlung|thanhhong|miniong)$/.test(at.k)&&ue.max.x-ue.min.x<.09&&ue.max.z-ue.min.z<.09||rt(Et,Et,0)});O.push(...G.values())})();let B=[],$=()=>{B.length=0;let G=u.length-1;for(let rt of t.khoa?[0,.2,.4,.6,.8]:[0,.5,1]){let at=u[Math.round(rt*G)].o;for(let Et of["L","R"]){for(let $t of["S","E","W","H","K","A"])B.push(at[$t][Et]);B.push(at.S[Et].clone().lerp(at.H[Et],.5),at.H[Et].clone().lerp(at.K[Et],.5),at.K[Et].clone().lerp(at.A[Et],.5))}B.push(at.X.head.clone().add(Y(0,.1,0)),at.X.neck01,at.at)}};$();let k=new he,J=Y(),V=Y(),q="",dt=()=>{let G=[a.position.x,a.position.y,a.position.z].map(Et=>Et.toFixed(2)).join()+Ft+x;if(G===q)return;q=G;let rt=Ft?-1:1,at=Y(a.position.x*rt,a.position.y,a.position.z);for(let Et of O){let $t=new Uint8Array(B.length),ue=0,te=Math.max(2,Et.ng*B.length);for(let Ne of Et.ms){if(ue>=te)break;k.copy(Ne.matrixWorld),Ft&&k.premultiply(_v),k.invert(),J.copy(at).applyMatrix4(k);let T=Ne.geometry.boundingBox,N=.02;for(let Z=0;Z<B.length;Z++){if($t[Z])continue;V.copy(B[Z]).applyMatrix4(k);let H=0,X=.97,vt=!0;for(let It of["x","y","z"]){let wt=V[It]-J[It],Dt=Math.abs(Ne.scale[It])||1,Kt=T.min[It]-N/Dt,ee=T.max[It]+N/Dt;if(Math.abs(wt)<1e-9){if(J[It]<Kt||J[It]>ee){vt=!1;break}continue}let ge=(Kt-J[It])/wt,Xt=(ee-J[It])/wt;if(ge>Xt){let Me=ge;ge=Xt,Xt=Me}if(ge>H&&(H=ge),Xt<X&&(X=Xt),H>X){vt=!1;break}}if(vt&&($t[Z]=1,++ue>=te))break}}let Ae=ue>=te;for(let Ne of Et.ms)Ae!==!!Ne.userData.mo&&(Ne.userData.mo=Ae,Ne.userData.goc??=Ne.material,Ne.material=Ae?vv(Ne.userData.goc):Ne.userData.goc,Ne.renderOrder=Ae?5:0)}},ft=new wn;s.add(ft);function K(){ft.clear();let G=t.vet||"tay";if(G==="khong"||e.sach)return;let rt=u.filter((te,Ae)=>Ae%2===0).map(te=>{let Ae=te.o;return(G==="tay"?Ae.nam.L:G==="tayR"?Ae.nam.R:G==="chan"?Ae.A.L:G==="hong"?Ae.at:G==="nguc"?Ae.X.spine01:Ae.X.head).clone()}),at=0;for(let te=1;te<rt.length;te++)at+=rt[te].distanceTo(rt[te-1]);if(at<.06)return;let Et=new gs({color:"#00b9cf",transparent:!0,opacity:.75,toneMapped:!1}),$t=new xi(rt),ue=new Mt(new Ni($t,60,.0038,8),Et);if(ft.add(ue),!t.khoa){let te=new Mt(new ea(.013,.036,16),Et),Ae=$t.getTangent(1);te.position.copy(rt[rt.length-1]),te.quaternion.setFromUnitVectors(Y(0,1,0),Ae),ft.add(te)}}K(),ft.visible=e.gocdo===!0;let z=Y(9,9,9),tt=Y(-9,-9,-9);for(let G of u.filter((rt,at)=>at%4===0))for(let rt of["S","E","W","K","A","B","nam"])for(let at of["L","R"])z.min(G.o[rt][at]),tt.max(G.o[rt][at]);for(let G of u.filter((rt,at)=>at%4===0)){let rt=Y(0,.17,.03).applyQuaternion(G.o.Q.head).add(G.o.X.head),at=Y(.1,.1,.1);z.min(G.o.X.head),z.min(rt.clone().sub(at)),tt.max(rt.add(at.multiplyScalar(.6))),tt.max(G.o.at)}(t.do||[]).some(G=>/^(thanh|smith)/.test(G[0]))&&(z.x=Math.min(z.x,-.62),tt.x=Math.max(tt.x,.62)),z.y=Math.min(z.y,0),t.om&&(z.min(Y(...t.om[0])),tt.max(Y(...t.om[1]))),t.hop&&(z.set(...t.hop[0]),tt.set(...t.hop[1]));let ct=z.clone().lerp(tt,.5),Ct=z.distanceTo(tt)/2+.05;o.target.position.copy(ct),Object.assign(o.shadow.camera,{left:-Ct-.35,right:Ct+.35,top:Ct+.35,bottom:-Ct-.35,near:.3,far:9}),c.target.position.copy(ct),l.target.position.copy(ct);let j=G=>{let rt=Ft?-1:1,at=(Et,$t,ue,te)=>Et.position.set(ct.x*rt+Math.sin(G+$t)*ue,ct.y+te,ct.z+Math.cos(G+$t)*ue);at(o,.58,2.75,3.3),at(c,Math.PI-.66,3.4,2.4),at(l,-.75,3.2,1),o.target.position.x=c.target.position.x=l.target.position.x=ct.x*rt},Lt=Array.isArray(t.goc)?t.goc:br[t.goc||"cheo"],qt=ct.clone(),Vt=ct.clone(),zt=Lt[0],Gt=Lt[1],et=zt,xt=Gt,pt=e.phong||1,At=pt,_t=0,Ut=e.t??0,Ot=e.chay!==!1,ce=1,fe=0,xe=0,P=0,le=!1,kt=!0,me=!0,gt=0,ye=0,Ft=!1,Yt=null,C=0,A=!1,W=null,ut=[],st,St=null,yt=null,nt=null,it=e.gocdo===!0;e.sach||(W=document.createElement("div"),W.className="lp3",W.innerHTML='<svg aria-hidden="true"><path class="lg"/><path class="gc"/></svg>',i.append(W),st=W.firstChild,nt=st.children[0],St=st.children[1],(t.y||[]).forEach(([G],rt)=>{let at=document.createElement("button");at.className="gh",at.textContent=rt+1,at.dataset.ghim=rt,at.setAttribute("aria-label","Ch\xFA \xFD s\u1ED1 "+(rt+1)),W.append(at),ut.push([G,at])}),t.do_goc&&(yt=document.createElement("b"),yt.className="gsoc",W.append(yt)));let Rt=!Object.keys(t.co||{}).some(G=>/[<>]$/.test(G)),Ht=G=>Rt&&Fs[G+"R"]?G+"R":null,L=G=>{let rt=Ht(G);if(!rt)return G;let at=y.c;Fs[G](at,J),Fs[rt](at,V),Ft&&(J.x*=-1,V.x*=-1);let Et=V.distanceTo(a.position)-J.distanceTo(a.position);return L[G]=L[G]?Et>-.03:Et>.03,L[G]===void 0&&(L[G]=!0),L[G]?G:rt},Q=Y(),ot=Y(),ht=(G,rt,at)=>(Q.copy(G),Ft&&(Q.x=-Q.x),Q.project(a),[(Q.x*.5+.5)*rt,(-Q.y*.5+.5)*at]),Tt=new ke,Pt=G=>{let rt=G[0];for(let Et of G)Et[1]>rt[1]&&(rt=Et);let at=rt[0]*4;return{x:y.q[at],y:y.q[at+1],z:y.q[at+2],w:y.q[at+3],_x:y.q[at],_y:y.q[at+1],_z:y.q[at+2],_w:y.q[at+3]}},jt=[],mt=0;function pe(G,rt,at){if(!W)return;jt.length=0;for(let $t of ut){let ue=L($t[0]),te=$t[1];Fs[ue](G,ot);let[Ae,Ne]=ht(ot,rt,at);jt.push([Ae,Ne]);let T=1;if(/^(lung|bavai|nguc|bung)$/.test(ue)){let N=/nguc|bung/.test(ue)?1:-1;Q.set(0,0,N).applyQuaternion(G.Q[ue==="lung"||ue==="bung"?"spine03":"spine01"]),Ft&&(Q.x*=-1),J.copy(ot),Ft&&(J.x*=-1),T=Q.dot(V.copy(a.position).sub(J).normalize())>-.12?1:0}te.style.opacity=T,te.style.pointerEvents=T?"":"none",te.style.transform=`translate(${Ae.toFixed(1)}px,${Ne.toFixed(1)}px)`}if(yt){if(it){let[$t,ue,te]=xv[L(t.do_goc)](G),Ae=ot.copy(ue).sub($t).normalize().clone(),Ne=Q.copy(te).sub($t).normalize().clone(),T=Math.acos(je(Ae.dot(Ne),-1,1)),N=.095,Z="";for(let It=0;It<=14;It++){let wt=It/14,Dt=Math.sin(T)||.001,Kt=Ae.clone().multiplyScalar(Math.sin((1-wt)*T)/Dt).addScaledVector(Ne,Math.sin(wt*T)/Dt).multiplyScalar(N).add($t),ee=ht(Kt,rt,at);Z+=(It?"L":"M")+ee[0].toFixed(1)+" "+ee[1].toFixed(1)}St.setAttribute("d",Z);let H=Ae.clone().add(Ne);H.length()<.2&&H.crossVectors(Ae,Y(1,0,0)),H.normalize().multiplyScalar(N*1.75).add($t);let X=ht(H,rt,at),vt=0;for(let It=0;It<4;It++)jt.some(wt=>Math.abs(wt[0]-X[0])<36&&Math.abs(wt[1]-X[1]-vt)<28)&&(vt-=16);mt+=(vt-mt)*(e.tinh||!Ot?1:.16),yt.textContent=Math.round(T/ve)+"\xB0",yt.style.transform=`translate(${je(X[0],26,rt-90).toFixed(1)}px,${je(X[1]+mt,18,at-18).toFixed(1)}px)`}yt.hidden=!it,it||St.setAttribute("d","")}let Et=x>=0&&t.loi[x].v==="lung";if(!(it&&t.lung||Et))nt.setAttribute("d","");else{let $t=yv(),ue="",te=!1;$t.forEach((Ae,Ne)=>{Q.set(0,0,-1).applyQuaternion(Tt.copy(Pt(Ae.i))),Ft&&(Q.x*=-1);let T=Q.clone();ot.set(0,0,0);let N=0;for(let[X,vt]of Ae.i){if(!vt)continue;let It=tu(y.q,X*4,Ae.p);ot.x+=(It.x+y.t[X*3])*vt,ot.y+=(It.y+y.t[X*3+1])*vt,ot.z+=(It.z+y.t[X*3+2])*vt,N+=vt}if(ot.multiplyScalar(1/N),J.copy(ot),Ft&&(J.x*=-1),!(T.dot(V.copy(a.position).sub(J).normalize())>-.1)){te=!1;return}let H=ht(ot,rt,at);ue+=(te?"L":"M")+H[0].toFixed(1)+" "+H[1].toFixed(1),te=!0}),nt.setAttribute("d",ue)}}let Jt=[];for(let G=0;G<8;G++)Jt.push(Y(G&1?tt.x:z.x,G&2?tt.y:z.y,G&4?tt.z:z.z).sub(ct));let Nt=(G,rt)=>{let at=Ft?-1:1,Et=Math.sin(zt),$t=Math.cos(zt),ue=Math.sin(Gt),te=Math.cos(Gt),Ae=0;for(let Ne of Jt){let T=Ne.x*at,N=T*$t-Ne.z*Et,Z=T*Et+Ne.z*$t,H=Z*te+Ne.y*ue,X=Ne.y*te-Z*ue;Ae=Math.max(Ae,Math.abs(N)*.93/(G*rt*.95)+H,Math.abs(X)*.97/(G*.93)+H)}return Math.max(Ae,Ct*1.6)},ie=()=>{let G=i.clientWidth,rt=i.clientHeight;if(!G||!rt)return;let at=G*rt,Et=Math.min(devicePixelRatio||1,e.dpr||3,Math.sqrt((e.toida||21e5)/at))*(1-gt*.18);(Math.abs(n.width-Math.round(G*Et))>1||Math.abs(n.height-Math.round(rt*Et))>1)&&(ze.setPixelRatio(Et),ze.setSize(G,rt,!1)),a.aspect=G/rt;let $t=e.lech&&rt<G*1.35?e.lech:0;$t?a.setViewOffset(G,rt,$t,0,G,rt):a.clearViewOffset();let ue=a.fov*ve/2,te=Nt(Math.tan(ue),(G-$t*1.6)/rt)/(e.gan||1)/pt,Ae=Ft?-Vt.x:Vt.x;if(a.position.set(Ae+Math.sin(zt)*Math.cos(Gt)*te,Math.max(.06,Vt.y+Math.sin(Gt)*te),Vt.z+Math.cos(zt)*Math.cos(Gt)*te),a.lookAt(Ae,Vt.y+(e.nang||0),Vt.z),a.updateProjectionMatrix(),a.updateMatrixWorld(),j(zt),e.tinh&&!e.xuong&&w!==Ut){w=Ut;let N=Gc([b(Ut)]),Z;do Z=N.next();while(!Z.done);R(Z.value)}let Ne=y.dat(u,Ut);sn.dat(y.q,y.t),M&&sn.khung(M.K>1?Ut:0,M.K);let T=t.khoa?.8:Dn(.25,1,Ut);sn.u.uSiet.value=t.kieu==="gian"?0:T*(Ot&&Gn===2?.82:1),sn.u.uTho.value=.0045*((t.khoa?.5:1-Ut)-.35)+.0012*Math.sin(Os*1.3);for(let N of g)N.cap&&N.cap(Ne,_,Ut);d.updateMatrixWorld(!0),dt(),el.ve(s,ct.x,ct.z),ze.render(s,a),pe(Ne,G,rt)},Re=t.nhip||[1.3,.4,2.6,.5],In=t.khoa?(t.dai||3)+(t.nghi??.7):Re[0]+Re[1]+Re[2]+Re[3],Gn=0,Os=0,Oa=G=>{if(le)return;fe=requestAnimationFrame(Oa);let rt=Math.min(.05,(G-xe)/1e3||0);if(xe=G,!n.isConnected){on.stop();return}if(document.hidden||!me)return;if(Os+=rt,m){if(Ot&&Ut!==0&&(Ut=0,P=0),!I(12)){(kt||Yt)&&(kt=!1,ie());return}kt=!0,Ot&&(P=0),on.san&&on.san()}if(rt>.028?ye++:ye>0&&(ye-=.25),ye>40&&gt<2&&(gt++,ye=0),e.dao&&!A&&(C+=rt,et=(Ft?-Lt[0]:Lt[0])+e.dao*Math.sin(C*.42),kt=!0),Ot){if(P=(P+rt*ce)%In,e.giutu&&t.kieu==="gian"&&(P=Math.min(P,Re[0]+Re[1]*.5)),t.khoa){Ut=je(P/(t.dai||3),0,1);let Et=t.moc||[],$t=0;for(;$t<Et.length-1&&Ut>=Et[$t+1][0];)$t++;($t!==Gn||!on.d)&&(Gn=$t,on.d=1),on.pha&&on.pha($t,Ut,Et[$t]?.[1]),t.cat&&(n.style.opacity=je(Math.min((In-P)/.16,P/.16),0,1))}else Gn=P<Re[0]?0:P<Re[0]+Re[1]?1:P<In-Re[3]?2:3,Ut=Gn===0?Ff(P/Re[0]):Gn===1?1:Gn===2?1-Ff((P-Re[0]-Re[1])/Re[2]):0,on.pha&&on.pha(Gn,Ut);kt=!0}Math.abs(_t)>4e-4&&(et+=_t,zt+=_t,_t*=Math.pow(.0025,rt),kt=!0),Yt&&Fs[Yt](y.c,qt);let at=1-Math.pow(6e-4,rt);(Math.abs(et-zt)+Math.abs(xt-Gt)+Math.abs(At-pt)>8e-4||Vt.distanceTo(qt)>8e-4)&&(zt+=(et-zt)*at,Gt+=(xt-Gt)*at,pt+=(At-pt)*at,Vt.lerp(qt,at),kt=!0),kt&&(kt=!1,ie())},wr=new AbortController,as=(G,rt,at={})=>n.addEventListener(G,rt,{signal:wr.signal,...at}),fn=new Map,Bs=0,Ar=1;n.style.touchAction=e.tudo?"none":"pan-y",as("pointerdown",G=>{if(fn.set(G.pointerId,[G.clientX,G.clientY]),n.setPointerCapture(G.pointerId),_t=0,fn.size===2){let[rt,at]=[...fn.values()];Bs=Math.hypot(rt[0]-at[0],rt[1]-at[1]),Ar=At}}),as("pointermove",G=>{let rt=fn.get(G.pointerId);if(!rt)return;fn.size<2&&Yt&&Math.abs(G.clientX-rt[0])>3&&(Yt=null);let at=G.clientX-rt[0],Et=G.clientY-rt[1];if(fn.set(G.pointerId,[G.clientX,G.clientY]),fn.size===2){let[$t,ue]=[...fn.values()],te=Math.hypot($t[0]-ue[0],$t[1]-ue[1]);At=je(Ar*te/Bs,.7,4);return}A=!0,_t=-at*.0085,et+=_t,zt+=_t,(G.pointerType==="mouse"||e.tudo)&&(xt=Gt=je(Gt+Et*.007,-.12,1.45)),kt=!0,on.xoay&&on.xoay()});for(let G of["pointerup","pointercancel"])as(G,rt=>{fn.delete(rt.pointerId)});as("wheel",G=>{e.tudo&&(G.preventDefault(),At=je(At*Math.exp(-G.deltaY*.0012),.7,4))},{passive:!1});let Tr=new ResizeObserver(()=>{kt=!0});Tr.observe(i);let os=new IntersectionObserver(G=>{me=G[0].isIntersecting});os.observe(i);let on={lai(){w=-1,E(),q="",kt=!0},goc(G){Yt=null;let rt=Ft?[-br[G][0],br[G][1]]:br[G];et=rt[0]+Math.round((zt-rt[0])/(2*Math.PI))*2*Math.PI,xt=rt[1],qt.copy(ct),At=e.phong||1,_t=0,e.tinh&&(zt=et,Gt=xt,pt=At,Vt.copy(qt),ie())},chay(G){Ot=G},toc(G){ce=G},keo(G){for(Ot=!1;m&&!I(1e6););if(Ut=G,n.style.opacity=1,Gn=0,kt=!0,t.khoa){let rt=t.moc||[],at=0;for(;at<rt.length-1&&Ut>=rt[at+1][0];)at++;on.pha&&on.pha(at,Ut,rt[at]?.[1])}e.tinh&&ie()},phong(G){At=G,kt=!0,e.tinh&&(pt=G,ie())},ve:ie,dang:()=>Ot,song:()=>!le,vi:()=>Ut,chida(G){sn.che(G),kt=!0,e.tinh&&ie()},gocdo(G){it=G,ft.visible=G,kt=!0,e.tinh&&ie()},toighim(G,rt=2.1){let at=L(typeof G=="string"?G:t.y[G][0]);Yt=at,Fs[at](y.c,qt),At=rt;{let Et=Ft?-1:1,$t=/^(nguc|bung)$/.test(at)?1:/^(lung|bavai)$/.test(at)?-1:0;if($t){Q.set(0,0,$t).applyQuaternion(y.c.Q[/lung|bung/.test(at)?"spine03":"spine01"]);let ue=Math.atan2(Q.x*Et,Q.z);if(Math.hypot(Q.x,Q.z)>.45&&Math.cos(zt-ue)<.05){let te=zt-ue;te=Math.atan2(Math.sin(te),Math.cos(te)),et=zt+(te>0?-1:1)*(Math.abs(te)-1.15)}}}kt=!0,e.tinh&&(Vt.copy(qt),pt=At,ie())},vetam(){Yt=null,qt.copy(ct),At=e.phong||1,kt=!0},lat(G){P=0,C=0,A=!1,Ft=!!G,s.scale.x=G?-1:1,zt=et=G?-Lt[0]:Lt[0],kt=!0,e.tinh&&ie()},tudo(G){e.tudo=G,n.style.touchAction=G?"none":"pan-y",G||(xt=Lt[1],At=Yt?At:e.phong||1),kt=!0},loi(G){if(x=G,u=G<0?f:jh(t,t.loi[G]),$(),E(),G>=0){let at={...t.co||{}};sn.to(at,t.kieu)}else S();K(),ft.visible=it;let rt=Ft?-1:1;G>=0&&t.loi[G].v==="lung"&&Math.abs(Math.sin(zt))<.86?(A=!0,et=(Math.sin(zt)*rt>=0?1:-1)*rt*(Math.cos(zt)<0?1.85:1.32)):G<0&&!Yt&&(et=Lt[0]*rt,xt=Lt[1]),kt=!0,e.tinh&&ie()},do:y,F:()=>u,cam:a,canh:()=>s,da_:()=>sn,nd:()=>M,tho:Lh,khoida:b,cap:G=>{let rt=y.dat(u,G);for(let at of g)at.cap&&at.cap(rt,_,G);return d.updateMatrixWorld(!0),rt},dungcu:()=>g,mt:()=>sn.sk.boneMatrices,thanh:()=>{let G=g.find(rt=>/^(thanh|ez|thanhlung|thanhhong)$/.test(rt.k));return G&&G.nhom.children[0].position},capco(){sn.napco(),S(),kt=!0},stop(){if(!le){le=!0,cancelAnimationFrame(fe),wr.abort(),Tr.disconnect(),os.disconnect(),W&&W.remove();for(let G of O)for(let rt of G.ms)rt.userData.goc&&(rt.material=rt.userData.goc);s.remove(sn.nhom,el.m),m=null,M&&M.tex.dispose(),M=null,sn.luoi(null),h.geometry.dispose(),h.material.dispose(),o.shadow.map&&o.shadow.map.dispose(),o.dispose&&o.dispose(),n.style.opacity=1,n.parentNode===i&&n.remove(),Vi===on&&(Vi=null)}}};return Vi=on,E(),ie(),e.tinh||(fe=requestAnimationFrame(Oa)),on}var $h;function Sv(i){if($h)return $h;let t=$h=new wn,e=(f,x,y=9e3)=>{let p=document.createElement("canvas");p.width=p.height=512;let g=p.getContext("2d");g.fillStyle=f,g.fillRect(0,0,512,512);for(let S=0;S<y;S++){let b=Math.random();g.fillStyle=b>.5?`rgba(255,255,255,${x*Math.random()})`:`rgba(0,0,0,${x*1.3*Math.random()})`,g.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*1.6,1+Math.random()*1.6)}for(let S=0;S<14;S++){let b=60+Math.random()*120,v=Math.random()*512,M=Math.random()*512,m=g.createRadialGradient(v,M,0,v,M,b);m.addColorStop(0,`rgba(255,255,255,${.035*Math.random()})`),m.addColorStop(1,"rgba(255,255,255,0)"),g.fillStyle=m,g.fillRect(0,0,512,512)}let _=new Li(p);return _.colorSpace=an,_.wrapS=_.wrapT=Yi,_.anisotropy=8,_},n=(f,x,y,p,g=0,_=0,S=.95,b)=>{let v=new Mt(new ii(f,x),new we({color:b?"#fff":y,map:b||null,roughness:S,envMapIntensity:.6}));return v.rotation.x=-Math.PI/2,v.position.set(g,p,_),v.receiveShadow=!0,t.add(v),v},s=e("#2b6b50",.1),r=e("#1f5fae",.1);s.repeat.set(20,20),r.repeat.set(7,15),n(40,42,"",-.012,0,11,.95,s),n(10.97,23.77,"",-.008,0,11.885,.95,r);let a=(f,x,y,p)=>n(f,x,"#f6f8fa",-.004,y,p,.8);for(let f of[0,23.77])a(11.02,.1,0,f+(f?-.05:.05));for(let f of[-5.485,5.485,-4.115,4.115])a(.05,23.77,f,11.885);for(let f of[5.485,18.285])a(8.23,.05,0,f);a(.05,12.8,0,11.885);for(let f of[.15,23.62])a(.05,.2,0,f);{let f=document.createElement("canvas");f.width=512,f.height=256;let x=f.getContext("2d"),y=x.createLinearGradient(0,0,0,256);y.addColorStop(0,"#1c4c45"),y.addColorStop(.75,"#17423c"),y.addColorStop(1,"#0f2f2b"),x.fillStyle=y,x.fillRect(0,0,512,256);for(let _=0;_<512;_+=3)x.fillStyle=`rgba(255,255,255,${.012+.012*Math.sin(_*.05)})`,x.fillRect(_,0,1,256);x.fillStyle="rgba(8,24,22,.75)";for(let _ of[0,256])x.fillRect(_,0,5,256);x.fillStyle="rgba(255,255,255,.10)",x.fillRect(0,0,512,4);let p=new Li(f);p.colorSpace=an,p.wrapS=Yi,p.anisotropy=8;let g=(_,S,b,v)=>{let M=p.clone();M.repeat.set(_/6,1),M.needsUpdate=!0;let m=new Mt(new ii(_,3.2),new we({map:M,roughness:1,envMapIntensity:.5}));m.position.set(S,1.6,b),m.rotation.y=v,m.receiveShadow=!0,t.add(m)};g(36,0,-7.4,0),g(36,0,31.2,Math.PI),g(39,-12.5,11.9,Math.PI/2),g(39,12.5,11.9,-Math.PI/2)}let o=document.createElement("canvas");o.width=o.height=64;let c=o.getContext("2d");c.strokeStyle="rgba(10,18,30,.92)",c.lineWidth=5,c.strokeRect(0,0,64,64);let l=new Li(o);l.wrapS=l.wrapT=Yi,l.repeat.set(12.8/.045,.96/.045),l.anisotropy=8;let h=new Mt(new ii(12.8,.96),new we({map:l,transparent:!0,side:Tn,roughness:.9,depthWrite:!1}));h.position.set(0,.48,11.885),t.add(h);let d=new Mt(new Bn(12.8,.065,.02),new we({color:"#fff",roughness:.8}));d.position.set(0,.95,11.885),t.add(d);let u=new Mt(new Bn(.05,.93,.02),d.material);u.position.set(0,.46,11.885),t.add(u);for(let f of[-6.4,6.4]){let x=new Mt(new _e(.04,.04,1.07,16),new we({color:"#1c2b22",roughness:.5}));x.position.set(f,.53,11.885),t.add(x)}return t}window.GA3D={mount:Mv,gocten:br,goc:Object.keys(br),phien:3,docco(){window.CO3D&&!Da()&&Jc(),Vi&&Vi.capco()},cho:()=>Promise.all([Zc(),Bh()]),choco:()=>zh(),coten(i){let t=window.NGUOI.co.indexOf(i.replace(/[<>]$/,""));return t<0?i:window.NGUOI.coten[t]},cosau:i=>(window.NGUOI.sau||[]).includes(i.replace(/[<>]$/,"")),DC:tl,thu:{khung:Yh,giai:Ps,xuat:qh,nuong:jh,N:Vh,V:Y,DIEM:Fs,mocs:$c,vq_:Xh,Quaternion:ke,do_nghi:Kc}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

(()=>{var Jf=Object.defineProperty;var $f=(n,t)=>{for(var e in t)Jf(n,e,{get:t[e],enumerable:!0})};var zu=0,kc=1,ku=2;var Vc=0,vs=1,Vu=2,cr=3,yi=0,Ke=1,Cn=2,Ms=0,hr=1,Gc=2,Hc=3,Wc=4,Gu=5;var Ss=100,Hu=101,Wu=102,Xu=103,qu=104,Yu=200,Zu=201,Ju=202,$u=203,Xc=204,qc=205,Ku=206,Qu=207,ju=208,td=209,ed=210,nd=211,id=212,sd=213,rd=214,_o=0,yo=1,vo=2,Qs=3,Mo=4,So=5,bo=6,wo=7,$o=0,ad=1,od=2,vi=0,Yc=1,Zc=2,Jc=3,$c=4,Kc=5,Qc=6,xa=7,Rc="attached",ld="detached",jc=300,Oi=301,es=302,_a=303,ya=304,Ji=1e3,li=1001,Ao=1002,Fe=1003,Ko=1004;var th=1005;var hn=1006,cd=1007;var Bi=1008;var In=1009,eh=1010,nh=1011,ns=1012,Qo=1013,ni=1014,Mn=1015,kn=1016,jo=1017,tl=1018,bs=1020,ih=35902,sh=35899,rh=1021,ah=1022,Pn=1023,ci=1026,Mi=1027,el=1028,nl=1029,is=1030,il=1031;var ur=1033,va=33776,Ma=33777,Sa=33778,ba=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37488,dl=37489,wa=37490,fl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,yl=37813,vl=37814,Ml=37815,Sl=37816,bl=37817,wl=37818,Al=37819,Tl=37820,El=37821,Rl=36492,Cl=36494,Il=36495,Pl=36283,Ll=36284,Aa=36285,Nl=36286;var Fr=2300,To=2301,go=2302,Cc=2303,Ic=2400,Pc=2401,Lc=2402;var hd=3200,oh=3201;var Ta=0,ud=1,zi="",cn="srgb",Or="srgb-linear",Br="linear",De="srgb";var xo=7680;var dd=519,fd=512,pd=513,md=514,lh=515,gd=516,xd=517,ch=518,hh=519,_d=35044;var uh="300 es",Hn=2e3,js=2001;function Kf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Qf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qf.Float16Array=Float16Array);function jf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yd(){let n=zr("canvas");return n.style.display="block",n}var tu={},tr=null;function dh(...n){let t="THREE."+n.shift();tr?tr("log",t,...n):console.log(t,...n)}function vd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ae(...n){n=vd(n);let t="THREE."+n.shift();if(tr)tr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function le(...n){n=vd(n);let t="THREE."+n.shift();if(tr)tr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Wn(...n){let t=n.join(" ");t in tu||(tu[t]=!0,ae(...n))}function Md(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Sd={[_o]:_o,[vo]:bo,[Mo]:Mo,[Qs]:So,[yo]:yo,[bo]:vo,[wo]:wo,[So]:Qs},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jl=Math.PI/180,Eo=180/Math.PI;function ws(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function tp(n,t){return(n%t+t)%t}function tc(n,t,e){return(1-e)*n+e*t}function Dl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function fh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ep(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function np(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],x=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==x){let m=l*u+c*f+h*x+d*y;m<0&&(u=-u,f=-f,x=-x,y=-y,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),v=Math.sin(_);p=Math.sin(p*_)/v,o=Math.sin(o*_)/v,l=l*p+u*o,c=c*p+f*o,h=h*p+x*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+x*o,d=d*p+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*d+l*f-c*u,t[e+1]=l*x+h*u+c*d-o*f,t[e+2]=c*x+h*f+o*u-l*d,t[e+3]=h*x-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new O,eu=new Le,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],x=i[8],y=s[0],m=s[3],p=s[6],_=s[1],v=s[4],S=s[7],M=s[2],b=s[5],g=s[8];return r[0]=a*y+o*_+l*M,r[3]=a*m+o*v+l*b,r[6]=a*p+o*S+l*g,r[1]=c*y+h*_+d*M,r[4]=c*m+h*v+d*b,r[7]=c*p+h*S+d*g,r[2]=u*y+f*_+x*M,r[5]=u*m+f*v+x*b,r[8]=u*p+f*S+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,x=e*d+i*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(t,e)),this}rotate(t){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nc=new de,nu=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){let n={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Or]:{primaries:t,whitePoint:i,transfer:Br,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:De,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}var we=ip();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Os,Ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Os===void 0&&(Os=zr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Os}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sp=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ic(s[a].image)):r.push(ic(s[a]))}else r=ic(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ic(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ro.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var rp=0,sc=new O,pn=class n extends hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=li,s=li,r=hn,a=Bi,o=Pn,l=In,c=n.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ws(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ji:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ji:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=jc;pn.DEFAULT_ANISOTROPY=1;var Ee=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,S=(f+1)/2,M=(p+1)/2,b=(h+u)/4,g=(d+y)/4,w=(x+m)/4;return v>S&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=b/i,r=g/i):S>M?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=b/s,r=w/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=g/r,s=w/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-x)*(m-x)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(d-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Co{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},kr=class extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,x,y,m)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,x,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=x,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,x=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+x*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,x=c*h,y=c*d;e[0]=u+y*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,x=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,x=o*h,y=o*d;e[0]=l*h,e[4]=x*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,x=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=x*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+x,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,x=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-x,e[2]=x*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ap,t,op)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Xi.crossVectors(i,Dn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Xi.crossVectors(i,Dn)),Xi.normalize(),ka.crossVectors(Dn,Xi),s[0]=Xi.x,s[4]=ka.x,s[8]=Dn.x,s[1]=Xi.y,s[5]=ka.y,s[9]=Dn.y,s[2]=Xi.z,s[6]=ka.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],x=i[2],y=i[6],m=i[10],p=i[14],_=i[3],v=i[7],S=i[11],M=i[15],b=s[0],g=s[4],w=s[8],C=s[12],E=s[1],L=s[5],F=s[9],U=s[13],z=s[2],W=s[6],j=s[10],V=s[14],nt=s[3],H=s[7],q=s[11],ot=s[15];return r[0]=a*b+o*E+l*z+c*nt,r[4]=a*g+o*L+l*W+c*H,r[8]=a*w+o*F+l*j+c*q,r[12]=a*C+o*U+l*V+c*ot,r[1]=h*b+d*E+u*z+f*nt,r[5]=h*g+d*L+u*W+f*H,r[9]=h*w+d*F+u*j+f*q,r[13]=h*C+d*U+u*V+f*ot,r[2]=x*b+y*E+m*z+p*nt,r[6]=x*g+y*L+m*W+p*H,r[10]=x*w+y*F+m*j+p*q,r[14]=x*C+y*U+m*V+p*ot,r[3]=_*b+v*E+S*z+M*nt,r[7]=_*g+v*L+S*W+M*H,r[11]=_*w+v*F+S*j+M*q,r[15]=_*C+v*U+S*V+M*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],x=t[3],y=t[7],m=t[11],p=t[15],_=l*f-c*u,v=o*f-c*d,S=o*u-l*d,M=a*f-c*h,b=a*u-l*h,g=a*d-o*h;return e*(y*_-m*v+p*S)-i*(x*_-m*M+p*b)+s*(x*v-y*M+p*g)-r*(x*S-y*b+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],x=t[12],y=t[13],m=t[14],p=t[15],_=e*o-i*a,v=e*l-s*a,S=e*c-r*a,M=i*l-s*o,b=i*c-r*o,g=s*c-r*l,w=h*y-d*x,C=h*m-u*x,E=h*p-f*x,L=d*m-u*y,F=d*p-f*y,U=u*p-f*m,z=_*U-v*F+S*L+M*E-b*C+g*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return t[0]=(o*U-l*F+c*L)*W,t[1]=(s*F-i*U-r*L)*W,t[2]=(y*g-m*b+p*M)*W,t[3]=(u*b-d*g-f*M)*W,t[4]=(l*E-a*U-c*C)*W,t[5]=(e*U-s*E+r*C)*W,t[6]=(m*S-x*g-p*v)*W,t[7]=(h*g-u*S+f*v)*W,t[8]=(a*F-o*E+c*w)*W,t[9]=(i*E-e*F-r*w)*W,t[10]=(x*b-y*S+p*_)*W,t[11]=(d*S-h*b-f*_)*W,t[12]=(o*C-a*L-l*w)*W,t[13]=(e*L-i*C+s*w)*W,t[14]=(y*v-x*M-m*_)*W,t[15]=(h*M-d*v+u*_)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,x=r*d,y=a*h,m=a*d,p=o*d,_=l*c,v=l*h,S=l*d,M=i.x,b=i.y,g=i.z;return s[0]=(1-(y+p))*M,s[1]=(f+S)*M,s[2]=(x-v)*M,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(u+p))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(x+v)*g,s[9]=(m-_)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/o,d=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,e.setFromRotationMatrix(Jn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Hn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===Hn)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===js)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===Hn)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===js)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Bs=new O,Jn=new ce,ap=new O(0,0,0),op=new O(1,1,1),Xi=new O,ka=new O,Dn=new O,su=new ce,ru=new Le,ui=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lp=0,au=new O,zs=new Le,Ei=new ce,Va=new O,Ar=new O,cp=new O,hp=new Le,ou=new O(1,0,0),lu=new O(0,1,0),cu=new O(0,0,1),hu={type:"added"},up={type:"removed"},ks={type:"childadded",child:null},rc={type:"childremoved",child:null},ac=!0,oc=!0,vn=class n extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new ui,i=new Le,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new de}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=ac,this.matrixWorldAutoUpdate=oc,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(ou,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ou,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Va.copy(t):Va.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Ar,Va,this.up):Ei.lookAt(Va,Ar,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Ei),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),ks.child=t,this.dispatchEvent(ks),ks.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(up),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc=t}};vn.DEFAULT_UP=new O(0,1,0);var Tn=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Tn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},cs={h:0,s:0,l:0};function lc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=we.workingColorSpace){if(t=tp(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=lc(a,r,t+1/3),this.g=lc(a,r,t),this.b=lc(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let i=bd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return we.workingToColorSpace(_n.copy(this),t),Math.round(_e(_n.r*255,0,255))*65536+Math.round(_e(_n.g*255,0,255))*256+Math.round(_e(_n.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(_n.copy(this),e);let i=_n.r,s=_n.g,r=_n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=cn){we.workingToColorSpace(_n.copy(this),t);let e=_n.r,i=_n.g,s=_n.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(cs),$n.s===0&&($n.h=cs.h),cs.s===0&&(cs.h=$n.h);let i=tc($n.h,cs.h,e),s=tc($n.s,cs.s,e),r=tc($n.l,cs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ee;ee.NAMES=bd;var ti=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new O,Ri=new O,cc=new O,Ci=new O,Vs=new O,Gs=new O,uu=new O,hc=new O,uc=new O,dc=new O,fc=new Ee,pc=new Ee,mc=new Ee,Gr=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Kn.subVectors(s,e),Ri.subVectors(i,e),cc.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Ri),l=Kn.dot(cc),c=Ri.dot(Ri),h=Ri.dot(cc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return fc.setScalar(0),pc.setScalar(0),mc.setScalar(0),fc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,i),mc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fc,r.x),a.addScaledVector(pc,r.y),a.addScaledVector(mc,r.z),a}static isFrontFacing(t,e,i,s){return Kn.subVectors(i,e),Ri.subVectors(t,e),Kn.cross(Ri).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Kn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,i),Gs.subVectors(r,i),hc.subVectors(t,i);let l=Vs.dot(hc),c=Gs.dot(hc);if(l<=0&&c<=0)return e.copy(i);uc.subVectors(t,s);let h=Vs.dot(uc),d=Gs.dot(uc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Vs,a);dc.subVectors(t,r);let f=Vs.dot(dc),x=Gs.dot(dc);if(x>=0&&f<=x)return e.copy(r);let y=f*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Gs,o);let m=h*x-f*d;if(m<=0&&d-h>=0&&f-x>=0)return uu.subVectors(r,s),o=(d-h)/(d-h+(f-x)),e.copy(s).addScaledVector(uu,o);let p=1/(m+y+u);return a=y*p,o=u*p,e.copy(i).addScaledVector(Vs,a).addScaledVector(Gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ei=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ga.copy(i.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Tr),Ha.subVectors(this.max,Tr),Hs.subVectors(t.a,Tr),Ws.subVectors(t.b,Tr),Xs.subVectors(t.c,Tr),!gc(fp,Hs,Ws,Xs,Ha)))return!1;qi.subVectors(Ws,Hs),Yi.subVectors(Xs,Ws),hs.subVectors(Hs,Xs);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-hs.z,hs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,hs.z,0,-hs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-hs.y,hs.x,0];return gc(e,Hs,Ws,Xs,Ha)?(Wa.crossVectors(qi,Yi),e=[Wa.x,Wa.y,Wa.z],gc(e,Hs,Ws,Xs,Ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new O,new O,new O,new O,new O,new O,new O,new O],Qn=new O,Ga=new ei,Hs=new O,Ws=new O,Xs=new O,qi=new O,Yi=new O,hs=new O,Tr=new O,Ha=new O,Wa=new O,us=new O,fp=[1,0,0,0,1,0,0,0,1];function gc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){us.fromArray(n,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=i.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tn=new O,Xa=new Tt,pp=0,Ae=class extends hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_d,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ep(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):np(t,this.array)}};var Hr=class extends Ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Wr=class extends Ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Te=class extends Ae{constructor(t,e,i){super(new Float32Array(t),e,i)}},mp=new ei,Er=new O,xc=new O,di=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):mp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(xc)),this.expandByPoint(Er.copy(t.center).sub(xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gp=0,Gn=new ce,_c=new vn,qs=new O,Un=new ei,Rr=new ei,ai=new O,qa=new O,Ya=new O,$e=class n extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kf(t)?Wr:Hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,i){return Gn.makeTranslation(t,e,i),this.applyMatrix4(Gn),this}scale(t,e,i){return Gn.makeScale(t,e,i),this.applyMatrix4(Gn),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,Un.min),Ya.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(qa.addVectors(Un.min,Rr.min),Ya.addVectors(Un.max,Rr.max),Un.expandByPoint(qa),Un.expandByPoint(Ya)):(Un.expandByPoint(Rr.min),Un.expandByPoint(Rr.max))}Un.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ai.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(t,c),ai.add(qs)),s=Math.max(s,i.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ae(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new O,l[C]=new O;let h=new O,d=new O,u=new O,f=new Tt,x=new Tt,y=new Tt,m=new O,p=new O;function _(C,E,L){c[C]=c[E]=c[L]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,L),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,E),y.fromBufferAttribute(r,L),d.sub(h),u.sub(h),x.sub(f),y.sub(f);let F=1/(x.x*y.y-y.x*x.y);isFinite(F)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-x.y).multiplyScalar(F),p.copy(u).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar(F),o[C].add(m),o[E].add(m),o[L].add(m),l[C].add(p),l[E].add(p),l[L].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,E=v.length;C<E;++C){let L=v[C],F=L.start,U=L.count;for(let z=F,W=Math.min(t.count,F+U);z<W;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let S=new O,M=new O,b=new O,g=new O;function w(C){b.fromBufferAttribute(s,C),g.copy(b);let E=o[C];S.copy(E),S.sub(b.multiplyScalar(b.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),M.crossVectors(g,E);let F=M.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,F)}for(let C=0,E=i.count;C<E;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let x=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,x=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[x++]=c[f++]}return new Ae(u,h,d)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yc=new O,xp=new O,_p=new de,jn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yc.subVectors(i,e).cross(xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_p.getNormalMatrix(t),s=this.coplanarPoint(yc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yp=0,fi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=hr,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pi=new O,vc=new O,Za=new O,Ja=new O,Xr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){vc.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),Ja.copy(this.origin).sub(vc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Za),o=Ja.dot(this.direction),l=-Ja.dot(Za),c=Ja.lengthSq(),h=Math.abs(1-a*a),d,u,f,x;if(h>0)if(d=a*l-o,u=a*o-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vc).addScaledVector(Za,u),f}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,x=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=i.x-a.x,_=i.y-a.y,v=i.z-a.z,S=Math.abs(l),M=Math.abs(c),b=Math.abs(h),g,w,C,E,L,F,U,z,W,j,V,nt;if(S>=M&&S>=b?(C=l,F=d,W=x,nt=p,l>=0?(g=c,w=h,E=u,L=f,U=y,z=m,j=_,V=v):(g=h,w=c,E=f,L=u,U=m,z=y,j=v,V=_)):M>=b?(C=c,F=u,W=y,nt=_,c>=0?(g=h,w=l,E=f,L=d,U=m,z=x,j=v,V=p):(g=l,w=h,E=d,L=f,U=x,z=m,j=p,V=v)):(C=h,F=f,W=m,nt=v,h>=0?(g=l,w=c,E=d,L=u,U=x,z=y,j=p,V=_):(g=c,w=l,E=u,L=d,U=y,z=x,j=_,V=p)),C===0)return null;let H=g/C,q=w/C,ot=1/C,xt=E-H*F,Zt=L-q*F,D=U-H*W,et=z-q*W,ut=j-H*nt,bt=V-q*nt,ft=ut*et-bt*D,Gt=xt*bt-Zt*ut,ve=D*Zt-et*xt;if(s){if(ft<0||Gt<0||ve<0)return null}else if((ft<0||Gt<0||ve<0)&&(ft>0||Gt>0||ve>0))return null;let Nt=ft+Gt+ve;if(Nt===0)return null;let Jt=ot*(ft*F+Gt*W+ve*nt);return(Nt>0?Jt<0:Jt>0)?null:this.at(Jt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pi=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},du=new ce,ds=new Xr,$a=new di,fu=new O,Ka=new O,Qa=new O,ja=new O,pu=new O,mu=new O,gu=new O,to=new Tt,eo=new Tt,no=new Tt,Mc=new Ee,io=new Ee,xu=new O,so=new O,At=class extends vn{constructor(t=new $e,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){io.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Mc.fromBufferAttribute(a[c],e),o?io.addScaledVector(Mc,d):io.addScaledVector(Mc.sub(i),d))}i.add(io)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!($a.containsPoint(ds.origin)===!1&&(ds.intersectSphere($a,fu)===null||ds.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(du.copy(r).invert(),ds.copy(t.ray).applyMatrix4(du),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=u.length;x<y;x++){let m=u[x],p=a[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=_,M=v;S<M;S+=3){let b=o.getX(S),g=o.getX(S+1),w=o.getX(S+2);s=ro(this,p,t,i,c,h,d,b,g,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=x,p=y;m<p;m+=3){let _=o.getX(m),v=o.getX(m+1),S=o.getX(m+2);s=ro(this,a,t,i,c,h,d,_,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=u.length;x<y;x++){let m=u[x],p=a[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=_,M=v;S<M;S+=3){let b=S,g=S+1,w=S+2;s=ro(this,p,t,i,c,h,d,b,g,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=x,p=y;m<p;m+=3){let _=m,v=m+1,S=m+2;s=ro(this,a,t,i,c,h,d,_,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function vp(n,t,e,i,s,r,a,o){let l;if(t.side===Ke?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===yi,o),l===null)return null;so.copy(o),so.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(so);return c<e.near||c>e.far?null:{distance:c,point:so.clone(),object:n}}function ro(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ka),n.getVertexAttribute("position",l,Qa),n.getVertexAttribute("position",c,ja);let h=vp(n,t,e,i,Ka,Qa,ja,xu);if(h){let d=new O;Gr.getBarycoord(xu,Ka,Qa,ja,d),s&&(n.getVertexAttribute("uv",o,to),n.getVertexAttribute("uv",l,eo),n.getVertexAttribute("uv",c,no),h.uv=new Tt().addScaledVector(to,d.x).addScaledVector(eo,d.y).addScaledVector(no,d.z)),r&&(n.getVertexAttribute("uv1",o,to),n.getVertexAttribute("uv1",l,eo),n.getVertexAttribute("uv1",c,no),h.uv1=new Tt().addScaledVector(to,d.x).addScaledVector(eo,d.y).addScaledVector(no,d.z)),a&&(n.getVertexAttribute("normal",o,pu),n.getVertexAttribute("normal",l,mu),n.getVertexAttribute("normal",c,gu),h.normal=new O().addScaledVector(pu,d.x).addScaledVector(mu,d.y).addScaledVector(gu,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};Gr.getNormal(Ka,Qa,ja,u.normal),h.face=u,h.barycoord=d}return h}var Cr=new Ee,_u=new Ee,yu=new Ee,vu=new Ee,Ir=new Ee,ao=new O,Sc=new di,Mu=new ce,bc=new Xr,ir=class extends At{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rc,this.bindMatrix=new ce,this.bindMatrixInverse=new ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ao),this.boundingBox.expandByPoint(ao)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ao),this.boundingSphere.expandByPoint(ao)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(s),t.ray.intersectsSphere(Sc)!==!1&&(Mu.copy(s).invert(),bc.copy(t.ray).applyMatrix4(Mu),!(this.boundingBox!==null&&bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,bc)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Ir.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Ir),i.x=Ir.x,i.y=Ir.y,i.z=Ir.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ee,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;_u.fromBufferAttribute(s.attributes.skinIndex,t),yu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Cr.copy(e),e.set(0,0,0,0)):(Cr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Cr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=yu.getComponent(r);if(a!==0){let o=_u.getComponent(r);vu.copy(Cr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(vu,a)}}return e.isVector4&&(e.w=Cr.w),e.applyMatrix4(this.bindMatrixInverse)}},sr=class extends vn{constructor(){super(),this.isBone=!0,this.type="Bone"}},mi=class extends pn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Fe,h=Fe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Su=new ce,Mp=new ce,qr=class n{constructor(t=[],e=[]){this.uuid=ws(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ce)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new ce;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Mp;Su.multiplyMatrices(o,e[r]),Su.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new mi(e,t,t,Pn,Mn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(ae("Skeleton: No bone found with UUID:",r),a=new sr),this.bones.push(a),this.boneInverses.push(new ce().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Yr=class extends Ae{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new ce,bu=new ce,oo=[],wu=new ei,Sp=new ce,Pr=new At,Lr=new di,Zr=class extends At{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Sp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ys),wu.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ys),Lr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),bu.multiplyMatrices(i,Ys),Pr.matrixWorld=bu,Pr.raycast(t,oo);for(let a=0,o=oo.length;a<o;a++){let l=oo[a];l.instanceId=r,l.object=this,e.push(l)}oo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new mi(new Float32Array(s*this.count),s,this.count,el,Mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new di,bp=new Tt(.5,.5),lo=new O,$i=class{constructor(t=new jn,e=new jn,i=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],x=r[8],y=r[9],m=r[10],p=r[11],_=r[12],v=r[13],S=r[14],M=r[15];if(s[0].setComponents(c-a,f-h,p-x,M-_).normalize(),s[1].setComponents(c+a,f+h,p+x,M+_).normalize(),s[2].setComponents(c+o,f+d,p+y,M+v).normalize(),s[3].setComponents(c-o,f-d,p-y,M-v).normalize(),i)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,f-u,p-m,M-S).normalize();else if(s[4].setComponents(c-l,f-u,p-m,M-S).normalize(),e===Hn)s[5].setComponents(c+l,f+u,p+m,M+S).normalize();else if(e===js)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=bp.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(lo.x=s.normal.x>0?t.max.x:t.min.x,lo.y=s.normal.y>0?t.max.y:t.min.y,lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Au=new ce,Po=class n{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $i),i[s].setFromProjectionMatrix(Au,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $i),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Jr=class extends pn{constructor(t=[],e=Oi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ni=class extends pn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends pn{constructor(t,e,i=ni,s,r,a,o=Fe,l=Fe,c,h=ci,d=1){if(h!==ci&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$r=class extends Di{constructor(t,e=ni,i=Oi,s,r,a=Fe,o=Fe,l,c=ci){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fn=class n extends $e{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(d,2));function x(y,m,p,_,v,S,M,b,g,w,C){let E=S/g,L=M/w,F=S/2,U=M/2,z=b/2,W=g+1,j=w+1,V=0,nt=0,H=new O;for(let q=0;q<j;q++){let ot=q*L-U;for(let xt=0;xt<W;xt++){let Zt=xt*E-F;H[y]=Zt*_,H[m]=ot*v,H[p]=z,c.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[p]=b>0?1:-1,h.push(H.x,H.y,H.z),d.push(xt/g),d.push(1-q/w),V+=1}}for(let q=0;q<w;q++)for(let ot=0;ot<g;ot++){let xt=u+ot+W*q,Zt=u+ot+W*(q+1),D=u+(ot+1)+W*(q+1),et=u+(ot+1)+W*q;l.push(xt,Zt,et),l.push(Zt,D,et),nt+=6}o.addGroup(f,nt,C),f+=nt,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ms=class n extends $e{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,x=i*2+r,y=s+1,m=new O,p=new O;for(let _=0;_<=x;_++){let v=0,S=0,M=0,b=0;if(_<=i){let C=_/i,E=C*Math.PI/2;S=-h-t*Math.cos(E),M=t*Math.sin(E),b=-t*Math.cos(E),v=C*d}else if(_<=i+r){let C=(_-i)/r;S=-h+C*e,M=t,b=0,v=d+C*u}else{let C=(_-i-r)/i,E=C*Math.PI/2;S=h+t*Math.sin(E),M=t*Math.cos(E),b=t*Math.sin(E),v=d+u+C*d}let g=Math.max(0,Math.min(1,v/f)),w=0;_===0?w=-.5/s:_===x&&(w=.5/s);for(let C=0;C<=s;C++){let E=C/s,L=E*Math.PI*2,F=Math.sin(L),U=Math.cos(L);p.x=-M*U,p.y=S,p.z=M*F,o.push(p.x,p.y,p.z),m.set(-M*U,b,M*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+w,g)}if(_>0){let C=(_-1)*y;for(let E=0;E<s;E++){let L=C+E,F=C+E+1,U=_*y+E,z=_*y+E+1;a.push(L,F,U),a.push(F,z,U)}}}this.setIndex(a),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Qr=class n extends $e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},me=class n extends $e{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],x=0,y=[],m=i/2,p=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(f,2));function _(){let S=new O,M=new O,b=0,g=(e-t)/i;for(let w=0;w<=r;w++){let C=[],E=w/r,L=E*(e-t)+t;for(let F=0;F<=s;F++){let U=F/s,z=U*l+o,W=Math.sin(z),j=Math.cos(z);M.x=L*W,M.y=-E*i+m,M.z=L*j,d.push(M.x,M.y,M.z),S.set(W,g,j).normalize(),u.push(S.x,S.y,S.z),f.push(U,1-E),C.push(x++)}y.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let E=y[C][w],L=y[C+1][w],F=y[C+1][w+1],U=y[C][w+1];(t>0||C!==0)&&(h.push(E,L,U),b+=3),(e>0||C!==r-1)&&(h.push(L,F,U),b+=3)}c.addGroup(p,b,0),p+=b}function v(S){let M=x,b=new Tt,g=new O,w=0,C=S===!0?t:e,E=S===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*E,0),u.push(0,E,0),f.push(.5,.5),x++;let L=x;for(let F=0;F<=s;F++){let z=F/s*l+o,W=Math.cos(z),j=Math.sin(z);g.x=C*j,g.y=m*E,g.z=C*W,d.push(g.x,g.y,g.z),u.push(0,E,0),b.x=W*.5+.5,b.y=j*.5*E+.5,f.push(b.x,b.y),x++}for(let F=0;F<s;F++){let U=M+F,z=L+F;S===!0?h.push(z,z+1,U):h.push(z+1,z,U),w+=3}c.addGroup(p,w,S===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jr=class n extends me{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],a=[],o=new O,l=new ce;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(_e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(_e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},rr=class extends On{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lo=class extends rr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Tu=new O,Eu=new O,wc=new ph,Ac=new ph,Tc=new ph,gi=class extends On{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Eu.subVectors(s[0],s[1]).add(s[0]),c=Eu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),wc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,y,m),Ac.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,y,m),Tc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,y,m)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ac.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Tc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(wc.calc(l),Ac.calc(l),Tc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ru(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function wp(n,t){let e=1-n;return e*e*t}function Ap(n,t){return 2*(1-n)*n*t}function Tp(n,t){return n*n*t}function Dr(n,t,e,i){return wp(n,t)+Ap(n,e)+Tp(n,i)}function Ep(n,t){let e=1-n;return e*e*e*t}function Rp(n,t){let e=1-n;return 3*e*e*n*t}function Cp(n,t){return 3*(1-n)*n*n*t}function Ip(n,t){return n*n*n*t}function Ur(n,t,e,i,s){return Ep(n,t)+Rp(n,e)+Cp(n,i)+Ip(n,s)}var ta=class extends On{constructor(t=new Tt,e=new Tt,i=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Tt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ur(t,s.x,r.x,a.x,o.x),Ur(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends On{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ur(t,s.x,r.x,a.x,o.x),Ur(t,s.y,r.y,a.y,o.y),Ur(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ea=class extends On{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends On{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends On{constructor(t=new Tt,e=new Tt,i=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Tt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends On{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Ru(o,l.x,c.x,h.x,d.x),Ru(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Uo=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:gi,CubicBezierCurve:ta,CubicBezierCurve3:No,EllipseCurve:rr,LineCurve:ea,LineCurve3:Do,QuadraticBezierCurve:na,QuadraticBezierCurve3:ia,SplineCurve:sa}),Fo=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Uo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ra=class extends Fo{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ea(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new na(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new ta(this.currentPoint.clone(),new Tt(t,e),new Tt(i,s),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new sa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new rr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gs=class extends ra{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ra().fromJSON(s))}return this}};function Pp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=wd(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Fp(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=n[u],x=n[u+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>d&&(d=x)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return aa(r,a,e,o,l,c,0),a}function wd(n,t,e,i,s){let r;if(s===Yp(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Cu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Cu(a/i|0,n[a],n[a+1],r);return r&&ar(r,r.next)&&(la(r),r=r.next),r}function xs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ar(e,e.next)||Ye(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function aa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Vp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Np(n,i,s,r):Lp(n)){t.push(l.i,n.i,c.i),la(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Dp(xs(n),t),aa(n,t,e,i,s,r,2)):a===2&&Up(n,t,e,i,s,r):aa(xs(n),t,e,i,s,r,1);break}}}function Lp(n){let t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=f&&Nr(s,o,r,l,a,c,x.x,x.y)&&Ye(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Np(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),x=Math.min(h,d,u),y=Math.max(o,l,c),m=Math.max(h,d,u),p=Nc(f,x,t,e,i),_=Nc(y,m,t,e,i),v=n.prevZ,S=n.nextZ;for(;v&&v.z>=p&&S&&S.z<=_;){if(v.x>=f&&v.x<=y&&v.y>=x&&v.y<=m&&v!==s&&v!==a&&Nr(o,h,l,d,c,u,v.x,v.y)&&Ye(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=f&&S.x<=y&&S.y>=x&&S.y<=m&&S!==s&&S!==a&&Nr(o,h,l,d,c,u,S.x,S.y)&&Ye(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=y&&v.y>=x&&v.y<=m&&v!==s&&v!==a&&Nr(o,h,l,d,c,u,v.x,v.y)&&Ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=_;){if(S.x>=f&&S.x<=y&&S.y>=x&&S.y<=m&&S!==s&&S!==a&&Nr(o,h,l,d,c,u,S.x,S.y)&&Ye(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Dp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ar(i,s)&&Td(i,e,e.next,s)&&oa(i,s)&&oa(s,i)&&(t.push(i.i,e.i,s.i),la(e),la(e.next),e=n=s),e=e.next}while(e!==n);return xs(e)}function Up(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wp(a,o)){let l=Ed(a,o);a=xs(a,a.next),l=xs(l,l.next),aa(a,t,e,i,s,r,0),aa(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Fp(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=wd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Hp(c))}s.sort(Op);for(let r=0;r<s.length;r++)e=Bp(s[r],e);return e}function Op(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Bp(n,t){let e=zp(n,t);if(!e)return t;let i=Ed(e,n);return xs(i,i.next),xs(e,e.next)}function zp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ar(n,e))return e;do{if(ar(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Ad(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);oa(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&kp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function kp(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function Vp(n,t,e,i){let s=n;do s.z===0&&(s.z=Nc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Gp(s)}function Gp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Nc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Hp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ad(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Nr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Ad(n,t,e,i,s,r,a,o)}function Wp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Xp(n,t)&&(oa(n,t)&&oa(t,n)&&qp(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||ar(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ar(n,t){return n.x===t.x&&n.y===t.y}function Td(n,t,e,i){let s=ho(Ye(n,t,e)),r=ho(Ye(n,t,i)),a=ho(Ye(e,i,n)),o=ho(Ye(e,i,t));return!!(s!==r&&a!==o||s===0&&co(n,e,t)||r===0&&co(n,i,t)||a===0&&co(e,n,i)||o===0&&co(e,t,i))}function co(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ho(n){return n>0?1:n<0?-1:0}function Xp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Td(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function oa(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function qp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ed(n,t){let e=Dc(n.i,n.x,n.y),i=Dc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Cu(n,t,e,i){let s=Dc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function la(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Dc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yp(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Uc=class{static triangulate(t,e,i=2){return Pp(t,e,i)}},ps=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Iu(t),Pu(i,t);let a=t.length;e.forEach(Iu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Pu(i,e[l]);let o=Uc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Iu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Pu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var or=class n extends $e{constructor(t=new gs([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Zp,v,S=!1,M,b,g,w;if(p){v=p.getSpacedPoints(h),S=!0,u=!1;let k=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(h,k),b=new O,g=new O,w=new O}u||(m=0,f=0,x=0,y=0);let C=o.extractPoints(c),E=C.shape,L=C.holes;!ps.isClockWise(E)&&(E=E.reverse());for(let k=0,K=L.length;k<K;k++){let $=L[k];ps.isClockWise($)&&(L[k]=$.reverse())}function U(k){let $=10000000000000001e-36,St=k[0];for(let mt=1;mt<=k.length;mt++){let Lt=mt%k.length,Mt=k[Lt],Ut=Mt.x-St.x,Bt=Mt.y-St.y,ne=Ut*Ut+Bt*Bt,P=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(St.x),Math.abs(St.y)),Qt=$*P*P;if(ne<=Qt){k.splice(Lt,1),mt--;continue}St=Mt}}U(E),L.forEach(U);let z=L.length,W=E;for(let k=0;k<z;k++){let K=L[k];E=E.concat(K)}function j(k,K,$){return K||le("ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(K,$)}let V=E.length;function nt(k,K,$){let St,mt,Lt,Mt=k.x-K.x,Ut=k.y-K.y,Bt=$.x-k.x,ne=$.y-k.y,P=Mt*Mt+Ut*Ut,Qt=Mt*ne-Ut*Bt;if(Math.abs(Qt)>Number.EPSILON){let zt=Math.sqrt(P),oe=Math.sqrt(Bt*Bt+ne*ne),ct=K.x-Ut/zt,xe=K.y+Mt/zt,Kt=$.x-ne/oe,Vt=$.y+Bt/oe,R=((Kt-ct)*ne-(Vt-xe)*Bt)/(Mt*ne-Ut*Bt);St=ct+Mt*R-k.x,mt=xe+Ut*R-k.y;let T=St*St+mt*mt;if(T<=2)return new Tt(St,mt);Lt=Math.sqrt(T/2)}else{let zt=!1;Mt>Number.EPSILON?Bt>Number.EPSILON&&(zt=!0):Mt<-Number.EPSILON?Bt<-Number.EPSILON&&(zt=!0):Math.sign(Ut)===Math.sign(ne)&&(zt=!0),zt?(St=-Ut,mt=Mt,Lt=Math.sqrt(P)):(St=Mt,mt=Ut,Lt=Math.sqrt(P/2))}return new Tt(St/Lt,mt/Lt)}let H=[];for(let k=0,K=W.length,$=K-1,St=k+1;k<K;k++,$++,St++)$===K&&($=0),St===K&&(St=0),H[k]=nt(W[k],W[$],W[St]);let q=[],ot,xt=H.concat();for(let k=0,K=z;k<K;k++){let $=L[k];ot=[];for(let St=0,mt=$.length,Lt=mt-1,Mt=St+1;St<mt;St++,Lt++,Mt++)Lt===mt&&(Lt=0),Mt===mt&&(Mt=0),ot[St]=nt($[St],$[Lt],$[Mt]);q.push(ot),xt=xt.concat(ot)}let Zt;if(m===0)Zt=ps.triangulateShape(W,L);else{let k=[],K=[];for(let $=0;$<m;$++){let St=$/m,mt=f*Math.cos(St*Math.PI/2),Lt=x*Math.sin(St*Math.PI/2)+y;for(let Mt=0,Ut=W.length;Mt<Ut;Mt++){let Bt=j(W[Mt],H[Mt],Lt);Gt(Bt.x,Bt.y,-mt),St===0&&k.push(Bt)}for(let Mt=0,Ut=z;Mt<Ut;Mt++){let Bt=L[Mt];ot=q[Mt];let ne=[];for(let P=0,Qt=Bt.length;P<Qt;P++){let zt=j(Bt[P],ot[P],Lt);Gt(zt.x,zt.y,-mt),St===0&&ne.push(zt)}St===0&&K.push(ne)}}Zt=ps.triangulateShape(k,K)}let D=Zt.length,et=x+y;for(let k=0;k<V;k++){let K=u?j(E[k],xt[k],et):E[k];S?(g.copy(M.normals[0]).multiplyScalar(K.x),b.copy(M.binormals[0]).multiplyScalar(K.y),w.copy(v[0]).add(g).add(b),Gt(w.x,w.y,w.z)):Gt(K.x,K.y,0)}for(let k=1;k<=h;k++)for(let K=0;K<V;K++){let $=u?j(E[K],xt[K],et):E[K];S?(g.copy(M.normals[k]).multiplyScalar($.x),b.copy(M.binormals[k]).multiplyScalar($.y),w.copy(v[k]).add(g).add(b),Gt(w.x,w.y,w.z)):Gt($.x,$.y,d/h*k)}for(let k=m-1;k>=0;k--){let K=k/m,$=f*Math.cos(K*Math.PI/2),St=x*Math.sin(K*Math.PI/2)+y;for(let mt=0,Lt=W.length;mt<Lt;mt++){let Mt=j(W[mt],H[mt],St);Gt(Mt.x,Mt.y,d+$)}for(let mt=0,Lt=L.length;mt<Lt;mt++){let Mt=L[mt];ot=q[mt];for(let Ut=0,Bt=Mt.length;Ut<Bt;Ut++){let ne=j(Mt[Ut],ot[Ut],St);S?Gt(ne.x,ne.y+v[h-1].y,v[h-1].x+$):Gt(ne.x,ne.y,d+$)}}}ut(),bt();function ut(){let k=s.length/3;if(u){let K=0,$=V*K;for(let St=0;St<D;St++){let mt=Zt[St];ve(mt[2]+$,mt[1]+$,mt[0]+$)}K=h+m*2,$=V*K;for(let St=0;St<D;St++){let mt=Zt[St];ve(mt[0]+$,mt[1]+$,mt[2]+$)}}else{for(let K=0;K<D;K++){let $=Zt[K];ve($[2],$[1],$[0])}for(let K=0;K<D;K++){let $=Zt[K];ve($[0]+V*h,$[1]+V*h,$[2]+V*h)}}i.addGroup(k,s.length/3-k,0)}function bt(){let k=s.length/3,K=0;ft(W,K),K+=W.length;for(let $=0,St=L.length;$<St;$++){let mt=L[$];ft(mt,K),K+=mt.length}i.addGroup(k,s.length/3-k,1)}function ft(k,K){let $=k.length;for(;--$>=0;){let St=$,mt=$-1;mt<0&&(mt=k.length-1);for(let Lt=0,Mt=h+m*2;Lt<Mt;Lt++){let Ut=V*Lt,Bt=V*(Lt+1),ne=K+St+Ut,P=K+mt+Ut,Qt=K+mt+Bt,zt=K+St+Bt;Nt(ne,P,Qt,zt)}}}function Gt(k,K,$){l.push(k),l.push(K),l.push($)}function ve(k,K,$){Jt(k),Jt(K),Jt($);let St=s.length/3,mt=_.generateTopUV(i,s,St-3,St-2,St-1);Q(mt[0]),Q(mt[1]),Q(mt[2])}function Nt(k,K,$,St){Jt(k),Jt(K),Jt(St),Jt(K),Jt($),Jt(St);let mt=s.length/3,Lt=_.generateSideWallUV(i,s,mt-6,mt-3,mt-2,mt-1);Q(Lt[0]),Q(Lt[1]),Q(Lt[3]),Q(Lt[1]),Q(Lt[2]),Q(Lt[3])}function Jt(k){s.push(l[k*3+0]),s.push(l[k*3+1]),s.push(l[k*3+2])}function Q(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Jp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Uo[s.type]().fromJSON(s)),new n(i,t.options)}},Zp={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Tt(r,a),new Tt(o,l),new Tt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],x=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Tt(a,1-l),new Tt(c,1-d),new Tt(u,1-x),new Tt(y,1-p)]:[new Tt(o,1-l),new Tt(h,1-d),new Tt(f,1-x),new Tt(m,1-p)]}};function Jp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _s=class n extends $e{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new O,u=new Tt,f=new O,x=new O,y=new O,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(x)}for(let _=0;_<=e;_++){let v=i+_*h*s,S=Math.sin(v),M=Math.cos(v);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*S,d.y=t[b].y,d.z=t[b].x*M,a.push(d.x,d.y,d.z),u.x=_/e,u.y=b/(t.length-1),o.push(u.x,u.y);let g=l[3*b+0]*S,w=l[3*b+1],C=l[3*b+0]*M;c.push(g,w,C)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let S=v+_*t.length,M=S,b=S+t.length,g=S+t.length+1,w=S+1;r.push(M,b,w),r.push(g,w,b)}this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Bn=class n extends $e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],x=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*u-a;for(let v=0;v<c;v++){let S=v*d-r;x.push(S,-_,0),y.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let v=_+c*p,S=_+c*(p+1),M=_+1+c*(p+1),b=_+1+c*p;f.push(v,S,b),f.push(S,M,b)}this.setIndex(f),this.setAttribute("position",new Te(x,3)),this.setAttribute("normal",new Te(y,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ui=class n extends $e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,f=[],x=[],y=[],m=[];for(let p=0;p<=i;p++){let _=[],v=p/i,S=a+v*o,M=t*Math.cos(S),b=Math.sqrt(t*t-M*M),g=0;p===0&&a===0?g=.5/e:p===i&&l===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let C=w/e,E=s+C*r;d.x=-b*Math.cos(E),d.y=M,d.z=b*Math.sin(E),x.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(C+g,1-v),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let v=h[p][_+1],S=h[p][_],M=h[p+1][_],b=h[p+1][_+1];(p!==0||a>0)&&f.push(v,S,b),(p!==i-1||l<Math.PI)&&f.push(S,M,b)}this.setIndex(f),this.setAttribute("position",new Te(x,3)),this.setAttribute("normal",new Te(y,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xi=class n extends $e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new O,f=new O,x=new O;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let p=0;p<=s;p++){let _=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),x.subVectors(f,u).normalize(),h.push(x.x,x.y,x.z),d.push(p/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,v=(s+1)*(y-1)+m,S=(s+1)*y+m;l.push(p,_,S),l.push(_,v,S)}this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Fi=class n extends $e{constructor(t=new ia(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new Tt,h=new O,d=[],u=[],f=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new Te(d,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(f,2));function y(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),_(),p()}function m(v){h=t.getPointAt(v/e,h);let S=a.normals[v],M=a.binormals[v];for(let b=0;b<=s;b++){let g=b/s*Math.PI*2,w=Math.sin(g),C=-Math.cos(g);l.x=C*S.x+w*M.x,l.y=C*S.y+w*M.y,l.z=C*S.z+w*M.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=e;v++)for(let S=1;S<=s;S++){let M=(s+1)*(v-1)+(S-1),b=(s+1)*v+(S-1),g=(s+1)*v+S,w=(s+1)*(v-1)+S;x.push(M,b,w),x.push(b,g,w)}}function _(){for(let v=0;v<=e;v++)for(let S=0;S<=s;S++)c.x=v/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Uo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ca=class extends fi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ee(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function As(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Lu(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Sn(n){let t={};for(let e=0;e<n.length;e++){let i=As(n[e]);for(let s in i)t[s]=i[s]}return t}function Lu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $p(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function mh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Rd={clone:As,merge:Sn},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[i].value=new de().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oo=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Se=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ha=class extends Se{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ua=class extends fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ki=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bo=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function uo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Qi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends Qi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=t,o=2*e-i;break;case Lc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:a=t,l=2*i-e;break;case Lc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),y=x*x,m=y*x,p=-u*m+2*u*y-u*x,_=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*x+1,v=(-1-f)*m+(1.5+f)*y+.5*x,S=f*m-f*y;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+_*a[c+M]+v*a[l+M]+S*a[d+M];return r}},ko=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Vo=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Go=class extends Qi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(i-e)/(s-e),y=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*x;return r}let u=o*2,f=t-1;for(let x=0;x!==o;++x){let y=a[c+x],m=a[l+x],p=f*u+x*2,_=d[p],v=d[p+1],S=t*u+x*2,M=h[S],b=h[S+1],g=tm(i,e,_,M,s);r[x]=Cd(g,y,v,b,m)}return r}};function Cd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function jp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function tm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Cd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=jp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),uo(t.settings)&&(i.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Go(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case go:e=this.InterpolantFactoryMethodSmooth;break;case Cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ae("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;uo(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;uo(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){le("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&jf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===go,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let x=0;x!==i;++x){let y=e[d+x];if(y!==e[u+x]||y!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Du(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=To;var ji=class extends zn{constructor(t,e,i){super(t,e,i)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Fr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};Ho.prototype.ValueTypeName="color";var Wo=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};Wo.prototype.ValueTypeName="number";var Xo=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Le.slerpFlat(r,0,a,c-o,a,c,l);return r}},da=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends zn{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Fr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};qo.prototype.ValueTypeName="vector";var Yo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new Yo,Zo=class{constructor(t){this.manager=t!==void 0?t:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Ec=new ce,Uu=new O,Fu=new O,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),Fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ec,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fo=new O,po=new Le,oi=new O,ma=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fo,po,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(fo,po,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new O,Ou=new Tt,Bu=new Tt,yn=class extends ma{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,Bu),e.subVectors(Bu,Ou)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fc=class extends pa{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},ga=class extends fa{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_i=class extends ma{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Oc=class extends pa{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Oc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=-90,$s=1,lr=class extends vn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Js,$s,t,e);s.layers=this.layers,this.add(s);let r=new yn(Js,$s,t,e);r.layers=this.layers,this.add(r);let a=new yn(Js,$s,t,e);a.layers=this.layers,this.add(a);let o=new yn(Js,$s,t,e);o.layers=this.layers,this.add(o);let l=new yn(Js,$s,t,e);l.layers=this.layers,this.add(l);let c=new yn(Js,$s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Jo=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gh="\\[\\]\\.:\\/",em=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",nm="[^"+gh.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",xh),sm=/(WCOD+)?/.source.replace("WCOD",nm),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),om=new RegExp("^"+im+sm+rm+am+"$"),lm=["material","materials","bones","map"],mo=["__proto__","constructor","prototype"],Bc=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(em,"")}static parseTrackName(t){let e=om.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(mo.includes(i)||mo.includes(e.objectIndex)||mo.includes(s)||mo.includes(r)){le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Bc;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ky=new Float32Array(1);var zc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function _h(n,t,e,i){let s=cm(i);switch(e){case rh:return n*t;case el:return n*t/s.components*s.byteLength;case nl:return n*t/s.components*s.byteLength;case is:return n*t*2/s.components*s.byteLength;case il:return n*t*2/s.components*s.byteLength;case ah:return n*t*3/s.components*s.byteLength;case Pn:return n*t*4/s.components*s.byteLength;case ur:return n*t*4/s.components*s.byteLength;case va:case Ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:case ol:return Math.max(n,16)*Math.max(t,8)/4;case sl:case al:return Math.max(n,8)*Math.max(t,8)/2;case ll:case cl:case ul:case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case hl:case wa:case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Il:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Pl:case Ll:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Aa:case Nl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cm(n){switch(n){case In:case eh:return{byteLength:1,components:1};case ns:case nh:case kn:return{byteLength:2,components:1};case jo:case tl:return{byteLength:2,components:4};case ni:case Qo:case Mn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function um(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let x=1;x<u.length;x++){let y=u[f],m=u[x];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,u[f]=m)}u.length=f+1;for(let x=0,y=u.length;x<y;x++){let m=u[x];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,i0=`#ifdef USE_ANISOTROPY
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
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,c0=`uniform sampler2D dfgLUT;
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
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
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform float backgroundBlurriness;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,yg=`#define DISTANCE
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
}`,vg=`#define DISTANCE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define TOON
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
}`,Bg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:dm,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:_m,aomap_pars_fragment:ym,batching_pars_vertex:vm,batching_vertex:Mm,begin_vertex:Sm,beginnormal_vertex:bm,bsdfs:wm,iridescence_fragment:Am,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Im,color_fragment:Pm,color_pars_fragment:Lm,color_pars_vertex:Nm,color_vertex:Dm,common:Um,defaultnormal_vertex:Fm,displacementmap_pars_vertex:Om,displacementmap_vertex:Bm,emissivemap_fragment:zm,emissivemap_pars_fragment:km,colorspace_fragment:Vm,colorspace_pars_fragment:Gm,envmap_fragment:Hm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Xm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:i0,envmap_vertex:Ym,fog_vertex:Zm,fog_pars_vertex:Jm,fog_fragment:$m,fog_pars_fragment:Km,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:jm,lights_lambert_fragment:t0,lights_lambert_pars_fragment:e0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:a0,lights_phong_pars_fragment:o0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:d0,lightprobes_pars_fragment:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:x0,map_fragment:_0,map_pars_fragment:y0,map_particle_fragment:v0,map_particle_pars_fragment:M0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:b0,morphinstance_vertex:w0,morphcolor_vertex:A0,morphnormal_vertex:T0,morphtarget_pars_vertex:E0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:I0,normal_pars_fragment:P0,normal_pars_vertex:L0,normal_vertex:N0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:B0,opaque_fragment:z0,packing:k0,premultiplied_alpha_fragment:V0,project_vertex:G0,dithering_fragment:H0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:Z0,shadowmap_vertex:J0,shadowmask_pars_fragment:$0,skinbase_vertex:K0,skinning_pars_vertex:Q0,skinning_vertex:j0,skinnormal_vertex:tg,specularmap_fragment:eg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:ag,uv_pars_fragment:og,uv_pars_vertex:lg,uv_vertex:cg,worldpos_vertex:hg,background_vert:ug,background_frag:dg,backgroundCube_vert:fg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:xg,depth_frag:_g,distance_vert:yg,distance_frag:vg,equirect_vert:Mg,equirect_frag:Sg,linedashed_vert:bg,linedashed_frag:wg,meshbasic_vert:Ag,meshbasic_frag:Tg,meshlambert_vert:Eg,meshlambert_frag:Rg,meshmatcap_vert:Cg,meshmatcap_frag:Ig,meshnormal_vert:Pg,meshnormal_frag:Lg,meshphong_vert:Ng,meshphong_frag:Dg,meshphysical_vert:Ug,meshphysical_frag:Fg,meshtoon_vert:Og,meshtoon_frag:Bg,points_vert:zg,points_frag:kg,shadow_vert:Vg,shadow_frag:Gg,sprite_vert:Hg,sprite_frag:Wg},Ca=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:Ms});r.uniforms.tEquirect.value=e;let a=new At(s,r),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=hn),new lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ol=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new At(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Oi||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bl(n,t,e){return new Ca(n,{minFilter:Bi,generateMipmaps:t,type:kn,colorSpace:Or,depthBuffer:e})}function pr(n,t,e){return new En({name:n,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Ke,blending:Ms,depthTest:!1,depthWrite:!1})}function Pd(n){return pr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ld(n){return pr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xg=256,Nd=256,qg=512,Mh=class{constructor(t){this._cubeMapGenerator=new Ol(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Dl(6/r),16),Xg),o=Math.min(2*a,Nd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Bl(a,!1,!1),i.texture.minFilter=hn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Yg());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Oi||t.mapping===es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dl(s),Nd),qg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Yg(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},bi={basic:{uniforms:Sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Sn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Sn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Sn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Sn([kt.points,kt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Sn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Sn([kt.common,kt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Sn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Sn([kt.sprite,kt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Sn([kt.common,kt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Sn([kt.lights,kt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};bi.physical={uniforms:Sn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Ul={r:0,b:0,g:0},Zg=new ce,jd=new de;jd.set(-1,0,0,0,1,0,0,0,1);function Jg(n,t,e,i,s,r){let a=new ee(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,x=null;function y(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let g=b.mapping;(g===Oi||g===es||g===_a||g===ya)&&M.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(M):b=t.get(b)}return b}function m(M){let b=M.background,g=f.get(M);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(M,g));let w=M.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==w){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new Mh(n)),g.renderTarget=x.fromTexture(b,w,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function p(M){let b=!1,g=y(M);g===null?v(a,o):g&&g.isColor&&(v(g,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,b){let g=y(b);g&&g.isCubeTexture?(c===void 0&&(c=new At(new Fn(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:As(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jd),c.material.toneMapped=we.getTransfer(g.colorSpace)!==De,(h!==g||d!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new At(new Bn(2,2),new En({name:"BackgroundMaterial",uniforms:As(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=we.getTransfer(g.colorSpace)!==De,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function v(M,b){M.getRGB(Ul,mh(n)),e.buffers.color.setClear(Ul.r,Ul.g,Ul.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,v(a,o)},render:p,addToRenderList:_,dispose:S}}function $g(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(L,F,U,z,W){let j=!1,V=d(L,z,U,F);r!==V&&(r=V,c(r.object)),j=f(L,z,U,W),j&&x(L,z,U,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,S(L,F,U,z),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function d(L,F,U,z){let W=z.wireframe===!0,j=i[F.id];j===void 0&&(j={},i[F.id]=j);let V=L.isInstancedMesh===!0?L.id:0,nt=j[V];nt===void 0&&(nt={},j[V]=nt);let H=nt[U.id];H===void 0&&(H={},nt[U.id]=H);let q=H[W];return q===void 0&&(q=u(l()),H[W]=q),q}function u(L){let F=[],U=[],z=[];for(let W=0;W<e;W++)F[W]=0,U[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:z,object:L,attributes:{},index:null}}function f(L,F,U,z){let W=r.attributes,j=F.attributes,V=0,nt=U.getAttributes();for(let H in nt)if(nt[H].location>=0){let ot=W[H],xt=j[H];if(xt===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(xt=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(xt=L.instanceColor)),ot===void 0||ot.attribute!==xt||xt&&ot.data!==xt.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function x(L,F,U,z){let W={},j=F.attributes,V=0,nt=U.getAttributes();for(let H in nt)if(nt[H].location>=0){let ot=j[H];ot===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(ot=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(ot=L.instanceColor));let xt={};xt.attribute=ot,ot&&ot.data&&(xt.data=ot.data),W[H]=xt,V++}r.attributes=W,r.attributesNum=V,r.index=z}function y(){let L=r.newAttributes;for(let F=0,U=L.length;F<U;F++)L[F]=0}function m(L){p(L,0)}function p(L,F){let U=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;U[L]=1,z[L]===0&&(n.enableVertexAttribArray(L),z[L]=1),W[L]!==F&&(n.vertexAttribDivisor(L,F),W[L]=F)}function _(){let L=r.newAttributes,F=r.enabledAttributes;for(let U=0,z=F.length;U<z;U++)F[U]!==L[U]&&(n.disableVertexAttribArray(U),F[U]=0)}function v(L,F,U,z,W,j,V){V===!0?n.vertexAttribIPointer(L,F,U,W,j):n.vertexAttribPointer(L,F,U,z,W,j)}function S(L,F,U,z){y();let W=z.attributes,j=U.getAttributes(),V=F.defaultAttributeValues;for(let nt in j){let H=j[nt];if(H.location>=0){let q=W[nt];if(q===void 0&&(nt==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),nt==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let ot=q.normalized,xt=q.itemSize,Zt=t.get(q);if(Zt===void 0)continue;let D=Zt.buffer,et=Zt.type,ut=Zt.bytesPerElement,bt=et===n.INT||et===n.UNSIGNED_INT||q.gpuType===Qo;if(q.isInterleavedBufferAttribute){let ft=q.data,Gt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,ve=q.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Nt=0;Nt<H.locationSize;Nt++)p(H.location+Nt,ft.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Nt=0;Nt<H.locationSize;Nt++)m(H.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,D);for(let Nt=0;Nt<H.locationSize;Nt++)v(H.location+Nt,xt/H.locationSize,et,ot,Gt*ut,(ve+xt/H.locationSize*Nt)*ut,bt)}else{if(q.isInstancedBufferAttribute){for(let ft=0;ft<H.locationSize;ft++)p(H.location+ft,q.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ft=0;ft<H.locationSize;ft++)m(H.location+ft);n.bindBuffer(n.ARRAY_BUFFER,D);for(let ft=0;ft<H.locationSize;ft++)v(H.location+ft,xt/H.locationSize,et,ot,xt*ut,xt/H.locationSize*ft*ut,bt)}}else if(V!==void 0){let ot=V[nt];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(H.location,ot);break;case 3:n.vertexAttrib3fv(H.location,ot);break;case 4:n.vertexAttrib4fv(H.location,ot);break;default:n.vertexAttrib1fv(H.location,ot)}}}}_()}function M(){C();for(let L in i){let F=i[L];for(let U in F){let z=F[U];for(let W in z){let j=z[W];for(let V in j)h(j[V].object),delete j[V];delete z[W]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let F=i[L.id];for(let U in F){let z=F[U];for(let W in z){let j=z[W];for(let V in j)h(j[V].object),delete j[V];delete z[W]}}delete i[L.id]}function g(L){for(let F in i){let U=i[F];for(let z in U){let W=U[z];if(W[L.id]===void 0)continue;let j=W[L.id];for(let V in j)h(j[V].object),delete j[V];delete W[L.id]}}}function w(L){for(let F in i){let U=i[F],z=L.isInstancedMesh===!0?L.id:0,W=U[z];if(W!==void 0){for(let j in W){let V=W[j];for(let nt in V)h(V[nt].object),delete V[nt];delete W[j]}delete U[z],Object.keys(U).length===0&&delete i[F]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Kg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Pn&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==In&&g!==Mn&&!w&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:S,maxSamples:M,samples:b}}function jg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new jn,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,v=_*4,S=p.clippingState||null;l.value=S,S=h(x,u,v,f);for(let M=0;M!==v;++M)S[M]=e[M];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,x){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let p=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,S=f;v!==y;++v,S+=4)a.copy(d[v]).applyMatrix4(_,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Dd=256,tx=3,ex=20,tf=256,ef=16,nx=3,ix=new O,sx=new ee,fr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ol(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=ix}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(sx));let m=new lr(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=x,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Dd,Dl(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===es?this._setSize(t.image.length===0?Dd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Bl(t,!1,!1),i=Math.log2(t)-tx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rx(),this._integrationMaterial=ax());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ef);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-nx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(tf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ox());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function rx(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tf}u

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
	`)}function ax(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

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
	`)}function ox(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ex}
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
	`)}function lx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===_a||f===ya)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new Ca(x.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===_a||f===ya,y=f===Oi||f===es;if(x||y){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new fr(n)),m=x?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return x&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new fr(n)),m=x?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===_a?u.mapping=Oi:f===ya&&(u.mapping=es),u}function l(u){let f=0,x=6;for(let y=0;y<x;y++)u[y]!==void 0&&f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function cx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Wn("WebGLRenderer: "+i+" extension not supported."),s}}}function hx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(x){let y=x.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function d(x){let y=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,v=m.count>=65535?Wr:Hr,S=new v(Math.ceil(_/3)*6,1),M=S.array;if(y!==null){let g=y.array;p=y.version;for(let w=0,C=0;w<_;w+=3){let E=g[w+0],L=g[w+1],F=g[w+2];M[C++]=E,M[C++]=L,M[C++]=L,M[C++]=F,M[C++]=F,M[C++]=E}}else{p=m.version;for(let g=0,w=0;g<_;g+=3){let C=g+0,E=g+1,L=g+2;M[w++]=C,M[w++]=E,M[w++]=E,M[w++]=L,M[w++]=L,M[w++]=C}}S.version=p;let b=r.get(x);b&&t.remove(b),r.set(x,S)}function u(x){let y=r.get(x);if(y){let m=x.index;m!==null&&y.version<m.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ux(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:le("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fx(n,t,e){let i=new WeakMap,s=new Ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;f===!0&&(v=1),x===!0&&(v=2),y===!0&&(v=3);let S=o.attributes.position.count*v,M=1;S>t.maxTextureSize&&(M=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*M*4*d),g=new kr(b,S,M,d);g.type=Mn,g.needsUpdate=!0;let w=v*4;for(let E=0;E<d;E++){let L=m[E],F=p[E],U=_[E],z=S*M*4*E;for(let W=0;W<L.count;W++){let j=W*w;f===!0&&(s.fromBufferAttribute(L,W),b[z+j+0]=s.x,b[z+j+1]=s.y,b[z+j+2]=s.z,b[z+j+3]=0),x===!0&&(s.fromBufferAttribute(F,W),b[z+j+4]=s.x,b[z+j+5]=s.y,b[z+j+6]=s.z,b[z+j+7]=0),y===!0&&(s.fromBufferAttribute(U,W),b[z+j+8]=s.x,b[z+j+9]=s.y,b[z+j+10]=s.z,b[z+j+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new Tt(S,M)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function px(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var mx={[Yc]:"LINEAR_TONE_MAPPING",[Zc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[$c]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[xa]:"NEUTRAL_TONE_MAPPING",[Kc]:"CUSTOM_TONE_MAPPING"};function gx(n,t,e,i,s,r){let a=new un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $e;h.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Te([0,2,0,0,2,0],2));let d=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new At(h,d),f=new _i(-1,1,1,-1,0,1),x=null,y=null,m=!1,p,_=null,v=[],S=!1,M=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),l!==null&&l.setSize(b,g);for(let w=0;w<v.length;w++){let C=v[w];C.setSize&&C.setSize(b,g)}},this.setEffects=function(b){v=b,S=v.length>0&&v[0].isRenderPass===!0;let g=a.width,w=a.height;v.length>0&&o===null&&(o=new un(g,w,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new un(g,w,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&v.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Di(g,w),r===!0&&(c.format=Mi,c.type=bs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<v.length;E++){let L=v[E];L.setSize&&L.setSize(g,w),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,g){if(m||b.toneMapping===vi&&v.length===0)return!1;if(_=g,g!==null){let w=g.width,C=g.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return S===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=vi,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=p,m=!0;let g=performance.now(),w=(g-M)/1e3;M=g;let C=a,E=o;for(let L=0;L<v.length;L++){let F=v[L];F.enabled!==!1&&(F.render(b,E,C,w),F.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(x!==b.outputColorSpace||y!==b.toneMapping){x=b.outputColorSpace,y=b.toneMapping,d.defines={},we.getTransfer(x)===De&&(d.defines.SRGB_TRANSFER="");let L=mx[y];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(_),b.render(u,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var nf=new pn,sf=new Di(1,1),rf=new $r(1),af=new kr,of=new Io,lf=new Jr,Ud=[],Fd=[],Od=new Float32Array(16),Bd=new Float32Array(9),zd=new Float32Array(4);function mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function sn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function rn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function kl(n,t){let e=Fd[t];e===void 0&&(e=new Int32Array(t),Fd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function xx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2fv(this.addr,t),rn(e,t)}}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;n.uniform3fv(this.addr,t),rn(e,t)}}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4fv(this.addr,t),rn(e,t)}}function Mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;zd.set(i),n.uniformMatrix2fv(this.addr,!1,zd),rn(e,i)}}function Sx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;Bd.set(i),n.uniformMatrix3fv(this.addr,!1,Bd),rn(e,i)}}function bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(sn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,i))return;Od.set(i),n.uniformMatrix4fv(this.addr,!1,Od),rn(e,i)}}function wx(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2iv(this.addr,t),rn(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3iv(this.addr,t),rn(e,t)}}function Ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4iv(this.addr,t),rn(e,t)}}function Rx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;n.uniform2uiv(this.addr,t),rn(e,t)}}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;n.uniform3uiv(this.addr,t),rn(e,t)}}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;n.uniform4uiv(this.addr,t),rn(e,t)}}function Vl(n){return n.version===0&&(n.compareFunction=hh,n.needsUpdate=!0),n}function Lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Vl(sf):r=nf,e.setTexture2D(t||r,s)}function Nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||of,s)}function Dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Vl(rf):r=lf,e.setTextureCube(t||r,s)}function Ux(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||af,s)}function Fx(n){switch(n){case 5126:return xx;case 35664:return _x;case 35665:return yx;case 35666:return vx;case 35674:return Mx;case 35675:return Sx;case 35676:return bx;case 5124:case 35670:return wx;case 35667:case 35671:return Ax;case 35668:case 35672:return Tx;case 35669:case 35673:return Ex;case 5125:return Rx;case 36294:return Cx;case 36295:return Ix;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Ux}}function Ox(n,t){n.uniform1fv(this.addr,t)}function Bx(n,t){let e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function zx(n,t){let e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function kx(n,t){let e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function Vx(n,t){let e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Gx(n,t){let e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Hx(n,t){let e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Wx(n,t){n.uniform1iv(this.addr,t)}function Xx(n,t){n.uniform2iv(this.addr,t)}function qx(n,t){n.uniform3iv(this.addr,t)}function Yx(n,t){n.uniform4iv(this.addr,t)}function Zx(n,t){n.uniform1uiv(this.addr,t)}function Jx(n,t){n.uniform2uiv(this.addr,t)}function $x(n,t){n.uniform3uiv(this.addr,t)}function Kx(n,t){n.uniform4uiv(this.addr,t)}function Qx(n,t,e){let i=this.cache,s=t.length,r=kl(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Vl(sf):a=nf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function jx(n,t,e){let i=this.cache,s=t.length,r=kl(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||of,r[a])}function t_(n,t,e){let i=this.cache,s=t.length,r=kl(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Vl(rf):a=lf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function e_(n,t,e){let i=this.cache,s=t.length,r=kl(e,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||af,r[a])}function n_(n){switch(n){case 5126:return Ox;case 35664:return Bx;case 35665:return zx;case 35666:return kx;case 35674:return Vx;case 35675:return Gx;case 35676:return Hx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return Yx;case 5125:return Zx;case 36294:return Jx;case 36295:return $x;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}var Sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Fx(e.type)}},bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n_(e.type)}},wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},yh=/(\w+)(\])?(\[|\.)?/g;function kd(n,t){n.seq.push(t),n.map[t.id]=t}function i_(n,t,e){let i=n.name,s=i.length;for(yh.lastIndex=0;;){let r=yh.exec(i),a=yh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kd(e,c===void 0?new Sh(o,n,t):new bh(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new wh(o),kd(e,d)),e=d}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);i_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Vd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var s_=37297,r_=0;function a_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Gd=new de;function o_(n){we._getMatrix(Gd,we.workingColorSpace,n);let t=`mat3( ${Gd.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case Br:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+a_(n.getShaderSource(t),o)}else return r}function l_(n,t){let e=o_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c_={[Yc]:"Linear",[Zc]:"Reinhard",[Jc]:"Cineon",[$c]:"ACESFilmic",[Qc]:"AgX",[xa]:"Neutral",[Kc]:"Custom"};function h_(n,t){let e=c_[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fl=new O;function u_(){we.getLuminanceCoefficients(Fl);let n=Fl.x.toFixed(4),t=Fl.y.toFixed(4),e=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function f_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function p_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ra(n){return n!==""}function Wd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(n){return n.replace(m_,g_)}function g_(n,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var x_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(n){return n.replace(x_,__)}function __(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var y_={[vs]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function v_(n){return y_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M_={[es]:"ENVMAP_MODE_REFRACTION"};function S_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":M_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b_={[$o]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function w_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":b_[n.combine]||"ENVMAP_BLENDING_NONE"}function A_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=v_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S_(e),d=w_(e),u=d_(e),f=f_(r),x=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),m.length>0&&(m+=`
`)):(y=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),m=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?ye.tonemapping_pars_fragment:"",e.toneMapping!==vi?h_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,l_("linearToOutputTexel",e.outputColorSpace),u_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Ah(a),a=Wd(a,e),a=Xd(a,e),o=Ah(o),o=Wd(o,e),o=Xd(o,e),a=qd(a),o=qd(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+y+a,v=p+m+o,S=Vd(s,s.VERTEX_SHADER,_),M=Vd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(E){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(M)||"",z=L.trim(),W=F.trim(),j=U.trim(),V=!0,nt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,M);else{let H=Hd(s,S,"vertex"),q=Hd(s,M,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+H+`
`+q)}else z!==""?ae("WebGLProgram: Program Info Log:",z):(W===""||j==="")&&(nt=!1);nt&&(E.diagnostics={runnable:V,programLog:z,vertexShader:{log:W,prefix:y},fragmentShader:{log:j,prefix:m}})}s.deleteShader(S),s.deleteShader(M),g=new dr(s,x),w=p_(s,x)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,s_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var T_=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Eh(t),e.set(t,i)),i}},Eh=class{constructor(t){this.id=T_++,this.code=t,this.usedTimes=0}};function E_(n){return n===is||n===wa||n===Aa}function R_(n,t,e,i,s,r){let a=new Vr,o=new Th,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,w,C,E,L,F){let U=E.fog,z=L.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||W,j),nt=u[g.type],H=i.precision;g.precision!==null&&(H=i.getMaxPrecision(g.precision),H!==g.precision&&ae("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ot=q!==void 0?q.length:0,xt=0;z.morphAttributes.position!==void 0&&(xt=1),z.morphAttributes.normal!==void 0&&(xt=2),z.morphAttributes.color!==void 0&&(xt=3);let Zt,D,et,ut;if(nt){let Ft=bi[nt];Zt=Ft.vertexShader,D=Ft.fragmentShader}else{Zt=g.vertexShader,D=g.fragmentShader;let Ft=o.getVertexShaderStage(g),he=o.getFragmentShaderStage(g);o.update(g,Ft,he),et=Ft.id,ut=he.id}let bt=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),Gt=L.isInstancedMesh===!0,ve=L.isBatchedMesh===!0,Nt=!!g.map,Jt=!!g.matcap,Q=!!V,k=Q&&V.isPMREMTexture===!0,K=!!g.aoMap,$=!!g.lightMap,St=!!g.bumpMap&&g.wireframe===!1,mt=!!g.normalMap,Lt=!!g.displacementMap,Mt=!!g.emissiveMap,Ut=!!g.metalnessMap,Bt=!!g.roughnessMap,ne=g.anisotropy>0,P=g.clearcoat>0,Qt=g.diffuseRoughness>0,zt=g.dispersion>0,oe=g.retroreflectivity>0,ct=g.iridescence>0,xe=g.sheen>0,Kt=g.transmission>0,Vt=ne&&!!g.anisotropyMap,R=P&&!!g.clearcoatMap,T=P&&!!g.clearcoatNormalMap,Z=P&&!!g.clearcoatRoughnessMap,pt=Qt&&!!g.diffuseRoughnessMap,ht=ct&&!!g.iridescenceMap,Rt=ct&&!!g.iridescenceThicknessMap,It=xe&&!!g.sheenColorMap,rt=xe&&!!g.sheenRoughnessMap,at=!!g.specularMap,Et=!!g.specularColorMap,Ht=!!g.specularIntensityMap,N=Kt&&!!g.transmissionMap,it=Kt&&!!g.thicknessMap,lt=!!g.gradientMap,dt=!!g.alphaMap,Ct=g.alphaTest>0,Dt=!!g.alphaHash,se=!!g.extensions,yt=vi;g.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(yt=n.toneMapping);let fe=k?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,te={shaderID:nt,shaderType:g.type,shaderName:g.name,vertexShader:Zt,fragmentShader:D,defines:g.defines,customVertexShaderID:et,customFragmentShaderID:ut,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:ve,batchingColor:ve&&L._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&L.instanceColor!==null,instancingMorph:Gt&&L.morphTexture!==null,outputColorSpace:bt===null?n.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Nt,matcap:Jt,envMap:Q,envMapMode:Q&&V.mapping,envMapPMREM:k,envMapMaxLod:k?fe.length-1:null,envMapSize:k?fe[0].width:null,aoMap:K,lightMap:$,bumpMap:St,normalMap:mt,displacementMap:Lt,emissiveMap:Mt,normalMapObjectSpace:mt&&g.normalMapType===ud,normalMapTangentSpace:mt&&g.normalMapType===Ta,packedNormalMap:mt&&g.normalMapType===Ta&&E_(g.normalMap.format),metalnessMap:Ut,roughnessMap:Bt,anisotropy:ne,anisotropyMap:Vt,clearcoat:P,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:Qt,diffuseRoughnessMap:pt,dispersion:zt,retroreflection:oe,iridescence:ct,iridescenceMap:ht,iridescenceThicknessMap:Rt,sheen:xe,sheenColorMap:It,sheenRoughnessMap:rt,specularMap:at,specularColorMap:Et,specularIntensityMap:Ht,transmission:Kt,transmissionMap:N,thicknessMap:it,gradientMap:lt,opaque:g.transparent===!1&&g.blending===hr&&g.alphaToCoverage===!1,alphaMap:dt,alphaTest:Ct,alphaHash:Dt,combine:g.combine,mapUv:Nt&&f(g.map.channel),aoMapUv:K&&f(g.aoMap.channel),lightMapUv:$&&f(g.lightMap.channel),bumpMapUv:St&&f(g.bumpMap.channel),normalMapUv:mt&&f(g.normalMap.channel),displacementMapUv:Lt&&f(g.displacementMap.channel),emissiveMapUv:Mt&&f(g.emissiveMap.channel),metalnessMapUv:Ut&&f(g.metalnessMap.channel),roughnessMapUv:Bt&&f(g.roughnessMap.channel),anisotropyMapUv:Vt&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:It&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(g.sheenRoughnessMap.channel),specularMapUv:at&&f(g.specularMap.channel),specularColorMapUv:Et&&f(g.specularColorMap.channel),specularIntensityMapUv:Ht&&f(g.specularIntensityMap.channel),transmissionMapUv:N&&f(g.transmissionMap.channel),thicknessMapUv:it&&f(g.thicknessMap.channel),alphaMapUv:dt&&f(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(mt||ne),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Nt||dt),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:xt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:Nt&&g.map.isVideoTexture===!0&&we.getTransfer(g.map.colorSpace)===De,decodeVideoTextureEmissive:Mt&&g.emissiveMap.isVideoTexture===!0&&we.getTransfer(g.emissiveMap.colorSpace)===De,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Cn,flipSided:g.side===Ke,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:se&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&g.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function y(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)w.push(C),w.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(m(w,g),p(w,g)),w.push(g.customProgramCacheKey),w.join()}function m(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function p(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let w=u[g.type],C;if(w){let E=bi[w];C=Rd.clone(E.uniforms)}else C=g.uniforms;return C}function v(g,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new A_(n,w,g,s),c.push(C),h.set(w,C)),C}function S(g){if(--g.usedTimes===0){let w=c.indexOf(g);c[w]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function M(g){o.remove(g)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:_,acquireProgram:v,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:b}}function C_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function I_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Zd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Jd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,x,y,m,p){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},n[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=x,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=m,_.group=p),t++,_}function l(u,f,x,y,m,p,_){_.reversedDepth===!0&&(m=-m);let v=o(u,f,x,y,m,p);x.transmission>0?i.push(v):x.transparent===!0?s.push(v):e.push(v)}function c(u,f,x,y,m,p){let _=o(u,f,x,y,m,p);x.transmission>0?i.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||I_),i.length>1&&i.sort(f||Zd),s.length>1&&s.sort(f||Zd)}function d(){for(let u=t,f=n.length;u<f;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function P_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Jd,n.set(i,[a])):s>=r.length?(a=new Jd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function L_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new ee};break;case"SpotLight":e={position:new O,direction:new O,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function N_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var D_=0;function U_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function F_(n){let t=new L_,e=N_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ce,a=new ce;function o(c){let h=0,d=0,u=0,f=0,x=0,y=0,m=0,p=0,_=0,v=0,S=0,M=0,b=0,g=0,w=0,C=0;c.sort(U_);for(let L=0,F=c.length;L<F;L++){let U=c[L],z=U.color,W=U.intensity,j=U.distance,V=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===is?V=U.shadow.map.texture:V=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=z.r*W,d+=z.g*W,u+=z.b*W;else if(U.isSunLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,q=e.get(U);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[x]=q,i.sunShadowMap[x]=V;let ot=H.getViewportCount();for(let xt=0;xt<ot;xt++)i.sunShadowMatrix[y+xt]=H.getMatrix(xt),i.sunShadowCascade[y+xt]=H._cascadeData[xt];y+=ot,x++}i.sun[f]=nt,f++}else if(U.isDirectionalLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,q=e.get(U);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=U.shadow.matrix,M++}i.directional[m]=nt,m++}else if(U.isSpotLight){let nt=t.get(U);nt.position.setFromMatrixPosition(U.matrixWorld),nt.color.copy(z).multiplyScalar(W),nt.distance=j,nt.coneCos=Math.cos(U.angle),nt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),nt.decay=U.decay,i.spot[_]=nt;let H=U.shadow;if(U.map&&(i.spotLightMap[w]=U.map,w++,H.updateMatrices(U),U.castShadow&&C++),i.spotLightMatrix[_]=H.matrix,U.castShadow){let q=e.get(U);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,i.spotShadow[_]=q,i.spotShadowMap[_]=V,g++}_++}else if(U.isRectAreaLight){let nt=t.get(U);nt.color.copy(z).multiplyScalar(W),nt.halfWidth.set(U.width*.5,0,0),nt.halfHeight.set(0,U.height*.5,0),i.rectArea[v]=nt,v++}else if(U.isPointLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),nt.distance=U.distance,nt.decay=U.decay,U.castShadow){let H=U.shadow,q=e.get(U);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=U.shadow.matrix,b++}i.point[p]=nt,p++}else if(U.isHemisphereLight){let nt=t.get(U);nt.skyColor.copy(U.color).multiplyScalar(W),nt.groundColor.copy(U.groundColor).multiplyScalar(W),i.hemi[S]=nt,S++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let E=i.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==p||E.spotLength!==_||E.rectAreaLength!==v||E.hemiLength!==S||E.numSunShadows!==x||E.numDirectionalShadows!==M||E.numPointShadows!==b||E.numSpotShadows!==g||E.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=v,i.point.length=p,i.hemi.length=S,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,E.sunLength=f,E.directionalLength=m,E.pointLength=p,E.spotLength=_,E.rectAreaLength=v,E.hemiLength=S,E.numSunShadows=x,E.numDirectionalShadows=M,E.numPointShadows=b,E.numSpotShadows=g,E.numSpotMaps=w,i.version=D_++)}function l(c,h){let d=0,u=0,f=0,x=0,y=0,m=0,p=h.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let S=c[_];if(S.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(S.isSpotLight){let M=i.spot[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),x++}else if(S.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function $d(n){let t=new F_(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function O_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $d(n),t.set(s,[o])):r>=a.length?(o=new $d(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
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
}`,k_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],V_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Kd=new ce,Ea=new O,vh=new O;function G_(n,t,e){let i=new $i,s=new Tt,r=new Tt,a=new Ee,o=new Ki,l=new Bo,c={},h=e.maxTextureSize,d={[yi]:Ke,[Ke]:yi,[Cn]:Cn},u=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:B_,fragmentShader:z_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new $e;x.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new At(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let p=this.type;this.render=function(b,g,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Vu&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vs);let C=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ms),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==this.type;U&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=b.length;z<W;z++){let j=b[z],V=j.shadow;if(V===void 0){ae("WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let nt=V.getFrameExtents();s.multiply(nt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,V.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=H,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===cr){if(j.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new un(s.x,s.y,{format:is,type:kn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),V.map.texture.name=j.name+".shadowMap",V.map.depthTexture=new Di(s.x,s.y,Mn),V.map.depthTexture.name=j.name+".shadowMapDepth",V.map.depthTexture.format=ci,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Fe,V.map.depthTexture.magFilter=Fe}else j.isPointLight?(V.map=new Ca(s.x),V.map.depthTexture=new $r(s.x,ni)):(V.map=new un(s.x,s.y),V.map.depthTexture=new Di(s.x,s.y,ni)),V.map.depthTexture.name=j.name+".shadowMap",V.map.depthTexture.format=ci,this.type===vs?(V.map.depthTexture.compareFunction=H?ch:lh,V.map.depthTexture.minFilter=hn,V.map.depthTexture.magFilter=hn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Fe,V.map.depthTexture.magFilter=Fe);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();j.isPointLight!==!0&&V.updateMatrices(j,w);let ot=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let xt=0;xt<q;xt++){let Zt=V.getCamera(xt);if(j.isPointLight){let D=V.camera,et=V.matrix,ut=j.distance||D.far;ut!==D.far&&(D.far=ut,D.updateProjectionMatrix()),Ea.setFromMatrixPosition(j.matrixWorld),D.position.copy(Ea),vh.copy(D.position),vh.add(k_[xt]),D.up.copy(V_[xt]),D.lookAt(vh),D.updateMatrixWorld(),et.makeTranslation(-Ea.x,-Ea.y,-Ea.z),Kd.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Kd,D.coordinateSystem,D.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,xt),n.clear();else{xt===0&&(n.setRenderTarget(V.map),n.clear());let D=V.getViewport(xt);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),F.viewport(a)}i=V.getFrustum(xt),S(g,w,Zt,j,ot,this.type)}V.isPointLightShadow!==!0&&this.type===cr&&_(V,w),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(C,E,L)};function _(b,g){let w=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new un(s.x,s.y,{format:is,type:kn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,w,u,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,w,f,y,null)}function v(b,g,w,C){let E=null,L=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=w.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=E.uuid,U=g.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let W=z[U];W===void 0&&(W=E.clone(),z[U]=W,g.addEventListener("dispose",M)),E=W}if(E.visible=g.visible,E.wireframe=g.wireframe,C===cr?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:d[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=n.properties.get(E);F.light=w}return E}function S(b,g,w,C,E,L){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===cr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let z=t.update(b),W=b.material;if(Array.isArray(W)){let j=z.groups;for(let V=0,nt=j.length;V<nt;V++){let H=j[V],q=W[H.materialIndex];if(q&&q.visible){let ot=v(b,q,C,L);b.onBeforeShadow(n,b,g,w,z,ot,H),n.renderBufferDirect(w,null,z,ot,b,H),b.onAfterShadow(n,b,g,w,z,ot,H)}}}else if(W.visible){let j=v(b,W,C,L);b.onBeforeShadow(n,b,g,w,z,j,null),n.renderBufferDirect(w,null,z,j,b,null),b.onAfterShadow(n,b,g,w,z,j,null)}}let U=b.children;for(let z=0,W=U.length;z<W;z++)S(U[z],g,w,C,E,L)}function M(b){b.target.removeEventListener("dispose",M);for(let w in c){let C=c[w],E=b.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function H_(n,t){function e(){let N=!1,it=new Ee,lt=null,dt=new Ee(0,0,0,0);return{setMask:function(Ct){lt!==Ct&&!N&&(n.colorMask(Ct,Ct,Ct,Ct),lt=Ct)},setLocked:function(Ct){N=Ct},setClear:function(Ct,Dt,se,yt,fe){fe===!0&&(Ct*=yt,Dt*=yt,se*=yt),it.set(Ct,Dt,se,yt),dt.equals(it)===!1&&(n.clearColor(Ct,Dt,se,yt),dt.copy(it))},reset:function(){N=!1,lt=null,dt.set(-1,0,0,0)}}}function i(){let N=!1,it=!1,lt=null,dt=null,Ct=null;return{setReversed:function(Dt){if(it!==Dt){let se=t.get("EXT_clip_control");Dt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),it=Dt;let yt=Ct;Ct=null,this.setClear(yt)}},getReversed:function(){return it},setTest:function(Dt){Dt?ft(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(Dt){lt!==Dt&&!N&&(n.depthMask(Dt),lt=Dt)},setFunc:function(Dt){if(it&&(Dt=Sd[Dt]),dt!==Dt){switch(Dt){case _o:n.depthFunc(n.NEVER);break;case yo:n.depthFunc(n.ALWAYS);break;case vo:n.depthFunc(n.LESS);break;case Qs:n.depthFunc(n.LEQUAL);break;case Mo:n.depthFunc(n.EQUAL);break;case So:n.depthFunc(n.GEQUAL);break;case bo:n.depthFunc(n.GREATER);break;case wo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=Dt}},setLocked:function(Dt){N=Dt},setClear:function(Dt){Ct!==Dt&&(Ct=Dt,it&&(Dt=1-Dt),n.clearDepth(Dt))},reset:function(){N=!1,lt=null,dt=null,Ct=null,it=!1}}}function s(){let N=!1,it=null,lt=null,dt=null,Ct=null,Dt=null,se=null,yt=null,fe=null;return{setTest:function(te){N||(te?ft(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(te){it!==te&&!N&&(n.stencilMask(te),it=te)},setFunc:function(te,Ft,he){(lt!==te||dt!==Ft||Ct!==he)&&(n.stencilFunc(te,Ft,he),lt=te,dt=Ft,Ct=he)},setOp:function(te,Ft,he){(Dt!==te||se!==Ft||yt!==he)&&(n.stencilOp(te,Ft,he),Dt=te,se=Ft,yt=he)},setLocked:function(te){N=te},setClear:function(te){fe!==te&&(n.clearStencil(te),fe=te)},reset:function(){N=!1,it=null,lt=null,dt=null,Ct=null,Dt=null,se=null,yt=null,fe=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],y=null,m=!1,p=null,_=null,v=null,S=null,M=null,b=null,g=null,w=new ee(0,0,0),C=0,E=!1,L=null,F=null,U=null,z=null,W=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,nt=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=nt>=1):H.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=nt>=2);let q=null,ot={},xt=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),D=new Ee().fromArray(xt),et=new Ee().fromArray(Zt);function ut(N,it,lt,dt){let Ct=new Uint8Array(4),Dt=n.createTexture();n.bindTexture(N,Dt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let se=0;se<lt;se++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(it+se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return Dt}let bt={};bt[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(n.DEPTH_TEST),a.setFunc(Qs),mt(!1),Lt(kc),ft(n.CULL_FACE),$(Ms);function ft(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Gt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function ve(N,it){return N===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===it&&u[n.READ_FRAMEBUFFER]===it?!1:(n.bindFramebuffer(n.FRAMEBUFFER,it),u[n.DRAW_FRAMEBUFFER]=it,u[n.READ_FRAMEBUFFER]=it,!0):u[N]===it?!1:(n.bindFramebuffer(N,it),u[N]=it,!0)}function Nt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),u[N]||null}function Jt(N,it){let lt=x,dt=!1;if(N){lt=f.get(it),lt===void 0&&(lt=[],f.set(it,lt));let Ct=N.textures;if(lt.length!==Ct.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let Dt=0,se=Ct.length;Dt<se;Dt++)lt[Dt]=n.COLOR_ATTACHMENT0+Dt;lt.length=Ct.length,dt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,dt=!0);dt&&n.drawBuffers(lt)}function Q(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let k={[Ss]:n.FUNC_ADD,[Hu]:n.FUNC_SUBTRACT,[Wu]:n.FUNC_REVERSE_SUBTRACT};k[Xu]=n.MIN,k[qu]=n.MAX;let K={[Yu]:n.ZERO,[Zu]:n.ONE,[Ju]:n.SRC_COLOR,[Xc]:n.SRC_ALPHA,[ed]:n.SRC_ALPHA_SATURATE,[ju]:n.DST_COLOR,[Ku]:n.DST_ALPHA,[$u]:n.ONE_MINUS_SRC_COLOR,[qc]:n.ONE_MINUS_SRC_ALPHA,[td]:n.ONE_MINUS_DST_COLOR,[Qu]:n.ONE_MINUS_DST_ALPHA,[nd]:n.CONSTANT_COLOR,[id]:n.ONE_MINUS_CONSTANT_COLOR,[sd]:n.CONSTANT_ALPHA,[rd]:n.ONE_MINUS_CONSTANT_ALPHA};function $(N,it,lt,dt,Ct,Dt,se,yt,fe,te){if(N===Ms){m===!0&&(Gt(n.BLEND),m=!1);return}if(m===!1&&(ft(n.BLEND),m=!0),N!==Gu){if(N!==p||te!==E){if((_!==Ss||M!==Ss)&&(n.blendEquation(n.FUNC_ADD),_=Ss,M=Ss),te)switch(N){case hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gc:n.blendFunc(n.ONE,n.ONE);break;case Hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:le("WebGLState: Invalid blending: ",N);break}else switch(N){case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hc:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",N);break}v=null,S=null,b=null,g=null,w.set(0,0,0),C=0,p=N,E=te}return}Ct=Ct||it,Dt=Dt||lt,se=se||dt,(it!==_||Ct!==M)&&(n.blendEquationSeparate(k[it],k[Ct]),_=it,M=Ct),(lt!==v||dt!==S||Dt!==b||se!==g)&&(n.blendFuncSeparate(K[lt],K[dt],K[Dt],K[se]),v=lt,S=dt,b=Dt,g=se),(yt.equals(w)===!1||fe!==C)&&(n.blendColor(yt.r,yt.g,yt.b,fe),w.copy(yt),C=fe),p=N,E=!1}function St(N,it){N.side===Cn?Gt(n.CULL_FACE):ft(n.CULL_FACE);let lt=N.side===Ke;it&&(lt=!lt),mt(lt),N.blending===hr&&N.transparent===!1?$(Ms):$(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let dt=N.stencilWrite;o.setTest(dt),dt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ut(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function Lt(N){N!==zu?(ft(n.CULL_FACE),N!==F&&(N===kc?n.cullFace(n.BACK):N===ku?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),F=N}function Mt(N){N!==U&&(V&&n.lineWidth(N),U=N)}function Ut(N,it,lt){N?(ft(n.POLYGON_OFFSET_FILL),(z!==it||W!==lt)&&(z=it,W=lt,a.getReversed()&&(it=-it,lt=-lt),n.polygonOffset(it,lt))):Gt(n.POLYGON_OFFSET_FILL)}function Bt(N){N?ft(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function ne(N){N===void 0&&(N=n.TEXTURE0+j-1),q!==N&&(n.activeTexture(N),q=N)}function P(N,it,lt){lt===void 0&&(q===null?lt=n.TEXTURE0+j-1:lt=q);let dt=ot[lt];dt===void 0&&(dt={type:void 0,texture:void 0},ot[lt]=dt),(dt.type!==N||dt.texture!==it)&&(q!==lt&&(n.activeTexture(lt),q=lt),n.bindTexture(N,it||bt[N]),dt.type=N,dt.texture=it)}function Qt(){let N=ot[q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function zt(){try{n.compressedTexImage2D(...arguments)}catch(N){le("WebGLState:",N)}}function oe(){try{n.compressedTexImage3D(...arguments)}catch(N){le("WebGLState:",N)}}function ct(){try{n.texSubImage2D(...arguments)}catch(N){le("WebGLState:",N)}}function xe(){try{n.texSubImage3D(...arguments)}catch(N){le("WebGLState:",N)}}function Kt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){le("WebGLState:",N)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){le("WebGLState:",N)}}function R(){try{n.texStorage2D(...arguments)}catch(N){le("WebGLState:",N)}}function T(){try{n.texStorage3D(...arguments)}catch(N){le("WebGLState:",N)}}function Z(){try{n.texImage2D(...arguments)}catch(N){le("WebGLState:",N)}}function pt(){try{n.texImage3D(...arguments)}catch(N){le("WebGLState:",N)}}function ht(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function Rt(N,it){d[N]!==it&&(n.pixelStorei(N,it),d[N]=it)}function It(N){D.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),D.copy(N))}function rt(N){et.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),et.copy(N))}function at(N,it){let lt=c.get(it);lt===void 0&&(lt=new WeakMap,c.set(it,lt));let dt=lt.get(N);dt===void 0&&(dt=n.getUniformBlockIndex(it,N.name),n.uniformBlockBinding(it,dt,dt),lt.set(N,dt))}function Et(N,it,lt){let Ct=c.get(it).get(N);l[Ct]!==lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ct,lt),l[Ct]=lt)}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,ot={},u={},l={},f=new WeakMap,x=[],y=null,m=!1,p=null,_=null,v=null,S=null,M=null,b=null,g=null,w=new ee(0,0,0),C=0,E=!1,L=null,F=null,U=null,z=null,W=null,D.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Gt,bindFramebuffer:ve,getBoundFramebuffer:Nt,drawBuffers:Jt,useProgram:Q,setBlending:$,setMaterial:St,setFlipSided:mt,setCullFace:Lt,setLineWidth:Mt,setPolygonOffset:Ut,setScissorTest:Bt,activeTexture:ne,bindTexture:P,unbindTexture:Qt,compressedTexImage2D:zt,compressedTexImage3D:oe,texImage2D:Z,texImage3D:pt,pixelStorei:Rt,getParameter:ht,updateUBOMapping:at,uniformBlockBinding:Et,texStorage2D:R,texStorage3D:T,texSubImage2D:ct,texSubImage3D:xe,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Vt,scissor:It,viewport:rt,reset:Ht}}function W_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,y=new FinalizationRegistry(R=>x.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,T){return m?new OffscreenCanvas(R,T):zr("canvas")}function _(R,T,Z){let pt=1,ht=Vt(R);if((ht.width>Z||ht.height>Z)&&(pt=Z/Math.max(ht.width,ht.height)),pt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Rt=Math.floor(pt*ht.width),It=Math.floor(pt*ht.height);u===void 0&&(u=p(Rt,It));let rt=T?p(Rt,It):u;return rt.width=Rt,rt.height=It,rt.getContext("2d").drawImage(R,0,0,Rt,It),ae("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Rt+"x"+It+")."),rt}else return"data"in R&&ae("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),R;return R}function v(R){return R.type===Mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,T,Z,pt,ht,Rt=!1){if(R!==null){if(n[R]!==void 0)return n[R];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let It;pt&&(It=t.get("EXT_texture_norm16"),It||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=T;if(T===n.RED&&(Z===n.FLOAT&&(rt=n.R32F),Z===n.HALF_FLOAT&&(rt=n.R16F),Z===n.UNSIGNED_BYTE&&(rt=n.R8),Z===n.UNSIGNED_SHORT&&It&&(rt=It.R16_EXT),Z===n.SHORT&&It&&(rt=It.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.R8UI),Z===n.UNSIGNED_SHORT&&(rt=n.R16UI),Z===n.UNSIGNED_INT&&(rt=n.R32UI),Z===n.BYTE&&(rt=n.R8I),Z===n.SHORT&&(rt=n.R16I),Z===n.INT&&(rt=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(rt=n.RG32F),Z===n.HALF_FLOAT&&(rt=n.RG16F),Z===n.UNSIGNED_BYTE&&(rt=n.RG8),Z===n.UNSIGNED_SHORT&&It&&(rt=It.RG16_EXT),Z===n.SHORT&&It&&(rt=It.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(rt=n.RG16UI),Z===n.UNSIGNED_INT&&(rt=n.RG32UI),Z===n.BYTE&&(rt=n.RG8I),Z===n.SHORT&&(rt=n.RG16I),Z===n.INT&&(rt=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),Z===n.UNSIGNED_INT&&(rt=n.RGB32UI),Z===n.BYTE&&(rt=n.RGB8I),Z===n.SHORT&&(rt=n.RGB16I),Z===n.INT&&(rt=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(rt=n.RGBA32UI),Z===n.BYTE&&(rt=n.RGBA8I),Z===n.SHORT&&(rt=n.RGBA16I),Z===n.INT&&(rt=n.RGBA32I)),T===n.RGB&&(Z===n.UNSIGNED_SHORT&&It&&(rt=It.RGB16_EXT),Z===n.SHORT&&It&&(rt=It.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),T===n.RGBA){let at=Rt?Br:we.getTransfer(ht);Z===n.FLOAT&&(rt=n.RGBA32F),Z===n.HALF_FLOAT&&(rt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(rt=at===De?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&It&&(rt=It.RGBA16_EXT),Z===n.SHORT&&It&&(rt=It.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function g(R,T){let Z;return R?T===null||T===ni||T===bs?Z=n.DEPTH24_STENCIL8:T===Mn?Z=n.DEPTH32F_STENCIL8:T===ns&&(Z=n.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ni||T===bs?Z=n.DEPTH_COMPONENT24:T===Mn?Z=n.DEPTH_COMPONENT32F:T===ns&&(Z=n.DEPTH_COMPONENT16),Z}function w(R,T){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==hn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=new WeakRef(R);i.get(R).__ref=T,x.add(T),y.register(R,T,T)}function E(R){let T=i.get(R).__ref;T!==void 0&&(x.delete(T),y.unregister(T))}function L(R){U(R.target)}function F(R){z(R.target)}function U(R){R.removeEventListener("dispose",L),E(R),j(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function z(R){R.removeEventListener("dispose",F),E(R),nt(R)}function W(){for(let R of x){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):U(T))}x.clear(),d.clear()}function j(R){let T=i.get(R);if(T.__webglInit===void 0)return;let Z=R.source,pt=f.get(Z);if(pt){let ht=pt[T.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&V(R),Object.keys(pt).length===0&&f.delete(Z)}i.remove(R)}function V(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let Z=R.source,pt=f.get(Z);delete pt[T.__cacheKey],a.memory.textures--}function nt(R){let T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=R.depthTexture;if(Z&&Z.renderTarget===R&&U(Z),R.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(T.__webglFramebuffer[ht]))for(let Rt=0;Rt<T.__webglFramebuffer[ht].length;Rt++)n.deleteFramebuffer(T.__webglFramebuffer[ht][Rt]);else n.deleteFramebuffer(T.__webglFramebuffer[ht]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ht])}else{if(Array.isArray(T.__webglFramebuffer))for(let ht=0;ht<T.__webglFramebuffer.length;ht++)n.deleteFramebuffer(T.__webglFramebuffer[ht]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ht=0;ht<T.__webglColorRenderbuffer.length;ht++)T.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ht]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let pt=R.textures;for(let ht=0,Rt=pt.length;ht<Rt;ht++){let It=i.get(pt[ht]);It.__webglTexture&&(n.deleteTexture(It.__webglTexture),a.memory.textures--),i.remove(pt[ht])}i.remove(R)}let H=0;function q(){H=0}function ot(){return H}function xt(R){H=R}function Zt(){let R=H;return R>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function D(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function et(R,T){let Z=i.get(R);if(R.isVideoTexture&&xe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Z.__version!==R.version){let pt=R.image;if(pt===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{$(Z,R,T);return}}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function ut(R,T){let Z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){$(Z,R,T);return}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function bt(R,T){let Z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){$(Z,R,T);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function ft(R,T){let Z=i.get(R);if(R.version>0&&Z.__version!==R.version){St(Z,R,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}let Gt={[Ji]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[Ao]:n.MIRRORED_REPEAT},ve={[Fe]:n.NEAREST,[Ko]:n.NEAREST_MIPMAP_NEAREST,[th]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[cd]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},Nt={[fd]:n.NEVER,[hh]:n.ALWAYS,[pd]:n.LESS,[lh]:n.LEQUAL,[md]:n.EQUAL,[ch]:n.GEQUAL,[gd]:n.GREATER,[xd]:n.NOTEQUAL};function Jt(R,T){let Z=T.magFilter,pt=T.minFilter;if(T.type===Mn&&T.format!==ci&&T.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((Z!==Fe||pt!==Fe&&pt!==Ko)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Fe,pt=pt!==Fe&&pt!==hn&&T.mipmaps.length>0?Ko:Fe),n.texParameteri(R,n.TEXTURE_WRAP_S,Gt[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Gt[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Gt[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ve[Z]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ve[pt]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fe||T.minFilter!==th&&T.minFilter!==Bi||T.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Q(R,T){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",L),C(T));let pt=T.source,ht=f.get(pt);ht===void 0&&(ht={},f.set(pt,ht));let Rt=D(T);if(Rt!==R.__cacheKey){ht[Rt]===void 0&&(ht[Rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ht[Rt].usedTimes++;let It=ht[R.__cacheKey];It!==void 0&&(ht[R.__cacheKey].usedTimes--,It.usedTimes===0&&V(T)),R.__cacheKey=Rt,R.__webglTexture=ht[Rt].texture}return Z}function k(R,T,Z){return Math.floor(Math.floor(R/Z)/T)}function K(R,T,Z,pt){let Rt=R.updateRanges;if(Rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Z,pt,T.data);else{Rt.sort((Ht,N)=>Ht.start-N.start);let It=0;for(let Ht=1;Ht<Rt.length;Ht++){let N=Rt[It],it=Rt[Ht],lt=N.start+N.count,dt=k(it.start,T.width,4),Ct=k(N.start,T.width,4);it.start<=lt+1&&dt===Ct&&k(it.start+it.count-1,T.width,4)===dt?N.count=Math.max(N.count,it.start+it.count-N.start):(++It,Rt[It]=it)}Rt.length=It+1;let rt=e.getParameter(n.UNPACK_ROW_LENGTH),at=e.getParameter(n.UNPACK_SKIP_PIXELS),Et=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ht=0,N=Rt.length;Ht<N;Ht++){let it=Rt[Ht],lt=Math.floor(it.start/4),dt=Math.ceil(it.count/4),Ct=lt%T.width,Dt=Math.floor(lt/T.width),se=dt,yt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(n.TEXTURE_2D,0,Ct,Dt,se,yt,Z,pt,T.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,rt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,at),e.pixelStorei(n.UNPACK_SKIP_ROWS,Et)}}function $(R,T,Z){let pt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=n.TEXTURE_3D);let ht=Q(R,T),Rt=T.source;e.bindTexture(pt,R.__webglTexture,n.TEXTURE0+Z);let It=i.get(Rt);if(Rt.version!==It.__version||ht===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let yt=we.getPrimaries(we.workingColorSpace),fe=T.colorSpace===zi?null:we.getPrimaries(T.colorSpace),te=T.colorSpace===zi||yt===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let at=_(T.image,!1,s.maxTextureSize);at=Kt(T,at);let Et=r.convert(T.format,T.colorSpace),Ht=r.convert(T.type),N=b(T.internalFormat,Et,Ht,T.normalized,T.colorSpace,T.isVideoTexture);Jt(pt,T);let it,lt=T.mipmaps,dt=T.isVideoTexture!==!0,Ct=It.__version===void 0||ht===!0,Dt=Rt.dataReady,se=w(T,at);if(T.isDepthTexture)N=g(T.format===Mi,T.type),Ct&&(dt?e.texStorage2D(n.TEXTURE_2D,1,N,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,N,at.width,at.height,0,Et,Ht,null));else if(T.isDataTexture)if(lt.length>0){dt&&Ct&&e.texStorage2D(n.TEXTURE_2D,se,N,lt[0].width,lt[0].height);for(let yt=0,fe=lt.length;yt<fe;yt++)it=lt[yt],dt?Dt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,it.width,it.height,Et,Ht,it.data):e.texImage2D(n.TEXTURE_2D,yt,N,it.width,it.height,0,Et,Ht,it.data);T.generateMipmaps=!1}else dt?(Ct&&e.texStorage2D(n.TEXTURE_2D,se,N,at.width,at.height),Dt&&K(T,at,Et,Ht)):e.texImage2D(n.TEXTURE_2D,0,N,at.width,at.height,0,Et,Ht,at.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){dt&&Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,N,lt[0].width,lt[0].height,at.depth);for(let yt=0,fe=lt.length;yt<fe;yt++)if(it=lt[yt],T.format!==Pn)if(Et!==null)if(dt){if(Dt)if(T.layerUpdates.size>0){let te=_h(it.width,it.height,T.format,T.type);for(let Ft of T.layerUpdates){let he=it.data.subarray(Ft*te/it.data.BYTES_PER_ELEMENT,(Ft+1)*te/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,Ft,it.width,it.height,1,Et,he)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,it.width,it.height,at.depth,Et,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,N,it.width,it.height,at.depth,0,it.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,it.width,it.height,at.depth,Et,Ht,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,N,it.width,it.height,at.depth,0,Et,Ht,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{dt&&Ct&&e.texStorage2D(n.TEXTURE_2D,se,N,lt[0].width,lt[0].height);for(let yt=0,fe=lt.length;yt<fe;yt++)it=lt[yt],T.format!==Pn?Et!==null?dt?Dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,it.width,it.height,Et,it.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,N,it.width,it.height,0,it.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Dt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,it.width,it.height,Et,Ht,it.data):e.texImage2D(n.TEXTURE_2D,yt,N,it.width,it.height,0,Et,Ht,it.data)}else if(T.isDataArrayTexture)if(dt){if(Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,N,at.width,at.height,at.depth),Dt)if(T.layerUpdates.size>0){let yt=_h(at.width,at.height,T.format,T.type);for(let fe of T.layerUpdates){let te=at.data.subarray(fe*yt/at.data.BYTES_PER_ELEMENT,(fe+1)*yt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,at.width,at.height,1,Et,Ht,te)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,Ht,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,at.width,at.height,at.depth,0,Et,Ht,at.data);else if(T.isData3DTexture)dt?(Ct&&e.texStorage3D(n.TEXTURE_3D,se,N,at.width,at.height,at.depth),Dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,Ht,at.data)):e.texImage3D(n.TEXTURE_3D,0,N,at.width,at.height,at.depth,0,Et,Ht,at.data);else if(T.isFramebufferTexture){if(Ct)if(dt)e.texStorage2D(n.TEXTURE_2D,se,N,at.width,at.height);else{let yt=at.width,fe=at.height;for(let te=0;te<se;te++)e.texImage2D(n.TEXTURE_2D,te,N,yt,fe,0,Et,Ht,null),yt>>=1,fe>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let yt=n.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==yt){yt.appendChild(at),d.add(T),yt.onpaint=he=>{let qe=he.changedElements;for(let Ln of d)qe.includes(Ln.image)&&(Ln.needsUpdate=!0)},yt.requestPaint();return}let fe;try{fe=yt.getElementImageDefaultSize(at)}catch(he){if(he.name!=="InvalidStateError")throw he;yt.requestPaint();return}let te=Math.ceil(fe.width),Ft=Math.ceil(fe.height);if(te===0||Ft===0)return;(Ct||R.__width!==te||R.__height!==Ft)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,te,Ft,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=te,R.__height=Ft),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,at,{width:te,height:Ft}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&Ct){let yt=Vt(lt[0]);e.texStorage2D(n.TEXTURE_2D,se,N,yt.width,yt.height)}for(let yt=0,fe=lt.length;yt<fe;yt++)it=lt[yt],dt?Dt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Et,Ht,it):e.texImage2D(n.TEXTURE_2D,yt,N,Et,Ht,it);T.generateMipmaps=!1}else if(dt){if(Ct){let yt=Vt(at);e.texStorage2D(n.TEXTURE_2D,se,N,yt.width,yt.height)}Dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Ht,at)}else e.texImage2D(n.TEXTURE_2D,0,N,Et,Ht,at);v(T)&&T.mipmapsAutoUpdate===!0&&S(pt),It.__version=Rt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function St(R,T,Z){if(T.image.length!==6)return;let pt=Q(R,T),ht=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Z);let Rt=i.get(ht);if(ht.version!==Rt.__version||pt===!0){e.activeTexture(n.TEXTURE0+Z);let It=we.getPrimaries(we.workingColorSpace),rt=T.colorSpace===zi?null:we.getPrimaries(T.colorSpace),at=T.colorSpace===zi||It===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Et=T.isCompressedTexture||T.image[0].isCompressedTexture,Ht=T.image[0]&&T.image[0].isDataTexture,N=[];for(let Ft=0;Ft<6;Ft++)!Et&&!Ht?N[Ft]=_(T.image[Ft],!0,s.maxCubemapSize):N[Ft]=Ht?T.image[Ft].image:T.image[Ft],N[Ft]=Kt(T,N[Ft]);let it=N[0],lt=r.convert(T.format,T.colorSpace),dt=r.convert(T.type),Ct=b(T.internalFormat,lt,dt,T.normalized,T.colorSpace),Dt=T.isVideoTexture!==!0,se=Rt.__version===void 0||pt===!0,yt=ht.dataReady,fe=w(T,it);Jt(n.TEXTURE_CUBE_MAP,T);let te;if(T.isDepthTexture){if(Ct=g(T.format===Mi,T.type),se)if(Dt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ct,it.width,it.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Ct,it.width,it.height,0,lt,dt,null)}else if(Et){Dt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Ct,it.width,it.height);for(let Ft=0;Ft<6;Ft++){te=N[Ft].mipmaps;for(let he=0;he<te.length;he++){let qe=te[he];T.format!==Pn?lt!==null?Dt?yt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,0,0,qe.width,qe.height,lt,qe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,Ct,qe.width,qe.height,0,qe.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,0,0,qe.width,qe.height,lt,dt,qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he,Ct,qe.width,qe.height,0,lt,dt,qe.data)}}}else{if(te=T.mipmaps,Dt&&se){te.length>0&&fe++;let Ft=Vt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Ct,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Ht){Dt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,N[Ft].width,N[Ft].height,lt,dt,N[Ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Ct,N[Ft].width,N[Ft].height,0,lt,dt,N[Ft].data);for(let he=0;he<te.length;he++){let Ln=te[he].image[Ft].image;Dt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,0,0,Ln.width,Ln.height,lt,dt,Ln.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,Ct,Ln.width,Ln.height,0,lt,dt,Ln.data)}}else{Dt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,lt,dt,N[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Ct,lt,dt,N[Ft]);for(let he=0;he<te.length;he++){let qe=te[he];Dt?yt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,0,0,lt,dt,qe.image[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,he+1,Ct,lt,dt,qe.image[Ft])}}}v(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Rt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function mt(R,T,Z,pt,ht,Rt){let It=r.convert(Z.format,Z.colorSpace),rt=r.convert(Z.type),at=b(Z.internalFormat,It,rt,Z.normalized,Z.colorSpace),Et=i.get(T),Ht=i.get(Z);if(Ht.__renderTarget=T,!Et.__hasExternalTextures){let N=Math.max(1,T.width>>Rt),it=Math.max(1,T.height>>Rt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,Rt,at,N,it,T.depth,0,It,rt,null):e.texImage2D(ht,Rt,at,N,it,0,It,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ct(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,ht,Ht.__webglTexture,0,oe(T)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,ht,Ht.__webglTexture,Rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(R,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let pt=T.depthTexture,ht=pt&&pt.isDepthTexture?pt.type:null,Rt=g(T.stencilBuffer,ht),It=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ct(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe(T),Rt,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe(T),Rt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,R)}else{let pt=T.textures;for(let ht=0;ht<pt.length;ht++){let Rt=pt[ht],It=r.convert(Rt.format,Rt.colorSpace),rt=r.convert(Rt.type),at=b(Rt.internalFormat,It,rt,Rt.normalized,Rt.colorSpace);ct(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe(T),at,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe(T),at,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,at,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(R,T,Z){let pt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=i.get(T.depthTexture);ht.__renderTarget=T;let Rt=pt?T.depthTexture.image[0]:T.depthTexture.image;(!ht.__webglTexture||Rt.width!==T.width||Rt.height!==T.height)&&(Rt.width=T.width,Rt.height=T.height,T.depthTexture.needsUpdate=!0),pt?ft(T.depthTexture,0):et(T.depthTexture,0);let It=ht.__webglTexture,rt=oe(T),at=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Et=T.depthTexture.format===Mi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ci)ct(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Et,at,It,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,Et,at,It,0);else if(T.depthTexture.format===Mi)ct(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Et,at,It,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,Et,at,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(R){let T=i.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let pt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pt){let ht=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pt.removeEventListener("dispose",ht)};pt.addEventListener("dispose",ht),T.__depthDisposeCallback=ht}T.__boundDepthTexture=pt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let pt=0;pt<6;pt++)Mt(T.__webglFramebuffer[pt],R,pt);else R.texture.mipmaps.length>0?Mt(T.__webglFramebuffer[0],R,0):Mt(T.__webglFramebuffer,R,0);else if(Z){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]===void 0)T.__webglDepthbuffer[pt]=n.createRenderbuffer(),Lt(T.__webglDepthbuffer[pt],R,!1);else{let ht=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=T.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Rt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Lt(T.__webglDepthbuffer,R,!1);else{let ht=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(R,T,Z){let pt=i.get(R);T!==void 0&&mt(pt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Ut(R)}function ne(R){let T=R.texture,Z=i.get(R),pt=i.get(T);R.addEventListener("dispose",F),C(R);let ht=R.textures,Rt=R.isWebGLCubeRenderTarget===!0,It=ht.length>1;if(It||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=T.version,a.memory.textures++),Rt){Z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(T.mipmaps.length>0){Z.__webglFramebuffer[rt]=[];for(let at=0;at<T.mipmaps.length;at++)Z.__webglFramebuffer[rt][at]=n.createFramebuffer()}else Z.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let rt=0;rt<T.mipmaps.length;rt++)Z.__webglFramebuffer[rt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(It)for(let rt=0,at=ht.length;rt<at;rt++){let Et=i.get(ht[rt]);Et.__webglTexture===void 0&&(Et.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let rt=0;rt<ht.length;rt++){let at=ht[rt];Z.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[rt]);let Et=r.convert(at.format,at.colorSpace),Ht=r.convert(at.type),N=b(at.internalFormat,Et,Ht,at.normalized,at.colorSpace,R.isXRRenderTarget===!0),it=oe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,N,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(Z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),Jt(n.TEXTURE_CUBE_MAP,T);for(let rt=0;rt<6;rt++)if(T.mipmaps.length>0)for(let at=0;at<T.mipmaps.length;at++)mt(Z.__webglFramebuffer[rt][at],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else mt(Z.__webglFramebuffer[rt],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);v(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(It){for(let rt=0,at=ht.length;rt<at;rt++){let Et=ht[rt],Ht=i.get(Et),N=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,Ht.__webglTexture),Jt(N,Et),mt(Z.__webglFramebuffer,R,Et,n.COLOR_ATTACHMENT0+rt,N,0),v(Et)&&S(N)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(rt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,pt.__webglTexture),Jt(rt,T),T.mipmaps.length>0)for(let at=0;at<T.mipmaps.length;at++)mt(Z.__webglFramebuffer[at],R,T,n.COLOR_ATTACHMENT0,rt,at);else mt(Z.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,rt,0);v(T)?S(rt):T.mipmaps.length>0&&n.texParameteri(rt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ut(R)}function P(R){let T=R.textures;for(let Z=0,pt=T.length;Z<pt;Z++){let ht=T[Z];if(v(ht)&&ht.mipmapsAutoUpdate===!0){let Rt=M(R),It=i.get(ht).__webglTexture;e.bindTexture(Rt,It),S(Rt),e.unbindTexture()}}}let Qt=[];function zt(R){if(R.samples>0){if(ct(R)===!1){let T=R.textures,Z=R.width,pt=R.height,ht=n.COLOR_BUFFER_BIT,Rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(R),rt=T.length>1;if(rt)for(let Et=0;Et<T.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Et=0;Et<T.length;Et++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let Ht=i.get(T[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ht,0)}n.blitFramebuffer(0,0,Z,pt,0,0,Z,pt,ht,n.NEAREST),l===!0&&(Qt.length=0,Qt.push(n.COLOR_ATTACHMENT0+Et),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Qt.push(Rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let Et=0;Et<T.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let Ht=i.get(T[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,Ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function oe(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let T=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xe(R){let T=a.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Kt(R,T){let Z=R.colorSpace,pt=R.format,ht=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Z!==Or&&Z!==zi&&(we.getTransfer(Z)===De?(pt!==Pn||ht!==In)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",Z)),T}function Vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=q,this.getTextureUnits=ot,this.setTextureUnits=xt,this.setTexture2D=et,this.setTexture2DArray=ut,this.setTexture3D=bt,this.setTextureCube=ft,this.rebindTextures=Bt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ct,this.dispose=W}function X_(n,t){function e(i,s=zi){let r,a=we.getTransfer(s);if(i===In)return n.UNSIGNED_BYTE;if(i===jo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===eh)return n.BYTE;if(i===nh)return n.SHORT;if(i===ns)return n.UNSIGNED_SHORT;if(i===Qo)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===rh)return n.ALPHA;if(i===ah)return n.RGB;if(i===Pn)return n.RGBA;if(i===ci)return n.DEPTH_COMPONENT;if(i===Mi)return n.DEPTH_STENCIL;if(i===el)return n.RED;if(i===nl)return n.RED_INTEGER;if(i===is)return n.RG;if(i===il)return n.RG_INTEGER;if(i===ur)return n.RGBA_INTEGER;if(i===va||i===Ma||i===Sa||i===ba)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===rl||i===al||i===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===cl||i===hl||i===ul||i===dl||i===wa||i===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ll||i===cl)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ul)return r.COMPRESSED_R11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wa)return r.COMPRESSED_RG11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pl||i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===Ml||i===Sl||i===bl||i===wl||i===Al||i===Tl||i===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ml)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Cl||i===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rl)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pl||i===Ll||i===Aa||i===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new En({vertexShader:q_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends hi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null,y=typeof XRWebGLBinding<"u",m=new Rh,p={},_=e.getContextAttributes(),v=null,S=null,M=[],b=[],g=new Tt,w=null,C=null,E=new yn;E.viewport=new Ee;let L=new yn;L.viewport=new Ee;let F=[E,L],U=new Jo,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let et=M[D];return et===void 0&&(et=new nr,M[D]=et),et.getTargetRaySpace()},this.getControllerGrip=function(D){let et=M[D];return et===void 0&&(et=new nr,M[D]=et),et.getGripSpace()},this.getHand=function(D){let et=M[D];return et===void 0&&(et=new nr,M[D]=et),et.getHandSpace()};function j(D){let et=b.indexOf(D.inputSource);if(et===-1)return;let ut=M[et];ut!==void 0&&(ut.update(D.inputSource,D.frame,c||a),ut.dispatchEvent({type:D.type,data:D.inputSource}))}function V(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",nt);for(let D=0;D<M.length;D++){let et=b[D];et!==null&&(b[D]=null,M[D].disconnect(et))}z=null,W=null,m.reset();for(let D in p)delete p[D];if(t.setRenderTarget(v),f=null,u=null,d=null,s=null,S=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),C!==null){let D=C.camera;D.fov=C.fov,D.zoom=C.zoom,D.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,i.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,i.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",V),s.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,bt=null,ft=null;_.depth&&(ft=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=_.stencil?Mi:ci,bt=_.stencil?bs:ni);let Gt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new un(u.textureWidth,u.textureHeight,{format:Pn,type:In,depthTexture:new Di(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ut={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new un(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(D){for(let et=0;et<D.removed.length;et++){let ut=D.removed[et],bt=b.indexOf(ut);bt>=0&&(b[bt]=null,M[bt].disconnect(ut))}for(let et=0;et<D.added.length;et++){let ut=D.added[et],bt=b.indexOf(ut);if(bt===-1){for(let Gt=0;Gt<M.length;Gt++)if(Gt>=b.length){b.push(ut),bt=Gt;break}else if(b[Gt]===null){b[Gt]=ut,bt=Gt;break}if(bt===-1)break}let ft=M[bt];ft&&ft.connect(ut)}}function H(D,et){et===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(et.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let et=D.near,ut=D.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),U.near=L.near=E.near=et,U.far=L.far=E.far=ut,(z!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,W=U.far),U.layers.mask=D.layers.mask|6,E.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let bt=D.parent,ft=U.cameras;H(U,bt);for(let Gt=0;Gt<ft.length;Gt++)H(ft[Gt],bt);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&D.isPerspectiveCamera&&(C={camera:D,fov:D.fov,zoom:D.zoom}),q(D,U,bt)};function q(D,et,ut){ut===null?D.matrix.copy(et.matrixWorld):(D.matrix.copy(ut.matrixWorld),D.matrix.invert(),D.matrix.multiply(et.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(et.projectionMatrix),D.projectionMatrixInverse.copy(et.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Eo*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(D){l=D,u!==null&&(u.fixedFoveation=D),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(D){return p[D]};let ot=null;function xt(D,et){if(h=et.getViewerPose(c||a),x=et,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let bt=!1;ut.length!==U.cameras.length&&(U.cameras.length=0,bt=!0);for(let Nt=0;Nt<ut.length;Nt++){let Jt=ut[Nt],Q=null;if(f!==null)Q=f.getViewport(Jt);else{let K=d.getViewSubImage(u,Jt);Q=K.viewport,Nt===0&&(t.setRenderTargetTextures(S,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(S))}let k=F[Nt];k===void 0&&(k=new yn,k.layers.enable(Nt),k.viewport=new Ee,F[Nt]=k),k.matrix.fromArray(Jt.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(Jt.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(Q.x,Q.y,Q.width,Q.height),Nt===0&&(U.matrix.copy(k.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),bt===!0&&U.cameras.push(k)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Nt=d.getDepthInformation(ut[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(ft&&ft.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Nt=0;Nt<ut.length;Nt++){let Jt=ut[Nt].camera;if(Jt){let Q=p[Jt];Q||(Q=new Kr,p[Jt]=Q);let k=d.getCameraImage(Jt);Q.sourceTexture=k}}}}for(let ut=0;ut<M.length;ut++){let bt=b[ut],ft=M[ut];bt!==null&&ft!==void 0&&ft.update(bt,et,c||a)}ot&&ot(D,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),x=null}let Zt=new Qd;Zt.setAnimationLoop(xt),this.setAnimationLoop=function(D){ot=D},this.dispose=function(){}}},Z_=new ce,cf=new de;cf.set(-1,0,0,0,1,0,0,0,1);function J_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,mh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,v,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,S=_.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(cf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $_(n,t,e,i){let s={},r={};function a(_,v){let S=v.program;i.uniformBlockBinding(_,S,s[_.id])}function o(_,v){let S=s[_.id];S===void 0&&(x(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",m));let M=v.program;i.updateUBOMapping(_,M);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let v=n.createBuffer(),S=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(_){let v=s[_.id],S=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,g=S.length;b<g;b++){let w=S[b];if(Array.isArray(w))for(let C=0,E=w.length;C<E;C++)h(w[C],b,C,M);else h(w,b,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,v,S,M){if(u(_,v,S,M)===!0){let b=_.__offset,g=_.value;if(Array.isArray(g)){let w=0;for(let C=0;C<g.length;C++){let E=g[C],L=y(E,!0);d(E,_.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function d(_,v,S){typeof _=="number"||typeof _=="boolean"?v[S]=_:_.isMatrix3?(v[S]=_.elements[0],v[S+1]=_.elements[1],v[S+2]=_.elements[2],v[S+3]=0,v[S+4]=_.elements[3],v[S+5]=_.elements[4],v[S+6]=_.elements[5],v[S+7]=0,v[S+8]=_.elements[6],v[S+9]=_.elements[7],v[S+10]=_.elements[8],v[S+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-S),S):_.toArray(v,S)}function u(_,v,S,M){let b=_.value,g=v+"_"+S;if(Array.isArray(b)){M[g]===void 0&&(M[g]=[]);let w=M[g],C=!1;for(let E=0;E<b.length;E++)f(b[E],w,E)===!0&&(C=!0);return C}return f(b,M,g)}function f(_,v,S){if(v[S]===void 0)return typeof _=="number"||typeof _=="boolean"?v[S]=_:ArrayBuffer.isView(_)?v[S]=_.slice():v[S]=_.clone(),!0;{let M=v[S];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return v[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function x(_){let v=_.uniforms,S=0,M=16;for(let g=0,w=v.length;g<w;g++){let C=Array.isArray(v[g])?v[g]:[v[g]];for(let E=0,L=C.length;E<L;E++){let F=C[E],U=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(v[g])||Array.isArray(F.value),W=S;for(let V=0,nt=U.length;V<nt;V++){let H=U[V],q=y(H,z),ot=S%M,xt=ot%q.boundary,Zt=ot+xt;S+=xt,Zt!==0&&M-Zt<q.storage&&(S+=M-Zt),V===0&&(W=S),S+=q.storage}let j=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new j((S-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}let b=S%M;return b>0&&(S+=M-b),_.__size=S,_.__cache={},this}function y(_,v){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(_){let v=_.target;v.removeEventListener("dispose",m),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var K_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function Q_(){return Si===null&&(Si=new mi(K_,16,16,is,kn),Si.name="DFG_LUT",Si.minFilter=hn,Si.magFilter=hn,Si.wrapS=li,Si.wrapT=li,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var zl=class{constructor(t={}){let{canvas:e=yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=In}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let y=f,m=new Set([ur,il,nl]),p=new Set([In,ni,ns,bs,jo,tl]),_=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,b=null,g=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,F=null,U=null,z=null,W=null;this._outputColorSpace=cn;let j=0,V=0,nt=null,H=-1,q=null,ot=new Ee,xt=new Ee,Zt=null,D=new ee(0),et=0,ut=e.width,bt=e.height,ft=1,Gt=null,ve=null,Nt=new Ee(0,0,ut,bt),Jt=new Ee(0,0,ut,bt),Q=!1,k=new $i,K=new Po,$=!1,St=!1,mt=new ce,Lt=new O,Mt=new Ee,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function ne(){return nt===null?ft:1}let P=i;function Qt(A,I){return e.getContext(A,I)}let zt,oe,ct,xe,Kt,Vt,R,T,Z,pt,ht,Rt,It,rt,at,Et,Ht,N,it,lt,dt,Ct,Dt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),P===null){let I="webgl2";if(P=Qt(I,A),P===null)throw Qt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(A){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),le("WebGLRenderer: "+A.message),A}function se(){zt=new cx(P),zt.init(),dt=new X_(P,zt),oe=new Qg(P,zt,t,dt),ct=new H_(P,zt),oe.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),U=P.createFramebuffer(),z=P.createFramebuffer(),W=P.createFramebuffer(),xe=new dx(P),Kt=new C_,Vt=new W_(P,zt,ct,Kt,oe,dt,xe),R=new lx(E),T=new um(P),Ct=new $g(P,T),Z=new hx(P,T,xe,Ct),pt=new px(P,Z,T,Ct,xe),N=new fx(P,oe,Vt),at=new jg(Kt),ht=new R_(E,R,zt,oe,Ct,at),Rt=new J_(E,Kt),It=new P_,rt=new O_(zt),Ht=new Jg(E,R,ct,pt,x,l),Et=new G_(E,pt,oe),Dt=new $_(P,xe,oe,ct),it=new Kg(P,zt,xe),lt=new ux(P,zt,xe),xe.programs=ht.programs,E.capabilities=oe,E.extensions=zt,E.properties=Kt,E.renderLists=It,E.shadowMap=Et,E.state=ct,E.info=xe}y!==In&&(C=new gx(y,e.width,e.height,o,s,r));let yt=new Ch(E,P);this.xr=yt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=zt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=zt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(A){A===void 0||A===ft||(ft=A,this.setSize(ut,bt,!1))},this.getSize=function(A){return A.set(ut,bt)},this.setSize=function(A,I,X=!0){if(yt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=A,bt=I,e.width=Math.floor(A*ft),e.height=Math.floor(I*ft),X===!0&&(e.style.width=A+"px",e.style.height=I+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,I)},this.getDrawingBufferSize=function(A){return A.set(ut*ft,bt*ft).floor()},this.setDrawingBufferSize=function(A,I,X){ut=A,bt=I,ft=X,e.width=Math.floor(A*X),e.height=Math.floor(I*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,I)},this.setEffects=function(A){if(y===In){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let I=0;I<A.length;I++)if(A[I].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ot)},this.getViewport=function(A){return A.copy(Nt)},this.setViewport=function(A,I,X,G){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,I,X,G),ct.viewport(ot.copy(Nt).multiplyScalar(ne()).round())},this.getScissor=function(A){return A.copy(Jt)},this.setScissor=function(A,I,X,G){A.isVector4?Jt.set(A.x,A.y,A.z,A.w):Jt.set(A,I,X,G),ct.scissor(xt.copy(Jt).multiplyScalar(ne()).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(A){ct.setScissorTest(Q=A)},this.setOpaqueSort=function(A){Gt=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(A=!0,I=!0,X=!0){let G=0;if(A){let Y=!1;if(nt!==null){let vt=nt.texture.format;Y=m.has(vt)}if(Y){let vt=nt.texture.type,Ot=p.has(vt),wt=Ht.getClearColor(),Pt=Ht.getClearAlpha(),Xt=wt.r,Wt=wt.g,ue=wt.b;Ot?(_[0]=Xt,_[1]=Wt,_[2]=ue,_[3]=Pt,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=Xt,v[1]=Wt,v[2]=ue,v[3]=Pt,P.clearBufferiv(P.COLOR,0,v))}else G|=P.COLOR_BUFFER_BIT}I&&(G|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),C!==null&&C.dispose(),Ht.dispose(),It.dispose(),rt.dispose(),Vt.dispose(),Kt.dispose(),R.dispose(),pt.dispose(),Z.dispose(),Ct.dispose(),Dt.dispose(),ht.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Vn),yt.removeEventListener("sessionend",Ds),si.stop()};function fe(A){A.preventDefault(),dh("WebGLRenderer: Context Lost."),L=!0}function te(){dh("WebGLRenderer: Context Restored."),L=!1;let A=xe.autoReset,I=Et.enabled,X=Et.autoUpdate,G=Et.needsUpdate,Y=Et.type;se(),xe.autoReset=A,Et.enabled=I,Et.autoUpdate=X,Et.needsUpdate=G,Et.type=Y}function Ft(A){le("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function he(A){let I=A.target;I.removeEventListener("dispose",he),qe(I)}function qe(A){Ln(A),Kt.remove(A)}function Ln(A){let I=Kt.get(A).programs;I!==void 0&&(I.forEach(function(X){ht.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&ht.releaseShaderCache(A))}this.renderBufferDirect=function(A,I,X,G,Y,vt){I===null&&(I=Ut);let Ot=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,wt=tt(A,I,X,G,Y);ct.setMaterial(G,Ot);let Pt=X.index,Xt=1;if(G.wireframe===!0){if(Pt=Z.getWireframeAttribute(X),Pt===void 0)return;Xt=2}let Wt=X.drawRange,ue=X.attributes.position,$t=Wt.start*Xt,pe=(Wt.start+Wt.count)*Xt;vt!==null&&($t=Math.max($t,vt.start*Xt),pe=Math.min(pe,(vt.start+vt.count)*Xt)),Pt!==null?($t=Math.max($t,0),pe=Math.min(pe,Pt.count)):ue!=null&&($t=Math.max($t,0),pe=Math.min(pe,ue.count));let Ue=pe-$t;if(Ue<0||Ue===1/0)return;Ct.setup(Y,G,wt,X,Pt);let Pe,Re=it;if(Pt!==null&&(Pe=T.get(Pt),Re=lt,Re.setIndex(Pe)),Y.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*ne()),Re.setMode(P.LINES)):Re.setMode(P.TRIANGLES);else if(Y.isLine){let on=G.linewidth;on===void 0&&(on=1),ct.setLineWidth(on*ne()),Y.isLineSegments?Re.setMode(P.LINES):Y.isLineLoop?Re.setMode(P.LINE_LOOP):Re.setMode(P.LINE_STRIP)}else Y.isPoints?Re.setMode(P.POINTS):Y.isSprite&&Re.setMode(P.TRIANGLES);if(Y.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let on=Y._multiDrawStarts,jt=Y._multiDrawCounts,An=Y._multiDrawCount,Ne=Pt?T.get(Pt).bytesPerElement:1,os=Kt.get(G).currentProgram.getUniforms();for(let gn=0;gn<An;gn++)os.setValue(P,"_gl_DrawID",gn),Re.render(on[gn]/Ne,jt[gn])}else if(Y.isInstancedMesh)Re.renderInstances($t,Ue,Y.count);else if(X.isInstancedBufferGeometry){let on=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,jt=Math.min(X.instanceCount,on);Re.renderInstances($t,Ue,jt)}else Re.render($t,Ue)};function fn(A,I,X,G){F!==null&&A.isNodeMaterial&&F.setObject(G,A),$===!0&&at.setState(A,X,!1),A.transparent===!0&&A.side===Cn&&A.forceSinglePass===!1?(A.side=Ke,A.needsUpdate=!0,Hi(A,I,G),A.side=yi,A.needsUpdate=!0,Hi(A,I,G),A.side=Cn):Hi(A,I,G)}this.compile=function(A,I,X=null){X===null&&(X=A),F!==null&&F.renderStart(A,I,X),b=rt.get(X),b.init(I),w.push(b),X.traverseVisible(function(Y){Y.isLight&&Y.layers.test(I.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),A!==X&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(I.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),St=this.localClippingEnabled,$=at.init(this.clippingPlanes,St),$===!0&&at.setGlobalState(this.clippingPlanes,I),F!==null&&Et.render(b.state.shadowsArray,X,I);let G=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let vt=Y.material;if(vt)if(Array.isArray(vt))for(let Ot=0;Ot<vt.length;Ot++){let wt=vt[Ot];fn(wt,X,I,Y),G.add(wt)}else fn(vt,X,I,Y),G.add(vt)}),b=w.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(A,I,X=null){let G=this.compile(A,I,X);return new Promise(Y=>{function vt(){if(G.forEach(function(Ot){let Pt=Kt.get(Ot).currentProgram;(Pt===void 0||Pt.isReady())&&G.delete(Ot)}),G.size===0){Y(A);return}setTimeout(vt,10)}zt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let an=null;function br(A){an&&an(A)}function Vn(){si.stop()}function Ds(){si.start()}let si=new Qd;si.setAnimationLoop(br),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(A){an=A,yt.setAnimationLoop(A),A===null?si.stop():si.start()},yt.addEventListener("sessionstart",Vn),yt.addEventListener("sessionend",Ds),this.render=function(A,I){if(I!==void 0&&I.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(A,I);let X=yt.enabled===!0&&yt.isPresenting===!0,G=C!==null&&(nt===null||X)&&C.begin(E,nt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(I),I=yt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,I,nt),b=rt.get(A,w.length),b.init(I),b.state.textureUnits=Vt.getTextureUnits(),w.push(b),mt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?K.setFromArrayCamera(I):k.setFromProjectionMatrix(mt,Hn,I.reversedDepth),St=this.localClippingEnabled,$=at.init(this.clippingPlanes,St),M=It.get(A,g.length),M.init(),g.push(M),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Ot=E.xr.getDepthSensingMesh();Ot!==null&&Us(Ot,I,-1/0,E.sortObjects)}Us(A,I,0,E.sortObjects),M.finish(),F!==null&&F.updateLights(b.state.lightsArray),E.sortObjects===!0&&M.sort(Gt,ve),Bt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Bt&&Ht.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),$===!0&&at.beginShadows();let Y=b.state.shadowsArray;if(Et.render(Y,A,I),$===!0&&at.endShadows(),(G&&C.hasRenderPass())===!1){let Ot=M.opaque,wt=M.transmissive;if(b.setupLights(),I.isArrayCamera){let Pt=I.cameras;if(wt.length>0)for(let Xt=0,Wt=Pt.length;Xt<Wt;Xt++){let ue=Pt[Xt];Nn(Ot,wt,A,ue)}Bt&&Ht.render(A);for(let Xt=0,Wt=Pt.length;Xt<Wt;Xt++){let ue=Pt[Xt];rs(M,A,ue,ue.viewport)}}else wt.length>0&&Nn(Ot,wt,A,I),Bt&&Ht.render(A),rs(M,A,I)}nt!==null&&V===0&&(Vt.updateMultisampleRenderTarget(nt),Vt.updateRenderTargetMipmap(nt)),G&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,I),Ct.resetDefaultState(),H=-1,q=null,w.pop(),w.length>0?(b=w[w.length-1],Vt.setTextureUnits(b.state.textureUnits),$===!0&&at.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?M=g[g.length-1]:M=null,F!==null&&F.renderEnd()};function Us(A,I,X,G){if(A.visible===!1)return;if(A.layers.test(I.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(I);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Ot=I.isArrayCamera?K:k;if(!A.frustumCulled||A.intersectsFrustum(Ot)){G&&Mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(mt);let wt=pt.update(A),Pt=A.material;Pt.visible&&M.push(A,wt,Pt,X,Mt.z,null,I)}}else if(A.isMesh||A.isLine||A.isPoints){let Ot=I.isArrayCamera?K:k;if(!A.frustumCulled||A.intersectsFrustum(Ot)){let wt=pt.update(A),Pt=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Mt.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Mt.copy(wt.boundingSphere.center)),Mt.applyMatrix4(A.matrixWorld).applyMatrix4(mt)),Array.isArray(Pt)){let Xt=wt.groups;for(let Wt=0,ue=Xt.length;Wt<ue;Wt++){let $t=Xt[Wt],pe=Pt[$t.materialIndex];pe&&pe.visible&&M.push(A,wt,pe,X,Mt.z,$t,I)}}else Pt.visible&&M.push(A,wt,Pt,X,Mt.z,null,I)}}}let vt=A.children;for(let Ot=0,wt=vt.length;Ot<wt;Ot++)Us(vt[Ot],I,X,G)}function rs(A,I,X,G){let{opaque:Y,transmissive:vt,transparent:Ot}=A;b.setupLightsView(X),$===!0&&at.setGlobalState(E.clippingPlanes,X),G&&ct.viewport(ot.copy(G)),Y.length>0&&as(Y,I,X),vt.length>0&&as(vt,I,X),Ot.length>0&&as(Ot,I,X),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Nn(A,I,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let $t=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new un(1,1,{generateMipmaps:!0,type:$t?kn:In,minFilter:Bi,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let vt=b.state.transmissionRenderTarget[G.id],Ot=G.viewport||ot;vt.setSize(Ot.z*E.transmissionResolutionScale,Ot.w*E.transmissionResolutionScale);let wt=E.getRenderTarget(),Pt=E.getActiveCubeFace(),Xt=E.getActiveMipmapLevel();E.setRenderTarget(vt),E.getClearColor(D),et=E.getClearAlpha(),et<1&&E.setClearColor(16777215,.5),E.clear(),Bt&&Ht.render(X);let Wt=E.toneMapping;E.toneMapping=vi;let ue=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),$===!0&&at.setGlobalState(E.clippingPlanes,G),as(A,X,G),Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let pe=0,Ue=I.length;pe<Ue;pe++){let Pe=I[pe],{object:Re,geometry:on,material:jt,group:An}=Pe;if(jt.side===Cn&&Re.layers.test(G.layers)){let Ne=jt.side;jt.side=Ke,jt.needsUpdate=!0,wr(Re,X,G,on,jt,An),jt.side=Ne,jt.needsUpdate=!0,$t=!0}}$t===!0&&(Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt))}E.setRenderTarget(wt,Pt,Xt),E.setClearColor(D,et),ue!==void 0&&(G.viewport=ue),E.toneMapping=Wt}function as(A,I,X){let G=I.isScene===!0?I.overrideMaterial:null;for(let Y=0,vt=A.length;Y<vt;Y++){let Ot=A[Y],{object:wt,geometry:Pt,group:Xt}=Ot,Wt=Ot.material;Wt.allowOverride===!0&&G!==null&&(Wt=G),wt.layers.test(X.layers)&&wr(wt,I,X,Pt,Wt,Xt)}}function wr(A,I,X,G,Y,vt){F!==null&&Y.isNodeMaterial&&F.setObject(A,Y),A.onBeforeRender(E,I,X,G,Y,vt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(E,I,X,G,A,vt),Y.transparent===!0&&Y.side===Cn&&Y.forceSinglePass===!1?(Y.side=Ke,Y.needsUpdate=!0,E.renderBufferDirect(X,I,G,Y,A,vt),Y.side=yi,Y.needsUpdate=!0,E.renderBufferDirect(X,I,G,Y,A,vt),Y.side=Cn):E.renderBufferDirect(X,I,G,Y,A,vt),A.onAfterRender(E,I,X,G,Y,vt)}function Fs(A){let I=0;for(let X of A)X.texture!==null&&I++;return I}function Hi(A,I,X){I.isScene!==!0&&(I=Ut);let G=Kt.get(A),Y=b.state.lights,vt=b.state.shadowsArray,Ot=Y.state.version,wt=ht.getParameters(A,Y.state,vt,I,X,b.state.lightProbeGridArray),Pt=ht.getProgramCacheKey(wt),Xt=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?I.environment:null,G.fog=I.fog;let Wt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=R.get(A.envMap||G.environment,Wt),G.envMapRotation=G.environment!==null&&A.envMap===null?I.environmentRotation:A.envMapRotation,Xt===void 0&&(A.addEventListener("dispose",he),Xt=new Map,G.programs=Xt,G.programVariants=new Map);let ue=Xt.get(Pt);if(ue!==void 0){if(G.currentProgram===ue&&G.lightsStateVersion===Ot)return B(A,wt),ue}else wt.uniforms=ht.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,X,wt),A.onBeforeCompile(wt,E),ue=ht.acquireProgram(wt,Pt),Xt.set(Pt,ue),G.uniforms=wt.uniforms;let $t=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($t.clippingPlanes=at.uniform),B(A,wt),G.needsLights=_t(A),G.lightsStateVersion=Ot,G.needsLights&&($t.ambientLightColor.value=Y.state.ambient,$t.sunLights.value=Y.state.sun,$t.sunLightShadows.value=Y.state.sunShadow,$t.directionalLights.value=Y.state.directional,$t.directionalLightShadows.value=Y.state.directionalShadow,$t.spotLights.value=Y.state.spot,$t.spotLightShadows.value=Y.state.spotShadow,$t.rectAreaLights.value=Y.state.rectArea,$t.ltc_1.value=Y.state.rectAreaLTC1,$t.ltc_2.value=Y.state.rectAreaLTC2,$t.pointLights.value=Y.state.point,$t.pointLightShadows.value=Y.state.pointShadow,$t.hemisphereLights.value=Y.state.hemi,$t.sunShadowMatrix.value=Y.state.sunShadowMatrix,$t.sunShadowCascade.value=Y.state.sunShadowCascade,$t.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,$t.spotLightMatrix.value=Y.state.spotLightMatrix,$t.spotLightMap.value=Y.state.spotLightMap,$t.pointShadowMatrix.value=Y.state.pointShadowMatrix),G.numLightProbeGrids=Fs(b.state.lightProbeGridArray),G.currentProgram=ue,G.uniformsList=null,ue}function Ba(A,I,X,G,Y){let vt=Kt.get(A),Ot=vt.currentProgram.id+","+G+","+Y,wt=vt.programVariants.get(Ot);return wt===void 0?(wt=Hi(A,I,X),vt.programVariants.set(Ot,wt)):(vt.currentProgram=wt,vt.uniformsList=null,vt.outputColorSpace=G,vt.toneMapping=Y),wt}function He(A){if(A.uniformsList===null){let I=A.currentProgram.getUniforms();A.uniformsList=dr.seqWithValue(I.seq,A.uniforms)}return A.uniformsList}function B(A,I){let X=Kt.get(A);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function tt(A,I,X,G,Y){I.isScene!==!0&&(I=Ut),Vt.resetTextureUnits();let vt=I.fog,Ot=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?I.environment:null,wt=nt===null?E.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:we.workingColorSpace,Pt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Xt=R.get(G.envMap||Ot,Pt),Wt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ue=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),$t=!!X.morphAttributes.position,pe=!!X.morphAttributes.normal,Ue=!!X.morphAttributes.color,Pe=vi;G.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Pe=E.toneMapping);let Re=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,on=Re!==void 0?Re.length:0,jt=Kt.get(G),An=b.state.lights;if($===!0&&(St===!0||A!==q)){let Ve=A===q&&G.id===H;at.setState(G,A,Ve)}let Ne=!1,os=!1;G.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==An.state.version||Y.isBatchedMesh&&jt.batching===!1||!Y.isBatchedMesh&&jt.batching===!0||Y.isBatchedMesh&&jt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&jt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&jt.instancing===!1||!Y.isInstancedMesh&&jt.instancing===!0||Y.isSkinnedMesh&&jt.skinning===!1||!Y.isSkinnedMesh&&jt.skinning===!0||Y.isInstancedMesh&&jt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&jt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&jt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&jt.instancingMorph===!1&&Y.morphTexture!==null||jt.envMap!==Xt||G.fog===!0&&jt.fog!==vt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==at.numPlanes||jt.numIntersection!==at.numIntersection)||jt.vertexAlphas!==Wt||jt.vertexTangents!==ue||jt.morphTargets!==$t||jt.morphNormals!==pe||jt.morphColors!==Ue||jt.morphTargetsCount!==on||jt.numLightProbeGrids!==Fs(b.state.lightProbeGridArray)?Ne=!0:(jt.outputColorSpace!==wt||jt.toneMapping!==Pe)&&(os=!0):(Ne=!0,jt.__version=G.version);let gn=jt.currentProgram;(Ne===!0||os===!0)&&(gn=os===!0?Ba(G,I,Y,wt,Pe):Hi(G,I,Y),F&&G.isNodeMaterial&&F.onUpdateProgram(G,gn,jt));let za=!1,Wi=!1,ls=!1,Ce=gn.getUniforms(),ln=jt.uniforms;if(ct.useProgram(gn.program)&&(za=!0,Wi=!0,ls=!0),G.id!==H&&(H=G.id,Wi=!0),za||q!==A){ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ce.setValue(P,"projectionMatrix",A.projectionMatrix),Ce.setValue(P,"viewMatrix",A.matrixWorldInverse);let nn=Ce.map.cameraPosition;nn!==void 0&&nn.setValue(P,Lt.setFromMatrixPosition(A.matrixWorld)),oe.logarithmicDepthBuffer&&Ce.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ce.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,Wi=!0,ls=!0)}if(jt.needsLights&&(An.state.sunShadowMap.length>0&&Ce.setValue(P,"sunShadowMap",An.state.sunShadowMap,Vt),An.state.directionalShadowMap.length>0&&Ce.setValue(P,"directionalShadowMap",An.state.directionalShadowMap,Vt),An.state.spotShadowMap.length>0&&Ce.setValue(P,"spotShadowMap",An.state.spotShadowMap,Vt),An.state.pointShadowMap.length>0&&Ce.setValue(P,"pointShadowMap",An.state.pointShadowMap,Vt)),Y.isSkinnedMesh){Ce.setOptional(P,Y,"bindMatrix"),Ce.setOptional(P,Y,"bindMatrixInverse");let Ve=Y.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Ce.setValue(P,"boneTexture",Ve.boneTexture,Vt))}Y.isBatchedMesh&&(Ce.setOptional(P,Y,"batchingTexture"),Ce.setValue(P,"batchingTexture",Y._matricesTexture,Vt),Ce.setOptional(P,Y,"batchingIdTexture"),Ce.setValue(P,"batchingIdTexture",Y._indirectTexture,Vt),Ce.setOptional(P,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ce.setValue(P,"batchingColorTexture",Y._colorsTexture,Vt));let Zn=X.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&N.update(Y,X,gn),(Wi||jt.receiveShadow!==Y.receiveShadow)&&(jt.receiveShadow=Y.receiveShadow,Ce.setValue(P,"receiveShadow",Y.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&I.environment!==null&&(ln.envMapIntensity.value=I.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Q_()),Wi){if(Ce.setValue(P,"toneMappingExposure",E.toneMappingExposure),jt.needsLights&&st(ln,ls),vt&&G.fog===!0&&Rt.refreshFogUniforms(ln,vt),Rt.refreshMaterialUniforms(ln,G,ft,bt,b.state.transmissionRenderTarget[A.id]),jt.needsLights&&jt.numLightProbeGrids>0){let Ve=S,nn=0;for(let ri of b.state.lightProbeGridArray)ri.texture!==null&&(Ve.textures[nn]=ri.texture,Ve.min[nn]=ri.boundingBox.min,Ve.max[nn]=ri.boundingBox.max,Ve.resolution[nn]=ri.resolution,Ve.intensity[nn]=ri.intensity,nn++);for(let ri in Ve)Ve[ri].length=nn;ln.probesSH.value=Ve.textures,ln.probesMin.value=Ve.min,ln.probesMax.value=Ve.max,ln.probesResolution.value=Ve.resolution,ln.probesIntensity.value=Ve.intensity}dr.upload(P,He(jt),ln,Vt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(dr.upload(P,He(jt),ln,Vt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ce.setValue(P,"center",Y.center),Ce.setValue(P,"modelViewMatrix",Y.modelViewMatrix),Ce.setValue(P,"normalMatrix",Y.normalMatrix),Ce.setValue(P,"modelMatrix",Y.matrixWorld),G.uniformsGroups!==void 0){let Ve=G.uniformsGroups;for(let nn=0,ri=Ve.length;nn<ri;nn++){let jh=Ve[nn];Dt.update(jh,gn),Dt.bind(jh,gn)}}return gn}function st(A,I){A.ambientLightColor.needsUpdate=I,A.sunLights.needsUpdate=I,A.sunLightShadows.needsUpdate=I,A.directionalLights.needsUpdate=I,A.directionalLightShadows.needsUpdate=I,A.pointLights.needsUpdate=I,A.pointLightShadows.needsUpdate=I,A.spotLights.needsUpdate=I,A.spotLightShadows.needsUpdate=I,A.rectAreaLights.needsUpdate=I,A.hemisphereLights.needsUpdate=I}function _t(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(A,I,X){let G=Kt.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Kt.get(A.texture).__webglTexture=I,Kt.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,I){let X=Kt.get(A);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(A,I=0,X=0){nt=A,j=I,V=X;let G=null,Y=!1,vt=!1;if(A){let wt=Kt.get(A);if(wt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(P.FRAMEBUFFER,wt.__webglFramebuffer),ot.copy(A.viewport),xt.copy(A.scissor),Zt=A.scissorTest,ct.viewport(ot),ct.scissor(xt),ct.setScissorTest(Zt),H=-1;return}else if(wt.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(wt.__hasExternalTextures)Vt.rebindTextures(A,Kt.get(A.texture).__webglTexture,Kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Wt=A.depthTexture;if(wt.__boundDepthTexture!==Wt){if(Wt!==null&&Kt.has(Wt)&&(A.width!==Wt.image.width||A.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}let Pt=A.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(vt=!0);let Xt=Kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xt[I])?G=Xt[I][X]:G=Xt[I],Y=!0):A.samples>0&&Vt.useMultisampledRTT(A)===!1?G=Kt.get(A).__webglMultisampledFramebuffer:Array.isArray(Xt)?G=Xt[X]:G=Xt,ot.copy(A.viewport),xt.copy(A.scissor),Zt=A.scissorTest}else ot.copy(Nt).multiplyScalar(ft).round(),xt.copy(Jt).multiplyScalar(ft).round(),Zt=Q;if(X!==0&&(G=U),ct.bindFramebuffer(P.FRAMEBUFFER,G)&&ct.drawBuffers(A,G),ct.viewport(ot),ct.scissor(xt),ct.setScissorTest(Zt),Y){let wt=Kt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,wt.__webglTexture,X)}else if(vt){let wt=I;for(let Pt=0;Pt<A.textures.length;Pt++){let Xt=Kt.get(A.textures[Pt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pt,Xt.__webglTexture,X,wt)}}else if(A!==null&&X!==0){let wt=Kt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wt.__webglTexture,X)}H=-1};function qt(A){let I=Kt.get(A);return(I.__readFormat!==A.format||I.__readType!==A.type)&&(I.__readFormat=A.format,I.__readType=A.type,I.__formatReadable=oe.textureFormatReadable(A.format),I.__typeReadable=oe.textureTypeReadable(A.type)),I}this.readRenderTargetPixels=function(A,I,X,G,Y,vt,Ot,wt=0){if(!(A&&A.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(Pt=Pt[Ot]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Xt=ct.getBoundFramebuffer(P.READ_FRAMEBUFFER);ct.bindFramebuffer(P.READ_FRAMEBUFFER,Pt);try{let Wt=A.textures[wt],ue=Wt.format,$t=Wt.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+wt);let pe=qt(Wt);if(pe.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=A.width-G&&X>=0&&X<=A.height-Y&&P.readPixels(I,X,G,Y,dt.convert(ue),dt.convert($t),vt)}finally{ct.bindFramebuffer(P.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(A,I,X,G,Y,vt,Ot,wt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(Pt=Pt[Ot]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(I>=0&&I<=A.width-G&&X>=0&&X<=A.height-Y){let Xt=ct.getBoundFramebuffer(P.READ_FRAMEBUFFER);ct.bindFramebuffer(P.READ_FRAMEBUFFER,Pt);let Wt=A.textures[wt],ue=Wt.format,$t=Wt.type;A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+wt);let pe=qt(Wt);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ue),P.bufferData(P.PIXEL_PACK_BUFFER,vt.byteLength,P.STREAM_READ),P.readPixels(I,X,G,Y,dt.convert(ue),dt.convert($t),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(P.READ_FRAMEBUFFER,Xt);let Pe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Md(P,Pe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ue),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,vt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ue),P.deleteSync(Pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,I=null,X=0){let G=Math.pow(2,-X),Y=Math.floor(A.image.width*G),vt=Math.floor(A.image.height*G),Ot=I!==null?I.x:0,wt=I!==null?I.y:0;Vt.setTexture2D(A,0),ct.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,Ot,wt,Y,vt),ct.unbindTexture()},this.copyTextureToTexture=function(A,I,X=null,G=null,Y=0,vt=0){let Ot,wt,Pt,Xt,Wt,ue,$t,pe,Ue,Pe=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(X!==null)Ot=X.max.x-X.min.x,wt=X.max.y-X.min.y,Pt=X.isBox3?X.max.z-X.min.z:1,Xt=X.min.x,Wt=X.min.y,ue=X.isBox3?X.min.z:0;else{let Ce=Math.pow(2,-Y);Ot=Math.floor(A.width*Ce),wt=Math.floor(A.height*Ce),A.isDataArrayTexture?Pt=Pe.depth:A.isData3DTexture?Pt=Math.floor(Pe.depth*Ce):Pt=1,Xt=0,Wt=0,ue=0}G!==null?($t=G.x,pe=G.y,Ue=G.z):($t=0,pe=0,Ue=0);let Re=dt.convert(I.format),on=dt.convert(I.type),jt;I.isData3DTexture?(Vt.setTexture3D(I,0),jt=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Vt.setTexture2DArray(I,0),jt=P.TEXTURE_2D_ARRAY):(Vt.setTexture2D(I,0),jt=P.TEXTURE_2D),ct.activeTexture(P.TEXTURE0),ct.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),ct.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ct.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let An=ct.getParameter(P.UNPACK_ROW_LENGTH),Ne=ct.getParameter(P.UNPACK_IMAGE_HEIGHT),os=ct.getParameter(P.UNPACK_SKIP_PIXELS),gn=ct.getParameter(P.UNPACK_SKIP_ROWS),za=ct.getParameter(P.UNPACK_SKIP_IMAGES);ct.pixelStorei(P.UNPACK_ROW_LENGTH,Pe.width),ct.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pe.height),ct.pixelStorei(P.UNPACK_SKIP_PIXELS,Xt),ct.pixelStorei(P.UNPACK_SKIP_ROWS,Wt),ct.pixelStorei(P.UNPACK_SKIP_IMAGES,ue);let Wi=A.isDataArrayTexture||A.isData3DTexture,ls=I.isDataArrayTexture||I.isData3DTexture;if(A.isDepthTexture){let Ce=Kt.get(A),ln=Kt.get(I),Zn=Kt.get(Ce.__renderTarget),Ve=Kt.get(ln.__renderTarget);ct.bindFramebuffer(P.READ_FRAMEBUFFER,Zn.__webglFramebuffer),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let nn=0;nn<Pt;nn++)Wi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Kt.get(A).__webglTexture,Y,ue+nn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Kt.get(I).__webglTexture,vt,Ue+nn)),P.blitFramebuffer(Xt,Wt,Xt+Ot,Wt+wt,$t,pe,$t+Ot,pe+wt,P.DEPTH_BUFFER_BIT,P.NEAREST);ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Kt.has(A)){let Ce=Kt.get(A),ln=Kt.get(I);ct.bindFramebuffer(P.READ_FRAMEBUFFER,z),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,W);for(let Zn=0;Zn<Pt;Zn++)Wi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ce.__webglTexture,Y,ue+Zn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ce.__webglTexture,Y),ls?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ln.__webglTexture,vt,Ue+Zn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ln.__webglTexture,vt),Y!==0?P.blitFramebuffer(Xt,Wt,Xt+Ot,Wt+wt,$t,pe,$t+Ot,pe+wt,P.COLOR_BUFFER_BIT,P.NEAREST):ls?P.copyTexSubImage3D(jt,vt,$t,pe,Ue+Zn,Xt,Wt,Ot,wt):P.copyTexSubImage2D(jt,vt,$t,pe,Xt,Wt,Ot,wt);ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ls?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(jt,vt,$t,pe,Ue,Ot,wt,Pt,Re,on,Pe.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(jt,vt,$t,pe,Ue,Pe.width,Pe.height,Pt,Re,Pe.data):P.texSubImage3D(jt,vt,$t,pe,Ue,Ot,wt,Pt,Re,on,Pe):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,vt,$t,pe,Ot,wt,Re,on,Pe.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,vt,$t,pe,Pe.width,Pe.height,Re,Pe.data):P.texSubImage2D(P.TEXTURE_2D,vt,$t,pe,Ot,wt,Re,on,Pe);ct.pixelStorei(P.UNPACK_ROW_LENGTH,An),ct.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ne),ct.pixelStorei(P.UNPACK_SKIP_PIXELS,os),ct.pixelStorei(P.UNPACK_SKIP_ROWS,gn),ct.pixelStorei(P.UNPACK_SKIP_IMAGES,za),vt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(jt),ct.unbindTexture()},this.initRenderTarget=function(A){Kt.get(A).__webglFramebuffer===void 0&&Vt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Vt.setTextureCube(A,0):A.isData3DTexture?Vt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Vt.setTexture2DArray(A,0):Vt.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){j=0,V=0,nt=null,ct.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Gl=class extends ti{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Fn;t.deleteAttribute("uv");let e=new Se({side:Ke}),i=new Se,s=new ga(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new At(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Zr(t,i,6),o=new vn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new At(t,gr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new At(t,gr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new At(t,gr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new At(t,gr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new At(t,gr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new At(t,gr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function gr(n){return new ua({color:0,emissive:16777215,emissiveIntensity:n})}var Oh={};$f(Oh,{A0:()=>Be,CHA:()=>Af,IX:()=>Da,J0:()=>je,MAU:()=>Je,N0:()=>bn,XG:()=>en,anhnguoi:()=>Dh,degiay:()=>Nh,docnguoi:()=>Xl,docxuong:()=>Tf,nguoi:()=>Fh,xongnguoi:()=>Uh});var xr=2048,Ze=null;function hf({P:n,Q:t,si:e,sw:i,n:s,S:r,dfine:a,dmax:o,mat:l,giu:c}){let h=Array.from({length:s},()=>[]),d=t.length/4;for(let M=0;M<d;M++)for(let b=0;b<4;b++){let g=t[M*4+b],w=t[M*4+(b+1)%4];h[g].includes(w)||h[g].push(w),h[w].includes(g)||h[w].push(g)}let u=new Uint32Array(s+1),f=0;for(let M=0;M<s;M++)u[M]=f,f+=h[M].length;u[s]=f;let x=new Uint16Array(f);for(let M=0,b=0;M<s;M++)for(let g of h[M])x[b++]=g;let y=[];for(let M=0;M<s;M++)c[M]<.98&&y.push(M);Ze={P:n,Q:t,si:e,sw:i,n:s,m:d,S:r,dfine:a,dmax:o,dau:u,ke:x,giu:c,dong:Uint16Array.from(y),a:new Float32Array(s*3),b:new Float32Array(s*3),N:new Float32Array(s*3),del:new Float32Array(s*3),p0:new Float32Array(s*3),x:new Float32Array(s),y:[0,1,2].map(()=>new Float32Array(r.n1)),N1:new Float32Array(r.n1*3),T:l,dv:new Float32Array(s*3)},Ze.p0.set(n),uf(Ze.p0),df(Ze.a);let{a:m,N:p,del:_}=Ze,v=[0,0,0],S=[0,0,0];for(let M of Ze.dong){ff(m,p,M,v,S);let b=M*3,g=n[b]-m[b],w=n[b+1]-m[b+1],C=n[b+2]-m[b+2];_[b]=g*p[b]+w*p[b+1]+C*p[b+2],_[b+1]=g*v[0]+w*v[1]+C*v[2],_[b+2]=g*S[0]+w*S[1]+C*S[2]}return Ze}var j_=26;function uf(n){let{a:t,b:e,dau:i,ke:s,dong:r}=Ze;t.set(n),e.set(n);for(let a=0;a<j_;a++){for(let l=0;l<r.length;l++){let c=r[l],h=i[c],d=i[c+1],u=1/(d-h),f=0,x=0,y=0;for(let p=h;p<d;p++){let _=s[p]*3;f+=t[_],x+=t[_+1],y+=t[_+2]}let m=c*3;e[m]=f*u,e[m+1]=x*u,e[m+2]=y*u}let o=t;t=e,e=o}Ze.a=t,Ze.b=e}function df(n){let{Q:t,m:e,N:i,n:s}=Ze;i.fill(0);for(let r=0;r<e;r++){let a=t[r*4]*3,o=t[r*4+1]*3,l=t[r*4+2]*3,c=t[r*4+3]*3,h=n[l]-n[a],d=n[l+1]-n[a+1],u=n[l+2]-n[a+2],f=n[c]-n[o],x=n[c+1]-n[o+1],y=n[c+2]-n[o+2],m=d*y-u*x,p=u*f-h*y,_=h*x-d*f;for(let v of[a,o,l,c])i[v]+=m,i[v+1]+=p,i[v+2]+=_}for(let r=0;r<s*3;r+=3){let a=1/(Math.sqrt(i[r]*i[r]+i[r+1]*i[r+1]+i[r+2]*i[r+2])||1);i[r]*=a,i[r+1]*=a,i[r+2]*=a}}function ff(n,t,e,i,s){let r=e*3,a=Ze.ke[Ze.dau[e]]*3,o=t[r],l=t[r+1],c=t[r+2],h=n[a]-n[r],d=n[a+1]-n[r+1],u=n[a+2]-n[r+2],f=h*o+d*l+u*c;h-=f*o,d-=f*l,u-=f*c;let x=1/(Math.sqrt(h*h+d*d+u*u)||1);i[0]=h*x,i[1]=d*x,i[2]=u*x,s[0]=l*i[2]-c*i[1],s[1]=c*i[0]-o*i[2],s[2]=o*i[1]-l*i[0]}var We=new Float32Array(1536);function Ih(n,t,e){let{P:i,si:s,sw:r,n:a,p0:o,giu:l,del:c,dong:h}=Ze,d=n.length/4;for(let p=0;p<d;p++){let _=p*4,v=n[_],S=n[_+1],M=n[_+2],b=n[_+3],g=p*12;We[g]=1-2*(S*S+M*M),We[g+1]=2*(v*S-b*M),We[g+2]=2*(v*M+b*S),We[g+3]=t[p*3],We[g+4]=2*(v*S+b*M),We[g+5]=1-2*(v*v+M*M),We[g+6]=2*(S*M-b*v),We[g+7]=t[p*3+1],We[g+8]=2*(v*M-b*S),We[g+9]=2*(S*M+b*v),We[g+10]=1-2*(v*v+S*S),We[g+11]=t[p*3+2]}for(let p=0;p<a;p++){let _=p*3,v=i[_],S=i[_+1],M=i[_+2],b=0,g=0,w=0;for(let C=0;C<4;C++){let E=r[p*4+C];if(E===0)continue;let L=s[p*4+C]*12;b+=E*(We[L]*v+We[L+1]*S+We[L+2]*M+We[L+3]),g+=E*(We[L+4]*v+We[L+5]*S+We[L+6]*M+We[L+7]),w+=E*(We[L+8]*v+We[L+9]*S+We[L+10]*M+We[L+11])}o[_]=b,o[_+1]=g,o[_+2]=w}uf(o);let u=Ze.a;df(u);let f=Ze.N,x=[0,0,0],y=[0,0,0],m=Ze.b;m.set(o);for(let p=0;p<h.length;p++){let _=h[p];ff(u,f,_,x,y);let v=_*3,S=l[_],M=1-S;for(let b=0;b<3;b++)m[v+b]=o[v+b]*S+M*(u[v+b]+f[v+b]*c[v]+x[b]*c[v+1]+y[b]*c[v+2])}return e&&e.length&&ty(m,e),m}function ty(n,t){let{n:e,dv:i,dau:s,ke:r}=Ze,a=0;i.fill(0);for(let l of t){let c=l.inv,h=l.mat,[d,u,f]=l.b,x=l.r,y=d-x,m=u-x,p=f-x;for(let _=0;_<e;_++){let v=_*3,S=n[v],M=n[v+1],b=n[v+2],g=c[0]*S+c[4]*M+c[8]*b+c[12];if(g>d||g<-d)continue;let w=c[1]*S+c[5]*M+c[9]*b+c[13];if(w>u||w<-u)continue;let C=c[2]*S+c[6]*M+c[10]*b+c[14];if(C>f||C<-f)continue;let E=Math.abs(g)-y,L=Math.abs(w)-m,F=Math.abs(C)-p,U=Math.max(E,0),z=Math.max(L,0),W=Math.max(F,0),j=Math.hypot(U,z,W),V=j+Math.min(Math.max(E,L,F),0)-x;if(V>=0||V<-.075)continue;let nt=0,H=0,q=0;j>1e-6?(nt=U/j*Math.sign(g),H=z/j*Math.sign(w),q=W/j*Math.sign(C)):l.truc===1||L>=E&&L>=F?H=Math.sign(w):E>=F?nt=Math.sign(g):q=Math.sign(C);let ot=-V+6e-4;i[v]+=(h[0]*nt+h[4]*H+h[8]*q)*ot,i[v+1]+=(h[1]*nt+h[5]*H+h[9]*q)*ot,i[v+2]+=(h[2]*nt+h[6]*H+h[10]*q)*ot,a=1}}if(!a)return;let o=Ze.a;for(let l=0;l<2;l++){o.set(i);for(let c=0;c<e;c++){let h=c*3;if(i[h]||i[h+1]||i[h+2])continue;let d=0,u=0,f=0,x=0;for(let y=s[c];y<s[c+1];y++){let m=r[y]*3;d+=i[m],u+=i[m+1],f+=i[m+2],x++}o[h]=d/x*.55,o[h+1]=u/x*.55,o[h+2]=f/x*.55}i.set(o)}for(let l=0;l<e*3;l++)n[l]+=i[l]}function ey(n){let{S:t,x:e,y:i,n:s,dfine:r,dmax:a,T:o,N1:l}=Ze,c=t.n1,[h,d,u]=i;for(let y=0;y<3;y++){for(let m=0;m<s;m++)e[m]=n[m*3+y];t.out(e,i[y])}let f=()=>{l.fill(0);for(let y=0;y<o.length;y+=3){let m=o[y],p=o[y+1],_=o[y+2],v=h[p]-h[m],S=d[p]-d[m],M=u[p]-u[m],b=h[_]-h[m],g=d[_]-d[m],w=u[_]-u[m],C=S*w-M*g,E=M*b-v*w,L=v*g-S*b,F=m*3;l[F]+=C,l[F+1]+=E,l[F+2]+=L,F=p*3,l[F]+=C,l[F+1]+=E,l[F+2]+=L,F=_*3,l[F]+=C,l[F+1]+=E,l[F+2]+=L}for(let y=0;y<c*3;y+=3){let m=1/(Math.sqrt(l[y]*l[y]+l[y+1]*l[y+1]+l[y+2]*l[y+2])||1);l[y]*=m,l[y+1]*=m,l[y+2]*=m}};f();let x=a/127;for(let y=0;y<c;y++){let m=r[y]*x;m&&(h[y]+=l[y*3]*m,d[y]+=l[y*3+1]*m,u[y]+=l[y*3+2]*m)}f()}function*Hl(n){let t=Ze.S.n1,e=Math.ceil(t/xr),i=n.length,s=[9,9,9],r=[-9,-9,-9],a=[];for(let x of n){let y=Ih(x.q,x.t,x.dem).slice();a.push(y);for(let m=0;m<y.length;m++){let p=m%3;y[m]<s[p]&&(s[p]=y[m]),y[m]>r[p]&&(r[p]=y[m])}yield 0}s=s.map(x=>x-.03),r=r.map(x=>x+.03);let o=s.map((x,y)=>65535/(r[y]-x)),l=new Uint16Array(xr*e*i*4),[c,h,d]=Ze.y,u=Ze.N1;for(let x=0;x<i;x++){ey(a[x]);let y=x*xr*e*4;for(let m=0;m<t;m++,y+=4){l[y]=(c[m]-s[0])*o[0],l[y+1]=(h[m]-s[1])*o[1],l[y+2]=(d[m]-s[2])*o[2];let p=u[m*3],_=u[m*3+1],v=u[m*3+2],S=1/(Math.abs(p)+Math.abs(_)+Math.abs(v)||1),M=p*S,b=_*S;if(v<0){let g=M;M=(1-Math.abs(b))*(g>=0?1:-1),b=(1-Math.abs(g))*(b>=0?1:-1)}l[y+3]=((M*.5+.5)*255+.5|0)<<8|((b*.5+.5)*255+.5|0)}yield 1}let f=new mi(l,xr,e*i,ur,ns);return f.internalFormat="RGBA16UI",f.minFilter=f.magFilter=Fe,f.generateMipmaps=!1,f.unpackAlignment=8,f.needsUpdate=!0,f.onUpdate=()=>{f.image.data=null},{tex:f,K:i,R:e,lo:s,co:r.map((x,y)=>x-s[y]),tho:a}}var Wl=`uniform highp usampler2D uG;uniform vec3 uLo,uCo3;uniform vec4 uGi;
vec3 giaima(uint p){vec2 e=vec2(float(p>>8u),float(p&255u))/127.5-1.;vec3 v=vec3(e,1.-abs(e.x)-abs(e.y));float t=max(-v.z,0.);v.x+=v.x>=0.?-t:t;v.y+=v.y>=0.?-t:t;return normalize(v);}
void layda(int i,out vec3 p,out vec3 n){int R=int(uGi.z);ivec2 a=ivec2(i%${xr},i/${xr});uvec4 A=texelFetch(uG,a+ivec2(0,int(uGi.x)*R),0),B=texelFetch(uG,a+ivec2(0,int(uGi.y)*R),0);p=uLo+mix(vec3(A.xyz),vec3(B.xyz),uGi.w)/65535.*uCo3;n=normalize(mix(giaima(A.w),giaima(B.w),uGi.w));}`;var ny=n=>{let t=atob(n),e=t.length,i=new Uint8Array(e);for(let s=0;s<e;s++)i[s]=t.charCodeAt(s);return i},bf=n=>{let t=ny(n.b).buffer,e={};for(let i in n.mang){let[s,r,a]=n.mang[i];e[i]=s==="u2"?new Uint16Array(t,r,a):s==="i1"?new Int8Array(t,r,a):new Uint8Array(t,r,a)}return e},Lh=(n,t)=>{let e=n.length,i=new Float32Array(e);for(let s=0;s<e;s++){let r=s%3;i[s]=t.lo[r]+n[s]/65535*(t.hi[r]-t.lo[r])}return i},wf=n=>{let t=n.length/2,e=new Float32Array(t*3);for(let i=0;i<t;i++){let s=n[i*2]/127,r=n[i*2+1]/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let l=s;s=(1-Math.abs(r))*(s>=0?1:-1),r=(1-Math.abs(l))*(r>=0?1:-1)}let o=Math.hypot(s,r,a)||1;e[i*3]=s/o,e[i*3+1]=r/o,e[i*3+2]=a/o}return e},pf=(n,t)=>{let e=new Float32Array(n.length);for(let i=0;i<t.length;i+=3){let s=t[i]*3,r=t[i+1]*3,a=t[i+2]*3,o=n[r]-n[s],l=n[r+1]-n[s+1],c=n[r+2]-n[s+2],h=n[a]-n[s],d=n[a+1]-n[s+1],u=n[a+2]-n[s+2],f=l*u-c*d,x=c*h-o*u,y=o*d-l*h;for(let m of[s,r,a])e[m]+=f,e[m+1]+=x,e[m+2]+=y}for(let i=0;i<e.length;i+=3){let s=Math.hypot(e[i],e[i+1],e[i+2])||1;e[i]/=s,e[i+1]/=s,e[i+2]/=s}return e};function iy(n,t){let e=n.length/4,i=new Float64Array(e*4);for(let M=0;M<e;M++)for(let b=0;b<4;b++){let g=n[M*4+b],w=n[M*4+(b+1)%4];i[M*4+b]=g<w?g*65536+w:w*65536+g}let s=i.slice().sort(),r=[];for(let M=0;M<s.length;M++)(M===0||s[M]!==s[M-1])&&r.push(s[M]);let a=r.length,o=new Map;r.forEach((M,b)=>o.set(M,b));let l=new Uint32Array(e*4),c=new Uint32Array(a),h=new Uint32Array(a),d=new Int32Array(a*2).fill(-1),u=new Uint8Array(a);for(let M=0;M<a;M++)c[M]=Math.floor(r[M]/65536),h[M]=r[M]%65536;for(let M=0;M<e*4;M++){let b=l[M]=o.get(i[M]);u[b]<2&&(d[b*2+u[b]]=M>>2),u[b]++}let f=new Uint16Array(t),x=new Uint16Array(t),y=new Uint8Array(t);for(let M=0;M<a;M++)f[c[M]]++,f[h[M]]++,u[M]===1&&(y[c[M]]=1,y[h[M]]=1);for(let M=0;M<n.length;M++)x[n[M]]++;let m=t+a+e,p=new Uint16Array(e*16),_=0;for(let M=0;M<4;M++)for(let b=0;b<e;b++)p[_++]=n[b*4+M],p[_++]=t+l[b*4+M],p[_++]=t+a+b,p[_++]=t+l[b*4+(M+3)%4];let v=new Float32Array(e);return{n1:m,q:p,out:(M,b)=>{for(let g=0;g<e;g++){let w=g*4;b[t+a+g]=v[g]=(M[n[w]]+M[n[w+1]]+M[n[w+2]]+M[n[w+3]])*.25}for(let g=0;g<t;g++)b[g]=y[g]?.75*M[g]:(f[g]-3)/f[g]*M[g];for(let g=0;g<e;g++)for(let w=0;w<4;w++){let C=n[g*4+w];y[C]||(b[C]+=v[g]/(f[C]*x[C]))}for(let g=0;g<a;g++){let w=c[g],C=h[g],E=(M[w]+M[C])*.5;u[g]===1?(b[t+g]=E,b[w]+=.125*M[C],b[C]+=.125*M[w]):b[t+g]=.5*E+.25*(v[d[g*2]]+v[d[g*2+1]]),y[w]||(b[w]+=2/(f[w]*f[w])*E),y[C]||(b[C]+=2/(f[C]*f[C])*E)}return b},e0:c,e1:h,ne:a}}var mf=n=>{let t=new Uint16Array(n.length/4*6);for(let e=0,i=0;e<n.length;e+=4)t[i++]=n[e],t[i++]=n[e+1],t[i++]=n[e+2],t[i++]=n[e],t[i++]=n[e+2],t[i++]=n[e+3];return t},bn,Be,en=[],Af=[],je={},Da={},_r=null,Nh=()=>{if(_r)return _r;let n=bn.H.giay,t=Be.giay_p.length/3,e=[];_r={L:[],R:[]};for(let i=0;i<t;i++){let s=[0,1,2].map(a=>n.lo[a]+Be.giay_p[i*3+a]/65535*(n.hi[a]-n.lo[a]));if(s[1]>.05)continue;let r=0;for(let a=0;a<4;a++)/^toe/.test(en[Be.giay_si[i*4+a]])&&(r+=Be.giay_sw[i*4+a]/255);e.push([r>.5?1:0,s])}for(let i of["L","R"]){let s=e.filter(o=>i==="L"?o[1][0]>0:o[1][0]<0),r=Math.min(...s.map(o=>o[1][2])),a=Math.max(...s.map(o=>o[1][2]));for(let o=0;o<9;o++){let l=s.filter(c=>Math.min(8,Math.floor((c[1][2]-r)/(a-r)*9))===o);if(l.length)for(let c of[h=>h[1][1],h=>h[1][1]*3+h[1][0],h=>h[1][1]*3-h[1][0],h=>h[1][1]*2+h[1][2]*(o<4?1:-1)]){let h=l.reduce((d,u)=>c(u)<c(d)?u:d);_r[i].some(d=>d[1].distanceTo(new O(...h[1]))<1e-4)||_r[i].push([h[0],new O(...h[1])])}}}return _r},sy=n=>n.endsWith(".L")?n.slice(0,-2)+".R":n.endsWith(".R")?n.slice(0,-2)+".L":n,Qe={};function Xl(){if(bn)return;bn=window.NGUOI,Be=bf(bn),en=bn.xuong,Af=bn.cha,en.forEach((D,et)=>{Da[D]=et,je[D]=new O(...bn.J[D])});let n=bn.H,t=Be.da_q,e=Be.da_p.length/3,i=t.length/4,s=iy(t,e),r=Lh(Be.da_p,n.da),a=new Float32Array(s.n1*3),o=new Float32Array(e),l=new Float32Array(s.n1);for(let D=0;D<3;D++){for(let et=0;et<e;et++)o[et]=r[et*3+D];s.out(o,l);for(let et=0;et<s.n1;et++)a[et*3+D]=l[et]}let c=mf(s.q),h=pf(a,c),d=n.da.dmax/127;for(let D=0;D<s.n1;D++){let et=Be.da_d[D]*d;a[D*3]+=h[D*3]*et,a[D*3+1]+=h[D*3+1]*et,a[D*3+2]+=h[D*3+2]*et}let u=en.length,f=new Uint8Array(s.n1*4),x=new Float32Array(s.n1*4),y=new Array(u);for(let D=0;D<e*4;D++){let et=Be.da_sw[D];if(et){let ut=Be.da_si[D];(y[ut]||(y[ut]=new Float32Array(e)))[D>>2]+=et/255}}for(let D=0;D<u;D++)if(y[D]){s.out(y[D],l);for(let et=0;et<s.n1;et++){let ut=l[et];if(ut<.004)continue;let bt=et*4;for(let ft=1;ft<4;ft++)x[et*4+ft]<x[bt]&&(bt=et*4+ft);ut>x[bt]&&(x[bt]=ut,f[bt]=D)}}for(let D=0;D<s.n1;D++){let et=D*4,ut=x[et]+x[et+1]+x[et+2]+x[et+3]||1;for(let bt=0;bt<4;bt++)x[et+bt]/=ut}let m=pf(a,c),p=Be.da_uq,_=Be.da_uv,v=Be.da_ph,S=s.ne,M=new Map,b=[],g=[],w=[],C=[],E=(D,et,ut,bt,ft)=>{let Gt=M.get(D);return Gt===void 0&&(Gt=b.length,M.set(D,Gt),b.push(et),g.push(ut),w.push(bt),C.push(ft)),Gt},L=new Uint32Array(i*24),F=0,U=4398046511104;for(let D=0;D<i;D++){let et=v[D>>3]>>7-(D&7)&1,ut=[],bt=[],ft=0,Gt=0;for(let Nt=0;Nt<4;Nt++){let Jt=p[D*4+Nt],Q=_[Jt*2],k=_[Jt*2+1];ft+=Q/4,Gt+=k/4,ut.push(E(t[D*4+Nt]*131072+Jt*2+et,t[D*4+Nt],Q,k,et))}for(let Nt=0;Nt<4;Nt++){let Jt=p[D*4+Nt],Q=p[D*4+(Nt+1)%4],k=s.q[(Nt*i+D)*4+1],K=Math.min(Jt,Q),$=Math.max(Jt,Q);bt.push(E(U+(k-e)*134217728+K*16384+$*2+et,k,(_[Jt*2]+_[Q*2])/2,(_[Jt*2+1]+_[Q*2+1])/2,et))}let ve=b.length;b.push(e+S+D),g.push(ft),w.push(Gt),C.push(et);for(let Nt=0;Nt<4;Nt++){let Jt=bt[(Nt+3)%4];L[F++]=ut[Nt],L[F++]=bt[Nt],L[F++]=ve,L[F++]=ut[Nt],L[F++]=ve,L[F++]=Jt}}let z=b.length,W=new Float32Array(z*3),j=new Float32Array(z*3),V=new Uint8Array(z*4),nt=new Float32Array(z*4),H=new Float32Array(z*2),q=new Uint8Array(z);for(let D=0;D<z;D++){let et=b[D];for(let ut=0;ut<3;ut++)W[D*3+ut]=a[et*3+ut],j[D*3+ut]=m[et*3+ut];for(let ut=0;ut<4;ut++)V[D*4+ut]=f[et*4+ut],nt[D*4+ut]=x[et*4+ut];H[D*2]=g[D]/65535,H[D*2+1]=w[D]/65535,q[D]=Be.da_ao[et]}let ot=new $e;ot.setAttribute("position",new Ae(W,3)),ot.setAttribute("normal",new Ae(j,3)),ot.setAttribute("uv",new Ae(H,2)),ot.setIndex(new Ae(L,1)),ot.setAttribute("skinIndex",new Ae(V,4)),ot.setAttribute("skinWeight",new Ae(nt,4)),ot.setAttribute("aI",new Ae(Uint16Array.from(b),1)),ot.setAttribute("aPh",new Ae(Uint8Array.from(C),1)),ot.setAttribute("aAo",new Ae(q,1,!0)),Qe.da=ot,Qe.S=s,Qe.n=e;let xt=new $e;xt.setAttribute("position",new Ae(r,3)),xt.setIndex(new Ae(mf(t),1)),xt.setAttribute("skinIndex",new Ae(Be.da_si,4));let Zt=new Float32Array(e*4);for(let D=0;D<e*4;D++)Zt[D]=Be.da_sw[D]/255;xt.setAttribute("skinWeight",new Ae(Zt,4)),Qe.bong=xt;{let D=new Float32Array(e);for(let et=0;et<e*4;et++){let ut=Zt[et];if(ut){let bt=en[Be.da_si[et]];D[et>>2]+=ut*(/^(head|neck03|wrist|finger|foot|toe)/.test(bt)?1:/^neck02/.test(bt)?.5:0)}}Qe.D=hf({P:r,Q:t,si:Be.da_si,sw:Zt,n:e,S:s,dfine:Be.da_d,dmax:n.da.dmax,mat:c,giu:D})}{let D=new $e,et=Lh(Be.giay_p,n.giay),ut=new Float32Array(Be.giay_sw.length);for(let bt=0;bt<ut.length;bt++)ut[bt]=Be.giay_sw[bt]/255;D.setAttribute("position",new Ae(et,3)),D.setAttribute("normal",new Ae(wf(Be.giay_n),3)),D.setIndex(new Ae(Be.giay_t,1)),D.setAttribute("skinIndex",new Ae(Be.giay_si,4)),D.setAttribute("skinWeight",new Ae(ut,4)),Qe.giay=D}}function Tf(){if(Qe.xuong)return Qe.xuong;let n=window.XUONG;if(!n)return null;Xl();let t=bf(n),e=Lh(t.p,n),i=wf(t.n),s=e.length/3,r=t.t.length/3,a=new Int32Array(s).fill(-1),o=s;for(let p=0;p<s;p++)t.l[p]&2||(a[p]=o++);let l=new Float32Array(o*3),c=new Float32Array(o*3),h=new Float32Array(o*3),d=new Uint8Array(o*4),u=new Float32Array(o*4),f=[],x=[Je.xuong,Je.sun],y=(p,_,v)=>{l[p*3]=e[_*3]*v,l[p*3+1]=e[_*3+1],l[p*3+2]=e[_*3+2],c[p*3]=i[_*3]*v,c[p*3+1]=i[_*3+1],c[p*3+2]=i[_*3+2];let S=x[t.l[_]&1];h[p*3]=S.r,h[p*3+1]=S.g,h[p*3+2]=S.b;for(let M=0;M<2;M++){let b=en[t.si[_*2+M]];d[p*4+M]=t.si[_*2+M]===250?en.length+(v<0?1:0):Da[v<0?sy(b):b]}u[p*4]=t.w[_]/255,u[p*4+1]=1-t.w[_]/255};for(let p=0;p<s;p++)y(p,p,1),a[p]>=0&&y(a[p],p,-1);for(let p=0;p<r;p++){let _=t.t[p*3],v=t.t[p*3+1],S=t.t[p*3+2];f.push(_,v,S),a[_]>=0&&f.push(a[_],a[S],a[v])}let m=new $e;return m.setAttribute("position",new Ae(l,3)),m.setAttribute("normal",new Ae(c,3)),m.setAttribute("color",new Ae(h,3)),m.setAttribute("skinIndex",new Ae(d,4)),m.setAttribute("skinWeight",new Ae(u,4)),m.setIndex(new Ae(new Uint16Array(f),1)),Qe.xuong=m}function ry(n,t){let e=new pn;e.generateMipmaps=!1,e.minFilter=e.magFilter=t?Fe:hn;let i=new Image;return e.cho=new Promise(s=>{i.onload=()=>{e.image=i,e.needsUpdate=!0,s()},i.onerror=s}),i.src=n,e}var Ph={},Dh=()=>{if(!Ph.ban)for(let n in bn.anh)Ph[n]=ry(bn.anh[n],n==="ban");return Ph},Uh=()=>(Xl(),Promise.all(Object.values(Dh()).map(n=>n.cho))),Ef="uniform float uTho;float fTho(vec3 p){return smoothstep(1.02,1.2,p.y)*(1.-smoothstep(1.34,1.44,p.y))*(.35+.65*smoothstep(-.06,.06,p.z))*(1.-smoothstep(.12,.21,abs(p.x)));}",Ia=(n,t)=>(n.onBeforeCompile=e=>{for(let i in n.userData.u)e.uniforms[i]=n.userData.u[i];t(e)},n.customProgramCacheKey=()=>n.userData.ten,n),wi=(n,t,e)=>n.replace(t,t+`
`+e),ay=(n,t="")=>{n.vertexShader=wi(n.vertexShader,"#include <common>",Wl+"attribute float aI;"),n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`vec3 gP=position,gN=vec3(normal);
#ifndef USE_SKINNING
 layda(int(aI+.5),gP,gN);
#endif
 vec3 objectNormal=gN;`),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>","vec3 transformed=gP;"+t)},gf=(n,t)=>{n.vertexShader=wi(n.vertexShader,"#include <common>",(t?Wl+"attribute float aI;":"")+Ef+"uniform vec2 uVien;"),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`
#ifdef USE_SKINNING
 vec3 gN=objectNormal,transformed=position;
#else
 vec3 transformed,gN;${t?"layda(int(aI+.5),transformed,gN);":"transformed=position;gN=normal;"}
#endif
 transformed+=gN*fTho(position)*uTho;`),n.vertexShader=wi(n.vertexShader,"#include <project_vertex>","{vec3 v=normalize(normalMatrix*gN);gl_Position.xy+=v.xy*uVien*gl_Position.w;gl_Position.z+=.00022*gl_Position.w;}")},Je={than:new ee("#8a97a5"),tron:new ee("#99a5b2"),net:new ee("#2f3b49"),chinh:new ee("#e0201b"),phu:new ee("#f59a1c"),gian:new ee("#12a5d6"),giu:new ee("#1f9d63"),nghich:new ee("#7d56c8"),xuong:new ee("#e6dabd"),sun:new ee("#8fb9cf"),kinh:new ee("#a9bccd"),vien:new ee("#16222f")},xf=[Je.giu.clone().lerp(Je.than,.3),Je.nghich.clone().lerp(Je.than,.26)],Pa=new Le,La=new Le,oy=new Le,Na=new O,_f=new O,yf=new O,vf=new O,ly=new O(1,1,1),Mf=new ce,Sf="varying vec2 v;void main(){gl_Position=vec4(position.xy,0.,1.);}";function Fh(){Xl();let n=Dh(),t=new Tn,e=en.length,i=[...en,0,0].map(()=>{let Q=new sr;return Q.matrixAutoUpdate=!1,Q}),s=new qr(i,i.map(()=>new ce));s.computeBoneTexture(),s.update=()=>{};let r=new ce,a=bn.co.length,o=()=>{let Q=new un(4,4,{depthBuffer:!1,generateMipmaps:!0,minFilter:Bi,magFilter:hn});return Q.texture.anisotropy=8,Q},l=o(),c=o(),h=o(),d={uTho:{value:0},uSiet:{value:0},uG:{value:null},uGi:{value:new Ee(0,0,1,0)},uLo:{value:new O},uCo3:{value:new O(1,1,1)},uCT:{value:c.texture},uCP:{value:c.texture},uBan:{value:n.ban},uVt:{value:1},uThan:{value:Je.than},uNoi:{value:l.texture},uHai:{value:0},uVien:{value:new Tt(.002,.002)}},u=(Q,k,K=0)=>{let $=new ir(Q,k);return $.bindMode="detached",$.bind(s,r),$.frustumCulled=!1,$.receiveShadow=!0,$.renderOrder=K,t.add($),$},f=(Q,k,K=0)=>{let $=new At(Q,k);return $.frustumCulled=!1,$.receiveShadow=!0,$.renderOrder=K,$.visible=!1,t.add($),$},x=(Q=0)=>{let k=Ia(new Se({roughness:.58,metalness:0,envMapIntensity:.9,...Q&&Q<4?{transparent:Q!==3,depthWrite:Q===3,colorWrite:Q!==3,side:Q===2?Ke:yi}:{}}),K=>{ay(K,"transformed+=objectNormal*fTho(position)*uTho;vAo=aAo;vPh=aPh;vA=uv;vR=position;"),K.vertexShader=wi(K.vertexShader,"#include <common>",Ef+"attribute float aAo,aPh;varying float vAo,vPh;varying vec2 vA;varying vec3 vR;"),K.fragmentShader=wi(K.fragmentShader,"#include <common>",`varying float vAo,vPh;varying vec2 vA;varying vec3 vR;uniform sampler2D uCT,uCP,uNoi;uniform float uHai,uSiet,uVt;uniform vec3 uThan;vec4 tC;vec3 tN;
 float toc(vec3 p){float a=abs(atan(p.x,p.z+.004))*57.2958;float y=mix(1.662,1.655,smoothstep(0.,38.,a));y=mix(y,1.600,smoothstep(44.,68.,a));y=mix(y,1.612,smoothstep(80.,98.,a));y=mix(y,1.545,smoothstep(108.,150.,a));return p.y-y;}
 mat3 khungtt(vec3 e,vec3 N,vec2 w){vec3 a=dFdx(e),b=dFdy(e);vec2 s=dFdx(w),t=dFdy(w);vec3 p=cross(b,N),q=cross(N,a),X=p*s.x+q*t.x,Y=p*s.y+q*t.y;float d=max(dot(X,X),dot(Y,Y)),k=d==0.?0.:inversesqrt(d);return mat3(X*k,Y*k,N);}`),K.fragmentShader=K.fragmentShader.replace("#include <color_fragment>",Q?`tC=texture2D(uCT,vA);if(uHai>.5)tC=mix(tC,texture2D(uCP,vA),step(.5,vPh));tN=texture2D(uNoi,vA).xyz;float hL=smoothstep(.66,.82,tC.a),hN=smoothstep(.16,.40,tC.a)*mix(hL,1.,uVt);${Q===1||Q===4?"":"if(hL<.5)discard;"}diffuseColor.rgb=mix(vec3(${[Je.kinh.r,Je.kinh.g,Je.kinh.b].map($=>$.toFixed(4)).join()}),tC.rgb*tC.rgb*mix(1.,.86+.2*uSiet,tC.a),hN);`:"tC=texture2D(uCT,vA);if(uHai>.5)tC=mix(tC,texture2D(uCP,vA),step(.5,vPh));tN=texture2D(uNoi,vA).xyz;diffuseColor.rgb=mix(tC.rgb*tC.rgb,uThan,smoothstep(.06,.26,tC.a)*(1.-smoothstep(.62,.80,tC.a))*(1.-uVt));diffuseColor.rgb*=mix(1.,.86+.2*uSiet,tC.a);float dT=toc(vR),eT=fwidth(dT)+1e-5;if(vR.y>1.53)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.036,.052),smoothstep(-eT,eT,dT));"),K.fragmentShader=K.fragmentShader.replace("#include <normal_fragment_maps>","{vec2 d=(tN.xy*2.-1.)*1.3;normal=normalize(khungtt(-vViewPosition,normal,vA)*vec3(d*1.12,1.));}"),K.fragmentShader=K.fragmentShader.replace("#include <aomap_fragment>","float a1=mix(.24,1.,smoothstep(.10,.90,tN.z))*mix(.72,1.,smoothstep(.1,.9,vAo));reflectedLight.indirectDiffuse*=a1;reflectedLight.directDiffuse*=mix(1.,a1,.85);reflectedLight.indirectSpecular*=a1*a1;reflectedLight.directSpecular*=a1;"),K.fragmentShader=wi(K.fragmentShader,"#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*tC.a*(.16+.10*uSiet);"),Q===1&&(K.fragmentShader=K.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
{float f=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));gl_FragColor.a=mix(mix(.10+.52*pow(f,2.1),.46+.30*f,hN),.96,hL);}`)),Q===2&&(K.fragmentShader=K.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.a=.86;`)),Q===4&&(K.fragmentShader=K.fragmentShader.replace("uniform float uHai","uniform sampler2D uBan;uniform float uHai"),K.fragmentShader=K.fragmentShader.replace("#include <dithering_fragment>","gl_FragColor=vec4(texture2D(uBan,vA).r,vPh,1.,1.);"))});return k.userData={u:d,ten:"tuong2"+Q},k},y=x(),m=u(Qe.da,y,2),p=f(Qe.da,y,2),_=Ia(new pi({color:Je.vien,side:Ke,toneMapped:!1}),Q=>gf(Q,1));_.userData={u:d,ten:"vien1"};let v=u(Qe.da,_,1),S=f(Qe.da,_,1),M=new Se;M.colorWrite=!1,M.depthWrite=!1;let b=u(Qe.bong,M);b.castShadow=!0,b.receiveShadow=!1;let g=f(Qe.bong,M);g.castShadow=!0,g.receiveShadow=!1,g.customDepthMaterial=Ia(new Ki({depthPacking:oh}),Q=>{Q.vertexShader=wi(Q.vertexShader,"#include <common>",Wl),Q.vertexShader=Q.vertexShader.replace("#include <begin_vertex>","vec3 gP,gN;layda(gl_VertexID,gP,gN);vec3 transformed=gP-gN*.004;")}),g.customDepthMaterial.userData={u:d,ten:"bo5"};let w=Ia(new Se({roughness:.6}),Q=>{Q.vertexShader=wi(Q.vertexShader,"#include <common>","varying vec3 vR;"),Q.vertexShader=wi(Q.vertexShader,"#include <begin_vertex>","vR=position;"),Q.fragmentShader=wi(Q.fragmentShader,"#include <common>","varying vec3 vR;"),Q.fragmentShader=Q.fragmentShader.replace("#include <color_fragment>","float e=fwidth(vR.y)+1e-5,de=1.-smoothstep(.020-e,.020+e,vR.y),co=smoothstep(.096-e,.096+e,vR.y);diffuseColor.rgb=mix(mix(vec3(.030,.052,.088),vec3(.90),de),vec3(.56,.63,.70),co);")});w.userData={u:{},ten:"giay4"};let C=u(Qe.giay,w);C.castShadow=!0;let E=Ia(new pi({color:Je.vien,side:Ke,toneMapped:!1}),Q=>gf(Q,0));E.userData={u:d,ten:"vien2"};let L=u(Qe.giay,E,1),F=null,U=!1,z=()=>{if(F)return F;let Q=Tf();if(!Q)return null;let k=new Se({vertexColors:!0,roughness:.62,metalness:0,envMapIntensity:.95}),K=u(Q,k,0);K.receiveShadow=!1,F={xg:K,L:[],N:[]};for(let[$,St]of[[3,2],[2,3],[1,4]]){let mt=x($);F.L.push(u(Qe.da,mt,St)),F.N.push(f(Qe.da,mt,St))}for(let $ of[...F.L,...F.N])$.receiveShadow=!1;for(let $ of[K,...F.L,...F.N])$.layers.mask=m.layers.mask;return F},W=null,j=(Q,k,K,$,St,mt,Lt)=>{if(!W){let P=x(4),Qt=new ti,zt=new ir(Qe.da,P),oe=new At(Qe.da,P);zt.bindMode="detached",zt.bind(s,r),zt.frustumCulled=oe.frustumCulled=!1,Qt.add(zt,oe),W={s:Qt,a:zt,b:oe,rt:new un(1,1),px:new Uint8Array(4)}}W.a.visible=!H,W.b.visible=H,W.s.scale.x=Lt?-1:1;let Mt=k.view&&k.view.enabled?[k.view.offsetX,k.view.offsetY]:null;k.setViewOffset(K,$,(Mt?Mt[0]:0)+St,(Mt?Mt[1]:0)+mt,1,1),k.updateProjectionMatrix();let Ut=Q.getRenderTarget(),Bt=Q.getClearAlpha();Q.setClearAlpha(0),Q.setRenderTarget(W.rt),Q.clear(),Q.render(W.s,k),Q.readRenderTargetPixels(W.rt,0,0,1,1,W.px),Q.setRenderTarget(Ut),Q.setClearAlpha(Bt),Mt?k.setViewOffset(K,$,Mt[0],Mt[1],K,$):k.clearViewOffset(),k.updateProjectionMatrix();let ne=Math.round(W.px[0]/3)-1;return W.px[3]>9&&ne>=0&&ne<a?[bn.co[ne],W.px[1]>127?1:0]:null},V=new mi(new Float32Array(256*8),256,2,Pn,Mn);V.minFilter=V.magFilter=Fe;let nt=null,H=!1,q=!0,ot=!0,xt=!1,Zt=new Set(bn.xuyen||[]),D=new At(new Bn(2,2)),et=new ti,ut=new _i(-1,1,1,-1,0,1);D.frustumCulled=!1,et.add(D);let bt=new En({uniforms:{a:{value:n.nx},b:{value:n.ny},c:{value:n.khe}},vertexShader:Sf,fragmentShader:"uniform sampler2D a,b,c;void main(){ivec2 p=ivec2(gl_FragCoord.xy);gl_FragColor=vec4(texelFetch(a,p,0).r,texelFetch(b,p,0).r,texelFetch(c,p,0).r,1.);}",depthTest:!1,depthWrite:!1}),ft=new En({uniforms:{a:{value:n.ban},t:{value:V},ph:{value:0},than:{value:Je.than},tron:{value:Je.tron},net:{value:Je.net},xs:{value:0}},vertexShader:Sf,fragmentShader:`uniform sampler2D a,t;uniform float ph,xs;uniform vec3 than,tron,net;float lv(float a){return a>.01?1.:a<-.01?.5:0.;}
 int ma(float v){return int(v*255./3.+.5)-1;}
 vec4 mau(int i){return i<0?vec4(tron,0.):texelFetch(t,ivec2(i+int(ph),0),0);}
 void main(){ivec2 p=ivec2(gl_FragCoord.xy),S=textureSize(a,0)-1;vec4 o=texelFetch(a,p,0);int i0=ma(o.r);vec3 c=vec3(0.);float W=0.,F=0.,L=0.,vien=0.;
	  // gi\u1EEFa b\u1EAFp c\u01A1 th\xEC c\u1EA3 v\xF9ng quanh \u0111i\u1EC3m c\xF9ng m\u1ED9t m\xE3: kh\u1ECFi d\xF2 \u0111\u1EE7 49 \xF4
	  bool giua=true;for(int k=0;k<16;k++){ivec2 d=k<8?ivec2((k%3-1)*3,(k/3-1)*3):ivec2(((k&3)-1)*(k<12?1:2)-(k<12?0:1),(k<12?2:-1));if(k==4)d=ivec2(3,3);if(ma(texelFetch(a,clamp(p+d,ivec2(0),S),0).r)!=i0){giua=false;break;}}
	  if(giua){vec4 m=mau(i0);L=lv(m.a);c=L>.1?m.rgb:i0<0?tron:than;}else{
  for(int y=-3;y<=3;y++)for(int x=-3;x<=3;x++){int i=ma(texelFetch(a,clamp(p+ivec2(x,y),ivec2(0),S),0).r);float r2=float(x*x+y*y),w=exp(-r2/1.6);vec4 m=mau(i);float l=lv(m.a);vec3 k=l>.1?m.rgb:i<0?tron:than;c+=k*w;L+=l*w;W+=w;F+=(i==i0?1.:0.)*exp(-r2/5.);}
  c/=W;L/=W;vien=smoothstep(.93,.56,F/13.2);}
  // c\u01A1 s\xE2u \u0111ang l\xE0m vi\u1EC7c n\u1EB1m d\u01B0\u1EDBi c\u01A1 kh\xE1c: g\u1EA1ch ch\xE9o
  float day=0.;vec3 cs=vec3(0.);if(L<.7){for(int k=0;k<2;k++){int j=ma(k==0?o.g:o.b);if(j<0)continue;vec4 m=mau(j);float l=lv(m.a);if(l<.1||(l<.7&&L>.3)||l<=day||texelFetch(t,ivec2(j+int(ph),1),0).x<.5)continue;cs=m.rgb;day=l;}}
  if(day>.1){float d=abs(fract((gl_FragCoord.x+gl_FragCoord.y)/30.)-.5)*30.,k=xs>.5?1.:smoothstep(8.6,7.4,d);c=mix(c,cs,xs>.5?1.:(day>.7?.20:.12)+(day>.7?.75:.62)*k);L=max(L,xs>.5?(day>.7?.86:.5):day*(.2+.6*k));}
  c=mix(c,mix(net,c*.22,smoothstep(.3,.7,L)),vien*.92);gl_FragColor=vec4(sqrt(c),L);}`,depthTest:!1,depthWrite:!1}),Gt=(Q,k,K)=>{let $=n.ban.image.width;K.width!==$&&K.setSize($,$);let St=Q.getRenderTarget(),mt=Q.toneMapping;D.material=k,Q.toneMapping=0,Q.setRenderTarget(K),Q.render(et,ut),Q.setRenderTarget(St),Q.toneMapping=mt},ve=()=>{let Q=U&&F;if(p.visible=S.visible=H&&!Q,g.visible=H,m.visible=v.visible=!H&&!Q,b.castShadow=!H,C.visible=L.visible=!Q,F){F.xg.visible=!!Q;for(let k of F.L)k.visible=!!Q&&!H;for(let k of F.N)k.visible=!!Q&&H}},Nt=(Q,k,K)=>{let $=window.XUONG.bv;for(let[St,mt]of[["L",1],["R",-1]]){let Lt=Da["clavicle."+St]*4,Mt=Da["upperarm01."+St]*4,Ut=je["upperarm01."+St],Bt=je["lowerarm01."+St];Pa.set(Q[Lt],Q[Lt+1],Q[Lt+2],Q[Lt+3]),La.set(Q[Mt],Q[Mt+1],Q[Mt+2],Q[Mt+3]),Na.copy(Ut).applyQuaternion(La),Na.x+=k[Mt/4*3],Na.y+=k[Mt/4*3+1],Na.z+=k[Mt/4*3+2],_f.copy(Bt).sub(Ut).normalize().applyQuaternion(La).applyQuaternion(oy.copy(Pa).invert());let ne=Math.acos(Math.min(1,Math.max(-1,-_f.y)))*57.2958,P=.4*(Math.max(0,ne-30)-13.7)/57.2958;yf.set($[0]*mt,$[1],$[2]).normalize(),La.setFromAxisAngle(yf,-mt*P),Pa.multiply(La),vf.copy(Ut).applyQuaternion(Pa).negate().add(Na),Mf.compose(vf,Pa,ly),Mf.toArray(K,(e+(mt>0?0:1))*16)}},Jt={nhom:t,sk:s,u:d,nM:a,MAU:Je,chon:j,soan(Q,k,K,$=1.7){if(d.uVien.value.set(2*$/k,2*$/K),!(!n.ban.image||!n.khe.image||!n.nx.image||!n.ny.image)){if(q){q=!1,Gt(Q,bt,l);for(let St of["nx","ny","khe"])n[St].dispose()}ot&&(ot=!1,ft.uniforms.xs.value=U&&F?1:0,ft.uniforms.ph.value=0,Gt(Q,ft,c),xt&&(ft.uniforms.ph.value=a,Gt(Q,ft,h),d.uCP.value=h.texture),d.uHai.value=xt?1:0)}},matanh(){q=ot=!0},to(Q,k,K){nt=[Q,k,K];let $=V.image.data,St=new ee;$.fill(0),xt=!1;for(let mt in Q){let Lt=mt.slice(-1),Mt=Lt==="<"||Lt===">"?mt.slice(0,-1):mt,Ut=bn.co.indexOf(Mt);if(Ut<0){console.warn("khong co co",Mt);continue}(Lt==="<"||Lt===">")&&(xt=!0);let Bt=Q[mt],ne=k==="nhiet"?St.set("#f3d9cf").lerp(Je.chinh,Math.min(1,Bt)):k==="gian"?Je.gian:Bt>=.75?Je.chinh:Je.phu;for(let P of[0,1]){if(Lt==="<"&&P||Lt===">"&&!P)continue;let Qt=(Ut+P*a)*4;$[Qt]=ne.r,$[Qt+1]=ne.g,$[Qt+2]=ne.b,$[Qt+3]=Math.max(.02,Bt),Zt.has(Mt)&&k!=="nhiet"&&($[1024+Qt]=1)}}if(K)for(let[mt,Lt]of[["doi",U?Je.nghich:xf[1]],["on",U?Je.giu:xf[0]]])for(let Mt of K[mt]||[]){let Ut=Mt.slice(-1),Bt=Ut==="<"||Ut===">"?Mt.slice(0,-1):Mt,ne=bn.co.indexOf(Bt);if(ne<0){console.warn("khong co co",Bt);continue}Bt!==Mt&&(xt=!0);for(let P of[0,1]){if(Ut==="<"&&P||Ut===">"&&!P)continue;let Qt=(ne+P*a)*4;$[Qt+3]||($[Qt]=Lt.r,$[Qt+1]=Lt.g,$[Qt+2]=Lt.b,$[Qt+3]=-1,Zt.has(Bt)&&($[1024+Qt]=1))}}V.needsUpdate=!0,ot=!0,ve()},xuyen(Q){let k=U;return U=!!Q&&!!z(),k!==U&&nt&&Jt.to(...nt),ve(),U},luoi(Q){Q?(d.uG.value=Q.tex,d.uLo.value.set(...Q.lo),d.uCo3.value.set(...Q.co),d.uGi.value.set(0,Math.min(1,Q.K-1),Q.R,0)):d.uG.value=null,H=!!Q,ve()},khung(Q,k){let K=Math.min(1,Math.max(0,Q))*(k-1),$=Math.min(k-2,Math.floor(K));d.uGi.value.x=Math.max(0,$),d.uGi.value.y=Math.min(k-1,$+1),d.uGi.value.w=k>1?K-$:0},dat(Q,k){let K=s.boneMatrices;for(let $=0;$<e;$++){let St=$*4,mt=Q[St],Lt=Q[St+1],Mt=Q[St+2],Ut=Q[St+3],Bt=$*16,ne=mt+mt,P=Lt+Lt,Qt=Mt+Mt,zt=mt*ne,oe=mt*P,ct=mt*Qt,xe=Lt*P,Kt=Lt*Qt,Vt=Mt*Qt,R=Ut*ne,T=Ut*P,Z=Ut*Qt;K[Bt]=1-xe-Vt,K[Bt+1]=oe+Z,K[Bt+2]=ct-T,K[Bt+3]=0,K[Bt+4]=oe-Z,K[Bt+5]=1-zt-Vt,K[Bt+6]=Kt+R,K[Bt+7]=0,K[Bt+8]=ct+T,K[Bt+9]=Kt-R,K[Bt+10]=1-zt-xe,K[Bt+11]=0,K[Bt+12]=k[$*3],K[Bt+13]=k[$*3+1],K[Bt+14]=k[$*3+2],K[Bt+15]=1}U&&F&&Nt(Q,k,K),s.boneTexture.needsUpdate=!0}};return Jt}var J=(n=0,t=0,e=0)=>new O(n,t,e),ge=Math.PI/180,Xe=(n,t,e)=>Math.min(e,Math.max(t,n)),Rn=(n,t,e)=>n+(t-n)*e,dn=n=>new Le().setFromAxisAngle(J(1),n*ge),ki=n=>new Le().setFromAxisAngle(J(0,1),n*ge),Bh=n=>new Le().setFromAxisAngle(J(0,0,1),n*ge),Xn=(n,t)=>new Le().setFromAxisAngle(n,t),Oe=(...n)=>{let t=n[0].clone();for(let e=1;e<n.length;e++)t.multiply(n[e]);return t},Ts=n=>n.clone().invert(),cy=new Le,Rf=(n,t)=>{let e=n.clone().normalize(),i=t.clone().addScaledVector(e,-t.dot(e)).normalize();return new ce().makeBasis(e,i,e.clone().cross(i))},Es=(n,t,e,i)=>new Le().setFromRotationMatrix(Rf(e,i).multiply(Rf(n,t).transpose())),Cf=(n,t)=>cy.clone().slerp(n.w<0?new Le(-n.x,-n.y,-n.z,-n.w):n,t),zh=(n,t)=>{let e=n.x*t.x+n.y*t.y+n.z*t.z,i=2*Math.atan2(e,n.w);for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i},If=(n,t)=>new Le().setFromUnitVectors(n.clone().normalize(),t.clone().normalize()),hy={2:[8.4,20,34,37],3:[-7.7,30.5,44,46],4:[-17.5,32,34,37],5:[-23.4,14,24,28]},uy=[[-35,22.3,-7.9],[1.6,-11.9,16],[1.6,-2.9,-28.3]],Cs={},Nf,dy=[".L",".R"];function Yl(){if(!Cs.L){Nf=je["upperleg01.L"].clone().add(je["upperleg01.R"]).multiplyScalar(.5);for(let n of dy){let t=u=>je[u+n],e=(u,f)=>t(u).clone().sub(t(f)),i=n===".L",s=e("lowerarm01","upperarm01"),r=e("wrist","lowerarm01"),a=e("finger3-1","wrist").normalize(),o=e("finger2-1","finger5-1");o.addScaledVector(a,-o.dot(a)).normalize();let l=a.clone().cross(o);l.dot(e("finger3-3","finger3-1"))<0&&l.negate();let c=e("lowerleg01","upperleg01"),h=e("foot","lowerleg01");Cs[n[1]]={s:n,L:i,sg:i?1:-1,S:t("upperarm01"),E:t("lowerarm01"),W:t("wrist"),u:s,f:r,h:a,k:o,n:l,la:s.length(),lb:r.length(),cr:r.clone().addScaledVector(s,-r.dot(s)/s.lengthSq()).normalize(),hin:null,nam:a.clone().multiplyScalar(.083).addScaledVector(l,.035),gk:o.clone().multiplyScalar(Math.cos(12*ge)).addScaledVector(a,Math.sin(12*ge)),H:t("upperleg01"),K:t("lowerleg01"),A:t("foot"),B:t("toe"),t:c,c:h,lt:c.length(),lc:h.length(),fr:J(0,0,1)};let d=Cs[n[1]];d.hin=s.clone().cross(r).normalize()}}}function Pf(n,t,e,i,s){let r=Math.sign(n.h.clone().cross(n.k).dot(n.n)),a=e.clone().applyAxisAngle(t,i*ge),o=a.clone().multiplyScalar(-r).cross(t),l=t.clone().multiplyScalar(Math.cos(s)).addScaledVector(o,-Math.sin(s));return{h:t.clone().multiplyScalar(Math.sin(s)).addScaledVector(o,Math.cos(s)),k:l,n:a}}var Df=n=>{let t=J(...n.vt).normalize(),e=J(...n.pm||n.vm);return e.addScaledVector(t,-e.dot(t)).normalize(),n.pm&&e.applyAxisAngle(t,-(n.gk||0)*ge),[t,e]},fy=n=>{let t=new Le(...n).normalize();return[J(0,1,0).applyQuaternion(t),J(0,0,1).applyQuaternion(t)]},Vh=n=>{let[t,e]=Df(n),i=new Le().setFromRotationMatrix(new ce().makeBasis(t.clone().cross(e),t,e));return[i.x,i.y,i.z,i.w]},py=[["spine05",.17,.03,.14],["spine04",.21,.07,.2],["spine03",.22,.16,.24],["spine02",.21,.34,.26],["spine01",.19,.4,.16]],my=[["neck01",.28],["neck02",.27],["neck03",.2],["head",.25]],Ai={dau:.0694,than1:.1596,than2:.1633,than3:.1117,ua:.0271,la:.0162,tay:.0061,dui:.1416,cang:.0433,ban:.0137};function Lf(n,t,e,i,s){let r=t.clone().sub(n),a=r.length(),o=(e+i)*.9995;a>o&&(r.multiplyScalar(o/a),a=o),a=Math.max(a,Math.abs(e-i)+.02);let l=r.clone().normalize(),c=Xe((e*e+a*a-i*i)/(2*e*a),-1,1),h=e*Math.sqrt(1-c*c),d=s.clone().addScaledVector(l,-s.dot(l));return d.lengthSq()<1e-8&&d.set(0,0,1).addScaledVector(l,-l.z),d.normalize(),[n.clone().addScaledVector(l,e*c).addScaledVector(d,h),n.clone().addScaledVector(l,a)]}var ze=(n,t,e)=>{let i=e==="R";if(i&&n[t+"r"]!==void 0)return Array.isArray(n[t+"r"])?J(...n[t+"r"]):n[t+"r"];let s=n[t];return Array.isArray(s)?J(i?-s[0]:s[0],s[1],s[2]):s},Is={bat:0,v:{}},kh=(n,t)=>{if(!Is.bat)return t;let e=Is.v[n];return e!==void 0&&(t+=2*Math.PI*Math.round((e-t)/(2*Math.PI))),Is.v[n]=t,t},Ti=.008,Ua=[-.03,-.096];function Rs(n,t){let e={},i={},s={},r=Oe(ki(n.yaw||0),dn(n.pit||0),ki(n.lan||0),Bh(n.rol||0)),a=J(...n.at);a.y-=Ti,e.root=r,i.root=a.clone().add(je.root.clone().sub(Nf).applyQuaternion(r));let o=(_,v,S)=>{i[_]=i[v].clone().add(je[_].clone().sub(je[v]).applyQuaternion(e[v])),e[_]=S},l=r,c="root";for(let[_,v,S,M]of py)l=Oe(l,ki((n.tw||0)*S),dn((n.sp||0)*v),Bh((n.sb||0)*M)),o(_,c,l),c=_;for(let[_,v]of my)l=Oe(l,dn((n.nk||0)*v),ki((n.ny||0)*v)),o(_,c,l),c=_;let h={Q:e,X:i,Tr:s,nam:{},truc:{},long:{},S:{},E:{},W:{},H:{},K:{},A:{},B:{},goc:{}},d=e.spine01,u=Ts(d),f=null;if(n.vq||n.vt){let[_,v]=n.vq?fy(n.vq):Df(n);if(f={R:_,F:v,...Pf(Cs.R,_,v,n.gk||0,(n.ga??38)*ge)},n.lt>0){let S=Pf(Cs.L,_,v.clone().negate(),-(n.gkl??0),(n.gal??38)*ge);f.L=S,f.Lp=J(...n.hwr).addScaledVector(_,n.ld??.095)}}let x=_=>{let v=Cs[_],S=v.sg,M=i.root.clone().add(v.H.clone().sub(je.root).applyQuaternion(r)),b=_==="R"&&n.tr&&!n.ftr?null:ze(n,"ft",_),g=ze(n,"kp",_)||J(S*.12,0,1),w=_==="R"?n.fsr??(b&&n.ftr?0:n.fs):n.fs,C,E,L,F;if(b){let U=b.clone();if(U.y-=Ti,!w&&(n.sy??0)>-5){let z=Oe(ki(n.fw||0),ki(S*(ze(n,"fy",_)??8)),dn(ze(n,"fp",_)||0)),W=Oe(z,dn(-(ze(n,"to",_)||0))),j=-9;for(let[V,nt]of Nh()[_]){let H=V?nt.clone().sub(v.B).applyQuaternion(W).add(v.B.clone().sub(v.A).applyQuaternion(z)):nt.clone().sub(v.A).applyQuaternion(z),q=n.be?H.z+U.z>n.be[1]?n.be[0]:0:n.sy??0;j=Math.max(j,q-Ti-U.y-H.y)}(j>0||n.cs&&j>-n.cs)&&(U.y+=j)}[C,E]=Lf(M,U,v.lt,v.lc,g),L=C.clone().sub(M).normalize(),F=E.clone().sub(C).normalize()}else L=ze(n,"t",_).normalize(),F=ze(n,"s",_).normalize(),C=M.clone().addScaledVector(L,v.lt),E=C.clone().addScaledVector(F,v.lc);return{H:M,K:C,A:E,T:L,Cg:F,ft:b,kp:g,fsb:w}};if(n.bam&&n.bam[0]==="hong"){let _=x("L").T.applyQuaternion(Ts(r)),v=Math.atan2(_.z,-_.y),S=n.bk??.045,M=.104+S,b=.08+S,g=v<.12?-.01:Xe((b-M*Math.cos(v))/Math.sin(v),-.012,.15);h.bh=J(0,g,M).applyQuaternion(r).add(a)}for(let _ of["L","R"]){let v=Cs[_],S=v.sg,M=P=>P+v.s,b=t?t[_]:ze(n,"hw",_);if(n.bam){let[P,Qt,zt,oe]=n.bam;b=P==="hong"?h.bh.clone():P==="vai"?J(0,i.neck01.y+zt,oe):P==="goi"?(()=>{let ct=x("L"),xe=J(0,ct.T.y,ct.T.z).normalize(),Kt=J(0,xe.z,-xe.y);return ct.K.clone().addScaledVector(xe,-.085+oe).addScaledVector(Kt,.12+zt)})():J(0,zt??Ua[0],oe??Ua[1]).applyQuaternion(e.spine01).add(i.neck01),b.x=S*Qt}if(n.bc&&_==="L"){let P=x("L"),Qt=P.T.clone().sub(P.Cg);Qt.addScaledVector(P.Cg,-Qt.dot(P.Cg)).normalize(),b=P.A.clone().addScaledVector(Qt,n.bc===1?.062:n.bc).addScaledVector(P.Cg,-.02)}let g=ze(n,"u",_),w=ze(n,"f",_),C=(n.tt&&ze(n,"th",_)?ze(n,"th",_).applyQuaternion(e.spine01):ze(n,"th",_))||J(-S,0,0),E=ze(n,"wr",_)||0,L=ze(n,"el",_),F=ze(n,"pr",_)||0,U=ze(n,"hd",_);n.tt&&(g&&g.applyQuaternion(e.spine01),w&&w.applyQuaternion(e.spine01));let z=t&&t.ep?t.ep[_]:ze(n,"ep",_)||J(0,-1,0),W=null;f&&(_==="R"?W=Es(v.h,v.k,f.h,f.k):f.L&&(W=Es(v.h,v.k,f.L.h,f.L.k),n.lt<1&&b?b=b.clone().lerp(f.Lp,n.lt):b=f.Lp)),i[M("clavicle")]=i.spine01.clone().add(je[M("clavicle")].clone().sub(je.spine01).applyQuaternion(d));let j,V,nt,H,q;for(let P=0;P<(b?6:2);P++){let Qt=(P||!b)&&g?g.clone():J(S*.3,-1,0),zt=Qt.applyQuaternion(u).normalize(),oe=Math.acos(Xe(-zt.y,-1,1))/ge,ct=Math.sin(Math.min(oe,90)*ge),xe=(L??0)+Math.max(0,oe-25)*.15,Kt=Xe(zt.z,-1,1)*ct*(zt.z>0?11:14)-F,Vt=Xe(zt.x*S,-1,1),R=Oe(d,Bh(S*xe),ki(-S*Kt));if(e[M("clavicle")]=R,j=i[M("clavicle")].clone().add(v.S.clone().sub(je[M("clavicle")]).applyQuaternion(R)),b){let dt=H?v.nam.clone().applyQuaternion(H):(w||J(0,1,0)).clone().normalize().multiplyScalar(.09);[V,nt]=Lf(j,b.clone().sub(dt),v.la,v.lb,z),g=V.clone().sub(j).normalize(),w=nt.clone().sub(V).normalize()}else g=g.clone().normalize(),w=w.clone().normalize(),V=j.clone().addScaledVector(g,v.la),nt=V.clone().addScaledVector(w,v.lb);q=w.clone().addScaledVector(g,-w.dot(g));let T=q.length();if(T<.16){let dt=b?z.clone().negate():ze(n,"cr",_)||J(0,0,1);dt.addScaledVector(g,-dt.dot(g)).normalize(),q.normalize().multiplyScalar(T/.16).add(dt.multiplyScalar(1-T/.16))}let Z=g.clone().cross(q).normalize(),pt=Es(v.f,v.hin,w,Z),ht=U||w,Rt=ze(n,"xt",_);if(Rt!==void 0&&C.copy(v.k).applyQuaternion(pt).applyAxisAngle(w,S*Rt*ge),H=Es(v.h,v.k,ht,C),!U&&Rt===void 0&&ze(n,"th",_)&&(ze(n,"g",_)??1)>.55){let dt=v.n.clone().applyQuaternion(H),Ct=v.gk.clone().applyQuaternion(H),Dt=C.clone().addScaledVector(dt,-C.dot(dt)).normalize(),se=Math.atan2(dt.dot(Ct.clone().cross(Dt)),Ct.dot(Dt));H=Oe(Xn(dt,Xe(se,-24*ge,24*ge)),H)}W&&(H=_==="R"?W:H.slerp(W,n.lt)),E&&(H=Oe(Xn(v.k.clone().applyQuaternion(H),(v.L?-1:1)*E*ge),H));let It=v.f.clone().normalize(),rt=kh("tw"+_,zh(Oe(Ts(pt),H),It));h.goc["xoay"+_]=rt/ge*S;{let dt=Oe(pt,Xn(It,rt)),Ct=v.h.clone().applyQuaternion(H),Dt=v.h.clone().applyQuaternion(dt);h.goc["gap"+_]=Math.atan2(Ct.dot(v.n.clone().applyQuaternion(dt)),Ct.dot(Dt))/ge,h.goc["lech"+_]=Math.atan2(Ct.dot(v.k.clone().applyQuaternion(dt)),Ct.dot(Dt))/ge}e[M("lowerarm01")]=Oe(pt,Xn(It,rt*.25)),e[M("lowerarm02")]=Oe(pt,Xn(It,rt*.72)),e[M("wrist")]=H;let at=Es(v.u,v.cr,g,q),Et=Oe(Ts(R),at),Ht=v.u.clone().normalize(),N=If(Ht,Ht.clone().applyQuaternion(Et)),it=Oe(Ts(N),Et),lt=kh("ta"+_,(dt=>(dt>117?dt-360:dt<-243?dt+360:dt)*S*ge)(zh(it,Ht)*S/ge));h.goc["xoayvai"+_]=lt/ge*S,e[M("shoulder01")]=Oe(R,Cf(N,.34)),e[M("upperarm01")]=Oe(R,N,Xn(Ht,lt*.32)),e[M("upperarm02")]=Oe(R,N,Xn(Ht,lt))}i[M("shoulder01")]=null,s[M("shoulder01")]=j.clone().sub(v.S.clone().applyQuaternion(e[M("shoulder01")])),i[M("upperarm01")]=j,i[M("upperarm02")]=j.clone().add(je[M("upperarm02")].clone().sub(v.S).applyQuaternion(e[M("upperarm01")])),s[M("upperarm02")]=j.clone().sub(v.S.clone().applyQuaternion(e[M("upperarm02")])),i[M("lowerarm01")]=V,i[M("lowerarm02")]=V.clone().add(je[M("lowerarm02")].clone().sub(v.E).applyQuaternion(e[M("lowerarm01")])),s[M("lowerarm02")]=V.clone().sub(v.E.clone().applyQuaternion(e[M("lowerarm02")])),i[M("wrist")]=nt,h.S[_]=j,h.E[_]=V,h.W[_]=nt,h.nam[_]=nt.clone().add(v.nam.clone().applyQuaternion(H)),h.truc[_]=v.gk.clone().applyQuaternion(H),h.long[_]=v.n.clone().applyQuaternion(H),h.goc["khuyu"+_]=180-g.angleTo(w)/ge,h.goc["cotay"+_]=w.angleTo(v.h.clone().applyQuaternion(H))/ge,h.goc["dang"+_]=g.angleTo(J(0,-1,0).applyQuaternion(d))/ge;let ot=ze(n,"g",_)??1,xt=ze(n,"gt",_)??ot,Zt=new O().crossVectors(v.h,v.n).normalize();for(let P=2;P<=5;P++){let Qt=M("wrist"),[zt,...oe]=hy[P];oe.forEach((ct,xe)=>{let Kt=M(`finger${P}-${xe+1}`),Vt=Oe(e[Qt],Xn(Zt,ct*ot*ge));xe||(Vt=Oe(Vt,Xn(v.n,-v.sg*zt*Math.min(1,ot)*ge))),o(Kt,Qt,Vt),Qt=Kt})}{let P=M("wrist");uy.forEach((Qt,zt)=>{let oe=M(`finger1-${zt+1}`),ct=J().addScaledVector(v.h,Qt[0]).addScaledVector(v.n,Qt[1]).addScaledVector(v.k,Qt[2]),xe=ct.length();o(oe,P,Oe(e[P],Xn(ct.multiplyScalar(1/xe),-v.sg*xe*Math.min(1.25,xt)*ge))),P=oe})}let{H:D,K:et,A:ut,T:bt,Cg:ft,ft:Gt,kp:ve,fsb:Nt}=x(_),Jt=bt.clone().sub(ft);Jt.addScaledVector(bt,-Jt.dot(bt));let Q=Jt.length();if(Q<.14){let P=ve.clone().addScaledVector(bt,-ve.dot(bt)).normalize();Jt.normalize().multiplyScalar(Q/.14).add(P.multiplyScalar(1-Q/.14))}let k=Es(v.t,v.fr,bt,Jt),K=Oe(Ts(r),k),$=v.t.clone().normalize(),St=If($,$.clone().applyQuaternion(K)),mt=kh("t1"+_,zh(Oe(Ts(St),K),$));e[M("pelvis")]=Oe(r,Cf(St,.26)),s[M("pelvis")]=D.clone().sub(v.H.clone().applyQuaternion(e[M("pelvis")])),i[M("pelvis")]=null,e[M("upperleg01")]=Oe(r,St,Xn($,mt*.4)),e[M("upperleg02")]=Oe(r,St,Xn($,mt)),i[M("upperleg01")]=D,s[M("upperleg02")]=D.clone().sub(v.H.clone().applyQuaternion(e[M("upperleg02")])),i[M("upperleg02")]=null;let Lt=bt.clone().sub(ft);if(Lt.addScaledVector(ft,-Lt.dot(ft)),Lt.length()<.14){let P=ve.clone().addScaledVector(ft,-ve.dot(ft)).normalize(),Qt=Lt.length();Lt.normalize().multiplyScalar(Qt/.14).add(P.multiplyScalar(1-Qt/.14))}let Mt=Es(v.c,v.fr,ft,Lt),Ut=ze(n,"fp",_)||0,Bt=ze(n,"fy",_)??8,ne=Nt?Oe(Mt,dn(Ut)):Oe(ki(n.fw||0),ki(S*Bt),dn(Ut));e[M("lowerleg01")]=Mt,e[M("lowerleg02")]=Mt,i[M("lowerleg01")]=et,i[M("lowerleg02")]=null,s[M("lowerleg02")]=et.clone().sub(v.K.clone().applyQuaternion(Mt)),e[M("foot")]=ne,i[M("foot")]=ut,o(M("toe"),M("foot"),Oe(ne,dn(-(ze(n,"to",_)||0)))),h.H[_]=D,h.K[_]=et,h.A[_]=ut,h.B[_]=i[M("toe")],h.goc["goi"+_]=180-bt.angleTo(ft)/ge,h.goc["hong"+_]=bt.clone().negate().angleTo(J(0,1,0).applyQuaternion(r))/ge}let y=J(),m=(_,v)=>y.addScaledVector(v,_),p=(_,v,S)=>_.clone().lerp(v,S);m(Ai.dau,i.head.clone().add(J(0,.07,.03).applyQuaternion(e.head))),m(Ai.than1,i.spine01.clone().add(J(0,.08,.055).applyQuaternion(e.spine01))),m(Ai.than2,i.spine03.clone().add(J(0,.09,.045).applyQuaternion(e.spine03))),m(Ai.than3,a.clone().add(J(0,.05,.01).applyQuaternion(r)));for(let _ of["L","R"])m(Ai.ua,p(h.S[_],h.E[_],.577)),m(Ai.la,p(h.E[_],h.W[_],.457)),m(Ai.tay,h.nam[_]),m(Ai.dui,p(h.H[_],h.K[_],.41)),m(Ai.cang,p(h.K[_],h.A[_],.446)),m(Ai.ban,p(h.A[_],h.B[_],.5));return h.tt=y,h.at=a,h}function Gh(n,t,e){for(let i=0;i<en.length;i++){let s=en[i],r=n.Q[s],a=n.Tr[s]||n.X[s].clone().sub(je[s].clone().applyQuaternion(r));t[i*4]=r.x,t[i*4+1]=r.y,t[i*4+2]=r.z,t[i*4+3]=r.w,e[i*3]=a.x,e[i*3+1]=a.y+Ti,e[i*3+2]=a.z}}var gy=(n,t,e)=>Array.isArray(n)?n.map((i,s)=>typeof i=="number"?Rn(i,(t||n)[s],e):i):typeof n=="number"?Rn(n,t??n,e):n,xy=(n,t,e)=>{let i={};for(let s of new Set([...Object.keys(n),...Object.keys(t)]))i[s]=gy(n[s]??(typeof t[s]=="number"?0:t[s]),t[s]??(typeof n[s]=="number"?0:n[s]),e);return i};function _y(n,t,e){let i=n.length,s=0;for(;s<i-2&&t>n[s+1][0];)s++;let r=n[s],a=n[s+1],o=a[0]-r[0],l=Xe((t-r[0])/o,0,1),c=new Set(n.flatMap(x=>Object.keys(x[1]))),h={},d=(x,y,m)=>{let p=n[y][1][x];return m===void 0?p:p[m]},u=(x,y,m)=>{let p=y===0||y===i-1;if(p&&!e)return 0;let _=p?d(x,i-2,m):d(x,y-1,m),v=p?d(x,0,m):d(x,y,m),S=p?d(x,1,m):d(x,y+1,m),M=((p?d(x,i-1,m):v)-_)/(p?n[i-1][0]-n[i-2][0]:n[y][0]-n[y-1][0]),b=(S-v)/(p?n[1][0]-n[0][0]:n[y+1][0]-n[y][0]);return M*b<=0?0:2*M*b/(M+b)*.5+(M+b)/2*.5},f=(x,y)=>{let m=d(x,s,y),p=d(x,s+1,y),_=l*l,v=_*l;return m*(2*v-3*_+1)+u(x,s,y)*o*(v-2*_+l)+p*(-2*v+3*_)+u(x,s+1,y)*o*(v-_)};for(let x of c){let y=d(x,s);h[x]=typeof y=="number"?f(x):Array.isArray(y)?y.map((m,p)=>f(x,p)):y}for(let[x,y]of[["ft","fp"],["ftr","fpr"]]){let m=r[1][x],p=a[1][x];if(!m||!p||m[1]>.106||p[1]>.106)continue;let _=Math.hypot(p[0]-m[0],p[2]-m[2]);if(_<.05)continue;let v=Xe((l-.12)/.76,0,1),S=v*v*(3-2*v),M=Math.sin(Math.PI*v);h[x]=[Rn(m[0],p[0],S),Rn(m[1],p[1],S)+Math.min(.09,.025+_*.16)*M*M,Rn(m[2],p[2],S)],h[y]=(h[y]||0)+(1-v)*26*M}return h}var yy=n=>{for(let t of new Set(n.flatMap(e=>Object.keys(e[1])))){let e=n.findIndex(s=>s[1][t]!==void 0),i=n[e][1][t];e>0&&/^(fpr?|tor?|sp|sb|nk|ny|tw|yaw|rol|pit|lan|pr|wr)$/.test(t)&&(i=0);for(let s of n)s[1][t]===void 0?s[1]={...s[1],[t]:i}:i=s[1][t]}if(n[0][1].vq){let t=null;n=n.map(([e,i])=>{let s=i.vq;return t&&s[0]*t[0]+s[1]*t[1]+s[2]*t[2]+s[3]*t[3]<0&&(s=s.map(r=>-r)),t=s,[e,{...i,vq:s}]})}return n},ql=(n,t)=>{let e=t;return yy(n.khoa.map(([i,s],r)=>{e=s?vy(e,s):{...t};let a=n.kq&&n.kq[r],o={...e,...a||{}};return o.vt&&!o.vq&&(o.vq=Vh(e)),delete o.vt,delete o.vm,delete o.pm,delete o.uf,[i,o]}))},vy=(n,t)=>{let e={...n};t.pm&&delete e.vm,t.vm&&delete e.pm;for(let i in t)e[i]=t[i];return e};function Hh(n,t,e){Yl();let i=e?{...n.p,...e.p||{}}:n.p,s,r=null;if(n.khoa){let o=e?ql(n,i):n._K||(n._K=ql(n,i));s=_y(o,t,n.vong)}else{let o={...i,...n.a,...e?.a||{}},l={...i,...n.a,...n.b,...e?.b||{}};if(s=xy(o,l,t),n.giua){let c=4*t*(1-t);for(let h in n.giua){let d=n.giua[h];s[h]=Array.isArray(d)?s[h].map((u,f)=>u+d[f]*c):(s[h]||0)+d*c}}if(n.thang){let c=Rs(o),h=Rs(l);r={L:c.nam.L.lerp(h.nam.L,t),R:c.nam.R.lerp(h.nam.R,t),ep:{}};let d=e&&e.cong||n.cong;if(d){let u=4*t*(1-t);for(let f of["L","R"])r[f].x+=d[0]*u*(f==="L"?1:-1),r[f].y+=d[1]*u,r[f].z+=d[2]*u}for(let u of["L","R"]){let f=x=>{let y=x.W[u].clone().sub(x.S[u]).normalize(),m=x.E[u].clone().sub(x.S[u]);return m.addScaledVector(y,-m.dot(y)).normalize()};r.ep[u]=f(c).lerp(f(h),t).normalize(),r[u].y+=0}}}let a=Rs(s,r);if(s.gS||s.gE||s.gEL)for(let o=0;o<4;o++){let l=s.gEL?a.E.L:s.gE?a.E.L.clone().lerp(a.E.R,.5):a.S.L.clone().lerp(a.S.R,.5),c=l.y+Ti,h=s.gEL?[s.gEL[0]-l.x,s.gEL[1]-c,s.gEL[2]-l.z]:[0,(s.gE||s.gS)[0]-c,(s.gE||s.gS)[1]-l.z];if(Math.abs(h[0])+Math.abs(h[1])+Math.abs(h[2])<3e-4)break;s.at=s.at.map((d,u)=>d+h[u]),a=Rs(s,r)}if(n.can){let o=n.kg||0,l=66;for(let c=0;c<5;c++){let h=o?a.tt.clone().multiplyScalar(l).addScaledVector(a.nam.L,o/2).addScaledVector(a.nam.R,o/2).multiplyScalar(1/(l+o)):a.tt,d=n.can===2?a.A.L.clone().lerp(a.B.L,.45):a.A.L.clone().lerp(a.B.L,.45).add(a.A.R.clone().lerp(a.B.R,.45)).multiplyScalar(.5),u=(d.z-h.z)*.85,f=n.can===2?(d.x-h.x)*.85:0;if(Math.abs(u)+Math.abs(f)<4e-4)break;s.at=[s.at[0]+f,s.at[1],s.at[2]+u],r&&!n.codinh&&(r.L.z+=u,r.R.z+=u),a=Rs(s,r)}}return a.P=s,a}var Fa=new O;function qn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Fa.copy(t),Fa[i]=0,Fa.normalize();let c=.5*a/(a+o),h=1-Fa.angleTo(n)/l;return Math.sign(Fa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Zl=class n extends Fn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,c=new O,h=new O(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,x=d.length/6,y=new O,m=.5/a;for(let p=0,_=0;p<d.length;p+=3,_+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/x)){case 0:y.set(1,0,0),f[_+0]=qn(y,c,"z","y",r,i),f[_+1]=1-qn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[_+0]=1-qn(y,c,"z","y",r,i),f[_+1]=1-qn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[_+0]=1-qn(y,c,"x","z",r,t),f[_+1]=qn(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),f[_+0]=1-qn(y,c,"x","z",r,t),f[_+1]=1-qn(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),f[_+0]=1-qn(y,c,"x","y",r,t),f[_+1]=1-qn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[_+0]=qn(y,c,"x","y",r,t),f[_+1]=1-qn(y,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var vr=J(0,1,0),Gi=J(),ss=J(),Mr=J(),p1=new Le,yr=new ce,My=new ce,Yn=n=>n.isVector3?n:J(...n),Uf,ie=()=>Uf||(Uf={khung:new Se({color:"#4d6078",roughness:.48,metalness:.12}),xam:new Se({color:"#6d7f92",roughness:.45,metalness:.3}),den:new Se({color:"#1f2833",roughness:.66,metalness:.05}),dem:new Se({color:"#222d3a",roughness:.62}),chi:new Se({color:"#3f4d5e",roughness:.7}),crom:new Se({color:"#e3e7ea",roughness:.17,metalness:1}),thep:new Se({color:"#aab2b9",roughness:.34,metalness:.95}),cap:new Se({color:"#14171a",roughness:.45,metalness:.3}),day:new Se({color:"#e9b10a",roughness:.75}),thung:new Se({color:"#e7dfcf",roughness:.9}),bong:new Se({color:"#2b6cb8",roughness:.48}),bongta:new Se({color:"#1f2328",roughness:.82}),tham:new Se({color:"#2a5c8c",roughness:.95}),nuoc:new ha({color:"#9fd3f2",roughness:.08,transparent:!0,opacity:.55}),nap:new Se({color:"#1b5dab",roughness:.5}),go:new Se({color:"#c9a06b",roughness:.7}),tuong:new Se({color:"#c9d3dc",roughness:.95}),nhuadd:new Se({color:"#dff03c",roughness:.85})}),Yt=()=>new Tn,re=(n,t={})=>(n.castShadow=t.bong!==0,n.receiveShadow=!0,n),ii=n=>(n.userData.ro=1,n),be=(n,t,e,i,s)=>re(new At(new Zl(n,t,e,3,Math.min(i,n/2.01,t/2.01,e/2.01)),s));function gt(n,t,e,i,s,r){t=Yn(t),e=Yn(e);let a=t.distanceTo(e);if(a<1e-4)return;let o=r?be(i*2,a+i*.6,i*2,i*.28,s):re(new At(new me(i,i,a,20),s));o.position.copy(t).lerp(e,.5);let l=e.clone().sub(t).normalize();if(r){let c=Math.abs(l.y)>.98?J(0,0,1):J(0,1,0),h=J().crossVectors(l,c).normalize(),d=J().crossVectors(h,l);o.quaternion.setFromRotationMatrix(yr.makeBasis(h,l,d))}else o.quaternion.setFromUnitVectors(vr,l);return n.add(o),o}function wn(n,t,e,i=20){let s=re(new At(new me(t,t,1,i),e));return s.frustumCulled=!1,n.add(s),(r,a)=>{let o=Mr.copy(a).sub(r).length();s.visible=o>.001,s.visible&&(s.position.copy(r).lerp(a,.5),s.scale.set(1,o,1),s.quaternion.setFromUnitVectors(vr,Mr.multiplyScalar(1/o)))}}var Sy=(n,t={})=>{let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");i.fillStyle=t.nen||"#1b1e22",i.fillRect(0,0,256,256),i.translate(128,128),i.strokeStyle=t.vien||"#8d959c",i.lineWidth=5,i.beginPath(),i.arc(0,0,117,0,7),i.stroke(),i.fillStyle=t.mau||"#cfd6dc",i.font="800 40px Archivo,Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,0,-78),i.save(),i.rotate(Math.PI),i.fillText(n,0,-78),i.restore();let s=new Ni(e);return s.colorSpace=cn,s.anisotropy=8,s},Wh={};function Ps(n=.18,t=.038,e="10 KG",i){let s=Yt(),r=n+"|"+t+"|"+e;if(!Wh[r]){let d=[[.026,-t/2],[n*.3,-t/2],[n*.34,-t/2+.007],[n*.84,-t/2+.007],[n*.88,-t/2],[n*.985,-t/2],[n,-t/2+.005],[n,t/2-.005],[n*.985,t/2],[n*.88,t/2],[n*.84,t/2-.007],[n*.34,t/2-.007],[n*.3,t/2],[.026,t/2]].map(u=>new Tt(...u));Wh[r]=[new _s(d,56),new me(n*.84,n*.84,8e-4,48),new Se({map:Sy(e,{vien:i}),roughness:.75})]}let[a,o,l]=Wh[r],c=re(new At(a,ie().den));c.rotation.z=Math.PI/2,s.add(c);for(let d of[-1,1]){let u=new At(o,l);u.rotation.z=-d*Math.PI/2,u.rotation.y=0,u.position.x=d*(t/2-.0066),u.receiveShadow=!0,s.add(u)}let h=re(new At(new me(.036,.036,t+.004,24),ie().thep));return h.rotation.z=Math.PI/2,s.add(h),s}function Ff(n=1){let t=Yt(),e=.046+.017*n,i=.07+.034*n,s=new gs;for(let o=0;o<6;o++){let l=o*Math.PI/3+Math.PI/6;o?s.lineTo(Math.cos(l)*e,Math.sin(l)*e):s.moveTo(Math.cos(l)*e,Math.sin(l)*e)}s.closePath();let r=new or(s,{depth:i-.016,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:3});r.translate(0,0,-(i-.016)/2);for(let o of[-1,1]){let l=re(new At(r,ie().den));l.rotation.y=Math.PI/2,l.position.x=o*(.066+i/2),t.add(l);let c=re(new At(new me(.03,.034,.012,24),ie().thep));c.rotation.z=Math.PI/2,c.position.x=o*.062,t.add(c)}let a=re(new At(new _s([[1e-4,-.066],[.0135,-.066],[.0145,-.045],[.0165,0],[.0145,.045],[.0135,.066],[1e-4,.066]].map(o=>new Tt(...o)),20),ie().crom));return a.rotation.z=Math.PI/2,t.add(a),t}function Xh(n={}){let t=Yt(),e=ie(),i=(s,r,a,o)=>{let l=re(new At(new me(s,s,r,24),o));l.rotation.z=Math.PI/2,l.position.x=a,t.add(l)};i(.014,1.31,0,e.crom);for(let s of[-1,1]){i(.025,.41,s*.86,e.thep),i(.037,.022,s*.655,e.thep);let r=.668;for(let[a,o,l,c]of n.dia||[[.18,.036,"10 KG","#d8c21c"]]){let h=Ps(a,o,l,c);h.position.x=s*(r+o/2),t.add(h),r+=o+.002}(n.dia||[1]).length&&i(.034,.026,s*(r+.014),e.den)}return t}function by(){let n=Yt(),t=[[-.56,0],[-.36,0],[-.26,0],[-.17,-.034],[-.07,.012],[0,-.006],[.07,.012],[.17,-.034],[.26,0],[.36,0],[.56,0]].map(e=>J(e[0],e[1],0));n.add(re(new At(new Fi(new gi(t,!1,"catmullrom",.25),90,.0135,12),ie().crom)));for(let e of[-1,1]){let i=re(new At(new me(.025,.025,.2,20),ie().thep));i.rotation.z=Math.PI/2,i.position.x=e*.48,n.add(i);let s=Ps(.115,.03,"5 KG","#e8ecef");s.position.x=e*.42,n.add(s)}return n}function mn(n,t,e,i){let s=Yt(),r=Math.min(n,t,e)*.42,a=be(n,t,e,r,i||ie().dem);if(a.userData.dem=[n,t,e],a.userData.ti={b:[n/2,t/2,e/2],r},s.add(a),!i&&t<=n&&t<=e){let o=new gs,l=n/2+8e-4,c=e/2+8e-4,h=r;o.moveTo(-l+h,-c),o.lineTo(l-h,-c),o.quadraticCurveTo(l,-c,l,-c+h),o.lineTo(l,c-h),o.quadraticCurveTo(l,c,l-h,c),o.lineTo(-l+h,c),o.quadraticCurveTo(-l,c,-l,c-h),o.lineTo(-l,-c+h),o.quadraticCurveTo(-l,-c,-l+h,-c);let d=new At(new or(o,{depth:.0035,bevelEnabled:!1,curveSegments:8}),ie().chi);d.rotation.x=Math.PI/2,d.position.y=.002,d.receiveShadow=!0,s.add(d)}return s}var Ie=(n,t,e)=>(n.position.copy(Yn(t)),e&&n.quaternion.copy(e),n),Vi=(n,t,e,i)=>{let s=Gi.copy(e).normalize(),r=ss.copy(i||vr);Math.abs(s.dot(r))>.97&&r.set(0,0,1);let a=Mr.crossVectors(s,r).normalize(),o=r.crossVectors(a,s);n.quaternion.setFromRotationMatrix(yr.makeBasis(s,o,a)),n.position.copy(t)},wy=(n,t,e,i,s)=>{gt(n,[0,.03,e],[0,.03,i],.026,s,1);for(let r of[e,i]){gt(n,[-t,.028,r],[t,.028,r],.026,s,1);for(let a of[-t,t]){let o=be(.06,.056,.062,.012,ie().den);o.position.set(a,.028,r),n.add(o)}}},Jl=n=>Gi.copy(n.nam.L).add(n.nam.R).multiplyScalar(.5);function Ay(n,t,e){let i=[];for(let[s,r]of n?.X?.do||[]){if(r?.day||!/^cap(thanh|tay)$/.test(s))continue;let a=Yn(r.p).clone();if(s==="capthanh")i.push(a);else if(r.mot)i.push(a);else{let o=a.clone();o.x*=-1,i.push(Math.hypot(a.x-t,a.z-e)<=Math.hypot(o.x-t,o.z-e)?a:o)}}return i}function Of(n,t,e){let i=ie(),s=Yt(),r=re(new At(new xi(.04,.0095,14,36),i.den)),a=re(new At(new me(.04,.04,.012,28),i.thep)),o=re(new At(new me(.009,.009,.044,14),i.crom));a.rotation.x=o.rotation.x=Math.PI/2,s.add(r,a,o),s.position.copy(t),s.quaternion.setFromUnitVectors(J(0,0,1),e),s.traverse(l=>{l.userData.rr=1}),n.add(s)}function Bf(n,t,e,i){let s=Mr.copy(t).sub(n).normalize(),r=i.crossVectors(e,s).normalize();return(r.y<-.35||Math.abs(r.y)<=.35&&r.dot(s)>1)&&r.negate(),s.y<-.6&&r.z*Math.sign(n.z||1)>0&&r.negate(),r.multiplyScalar(.046).add(n)}var $l={bang(n){let t=Yt(),e=ie(),i=n.h||.42,s=n.z,r=n.w||1.15;if(n.doc){let a=n.x||0,o=n.d||.28;t.add(Ie(mn(o,.08,r),[a,i-.04,s]));for(let l of[s-r/2+.16,s+r/2-.16])gt(t,[a,i-.08,l],[a,.05,l],.026,e.khung,1),gt(t,[a-.2,.028,l],[a+.2,.028,l],.026,e.khung,1);return gt(t,[a,.14,s-r/2+.16],[a,.14,s+r/2-.16],.022,e.khung,1),{nhom:t}}t.add(Ie(mn(r,.08,n.d||.3),[n.x||0,i-.04,s]));for(let a of[-r/2+.14,r/2-.14])gt(t,[a,i-.08,s],[a,.05,s],.026,e.khung,1),gt(t,[a,.028,s-.2],[a,.028,s+.2],.026,e.khung,1);return gt(t,[-r/2+.14,.14,s],[r/2-.14,.14,s],.022,e.khung,1),{nhom:t}},taycam(n){let t=Yt(),e=ie(),i=0;return{nhom:t,cap(s){if(!i++)for(let r of["L","R"]){let a=Yt(),o=re(new At(new me(.016,.016,.13,18),e.den));o.rotation.z=Math.PI/2,a.add(ii(o)),Vi(a,s.nam[r].clone(),s.truc[r].clone()),t.add(a);let l=s.nam[r].clone().addScaledVector(s.truc[r],(n.dau||-1)*.07),c=Yn(n.ve).clone();r==="R"&&(c.x*=-1),gt(t,l,c,.014,e.thep)}}}},bongbay(n,t){let e=Yt(),i=re(new At(new Ui(n.r||.11,40,28),n.m?ie()[n.m]:ie().bongta));e.add(i);let s=n.qd.map(([o,l,c])=>[o,l==="tay"?null:Yn(l).clone(),c]),r=J(),a=J();return{nhom:e,cap(o,l,c){let h=0;for(;h<s.length-2&&c>=s[h+1][0];)h++;let d=s[h],u=s[h+1];if(!d[1]&&!u[1]){i.position.copy(o.nam.L).add(o.nam.R).multiplyScalar(.5);return}r.copy(d[1]||t.tay(d[0])),a.copy(u[1]||t.tay(u[0]));let f=Xe((c-d[0])/(u[0]-d[0]),0,1);i.position.lerpVectors(r,a,f),i.position.y+=(d[2]||0)*4*f*(1-f),i.rotation.x=c*9}}},ghe(n){let t=Yt(),e=ie(),i=(n.a||0)*ge,s=n.h||.44,r=n.z||0,a=n.L||.8,o=n.w||.28,l=n.sl??.16,c=Yt();n.quay&&(c.rotation.y=Math.PI),t.add(c),n.ngoi!==0&&c.add(Ie(mn(o+.05,.075,l*2),[0,s-.0375,r+l]));let h=J(0,Math.sin(i),-Math.cos(i));if(n.lung!==0){let f=J(0,s-.0375*Math.cos(i),r-.0375*Math.sin(i)).addScaledVector(h,a/2+.012+.0375*Math.sin(i));c.add(Ie(mn(o,.075,a),f,dn(i/ge)));let x=J(0,s-.09,r-.01).addScaledVector(J(0,-Math.cos(i),-Math.sin(i)),0);gt(c,x,x.clone().addScaledVector(h,a*.72),.02,e.khung,1),i>.15&&gt(c,x.clone().addScaledVector(h,a*.45),J(0,.06,r-.42),.018,e.crom)}let d=r+l*2-.06,u=r-(i>.9?.5:.62);return gt(c,[0,s-.09,d+.02],[0,s-.09,r-.05],.024,e.khung,1),gt(c,[0,s-.09,r+.04],[0,.05,r-.02],.026,e.khung,1),wy(c,.23,d+.12,u,e.khung),{nhom:t}},dem(n){let t=Yt(),e=ie()[n.m||"dem"];return t.add(Ie(mn(...n.s,n.m?e:null),n.p,dn(n.a||0))),{nhom:t}},cot(n){let t=Yt();if(gt(t,n.a,n.b,n.r||.028,ie()[n.m||"khung"],n.tron?0:1),n.de){let e=be(.3,.02,.3,.006,ie()[n.m||"khung"]);e.position.set(n.a[0],.01,n.a[2]),t.add(e)}return{nhom:t}},tham(n){let t=Yt();return t.add(Ie(be(n.w||.75,.014,n.L||1.9,.006,ie().tham),[n.x||0,.007,n.z||0])),{nhom:t}},buc(n){let t=Yt();return t.add(Ie(be(n.w||.6,n.h||.16,n.d||.24,.018,ie().den),[n.x||0,(n.h||.16)/2,n.z])),t.add(Ie(be((n.w||.6)-.02,.006,(n.d||.24)-.02,.003,ie().xam),[n.x||0,(n.h||.16)+.001,n.z])),{nhom:t}},thung(n){let t=Yt();return t.add(Ie(be(n.s[0],n.s[1],n.s[2],.012,ie().go),n.p)),{nhom:t}},tuong(n){let t=Yt();return t.add(Ie(be(...n.s||[.05,2.3,2.4],.006,ie().tuong),[n.x||0,(n.s||[0,2.3])[1]/2,n.z||0])),{nhom:t}},xa(n){let t=Yt(),e=ie(),i=n.y,s=n.z||0,r=i>1.6,a=r?.62:s,o=re(new At(new me(.016,.016,r?1.3:1.42,20),e.crom));o.rotation.z=Math.PI/2,o.position.set(0,i,s),t.add(ii(o));let l=r?.65:.71;for(let c of[-l,l]){gt(t,[c,.05,a],[c,r?i+.09:i+.08,a],.034,e.khung,1),gt(t,[c,.035,a-(r?1.02:.45)],[c,.035,a+(r?.3:.45)],.032,e.khung,1);for(let h of[a-(r?1.02:.45),a+(r?.3:.45)])t.add(Ie(be(.075,.05,.09,.012,e.den),[c,.028,h]));r&&(gt(t,[c,i+.02,a],[c,i+.02,s-.03],.026,e.khung,1),gt(t,[c,i-.02,a-.34],[c,i-.36,a],.02,e.khung,1))}if(r&&(gt(t,[-l,i+.06,a],[l,i+.06,a],.03,e.khung,1),gt(t,[-l,.035,a+.3],[l,.035,a+.3],.03,e.khung,1)),n.ss)for(let c of[-n.ss,n.ss]){gt(t,[c,i,s+.01],[c,i,s-.32],.0155,e.crom);let h=gt(t,[c,i,s-.1],[c,i,s-.31],.0175,e.den),d=re(new At(new Ui(.019,16,12),e.den));d.position.set(c,i,s-.32),t.add(d)}return{nhom:t}},smith(n,t){let e=Yt(),i=ie(),s=n.z,r=.8,a=Yt();for(let l of[-r,r]){gt(e,[l,.05,s],[l,2.18,s],.0165,i.crom),gt(e,[l,.05,s-.13],[l,2.24,s-.13],.034,i.khung,1),gt(e,[l,.035,s-.55],[l,.035,s+.55],.032,i.khung,1);for(let h of[s-.55,s+.55])e.add(Ie(be(.075,.05,.09,.012,i.den),[l,.028,h]));for(let h of[.09,2.16])gt(e,[l,h,s-.13],[l,h,s+.015],.02,i.khung,1);for(let h=0;h<11;h++){let d=l-.04*Math.sign(l);gt(e,[d,.32+h*.16,s-.13],[d,.32+h*.16,s-.045],.0075,i.thep)}let c=re(new At(new me(.034,.034,.13,24),i.thep));c.position.x=l,a.add(c),a.add(Ie(be(.05,.05,.05,.01,i.den),[l,0,0]))}gt(e,[-r,2.24,s-.13],[r,2.24,s-.13],.034,i.khung,1),gt(e,[-r,.035,s-.55],[r,.035,s-.55],.03,i.khung,1),e.add(a);let o=J();return{nhom:e,cap(l){(t?.X?.do||[]).some(h=>h[0]==="thanhlung")?o.set(0,...Ua).applyQuaternion(l.Q.spine01).add(l.X.neck01):o.copy(Jl(l)),a.position.set(0,o.y,s)}}},giado(n){let t=Yt(),e=ie();for(let i of[-.52,.52])gt(t,[i,.02,n.z],[i,n.y+.1,n.z],.03,e.khung,1),gt(t,[i,.03,n.z-.3],[i,.03,n.z+.2],.028,e.khung,1),gt(t,[i,n.y-.02,n.z],[i,n.y-.02,n.z+.07],.012,e.crom),gt(t,[i,n.y-.02,n.z+.07],[i,n.y+.02,n.z+.075],.012,e.crom);return gt(t,[-.52,.06,n.z],[.52,.06,n.z],.026,e.khung,1),{nhom:t}},dan(n,t){let e=Yt(),i=ie(),s=n.x||0,r=n.z,a=Yt();a.position.set(s,0,r),n.xoay&&(a.rotation.y=n.xoay*ge),e.add(a),a.updateMatrix();let o=n.lui??.16,l=n.cao||2.34;for(let S of[-.2,.2])gt(a,[S,.05,o],[S,l-.02,o],.034,i.khung,1),gt(a,[S*.55,.1,o],[S*.55,l-.06,o],.011,i.crom);gt(a,[-.2,l,o],[.2,l,o],.034,i.khung,1),a.add(Ie(be(.56,.05,.46,.012,i.khung),[0,.025,o]));for(let S of[-.24,.24])for(let M of[-.18,.18])a.add(Ie(be(.07,.02,.07,.006,i.den),[S,.008,o+M]));let c=o>0?-1:1,h=o+c*.13;gt(a,[0,.05,h],[0,l,h],.03,i.xam,1),gt(a,[0,l,h],[0,l,o],.026,i.khung,1);for(let S=0;S<11;S++)a.add(Ie(be(.012,.012,.066,.003,i.den),[0,.3+S*.17,h]));let d=a.matrix.clone().invert();for(let S of Ay(t,s,r)){let M=S.clone().applyMatrix4(d),b=Math.hypot(M.x,M.z-h),g=Math.min(l-.005,M.y+.1);if(b>.1){let w=J(M.x,0,M.z-h).normalize(),C=J(M.x+w.x*.06,g,M.z+w.z*.06);if(gt(a,[0,g,h],C,.026,i.khung,1),b>.32){let E=.34*b;gt(a,J(w.x*E,g-.02,h+w.z*E),J(0,g-Math.min(.42,E*1.2),h),.02,i.khung,1)}for(let E of[-1,1]){let L=be(.006,.15,.055,.002,i.thep);L.position.set(M.x+w.z*E*.017,M.y+.03,M.z-w.x*E*.017),L.quaternion.setFromUnitVectors(J(0,0,1),w),a.add(L)}gt(a,J(M.x,M.y+.046,M.z),J(0,M.y+.046,h+c*-0),.0035,i.cap)}else{let w=be(.09,.16,.1,.012,i.thep);w.position.set(0,M.y,h),a.add(w)}}let u=13,f=n.tam??5,x=.045,y=Yt(),m=Yt();for(let S=0;S<u;S++){let M=be(.27,x-.006,.13,.006,i.den);M.position.set(0,.14+S*x,o),(S<u-f?y:m).add(M)}let p=be(.2,.05,.09,.01,i.thep);p.position.set(0,.14+u*x+.005,o),m.add(p),wn(m,.0045,i.cap,8)(J(0,.16+u*x,o),J(0,l-.08,o)),a.add(y,m);let v=null;return{nhom:e,ta(S){v??=S,m.position.y=Xe((S-v)*(n.ti||.5),-.02,1.2)}}},capthanh(n){let t=Yt(),e=ie(),i=Yn(n.p),s=wn(t,.0035,e.cap,8);Of(t,i,J(1,0,0));let r=n.kieu||"thang",a=Yt();t.add(a);let o,l=null,c=(_,v=.0135,S=80,M=.1)=>{l=new gi(_.map(g=>J(g[0],g[1],g[2]||0)),!1,"catmullrom",M);let b=re(new At(new Fi(l,S,v,14),e.crom));return a.add(b),b},h=(_,v,S=.0165)=>gt(a,_,v,S,e.den);if(r==="xo"){let _=n.w||.56;c([[-_,-.085],[-_+.13,-.035],[-_+.24,0],[0,0],[_-.24,0],[_-.13,-.035],[_,-.085]]);for(let v of[-1,1])h([v*(_-.005),-.083,0],[v*(_-.115),-.041,0])}else if(r==="thang"){let _=n.w||.26,v=re(new At(new me(.0135,.0135,_*2,18),e.crom));v.rotation.z=Math.PI/2,a.add(v);for(let S of[-1,1])h([S*_,0,0],[S*(_-.15),0,0])}else if(r==="v"){c([[-.15,-.072],[-.055,-.016],[0,.016],[.055,-.016],[.15,-.072]],.0125,50,.35);for(let _ of[-1,1])h([_*.147,-.07,0],[_*.06,-.019,0])}else if(r==="hep"){let _=n.w||.085,v=.066;for(let S of[-1,1]){gt(a,[S*_,0,-v-.012],[S*_,0,v+.012],.0125,e.crom),h([S*_,0,-v],[S*_,0,v],.0162);for(let M of[-1,1])gt(a,[S*_,0,M*(v+.012)],[0,.105,0],.0065,e.crom)}}else o=[wn(t,.0125,e.thung,14),wn(t,.0125,e.thung,14),...["L","R"].map(()=>{let _=re(new At(new Ui(.021,18,14),e.den));return t.add(_),_})];let d=re(new At(new xi(.016,.004,8,20),e.thep));t.add(d);let u=J(),f=J(),x=J(),y=J(),m=J(1,0,0),p=_=>{if(!l)return 0;let v=0,S=9;for(let M=0;M<=120;M++){let b=l.getPoint(M/120),g=Math.abs(b.x-_);g<S&&(S=g,v=b.y)}return v};return{nhom:t,cap(_,v){if(u.copy(_.nam.L).add(_.nam.R).multiplyScalar(.5),o){x.copy(i).sub(u);let M=x.length();x.multiplyScalar(1/M),f.copy(u).addScaledVector(x,Math.min(n.dai||.16,M*.8)),o[0](f,_.nam.L),o[1](f,_.nam.R),["L","R"].forEach((b,g)=>{let w=Gi.copy(_.nam[b]).sub(f).normalize();o[2+g].position.copy(_.nam[b]).addScaledVector(w,.062)}),zf(o[0],f,_.nam.L),zf(o[1],f,_.nam.R)}else{x.copy(_.nam.L).sub(_.nam.R);let M=x.length()/2;x.normalize();let b=f.copy(i).sub(u).normalize();if(r==="hep"){let g=ss.copy(_.truc.L).add(_.truc.R).normalize(),w=Mr.copy(b).addScaledVector(g,-b.dot(g)).normalize(),C=m.set(1,0,0).crossVectors(w,g).normalize();a.quaternion.setFromRotationMatrix(yr.makeBasis(C,w,g)),a.position.copy(u),m.set(1,0,0),f.copy(u).addScaledVector(w,.105)}else Vi(a,u,x,b.clone()),y.set(0,1,0).applyQuaternion(a.quaternion),a.position.addScaledVector(y,-p(M)),f.copy(a.position).addScaledVector(y,r==="v"?.024:.012)}d.position.copy(f),s(f,Bf(i,f,m,y));let S=f.distanceTo(i);v&&v.forEach(M=>M.ta&&M.ta(S))}}},captay(n){let t=Yt(),e=ie(),i=[];for(let o of n.mot?[n.mot]:["L","R"]){let l=Yn(n.p).clone();o==="R"&&!n.mot&&(l.x*=-1),n.cheo&&!n.mot&&(l.x*=-1);let c=wn(t,n.day?.0065:.0035,n.day?e.day:e.cap,10),h=n.rx?J(0,0,1):J(1,0,0);if(!n.day)Of(t,l,h);else{let u=re(new At(new xi(.034,.0065,10,26),e.day));u.rotation.x=Math.PI/2,u.position.copy(l),t.add(u)}let d=Yt();if(n.co){let u=re(new At(new xi(.036,.012,10,28),e.den));u.rotation.y=Math.PI/2,d.add(u)}else{let u=re(new At(new me(.0165,.0165,.115,18),e.den));u.rotation.z=Math.PI/2,d.add(u);let f=re(new At(new Fi(new gi([J(-.062,0,0),J(-.054,.07,0),J(0,.125,0),J(.054,.07,0),J(.062,0,0)]),30,.0038,8),n.day?e.day:e.thep));d.add(f)}t.add(d),i.push([o,l,c,d,h])}let s=J(),r=J(),a=J();return{nhom:t,cap(o,l){let c=0;for(let[h,d,u,f,x]of i){if(s.copy(n.co?o.W[h]:o.nam[h]),r.copy(d).sub(s).normalize(),!n.co){let y=a.copy(o.E[h]).sub(o.W[h]).normalize(),m=r.dot(y);if(m>.76){let p=Gi.copy(r).addScaledVector(y,-m);p.lengthSq()<4e-4&&p.set(h==="L"?1:-1,0,0).addScaledVector(y,-y.x*(h==="L"?1:-1)),p.normalize(),r.copy(y).multiplyScalar(.76).addScaledVector(p,.65).normalize()}}if(n.co?Vi(f,s,Gi.copy(o.W[h]).sub(o.E[h]).clone(),r.clone()):Vi(f,s,o.truc[h],r.clone()),n.co)s.addScaledVector(r,.04);else{a.set(0,1,0).applyQuaternion(f.quaternion);let y=Gi.set(1,0,0).applyQuaternion(f.quaternion),m=Xe(r.dot(y)/Math.max(.25,r.dot(a)),-.95,.95);f.matrixAutoUpdate=!1,f.updateMatrix(),f.matrix.multiply(My.set(1,m,0,0,0,1,0,0,0,0,1,0,0,0,0,1)),f.matrixWorldNeedsUpdate=!0,s.addScaledVector(a,.122).addScaledVector(y,.122*m)}u(s,n.day?d:Bf(d,s,x,a)),c+=s.distanceTo(d)}l&&l.forEach(h=>h.ta&&h.ta(c/i.length))}}},don(n){let t=Yt(),e={};for(let i of n.mot?[n.mot]:["L","R"])t.add(e[i]=Ff(n.kg??1));return{nhom:t,cap(i){for(let s in e)Vi(e[s],i.nam[s],i.truc[s],ss.copy(i.long[s]))}}},thanh(n){let t=Yt(),e=Xh(n);t.add(e);let i=J();return{nhom:t,cap(s){i.copy(s.nam.L).add(s.nam.R).multiplyScalar(.5),e.position.set(0,i.y+(n.o?n.o[1]:0),i.z+(n.o?n.o[2]:0)),n.dan&&s.dan&&s.dan(e)}}},ez(){let n=Yt(),t=by();return n.add(t),{nhom:n,cap(e){let i=Jl(e),s=ss.copy(e.long.L).add(e.long.R);s.x=0,s.normalize();let r=Math.abs(e.nam.L.x-e.nam.R.x)/2,a=0,o=9,l=t.children[0].geometry.parameters.path;for(let c=0;c<=160;c++){let h=l.getPoint(c/160),d=Math.abs(h.x-r);d<o&&(o=d,a=h.y)}t.rotation.set(Math.atan2(s.z,s.y),0,0),t.position.set(0,i.y-s.y*a,i.z-s.z*a)}}},thanhlung(n){let t=Yt(),e=Xh(n);t.add(e);let i=J();return{nhom:t,cap(s){i.set(...n.o||[0,...Ua]).applyQuaternion(s.Q.spine01).add(s.X.neck01),e.position.set(0,i.y,i.z)}}},thanhhong(n){let t=Yt(),e=Xh({dia:[[.225,.05,"20 KG","#2a62c4"]]}),i=re(new At(new me(.045,.045,.42,24),ie().den));i.rotation.z=Math.PI/2,e.add(i),t.add(e);let s=J();return{nhom:t,cap(r){s.copy(r.bh||r.at),e.position.set(0,s.y,s.z)}}},mottay(){let n=Yt(),t=Ff(1.5);return n.add(t),{nhom:n,cap(e){let i=Jl(e);t.position.set(i.x,i.y-.1265,i.z),t.quaternion.setFromUnitVectors(J(1,0,0),vr)}}},chai(){let n=Yt(),t={};for(let e of["L","R"]){let i=Yt(),s=re(new At(new _s([[0,-.12],[.032,-.12],[.036,-.112],[.036,-.03],[.031,-.02],[.031,.02],[.036,.03],[.036,.07],[.014,.105],[.014,.12],[0,.12]].map(a=>new Tt(...a)),28),ie().nuoc));s.rotation.z=-Math.PI/2,i.add(s);let r=re(new At(new me(.016,.016,.02,20),ie().nap));r.rotation.z=Math.PI/2,r.position.x=.125,i.add(r),n.add(t[e]=i)}return{nhom:n,cap(e){for(let i in t)Vi(t[i],e.nam[i],e.truc[i])}}},bongtay(n){let t=Yt(),e=re(new At(new Ui(n.r||.12,40,28),ie().bongta));t.add(e);for(let i=0;i<3;i++){let s=new At(new xi((n.r||.12)*1.001,.0022,6,48),ie().xam);s.rotation.set(i===0?0:Math.PI/2,i===2?Math.PI/2:0,0),e.add(s)}return{nhom:t,cap(i,s,r){e.position.copy(Jl(i))}}},bongchan(n){let t=Yt(),e=re(new At(new Ui(n.r,48,32),ie().bong));t.add(e);for(let s=1;s<8;s++){let r=Math.sin(s*Math.PI/8)*n.r,a=new At(new xi(r*1.0005,.0016,6,64),ie().nap);a.rotation.y=Math.PI/2,a.position.x=Math.cos(s*Math.PI/8)*n.r,e.add(a)}let i=null;return{nhom:t,cap(s){let r=(s.A.L.z+s.A.R.z)/2+(n.z||0);i??=r,e.position.set(0,n.r,r),e.rotation.x=(r-i)/n.r}}},miniong(n){let t=Yt(),e=ie(),i=Yn(n.p),s=r();function r(){let h=Yt(),d=(f,x,y,m)=>{let p=re(new At(new me(f,f,x,20),m));p.rotation.z=Math.PI/2,p.position.x=y,h.add(p)};d(.014,n.dai||1.75,(n.dai||1.75)/2,e.crom),d(.025,.36,(n.dai||1.75)-.05,e.thep);let u=Ps(n.rd||.18,.04,"15 KG","#d8c21c");return u.position.x=n.vitri||1.45,h.add(u),h}t.add(s);let a=be(.16,.05,.16,.01,e.khung);a.position.set(i.x,.025,i.z),t.add(a);let o=n.tay?["L","R"].map(h=>{let d=Yt(),u=re(new At(new me(.0165,.0165,.13,18),e.den));return u.rotation.z=Math.PI/2,d.add(u),t.add(d),[h,d,wn(t,.01,e.crom)]}):[],l=J(),c=J();return{nhom:t,cap(h){l.copy(n.mot?h.nam[n.mot]:h.nam.L).add(n.mot?h.nam[n.mot]:h.nam.R).multiplyScalar(.5),n.duoi&&(l.y+=n.duoi),c.copy(l).sub(i).normalize(),Vi(s,i,c),n.tay&&o.forEach(([d,u,f],x)=>{Vi(u,h.nam[d],h.truc[d]),f(h.nam[d],l)})}}},daytay(){let n=Yt(),t=wn(n,.0075,ie().day);return{nhom:n,cap(e){t(e.nam.L,e.nam.R)}}},daygoi(){let n=Yt(),t=40,e=Array.from({length:t},()=>wn(n,.0105,ie().day,10)),i=J(),s=J(),r=Array.from({length:t+1},()=>J());return{nhom:n,cap(a){let o=i.copy(a.K.L).lerp(a.H.L,.16).clone(),l=s.copy(a.K.R).lerp(a.H.R,.16).clone(),c=o.clone().sub(l),h=c.clone().normalize(),d=J(0,0,1).addScaledVector(h,-h.z).normalize(),u=c.length()/2,f=o.clone().add(l).multiplyScalar(.5),x=.1035;for(let y=0;y<=t;y++){let m=(y+.5)/t*2*Math.PI,p=Math.cos(m),_=Math.sin(m);r[y].copy(f).addScaledVector(h,(p>0?u:-u)+p*x).addScaledVector(d,_*x)}for(let y=0;y<t;y++)e[y](r[y],r[y+1])}}},can(n){let t=Yt(),e=ie(),i=[],s=l=>n.mau?e[n.mau]:e.khung;for(let l of["L","R"]){let c=Yn(n.p).clone();l==="R"&&(c.x*=-1);let h=Yt(),d=re(new At(new me(.0165,.0165,.15,18),e.den));d.rotation.z=Math.PI/2,h.add(d);for(let p of[-.078,.078]){let _=re(new At(new me(.021,.021,.012,18),e.thep));_.rotation.z=Math.PI/2,_.position.x=p,h.add(_)}h.traverse(ii),t.add(h);let u=wn(t,.017,e.thep),f=wn(t,.028,s()),x=wn(t,.028,s()),y=re(new At(new me(.05,.05,.075,28),e.thep));y.rotation.z=Math.PI/2,y.position.copy(c),t.add(y);let m;if(n.dia){m=Yt();for(let p=0;p<(n.nd||2);p++){let _=Ps(.19,.036,"15 KG","#d8c21c");_.position.x=(l==="L"?1:-1)*(.05+p*.038),m.add(_)}t.add(m)}if(n.tru!==0){let p=n.tru??c.z-.12;gt(t,c.clone().add(J((l==="L"?-1:1)*.055,0,0)),J(c.x*1.04-(l==="L"?.055:-.055),.03,p),.032,e.khung,1),gt(t,J(c.x*1.04-(l==="L"?.055:-.055),.03,p),J(0,.03,p),.03,e.khung,1)}i.push([l,c,h,u,f,x,m])}let r=J(),a=J(),o=J();return{nhom:t,cap(l,c){let h=0;for(let[d,u,f,x,y,m,p]of i){let _=d==="L"?1:-1,v=n.ngang?ss.set(1,0,0):ss.copy(l.truc[d]);v.x*_<0&&v.multiplyScalar(-1),r.copy(l.nam[d]);let S=v.clone();Vi(f,r,S),a.copy(r).addScaledVector(S,n.ngoai||.085),n.nam===0?x(r,r):x(r,a),n.gap?(o.copy(u).lerp(a,.5).add(Gi.set(n.gap[0]*_,n.gap[1],n.gap[2])),y(u,o),m(o,a)):(y(u,a),m(a,a)),p&&(o.copy(u).lerp(a,n.dia),p.position.copy(o)),h+=Math.atan2(a.y-u.y,a.z-u.z)}c&&c.forEach(d=>d.ta&&d.ta(1.2-Math.abs(h/2-(this.l0??=h/2))*.5))}}},canchan(n){let t=Yt(),e=ie(),i=Yt();for(let u of n.mot?[1]:[-1,1]){let f=ii(re(new At(new ms(.047,.15,8,24),e.dem)));f.rotation.z=Math.PI/2,f.position.x=u*.1,i.add(f)}let s=re(new At(new me(.012,.012,.6,16),e.thep));s.rotation.z=Math.PI/2,i.add(s),t.add(i);let r=wn(t,.026,e.khung),a=re(new At(new me(.06,.06,.05,32),e.thep));a.rotation.z=Math.PI/2,t.add(a);let o=re(new At(new me(.11,.11,.02,36),e.den));o.rotation.z=Math.PI/2,t.add(o);let l=J(),c=J(),h=J(),d=J();return{nhom:t,cap(u){let f=n.mot?0:.5;l.copy(u.A.L).lerp(u.A.R,f),c.copy(u.K.L).lerp(u.K.R,f),h.copy(l).sub(c).normalize(),d.set(0,h.z,-h.y).multiplyScalar(n.sau?-1:1),l.addScaledVector(d,n.sau?.098:.092).addScaledVector(h,-.035),l.x=n.mot?u.A.L.x:0,i.position.copy(l),l.x=.3,c.x=.3,r(l,c),a.position.copy(c),o.position.copy(c),o.position.x+=.035}}},dapdui(n){let t=Yt(),e=ie(),i=Math.SQRT1_2,s=J(0,i,i),r=J(0,i,-i),a=n.al*ge,o=n.ag*ge,l=J(0,Math.sin(a),-Math.cos(a)),c=J(0,Math.cos(a),Math.sin(a)),h=J(0,Math.sin(o),Math.cos(o)),d=J(0,Math.cos(o),-Math.sin(o)),u=J(0,...n.H),f=n.dl||.094,x=n.dn||.094,y=c.y*d.z-c.z*d.y,m=(f*d.z-x*c.z)/y,p=(c.y*x-d.y*f)/y,_=u.clone().sub(J(0,m,p)),v=n.dai||.9;t.add(Ie(mn(.46,.085,v),_.clone().addScaledVector(l,.018+v/2).addScaledVector(c,-.0425),dn(n.al))),t.add(Ie(mn(.44,.085,.36),_.clone().addScaledVector(h,.012+.18).addScaledVector(d,-.0425),dn(-n.ag)));let S=_.clone().addScaledVector(l,.06).addScaledVector(c,-.115),M=_.clone().addScaledVector(l,v-.06).addScaledVector(c,-.115),b=_.clone().addScaledVector(h,.02).addScaledVector(d,-.112),g=_.clone().addScaledVector(h,.32).addScaledVector(d,-.112);gt(t,S,M,.03,e.khung,1),gt(t,b,g,.028,e.khung,1),gt(t,M.clone().addScaledVector(l,-.1),J(0,.035,M.z-.1),.03,e.khung,1),gt(t,S.clone().addScaledVector(l,.16),J(0,.035,S.z-.02),.03,e.khung,1),gt(t,g.clone().addScaledVector(h,-.07),J(0,.035,g.z-.02),.028,e.khung,1);let w=M.z-.16,C=.335,E=(n.ng||0)*ge,L=J(0,Math.sin(Math.PI/4-E),Math.cos(Math.PI/4-E)),F=J(0,Math.cos(Math.PI/4-E),-Math.sin(Math.PI/4-E)),U=J(0,...n.A0).addScaledVector(L,.081).addScaledVector(F,.045),z=U.clone().addScaledVector(F,-.31).addScaledVector(L,.1),W=Yt();{let q=Yt();q.quaternion.setFromRotationMatrix(yr.makeBasis(J(1,0,0),L.clone().negate(),F.clone().negate()).clone()),new O(1,0,0).cross(L.clone().negate()).dot(F.clone().negate())<0&&q.quaternion.setFromRotationMatrix(yr.makeBasis(J(-1,0,0),L.clone().negate(),F.clone().negate()).clone()),q.add(ii(Ie(be(.6,.026,.44,.01,e.xam),[0,-.014,0])));for(let xt=-4;xt<=4;xt++)q.add(ii(Ie(be(.55,.005,.012,.002,e.den),[0,5e-4,xt*.045])));for(let xt of[-.27,.27])q.add(ii(Ie(be(.03,.05,.44,.008,e.khung),[xt,-.05,0])));q.add(Ie(be(.58,.05,.05,.01,e.khung),[0,-.06,.1])),q.add(Ie(be(.58,.05,.05,.01,e.khung),[0,-.06,-.14]));for(let xt of[-C,C]){gt(q,[xt*.82,-.06,.1],[xt,-.1,.31],.024,e.khung,1),gt(q,[xt*.82,-.06,-.14],[xt,-.1,.31],.018,e.khung,1);let Zt=re(new At(new me(.036,.036,.24,24),e.thep));Zt.position.set(xt,-.1,.31),Zt.quaternion.setFromUnitVectors(vr,s.clone().negate().applyQuaternion(q.quaternion.clone().invert())),q.add(Zt)}let ot=-.27;for(let xt of[-1,1]){gt(q,[xt*.25,-.06,-.1],[xt*.25,ot,-.1],.022,e.khung,1);let Zt=re(new At(new me(.0245,.0245,.36,22),e.thep));Zt.rotation.z=Math.PI/2,Zt.position.set(xt*.43,ot,-.1),q.add(Zt);for(let D=0;D<2;D++){let et=Ps(.2,.04,"20 KG","#2a62c4");et.position.set(xt*(.42+D*.042),ot,-.1),q.add(et)}}gt(q,[-.25,ot,-.1],[.25,ot,-.1],.022,e.khung,1),W.add(q)}t.add(W);for(let q of[-C,C]){let ot=z.clone().addScaledVector(s,-.3),xt=z.clone().addScaledVector(s,n.L+.34);ot.x=xt.x=q,gt(t,ot,xt,.021,e.crom);let Zt=ot.clone().addScaledVector(s,-.02),D=xt.clone().addScaledVector(s,.02);gt(t,D,J(q,.035,D.z),.034,e.khung,1),gt(t,Zt,J(q,.035,Zt.z-.02),.03,e.khung,1),gt(t,[q,.035,w],[q,.035,D.z+.1],.032,e.khung,1);for(let et of[ot,xt]){let ut=re(new At(new me(.034,.034,.05,20),e.den));ut.position.copy(et),ut.quaternion.setFromUnitVectors(vr,s),t.add(ut)}for(let et of[w,D.z+.1])t.add(Ie(be(.075,.05,.09,.012,e.den),[q,.028,et]))}let j=z.z+(n.L+.36)*i,V=z.y+(n.L+.36)*i;gt(t,[-C,V,j],[C,V,j],.03,e.khung,1);for(let q of[w,S.z-.02,g.z-.02,j])gt(t,[-C,.035,q],[C,.035,q],.028,e.khung,1);let nt=J(),H=J();return{nhom:t,cap(q){nt.copy(q.A.L).add(q.A.R).multiplyScalar(.5),H.set(0,...n.A0);let ot=nt.sub(H).dot(s);W.position.copy(U).addScaledVector(s,ot)}}},hack(n){let t=Yt(),e=ie(),i=n.el*ge,s=J(0,Math.sin(i),-Math.cos(i)),r=J(0,Math.cos(i),Math.sin(i)),a=J(0,...n.H),o=Yt(),l=new Le().setFromRotationMatrix(yr.makeBasis(J(1,0,0),s,r).clone()),c=.37;o.quaternion.copy(l),o.add(Ie(mn(.4,.8,.075),[0,.34,-.094-.0375]));for(let v of[-1,1]){let S=mn(.115,.075,.23);S.position.set(v*.118,n.vai||.605,-.02),S.quaternion.copy(dn(n.nv||-14)),o.add(S),gt(o,[v*.118,(n.vai||.605)+.052,-.03],[v*.118,(n.vai||.605)+.052,-.19],.022,e.khung,1),gt(o,[v*.118,(n.vai||.605)+.06,.055],[v*.235,(n.vai||.605)+.075,.075],.015,e.thep),gt(o,[v*.235,(n.vai||.605)+.075,.075],[v*.235,(n.vai||.605)-.055,.115],.0165,e.den),gt(o,[v*c,-.02,-.215],[v*c,.72,-.215],.03,e.khung,1);for(let b of[0,.7]){let g=re(new At(new me(.04,.04,.13,24),e.thep));g.position.set(v*c,b,-.265),o.add(g)}let M=re(new At(new me(.0245,.0245,.26,20),e.thep));M.rotation.z=Math.PI/2,M.position.set(v*(c+.15),.62,-.215),o.add(M);for(let b=0;b<2;b++){let g=Ps(.19,.038,"15 KG","#d8c21c");g.position.set(v*(c+.085+b*.04),.62,-.215),o.add(g)}}for(let v of[-0,.36,.7])gt(o,[-c,v,-.215],[c,v,-.215],.026,e.khung,1);t.add(o);let h=a.clone().addScaledVector(r,-.265).addScaledVector(s,-n.L-.16),d=a.clone().addScaledVector(r,-.265).addScaledVector(s,.92),u=d.z-.05;for(let v of[-c,c]){let S=h.clone(),M=d.clone();S.x=M.x=v,gt(t,S,M,.022,e.crom),gt(t,M.clone().addScaledVector(s,.02),J(v,.035,M.z-.02),.035,e.khung,1),gt(t,S.clone().addScaledVector(s,-.02),J(v,.035,S.z+.02),.032,e.khung,1),gt(t,[v,.035,u],[v,.035,n.zt],.032,e.khung,1);for(let b of[u,n.zt])t.add(Ie(be(.075,.05,.09,.012,e.den),[v,.028,b]))}gt(t,[-c,d.y+.02,d.z-.01],[c,d.y+.02,d.z-.01],.032,e.khung,1),gt(t,[-c,.035,u],[c,.035,u],.03,e.khung,1),gt(t,[-c,.035,n.zt],[c,.035,n.zt],.03,e.khung,1);let f=dn(-n.ab),x=J(0,1,0).applyQuaternion(f),y=J(0,0,1).applyQuaternion(f),m=Yn(n.bc),p=be(.72,.026,.46,.01,e.xam);p.quaternion.copy(f),p.position.copy(m).addScaledVector(x,-.0135).addScaledVector(y,.02),t.add(ii(p));for(let v=-4;v<=4;v++){let S=be(.66,.005,.012,.002,e.den);S.quaternion.copy(f),S.position.copy(p.position).addScaledVector(x,.0125).addScaledVector(y,v*.046),t.add(ii(S))}for(let v of[-.27,.27]){let S=m.clone().addScaledVector(x,-.04),M=S.clone().addScaledVector(y,.2),b=S.clone().addScaledVector(y,-.17);M.x=b.x=v,gt(t,M,J(v,.035,M.z),.026,e.khung,1),b.y>.08&&gt(t,b,J(v,.035,b.z),.026,e.khung,1),gt(t,b,M,.022,e.khung,1)}let _=J();return{nhom:t,cap(v){let S=_.copy(v.at).sub(a).dot(s);o.position.copy(a).addScaledVector(s,S)}}},vai(n){let t=Yt(),e=ie(),i=Yt(),s=n.y??.052,r=n.z??-.03;for(let l of[-1,1]){let c=mn(.115,.08,.23);c.position.set(l*.118,s,r),i.add(c),gt(i,[l*.118,s+.055,r+.07],[l*.118,s+.055,-.4],.022,e.khung,1),gt(i,[l*.118,s+.055,r+.06],[l*.205,s+.045,r+.135],.013,e.thep),gt(i,[l*.205,s+.055,r+.135],[l*.205,s-.075,r+.15],.0165,e.den)}gt(i,[-.27,s+.055,-.4],[.27,s+.055,-.4],.03,e.khung,1);for(let l of[-1,1]){let c=be(.075,.16,.1,.012,e.thep);c.position.set(l*.27,s+.055,-.42),i.add(c)}t.add(i);let a=n.tru;for(let l of[-.27,.27]){gt(t,[l,.05,a],[l,2.02,a],.03,e.khung,1),gt(t,[l,.035,a-.24],[l,.035,a+.86],.03,e.khung,1);for(let c of[a-.24,a+.86])t.add(Ie(be(.07,.05,.08,.012,e.den),[l,.028,c]))}gt(t,[-.27,2.02,a],[.27,2.02,a],.03,e.khung,1),gt(t,[-.27,.035,a],[.27,.035,a],.028,e.khung,1);let o=J();return{nhom:t,cap(l){o.copy(l.X.neck01),i.position.set(0,o.y,a+.42)}}},demnguc(n){let t=Yt(),e=mn(.28,.34,.07);t.add(e);let i=0;return{nhom:t,cap(s){i++||(e.position.set(0,n.y||.02,n.z||.165).applyQuaternion(s.Q.spine02).add(s.X.spine01),e.quaternion.copy(s.Q.spine02))}}},demgoi(n){let t=Yt(),e=ie(),i=Yt();for(let a of[-1,1]){let o=re(new At(new ms(.052,.17,8,28),e.dem));o.rotation.z=Math.PI/2,o.position.x=a*.15,i.add(o);let l=re(new At(new me(.028,.028,.012,20),e.thep));l.rotation.z=Math.PI/2,l.position.x=a*.294,i.add(l)}let s=re(new At(new me(.013,.013,.6,16),e.thep));s.rotation.z=Math.PI/2,i.add(s),t.add(i);let r=0;return{nhom:t,cap(a){if(r++)return;let o=a.K.L.clone().add(a.K.R).multiplyScalar(.5);o.lerp(a.at,n?.f??.26),o.y+=n?.cao??.134,o.x=0,i.position.copy(o);let l=o.z+0;gt(t,[0,o.y-.02,l],[0,.05,l],.022,e.khung,1),gt(t,[0,o.y-.09,l],[0,.24,l],.027,e.xam,1);for(let c=0;c<4;c++){let h=re(new At(new me(.006,.006,.058,10),e.thep));h.rotation.z=Math.PI/2,h.position.set(0,o.y-.13-c*.045,l),t.add(h)}gt(t,[0,.035,l-.05],[0,.035,n?.toi??.98],.03,e.khung,1)}}},demduoigoi(n){let t=Yt(),e=ie(),i=Yt();return i.add(mn(.48,.07,.34)),gt(i,[0,-.05,-.1],[0,-.1,-.62],.03,e.khung,1),t.add(i),gt(t,[0,.02,n.z],[0,1.75,n.z],.045,e.khung,1),gt(t,[0,.03,n.z-.35],[0,.03,n.z+.6],.035,e.khung,1),gt(t,[-.4,.03,n.z+.6],[.4,.03,n.z+.6],.03,e.khung,1),{nhom:t,cap(s){let r=(s.K.L.y+s.K.R.y)/2;i.position.set(0,r-.084,(s.K.L.z+s.K.R.z)/2-.07)}}},demtrengoi(){let n=Yt(),t=ie(),e=Yt();for(let h of[-1,1]){let d=mn(.19,.075,.15);d.position.set(h*.115,0,0),e.add(d)}let i=wn(n,.028,t.khung),s=re(new At(new me(.045,.045,.1,28),t.thep));s.rotation.z=Math.PI/2,n.add(s),gt(e,[-.2,.052,0],[.2,.052,0],.018,t.thep);for(let h of[-1,1])gt(e,[h*.17,.052,0],[h*.17,.135,.045],.012,t.thep),gt(e,[h*.17,.135,.045],[h*.075,.135,.045],.0165,t.den);let r=re(new At(new me(.0245,.0245,.34,20),t.thep));r.rotation.z=Math.PI/2,n.add(r);let a=[-1,1].map(h=>{let d=Ps(.16,.036,"10 KG","#2f9a55");return n.add(d),[h,d]}),o=null,l=J(),c=J();return n.add(e),{nhom:n,cap(h){let d=h.K.L.clone().add(h.K.R).multiplyScalar(.5),u=d.clone().sub(h.H.L);u.x=0,u.normalize();let f=J(0,u.z,-u.y);if(e.position.copy(d).addScaledVector(u,-.085).addScaledVector(f,.114),e.position.x=0,e.quaternion.setFromUnitVectors(J(0,0,1),u),!o){o=J(0,.4,d.z+.62);for(let y of[-.09,.09])gt(n,[y,.05,o.z],[y,o.y,o.z],.026,t.khung,1);gt(n,[-.27,.035,o.z],[.27,.035,o.z],.03,t.khung,1),gt(n,[0,.035,-.45],[0,.035,o.z],.03,t.khung,1);for(let y of[-.27,.27])n.add(Ie(be(.07,.05,.07,.012,t.den),[y,.028,o.z]));s.position.copy(o)}l.copy(e.position),l.y+=.052,i(l,o);let x=c.copy(o).sub(l).normalize();r.position.copy(l).addScaledVector(x,.3),r.position.y+=.045;for(let[y,m]of a)m.position.copy(r.position),m.position.x=y*.1}}},demkhuyu(){let n=Yt(),t=ie(),e=["L","R"].map(a=>{let o=re(new At(new ms(.036,.13,8,20),t.dem));return o.rotation.x=Math.PI/2,n.add(o),[a,o,wn(n,.02,t.thep),wn(n,.024,t.khung),wn(n,.028,t.khung)]}),i=J(),s=J(),r=J();return{nhom:n,cap(a){for(let[o,l,c,h,d]of e){let u=o==="L"?1:-1,f=Gi.copy(a.E[o]).sub(a.S[o]).normalize(),x=ss.set(u*-f.y,Math.abs(f.x),0).normalize();i.copy(a.E[o]).addScaledVector(x,.088),l.position.copy(i),s.copy(i),s.z-=.24,r.copy(a.S[o]),r.x+=u*.03,r.y+=.02,r.z=s.z;let y=i.clone();y.z-=.09,c(y,s),h(s,r),d(r,Mr.set(u*.24,.03,r.z-.08).clone())}}}},tuatay(n){let t=Yt(),e=ie();return t.add(Ie(mn(.54,.075,n.L||.26),n.p,dn(n.a))),gt(t,[0,.03,n.p[2]+.06],[0,n.p[1]-.05,n.p[2]+.03],.03,e.khung,1),gt(t,[0,.03,-.5],[0,.03,n.p[2]+.1],.03,e.khung,1),gt(t,[-.12,.03,n.p[2]+.1],[.12,.03,n.p[2]+.1],.028,e.khung,1),{nhom:t}},ghenang(n){let t=Yt(),e=ie(),i=n.z||0,s=n.y;t.add(Ie(mn(.33,.72,.075),[0,s+.2,i-.185]));for(let r of[-1,1]){t.add(Ie(mn(.105,.06,.36),[r*.235,s,i+.08])),gt(t,[r*.235,s-.04,i+.08],[r*.33,s-.05,i-.2],.02,e.khung,1),gt(t,[r*.33,.03,i-.26],[r*.33,s+.1,i-.24],.036,e.khung,1),gt(t,[r*.33,.03,i-.55],[r*.33,.03,i+.42],.033,e.khung,1);let a=n.tay||[.235,.08,.262];gt(t,[r*a[0],s+a[1]-.062,i+a[2]-.004],[r*a[0],s+a[1]+.062,i+a[2]+.004],.0165,e.den),gt(t,[r*.235,s-.02,i+.2],[r*a[0],s+a[1]-.062,i+a[2]-.004],.013,e.thep)}return gt(t,[-.33,s+.05,i-.25],[.33,s+.05,i-.25],.03,e.khung,1),gt(t,[-.33,.03,i-.55],[.33,.03,i-.55],.03,e.khung,1),{nhom:t}},ghecheo(n){let t=Yt(),e=ie(),i=n.y,s=dn(-n.a),r=J(0,1,0).applyQuaternion(s),a=J(0,0,1).applyQuaternion(s);t.add(Ie(mn(.34,.075,.98),[0,i-.0375,-.28]));for(let l of[-.62,.02])gt(t,[0,i-.075,l],[0,.05,l],.03,e.khung,1);gt(t,[0,i-.095,-.7],[0,i-.095,.14],.026,e.khung,1),gt(t,[0,.035,-.74],[0,.035,n.toi||1],.032,e.khung,1),gt(t,[-.26,.032,-.74],[.26,.032,-.74],.03,e.khung,1);for(let l of[-.26,.26])t.add(Ie(be(.07,.06,.07,.012,e.den),[l,.032,-.74]));let o=Yn(n.bc);for(let l of[-1,1]){let c=be(.15,.022,.31,.008,e.xam);c.quaternion.copy(s),c.position.set(l*n.x,o.y,o.z).addScaledVector(r,-.0115).addScaledVector(a,.012),t.add(ii(c));for(let d=-4;d<=4;d++){let u=be(.135,.004,.01,.002,e.den);u.quaternion.copy(s),u.position.copy(c.position).addScaledVector(r,.0125).addScaledVector(a,d*.031),t.add(ii(u))}let h=be(.15,.055,.018,.006,e.xam);h.quaternion.copy(s),h.position.set(l*n.x,o.y,o.z).addScaledVector(a,-.148).addScaledVector(r,.014),t.add(h),gt(t,J(l*n.x,o.y,o.z).addScaledVector(r,-.036),J(0,o.y-.1,o.z+.13),.022,e.khung,1)}return gt(t,[0,.05,o.z+.13],[0,o.y-.07,o.z+.13],.03,e.khung,1),{nhom:t}},chandap(n){let t=Yt(),e=ie();for(let i of[-1,1]){let s=be(.16,.02,.3,.006,e.xam);s.quaternion.copy(dn(n.a)),s.position.set(i*(n.x||.13),n.p[1],n.p[2]),t.add(s)}return gt(t,[-.24,n.p[1]-.03,n.p[2]+.04],[.24,n.p[1]-.03,n.p[2]+.04],.024,e.khung,1),gt(t,[0,.03,n.p[2]+.06],[0,n.p[1]-.03,n.p[2]+.05],.03,e.khung,1),{nhom:t}}};function zf(n,t,e){let i=Gi.copy(e).sub(t).normalize();n(t,ss.copy(e).addScaledVector(i,.055).clone())}var Me,Zh,ke,Ql,Ns=null;var Xf=!1,Sr={truoc:[0,.1],cheo:[.72,.2],ngang:[Math.PI/2,.06],sau:[Math.PI-.42,.18],tren:[.55,1.02],cheosau:[2.3,.2]};function kf(){let n=new fr(Me);Zh=n.fromScene(new Gl,.035).texture,n.dispose()}function Ty(n){try{let t=n.TEXTURE_2D,e=n.createTexture(),i=n.createFramebuffer(),s=n.createTexture(),r=n.createFramebuffer(),a=(h,d)=>{let u=n.createShader(h);return n.shaderSource(u,d),n.compileShader(u),u},o=n.createProgram(),l=n.createVertexArray();n.activeTexture(n.TEXTURE0),n.bindTexture(t,e),n.texStorage2D(t,1,n.DEPTH_COMPONENT24,4,4);for(let[h,d]of[[n.TEXTURE_MIN_FILTER,n.LINEAR],[n.TEXTURE_MAG_FILTER,n.LINEAR],[n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE],[n.TEXTURE_COMPARE_FUNC,n.LEQUAL]])n.texParameteri(t,h,d);n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,t,e,0),n.drawBuffers([n.NONE]),n.readBuffer(n.NONE),n.depthMask(!0),n.clearDepth(1),n.clear(n.DEPTH_BUFFER_BIT),n.bindTexture(t,s),n.texStorage2D(t,1,n.RGBA8,1,1),n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,t,s,0),n.bindTexture(t,e),n.attachShader(o,a(n.VERTEX_SHADER,`#version 300 es
void main(){gl_Position=vec4(0.,0.,0.,1.);gl_PointSize=4.;}`)),n.attachShader(o,a(n.FRAGMENT_SHADER,`#version 300 es
precision highp float;precision highp sampler2DShadow;uniform sampler2DShadow s;out vec4 o;void main(){o=vec4(texture(s,vec3(.5,.5,.5)),texture(s,vec3(.5,.5,1.)),0.,1.);}`)),n.linkProgram(o),n.useProgram(o),n.uniform1i(n.getUniformLocation(o,"s"),0),n.bindVertexArray(l),n.disable(n.DEPTH_TEST),n.viewport(0,0,1,1),n.drawArrays(n.POINTS,0,1);let c=new Uint8Array(4);return n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,c),n.bindVertexArray(null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(t,null),n.useProgram(null),n.deleteTexture(e),n.deleteTexture(s),n.deleteFramebuffer(i),n.deleteFramebuffer(r),n.deleteProgram(o),n.deleteVertexArray(l),c[3]!==255||c[0]>200}catch{return!0}}function qf(n){if(Me)return;Me=new zl({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!n}),Me.toneMapping=xa,Me.toneMappingExposure=1.02,Me.debug.checkShaderErrors=!!n,Me.shadowMap.enabled=!0,Me.shadowMap.type=Ty(Me.getContext())?vs:Vc,Me.resetState();let t=Me.domElement;t.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;outline:0",t.setAttribute("role","img"),t.addEventListener("webglcontextrestored",()=>{kf(),Ns&&Ns.lai()}),kf(),ke=Fh(),Ql=Ey()}function Ey(){let e=new un(256,256,{type:kn}),i=e.clone(),s=new _i(-3.2/2,3.2/2,3.2/2,-3.2/2,0,.42);s.rotation.x=Math.PI/2,s.layers.set(1);let r=new Ki({side:Cn});r.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace(/gl_FragColor = vec4\( vec3\( 1\.0 - fragCoordZ \), opacity \);/,"gl_FragColor=vec4(vec3(0.),pow(1.-fragCoordZ,1.6));")},r.depthTest=!0,r.depthWrite=!0;let a=new At(new Bn(2,2),new En({uniforms:{t:{value:null},d:{value:new O}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec3 d;void main(){vec4 s=vec4(0.);float k=0.;for(int i=-5;i<=5;i++){float w=exp(-float(i*i)/12.);s+=texture2D(t,v+d.xy*float(i))*w;k+=w;}gl_FragColor=s/k;}",depthTest:!1,depthWrite:!1})),o=new ti,l=new _i(-1,1,1,-1,0,1);o.add(a),a.frustumCulled=!1;let c=new At(new Bn(3.2,3.2),new pi({map:e.texture,transparent:!0,opacity:.62,depthWrite:!1,toneMapped:!1}));return c.rotation.x=Math.PI/2,c.material.side=Cn,c.renderOrder=-1,c.position.y=.0035,{m:c,ve(h,d,u){let f=h.scale.x<0?-1:1;s.position.set(d*f,0,u),c.scale.x=f,c.position.x=d,c.position.z=u,s.updateMatrixWorld();let x=h.environment,y=h.background,m=h.overrideMaterial,p=Me.shadowMap.autoUpdate,_=Me.toneMapping;Me.toneMapping=0,h.overrideMaterial=r,h.background=null,Me.shadowMap.autoUpdate=!1,c.visible=!1;let v=Me.getClearAlpha();Me.setClearAlpha(0),Me.setRenderTarget(e),Me.clear(),Me.render(h,s),h.overrideMaterial=m;for(let[S,M]of[[1.5,1],[.8,1]])a.material.uniforms.t.value=e.texture,a.material.uniforms.d.value.set(S/256*1.3,0,0),Me.setRenderTarget(i),Me.render(o,l),a.material.uniforms.t.value=i.texture,a.material.uniforms.d.value.set(0,S/256*1.3,0),Me.setRenderTarget(e),Me.render(o,l);Me.setRenderTarget(null),Me.setClearAlpha(v),Me.toneMapping=_,c.visible=!0,Me.shadowMap.autoUpdate=p,h.background=y,h.environment=x}}}var Jh=["S","E","W","H","K","A","B","nam","truc","long"],$h=["neck01","spine01","spine03","head"],Vf=["spine01","spine02","spine03","root","head","foot.L","foot.R","wrist.L","wrist.R"];function Kh(n,t){let e=n.khoa?n.mau||160:44,i=en.length,s=[];Is.bat=1,Is.v={};for(let r=0;r<=e;r++){let a=Hh(n,r/e,t),o=new Float32Array(i*4),l=new Float32Array(i*3);if(Gh(a,o,l),r){let h=s[r-1].q;for(let d=0;d<i;d++){let u=d*4;if(h[u]*o[u]+h[u+1]*o[u+1]+h[u+2]*o[u+2]+h[u+3]*o[u+3]<0)for(let f=0;f<4;f++)o[u+f]*=-1}}let c=new Float32Array(i*3);for(let h=0;h<i;h++){let d=je[en[h]],u=Qh(o,h*4,d);c[h*3]=l[h*3]+u.x,c[h*3+1]=l[h*3+1]+u.y,c[h*3+2]=l[h*3+2]+u.z}for(let h of Jh)for(let d of["L","R"])/truc|long/.test(h)||(a[h][d].y+=Ti);for(let h of $h)a.X[h].y+=Ti;a.at.y+=Ti,a.bh&&(a.bh.y+=Ti),s.push({q:o,x:c,o:a})}return Is.bat=0,s}var Ry=J();function Qh(n,t,e){let i=n[t],s=n[t+1],r=n[t+2],a=n[t+3],o=2*(s*e.z-r*e.y),l=2*(r*e.x-i*e.z),c=2*(i*e.y-s*e.x);return Ry.set(e.x+a*o+s*c-r*l,e.y+a*l+r*o-i*c,e.z+a*c+i*l-s*o)}function Cy(){let n=en.length,t=new Float32Array(n*4),e=new Float32Array(n*3),i={X:{},Q:{},at:J(),goc:{}};for(let s of Jh)i[s]={L:J(),R:J()};for(let s of $h)i.X[s]=J();for(let s of Vf)i.Q[s]=new Le;return{q:t,t:e,c:i,dat(s,r){let a=s.length-1,o=Xe(r,0,1)*a,l=Math.min(a-1,Math.floor(o)),c=o-l,h=s[l],d=s[l+1];for(let u=0;u<n;u++){let f=u*4,x=u*3,y=Rn(h.q[f],d.q[f],c),m=Rn(h.q[f+1],d.q[f+1],c),p=Rn(h.q[f+2],d.q[f+2],c),_=Rn(h.q[f+3],d.q[f+3],c),v=1/Math.sqrt(y*y+m*m+p*p+_*_);t[f]=y*v,t[f+1]=m*v,t[f+2]=p*v,t[f+3]=_*v;let S=Qh(t,f,je[en[u]]);e[x]=Rn(h.x[x],d.x[x],c)-S.x,e[x+1]=Rn(h.x[x+1],d.x[x+1],c)-S.y,e[x+2]=Rn(h.x[x+2],d.x[x+2],c)-S.z}for(let u of Jh)for(let f of["L","R"])i[u][f].lerpVectors(h.o[u][f],d.o[u][f],c);for(let u of $h)i.X[u].lerpVectors(h.o.X[u],d.o.X[u],c);for(let u of Vf)i.Q[u].slerpQuaternions(h.o.Q[u],d.o.Q[u],c);i.at.lerpVectors(h.o.at,d.o.at,c),h.o.bh&&(i.bh??=J()).lerpVectors(h.o.bh,d.o.bh,c);for(let u in h.o.goc)i.goc[u]=Rn(h.o.goc[u],d.o.goc[u],c);return i.u=r,i}}}var Ls={hong:(n,t)=>t.set(.1,0,0).applyQuaternion(n.Q.root).add(n.at),lung:(n,t)=>t.set(0,-.02,-.115).applyQuaternion(n.Q.spine03).add(n.X.spine03),bung:(n,t)=>t.set(0,-.02,.1).applyQuaternion(n.Q.spine03).add(n.X.spine03),nguc:(n,t)=>t.set(.05,.05,.17).applyQuaternion(n.Q.spine01).add(n.X.spine01),bavai:(n,t)=>t.set(.06,.1,-.06).applyQuaternion(n.Q.spine01).add(n.X.spine01),vai:(n,t)=>t.copy(n.S.L),khuyu:(n,t)=>t.copy(n.E.L),cotay:(n,t)=>t.copy(n.W.L),goi:(n,t)=>t.copy(n.K.L),got:(n,t)=>t.set(0,-.05,-.045).applyQuaternion(n.Q["foot.L"]).add(n.A.L),muichan:(n,t)=>t.copy(n.B.L),co:(n,t)=>t.copy(n.X.neck01),dau:(n,t)=>t.set(0,.1,.05).applyQuaternion(n.Q.head).add(n.X.head),khuyuR:(n,t)=>t.copy(n.E.R),vaiR:(n,t)=>t.copy(n.S.R),goiR:(n,t)=>t.copy(n.K.R),cotayR:(n,t)=>t.copy(n.W.R),gotR:(n,t)=>t.set(0,-.05,-.045).applyQuaternion(n.Q["foot.R"]).add(n.A.R),hongR:(n,t)=>t.set(-.1,0,0).applyQuaternion(n.Q.root).add(n.at),nam:(n,t)=>t.copy(n.nam.L),namR:(n,t)=>t.copy(n.nam.R)},Iy={khuyu:n=>[n.E.L,n.S.L,n.W.L],goi:n=>[n.K.L,n.H.L,n.A.L],hong:n=>[n.H.L,n.X.neck01,n.K.L],khuyuR:n=>[n.E.R,n.S.R,n.W.R],goiR:n=>[n.K.R,n.H.R,n.A.R],hongR:n=>[n.H.R,n.X.neck01,n.K.R],vai:n=>[n.S.L,n.H.L,n.E.L],vaiR:n=>[n.S.R,n.H.R,n.E.R]},Py=new ce().makeScale(-1,1,1),Gf=new Map,Ly=n=>{let t=Gf.get(n);return t||(t=n.clone(),t.transparent=!0,t.opacity=.13,t.depthWrite=!1,"clearcoat"in t&&(t.clearcoat=0),"envMapIntensity"in t&&(t.envMapIntensity=.5),Gf.set(n,t)),t},Ny=()=>{let n=0,t=0,e=0;return{bac:()=>n,buoc(i){i<.004||(i>.045?(t=Math.min(46,t+1),e=0):(t=Math.max(0,t-.35),n&&i<.036&&++e>240&&(n--,e=t=0)),t>45&&n<2&&(n++,t=0))}}},Hf=n=>n*n*n*(10+n*(6*n-15)),Oa=null,Wf,qh;function Dy(){if(Oa)return Oa;let n=ke.nhom.children[0].geometry,t=n.attributes.position.array,e=n.attributes.skinIndex.array,i=n.attributes.skinWeight.array;Oa=[];for(let s=.955;s<1.5;s+=.075){let r=-1,a=9;for(let o=0;o<t.length;o+=3){if(t[o+2]>-.02)continue;let l=Math.abs(t[o])*2+Math.abs(t[o+1]-s);l<a&&(a=l,r=o/3)}Oa.push({p:J(t[r*3],t[r*3+1],t[r*3+2]-.004),i:[0,1,2,3].map(o=>[e[r*4+o],i[r*4+o]])})}return Oa}var Uy={vai:"S",khuyu:"E",cotay:"W"};function Yf(n,t){let e=n.nang;if(!e)return null;let[i,s]=e,r=((n.do||[]).find(_=>/^cap|^miniong/.test(_[0]))||[])[1]?.p,a=r&&J(...r),o=J(0,-1,0),l=J(),c=J(),h=J(),d=t.length-1,u=[],f=0,x=i==="xe"?t[d].o.A.L.clone().sub(t[d].o.H.L).sub(t[0].o.A.L).add(t[0].o.H.L).normalize():null;for(let _=0;_<=d;_++){let v=t[_].o,S=v.nam.L,M=v.H.L,b=v.K.L,g=v.A.L,w=0;if(i==="dui"||i==="xe")l.copy(b).sub(M),w=c.crossVectors(l,x||o).length();else if(i==="cui")w=Math.abs(S.z-M.z)+.75*.62*Math.abs(v.X.neck01.z-M.z);else if(i==="than")w=Math.abs(v.X.neck01.z-M.z);else if(i==="cau"){let C=v.X.spine01.z,E=M.z,L=(g.z+v.B.L.z)/2;w=Math.abs((E-C)/(L-C||1)*(L-E))}else if(i==="chan")w=Math.abs((b.z-M.z)*.43*.7+(b.z-M.z+(g.z-b.z)*.6)*.3);else if(i==="got")w=Math.hypot(v.B.L.x-g.x,v.B.L.z-g.z);else{let C=1;if(i==="ta")h.copy(o);else if(i==="bar")l.copy(S).sub(a).normalize(),h.copy(o).addScaledVector(l,-o.dot(l));else{let E=i==="nhau"?v.nam.R:a;if(h.copy(E).sub(S),i==="day"||i==="nhau"){let L=h.length();_||(f=L*(i==="nhau"?.55:.8)),C=Math.max(.04,L/f-1)}h.normalize().multiplyScalar(C)}s==="xoayvai"?(l.copy(S).sub(v.E.L),c.copy(v.E.L).sub(v.S.L).normalize(),w=Math.abs(l.cross(h).dot(c))):s==="than"?(l.copy(S).sub(v.X.spine03),w=Math.abs(l.x*h.z-l.z*h.x)):s==="tay"?w=l.copy(v.E.L).sub(v.S.L).cross(h).length():(l.copy(S).sub(v[Uy[s]].L),w=l.cross(h).length())}u.push(w)}let y=Math.max(...u),m=u.map(_=>_/y),p=m.indexOf(1)/d;return{v:m,t:p,deu:Math.min(...m)>.8}}function Zf(n,t,e={}){qf(e.giu),Yl(),Ns&&Ns.stop();let i=Me.domElement;n.prepend(i),i.setAttribute("aria-label",e.nhan||"M\xF4 ph\u1ECFng 3D \u0111\u1ED9ng t\xE1c");let s=new ti;s.environment=Zh;let r=t.san||e.san;s.environmentIntensity=r?.56:.5;let a=new yn(26,1,.1,60);a.layers.enableAll();let o=new ys("#fff4e6",2.05);o.castShadow=!0,o.shadow.mapSize.set(e.nhe?1024:2048,e.nhe?1024:2048),o.shadow.radius=3.2,o.shadow.bias=-3e-4,o.shadow.normalBias=.014;let l=new ys("#cfe6ff",1.7),c=new ys("#ffe9d6",.35);s.add(o,o.target,l,l.target,c,c.target),Wf??=new Qr(9,64),qh??=new ca({color:"#0c1a2c"}),qh.opacity=r?.3:.15;let h=new At(Wf,qh);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,h.position.y=.002,s.add(h),s.add(Ql.m),s.add(ke.nhom),ke.nhom.position.set(0,0,0),ke.u.uVt.value=e.vaitro&&!e.tinh&&e.chay!==!1&&t.on?0:1,r&&s.add(By(r));let d=new Tn;s.add(d);let u=Kh(t),f=u,x=-1,y=Cy(),m={X:t,cam:()=>a,tay:B=>{let tt=u[Math.round(Xe(B,0,1)*(u.length-1))].o;return tt.nam.L.clone().add(tt.nam.R).multiplyScalar(.5)},F:()=>u},p=[];for(let[B,tt]of t.do||[]){if(!$l[B]){console.warn("thieu dung cu",B);continue}let st=$l[B](tt||{},m);d.add(st.nhom),st.k=B,p.push(st)}let _=p.filter(B=>B.ta);d.traverse(B=>B.layers.enable(1)),ke.nhom.traverse(B=>B.layers.disable(1)),ke.nhom.children.forEach(B=>{B.isSkinnedMesh&&(B.material.colorWrite===!1||B.material.userData?.ten==="giay4")&&B.layers.enable(1)});let v=e.vaitro&&!t.kieu?t:null,S=null,M=()=>{let B=t.co||{},tt=v;S&&(B=Object.fromEntries(Object.entries(B).filter(([,st])=>S==="chinh"?st>=.75:S==="phu"?st<.75:!1)),tt=S==="on"||S==="doi"?{[S]:t[S]}:null),ke.to(B,t.kieu,tt)};M(),ke.xuyen(e.xuyen);let b=B=>{let tt=y.dat(u,B);for(let _t of p)_t.cap&&_t.cap(tt,_,B);d.updateMatrixWorld(!0);let st=[];return d.traverse(_t=>{let qt=_t.userData.ti;qt&&st.push({b:qt.b,r:qt.r,tr:qt.tr||0,mat:_t.matrixWorld.elements.slice(),inv:_t.matrixWorld.clone().invert().elements.slice()})}),{q:y.q.slice(),t:y.t.slice(),dem:st}},g=()=>{let B=u.length-1,tt=0;for(let st=0;st<en.length;st++){if(/finger|toe/.test(en[st]))continue;let _t=st*4;for(let qt=1;qt<=B;qt++){let A=u[qt-1].q,I=u[qt].q,X=Math.abs(A[_t]*I[_t]+A[_t+1]*I[_t+1]+A[_t+2]*I[_t+2]+A[_t+3]*I[_t+3]);tt=Math.max(tt,2*Math.acos(Math.min(1,X))*B)}}return Math.round(Xe(tt/(8.5*ge),8,t.khoa?52:22))+1},w=null,C=null,E=-1,L=B=>{w&&w.tex.dispose(),w=B,ke.luoi(B)},F=()=>{if(e.xuong){L(null);return}if(e.tinh){E=-1;return}let B=g(),tt=[];for(let qt=0;qt<B;qt++)tt.push(b(qt/(B-1)));let st=Hl([Bt||!Ut?tt[0]:b(Ut)]),_t;do _t=st.next();while(!_t.done);L(_t.value),C=Hl(tt)},U=B=>{let tt=performance.now();for(;C;){let st=C.next();if(st.done)return C=null,L(st.value),!0;if(performance.now()-tt>B)return!1}},z=[],W=/^(dan|smith|cot|giado|tuong|can|dapdui|hack|vai|demduoigoi|ghenang|ghecheo|xa|thanh|thanhlung|thanhhong|miniong|demtrengoi|canchan|tuatay|taycam|demkhuyu)$/;(()=>{let B=new Map,tt=(st,_t,qt)=>{let A=B.get(st);A||B.set(st,A={ms:[],ng:qt}),A.ms.push(_t);let I=_t.geometry;I.boundingBox||I.computeBoundingBox()};for(let st of p)st.nhom.traverse(_t=>{if(!_t.isMesh)return;let qt=_t.parent.children.some(I=>I.userData.ti)&&_t.parent!==st.nhom;if(_t.userData.ti||qt)return tt(_t.userData.ti&&_t.parent===st.nhom?_t:_t.parent,_t,.17);if(_t.userData.ro)return tt(_t.parent.uuid+"ro",_t,.17);if(_t.userData.rr)return tt(_t.parent,_t,0);if(!W.test(st.k))return;if(st.k==="dan")return tt(st,_t,0);_t.geometry.boundingBox||_t.geometry.computeBoundingBox();let A=_t.geometry.boundingBox;/^(thanh|thanhlung|thanhhong|miniong)$/.test(st.k)&&A.max.x-A.min.x<.09&&A.max.z-A.min.z<.09||tt(_t,_t,0)});z.push(...B.values())})();let V=[],nt=()=>{V.length=0;let B=u.length-1;for(let tt of t.khoa?[0,.2,.4,.6,.8]:[0,.5,1]){let st=u[Math.round(tt*B)].o;for(let _t of["L","R"]){for(let qt of["S","E","W","H","K","A"])V.push(st[qt][_t]);V.push(st.S[_t].clone().lerp(st.H[_t],.5),st.H[_t].clone().lerp(st.K[_t],.5),st.K[_t].clone().lerp(st.A[_t],.5))}V.push(st.X.head.clone().add(J(0,.1,0)),st.X.neck01,st.at)}};nt();let H=new ce,q=J(),ot=J(),xt="",Zt=()=>{let B=[a.position.x,a.position.y,a.position.z].map(_t=>_t.toFixed(2)).join()+Vt+x;if(B===xt)return;xt=B;let tt=Vt?-1:1,st=J(a.position.x*tt,a.position.y,a.position.z);for(let _t of z){let qt=new Uint8Array(V.length),A=0,I=Math.max(2,_t.ng*V.length);for(let G of _t.ms){if(A>=I)break;H.copy(G.matrixWorld),Vt&&H.premultiply(Py),H.invert(),q.copy(st).applyMatrix4(H);let Y=G.geometry.boundingBox,vt=.02;for(let Ot=0;Ot<V.length;Ot++){if(qt[Ot])continue;ot.copy(V[Ot]).applyMatrix4(H);let wt=0,Pt=.97,Xt=!0;for(let Wt of["x","y","z"]){let ue=ot[Wt]-q[Wt],$t=Math.abs(G.scale[Wt])||1,pe=Y.min[Wt]-vt/$t,Ue=Y.max[Wt]+vt/$t;if(Math.abs(ue)<1e-9){if(q[Wt]<pe||q[Wt]>Ue){Xt=!1;break}continue}let Pe=(pe-q[Wt])/ue,Re=(Ue-q[Wt])/ue;if(Pe>Re){let on=Pe;Pe=Re,Re=on}if(Pe>wt&&(wt=Pe),Re<Pt&&(Pt=Re),wt>Pt){Xt=!1;break}}if(Xt&&(qt[Ot]=1,++A>=I))break}}let X=A>=I;for(let G of _t.ms)X!==!!G.userData.mo&&(G.userData.mo=X,G.userData.goc??=G.material,G.material=X?Ly(G.userData.goc):G.userData.goc,G.renderOrder=X?5:0)}},D=new Tn;s.add(D);function et(){D.clear();let B=t.vet||"tay";if(B==="khong"||e.sach)return;let tt=u.filter((I,X)=>X%2===0).map(I=>{let X=I.o;return(B==="tay"?X.nam.L:B==="tayR"?X.nam.R:B==="chan"?X.A.L:B==="hong"?X.at:B==="nguc"?X.X.spine01:X.X.head).clone()}),st=0;for(let I=1;I<tt.length;I++)st+=tt[I].distanceTo(tt[I-1]);if(st<.06)return;let _t=new pi({color:"#00b9cf",transparent:!0,opacity:.75,toneMapped:!1}),qt=new gi(tt),A=new At(new Fi(qt,60,.0038,8),_t);if(D.add(A),!t.khoa){let I=new At(new jr(.013,.036,16),_t),X=qt.getTangent(1);I.position.copy(tt[tt.length-1]),I.quaternion.setFromUnitVectors(J(0,1,0),X),D.add(I)}}et(),D.visible=e.gocdo===!0;let ut=J(9,9,9),bt=J(-9,-9,-9);for(let B of u.filter((tt,st)=>st%4===0))for(let tt of["S","E","W","K","A","B","nam"])for(let st of["L","R"])ut.min(B.o[tt][st]),bt.max(B.o[tt][st]);for(let B of u.filter((tt,st)=>st%4===0)){let tt=J(0,.17,.03).applyQuaternion(B.o.Q.head).add(B.o.X.head),st=J(.1,.1,.1);ut.min(B.o.X.head),ut.min(tt.clone().sub(st)),bt.max(tt.add(st.multiplyScalar(.6))),bt.max(B.o.at)}(t.do||[]).some(B=>/^(thanh|smith)/.test(B[0]))&&(ut.x=Math.min(ut.x,-.62),bt.x=Math.max(bt.x,.62)),ut.y=Math.min(ut.y,0),t.om&&(ut.min(J(...t.om[0])),bt.max(J(...t.om[1]))),t.hop&&(ut.set(...t.hop[0]),bt.set(...t.hop[1]));let ft=ut.clone().lerp(bt,.5),Gt=ut.distanceTo(bt)/2+.05;o.target.position.copy(ft),Object.assign(o.shadow.camera,{left:-Gt-.35,right:Gt+.35,top:Gt+.35,bottom:-Gt-.35,near:.3,far:9}),l.target.position.copy(ft),c.target.position.copy(ft);let ve=B=>{let tt=Vt?-1:1,st=(_t,qt,A,I)=>_t.position.set(ft.x*tt+Math.sin(B+qt)*A,ft.y+I,ft.z+Math.cos(B+qt)*A);st(o,.62,2,4),st(l,Math.PI-.66,3.4,2.4),st(c,-.75,3.2,1),o.target.position.x=l.target.position.x=c.target.position.x=ft.x*tt},Nt=Array.isArray(t.goc)?t.goc:Sr[t.goc||"cheo"],Jt=ft.clone(),Q=ft.clone(),k=Nt[0],K=Nt[1],$=k,St=K,mt=e.phong||1,Lt=mt,Mt=0,Ut=e.t??0,Bt=e.chay!==!1,ne=1,P=0,Qt=0,zt=0,oe=!1,ct=!0,xe=!0,Kt=Ny(),Vt=!1,R=null,T=0,Z=!1,pt=null,ht=[],Rt,It=null,rt=null,at=null,Et=e.gocdo===!0;e.sach||(pt=document.createElement("div"),pt.className="lp3",pt.innerHTML='<svg aria-hidden="true"><path class="lg"/><path class="gc"/></svg>',n.append(pt),Rt=pt.firstChild,at=Rt.children[0],It=Rt.children[1],(t.y||[]).forEach(([B],tt)=>{let st=document.createElement("button");st.className="gh",st.textContent=tt+1,st.dataset.ghim=tt,st.setAttribute("aria-label","Ch\xFA \xFD s\u1ED1 "+(tt+1)),pt.append(st),ht.push([B,st])}),t.do_goc&&(rt=document.createElement("b"),rt.className="gsoc",pt.append(rt)));let Ht=!Object.keys(t.co||{}).some(B=>/[<>]$/.test(B)),N=B=>Ht&&Ls[B+"R"]?B+"R":null,it=B=>{let tt=N(B);if(!tt)return B;let st=y.c;Ls[B](st,q),Ls[tt](st,ot),Vt&&(q.x*=-1,ot.x*=-1);let _t=ot.distanceTo(a.position)-q.distanceTo(a.position);return it[B]=it[B]?_t>-.03:_t>.03,it[B]===void 0&&(it[B]=!0),it[B]?B:tt},lt=J(),dt=J(),Ct=(B,tt,st)=>(lt.copy(B),Vt&&(lt.x=-lt.x),lt.project(a),[(lt.x*.5+.5)*tt,(-lt.y*.5+.5)*st]),Dt=new Le,se=B=>{let tt=B[0];for(let _t of B)_t[1]>tt[1]&&(tt=_t);let st=tt[0]*4;return{x:y.q[st],y:y.q[st+1],z:y.q[st+2],w:y.q[st+3],_x:y.q[st],_y:y.q[st+1],_z:y.q[st+2],_w:y.q[st+3]}},yt=[],fe=0;function te(B,tt,st){if(!pt)return;yt.length=0;for(let qt of ht){let A=it(qt[0]),I=qt[1];Ls[A](B,dt);let[X,G]=Ct(dt,tt,st);yt.push([X,G]);let Y=1;if(/^(lung|bavai|nguc|bung)$/.test(A)){let vt=/nguc|bung/.test(A)?1:-1;lt.set(0,0,vt).applyQuaternion(B.Q[A==="lung"||A==="bung"?"spine03":"spine01"]),Vt&&(lt.x*=-1),q.copy(dt),Vt&&(q.x*=-1),Y=lt.dot(ot.copy(a.position).sub(q).normalize())>-.12?1:0}I.style.opacity=Y,I.style.pointerEvents=Y?"":"none",I.style.transform=`translate(${X.toFixed(1)}px,${G.toFixed(1)}px)`}if(rt){if(Et){let[qt,A,I]=Iy[it(t.do_goc)](B),X=dt.copy(A).sub(qt).normalize().clone(),G=lt.copy(I).sub(qt).normalize().clone(),Y=Math.acos(Xe(X.dot(G),-1,1)),vt=.095,Ot="";for(let Wt=0;Wt<=14;Wt++){let ue=Wt/14,$t=Math.sin(Y)||.001,pe=X.clone().multiplyScalar(Math.sin((1-ue)*Y)/$t).addScaledVector(G,Math.sin(ue*Y)/$t).multiplyScalar(vt).add(qt),Ue=Ct(pe,tt,st);Ot+=(Wt?"L":"M")+Ue[0].toFixed(1)+" "+Ue[1].toFixed(1)}It.setAttribute("d",Ot);let wt=X.clone().add(G);wt.length()<.2&&wt.crossVectors(X,J(1,0,0)),wt.normalize().multiplyScalar(vt*1.75).add(qt);let Pt=Ct(wt,tt,st),Xt=0;for(let Wt=0;Wt<4;Wt++)yt.some(ue=>Math.abs(ue[0]-Pt[0])<36&&Math.abs(ue[1]-Pt[1]-Xt)<28)&&(Xt-=16);fe+=(Xt-fe)*(e.tinh||!Bt?1:.16),rt.textContent=Math.round(Y/ge)+"\xB0",rt.style.transform=`translate(${Xe(Pt[0],26,tt-90).toFixed(1)}px,${Xe(Pt[1]+fe,18,st-18).toFixed(1)}px)`}rt.hidden=!Et,Et||It.setAttribute("d","")}let _t=x>=0&&t.loi[x].v==="lung";if(!(Et&&t.lung||_t))at.setAttribute("d","");else{let qt=Dy(),A="",I=!1;qt.forEach((X,G)=>{lt.set(0,0,-1).applyQuaternion(Dt.copy(se(X.i))),Vt&&(lt.x*=-1);let Y=lt.clone();dt.set(0,0,0);let vt=0;for(let[Pt,Xt]of X.i){if(!Xt)continue;let Wt=Qh(y.q,Pt*4,X.p);dt.x+=(Wt.x+y.t[Pt*3])*Xt,dt.y+=(Wt.y+y.t[Pt*3+1])*Xt,dt.z+=(Wt.z+y.t[Pt*3+2])*Xt,vt+=Xt}if(dt.multiplyScalar(1/vt),q.copy(dt),Vt&&(q.x*=-1),!(Y.dot(ot.copy(a.position).sub(q).normalize())>-.1)){I=!1;return}let wt=Ct(dt,tt,st);A+=(I?"L":"M")+wt[0].toFixed(1)+" "+wt[1].toFixed(1),I=!0}),at.setAttribute("d",A)}}let Ft=[],he=(B,tt)=>Ft.push([B.x-ft.x,B.y-ft.y,B.z-ft.z,tt]),qe=()=>{Ft.length=0;let B=(tt,st)=>{for(let _t=0;_t<8;_t++)he(J(_t&1?st[0]:tt[0],_t&2?st[1]:tt[1],_t&4?st[2]:tt[2]),0)};if(t.hop)B(t.hop[0],t.hop[1]);else{for(let tt of u.filter((st,_t)=>_t%4===0)){let st=tt.o;for(let _t of["L","R"])for(let[qt,A]of[["S",.09],["E",.06],["W",.05],["K",.08],["A",.06],["B",.05],["nam",.06]])he(st[qt][_t],A);he(J(0,.1,.02).applyQuaternion(st.Q.head).add(st.X.head),.135),he(st.at,.16)}if((t.do||[]).some(tt=>/^(thanh|smith)/.test(tt[0])))for(let tt of u.filter((st,_t)=>_t%8===0))for(let st of[-.72,.72])he(J(st,(tt.o.nam.L.y+tt.o.nam.R.y)/2,(tt.o.nam.L.z+tt.o.nam.R.z)/2),.2);t.om&&B(t.om[0],t.om[1])}};qe();let Ln=(B,tt)=>{let st=Vt?-1:1,_t=Math.sin(k),qt=Math.cos(k),A=Math.sin(K),I=Math.cos(K),X=1/(B*tt*.95),G=1/(B*.95),Y=0;for(let vt of Ft){let Ot=vt[0]*st,wt=Ot*qt-vt[2]*_t,Pt=Ot*_t+vt[2]*qt,Xt=Pt*I+vt[1]*A,Wt=vt[1]*I-Pt*A;Y=Math.max(Y,(Math.abs(wt)+vt[3])*X+Xt,(Math.abs(Wt)+vt[3])*G+Xt)}return Math.max(Y,Gt*1.45)},fn=()=>{let B=n.clientWidth,tt=n.clientHeight;if(!B||!tt)return;let st=B*tt,_t=Math.min(devicePixelRatio||1,e.dpr||3,Math.sqrt((e.toida||26e5)/st))*(Bt||Math.abs(Mt)>4e-4?1-Kt.bac()*.16:1);(Math.abs(i.width-Math.round(B*_t))>1||Math.abs(i.height-Math.round(tt*_t))>1)&&(Me.setPixelRatio(_t),Me.setSize(B,tt,!1)),a.aspect=B/tt;let qt=e.lech&&tt<B*1.35?e.lech:0;qt?a.setViewOffset(B,tt,qt,0,B,tt):a.clearViewOffset();let A=a.fov*ge/2,I=Ln(Math.tan(A),(B-qt*1.6)/tt)/(e.gan||1)/mt,X=Vt?-Q.x:Q.x;if(a.position.set(X+Math.sin(k)*Math.cos(K)*I,Math.max(.06,Q.y+Math.sin(K)*I),Q.z+Math.cos(k)*Math.cos(K)*I),a.lookAt(X,Q.y+(e.nang||0),Q.z),a.updateProjectionMatrix(),a.updateMatrixWorld(),ve(k),e.tinh&&!e.xuong&&E!==Ut){E=Ut;let vt=Hl([b(Ut)]),Ot;do Ot=vt.next();while(!Ot.done);L(Ot.value)}let G=y.dat(u,Ut);ke.dat(y.q,y.t),w&&ke.khung(w.K>1?Ut:0,w.K);let Y=t.khoa?.8:Rn(.25,1,Ut);ke.u.uSiet.value=t.kieu==="gian"?0:Y*(Bt&&Vn===2?.82:1),ke.u.uTho.value=.0045*((t.khoa?.5:1-Ut)-.35)+.0012*Math.sin(Ds*1.3);for(let vt of p)vt.cap&&vt.cap(G,_,Ut);d.updateMatrixWorld(!0),Zt(),ke.soan(Me,i.width,i.height,1.05*_t),Ql.ve(s,ft.x,ft.z),Me.render(s,a),te(G,B,tt)},an=t.nhip||[1.3,.4,2.6,.5],br=t.khoa?(t.dai||3)+(t.nghi??.7):an[0]+an[1]+an[2]+an[3],Vn=0,Ds=0,si=B=>{if(oe)return;P=requestAnimationFrame(si);let tt=Math.min(.05,(B-Qt)/1e3||0);if(Qt=B,!i.isConnected){He.stop();return}if(document.hidden||!xe||Xf)return;if(Ds+=tt,C){if(Bt&&Ut!==0&&(Ut=0,zt=0),!U(12)){(ct||R)&&(ct=!1,fn());return}ct=!0,Bt&&(zt=0),He.san&&He.san()}if(C||Kt.buoc(tt),ke.u.uVt.value<1&&Ds>.7&&(ke.u.uVt.value=Math.min(1,ke.u.uVt.value+tt*1.6),ct=!0),e.dao&&!Z&&(T+=tt,$=(Vt?-Nt[0]:Nt[0])+e.dao*Math.sin(T*.42),ct=!0),Bt){if(zt=(zt+tt*ne)%br,e.giutu&&t.kieu==="gian"&&(zt=Math.min(zt,an[0]+an[1]*.5)),t.khoa){Ut=Xe(zt/(t.dai||3),0,1);let _t=t.moc||[],qt=0;for(;qt<_t.length-1&&Ut>=_t[qt+1][0];)qt++;(qt!==Vn||!He.d)&&(Vn=qt,He.d=1),He.pha&&He.pha(qt,Ut,_t[qt]?.[1]),t.cat&&(i.style.opacity=Xe(Math.min((br-zt)/.16,zt/.16),0,1))}else Vn=zt<an[0]?0:zt<an[0]+an[1]?1:zt<br-an[3]?2:3,Ut=Vn===0?Hf(zt/an[0]):Vn===1?1:Vn===2?1-Hf((zt-an[0]-an[1])/an[2]):0,He.pha&&He.pha(Vn,Ut);ct=!0}Math.abs(Mt)>4e-4&&($+=Mt,k+=Mt,Mt*=Math.pow(.0025,tt),ct=!0),R&&Ls[R](y.c,Jt);let st=1-Math.pow(6e-4,tt);(Math.abs($-k)+Math.abs(St-K)+Math.abs(Lt-mt)>8e-4||Q.distanceTo(Jt)>8e-4)&&(k+=($-k)*st,K+=(St-K)*st,mt+=(Lt-mt)*st,Q.lerp(Jt,st),ct=!0),ct&&(ct=!1,fn())},Us=new AbortController,rs=(B,tt,st={})=>i.addEventListener(B,tt,{signal:Us.signal,...st}),Nn=new Map,as=0,wr=1;i.style.touchAction=e.tudo?"none":"pan-y";let Fs=null;rs("pointerdown",B=>{if(Fs=Nn.size?null:[B.clientX,B.clientY,B.timeStamp],Nn.set(B.pointerId,[B.clientX,B.clientY]),i.setPointerCapture(B.pointerId),Mt=0,Nn.size===2){let[tt,st]=[...Nn.values()];as=Math.hypot(tt[0]-st[0],tt[1]-st[1]),wr=Lt}}),rs("pointermove",B=>{let tt=Nn.get(B.pointerId);if(!tt)return;Nn.size<2&&R&&Math.abs(B.clientX-tt[0])>3&&(R=null);let st=B.clientX-tt[0],_t=B.clientY-tt[1];if(Nn.set(B.pointerId,[B.clientX,B.clientY]),Nn.size===2){let[qt,A]=[...Nn.values()],I=Math.hypot(qt[0]-A[0],qt[1]-A[1]);Lt=Xe(wr*I/as,.7,4);return}Z=!0,Mt=-st*.0085,$+=Mt,k+=Mt,(B.pointerType==="mouse"||e.tudo)&&(St=K=Xe(K+_t*.007,-.12,1.45)),ct=!0,He.xoay&&He.xoay()});for(let B of["pointerup","pointercancel"])rs(B,tt=>{Nn.delete(tt.pointerId);let st=Fs;if(Fs=null,B==="pointerup"&&st&&He.cham&&Math.hypot(tt.clientX-st[0],tt.clientY-st[1])<7&&tt.timeStamp-st[2]<450){let _t=i.getBoundingClientRect(),qt=tt.clientX-_t.left,A=tt.clientY-_t.top,I=He.chon(qt,A);He.cham(I,qt,A,I&&He.vai(I[0],I[1]))}});rs("wheel",B=>{e.tudo&&(B.preventDefault(),Lt=Xe(Lt*Math.exp(-B.deltaY*.0012),.7,4))},{passive:!1});let Hi=new ResizeObserver(()=>{ct=!0});Hi.observe(n);let Ba=new IntersectionObserver(B=>{xe=B[0].isIntersecting});Ba.observe(n);let He={xuyen(B){let tt=ke.xuyen(B);return ct=!0,e.tinh&&fn(),tt},vaitro(B){v=B?t:null,M(),ct=!0,e.tinh&&fn()},chi(B){S=B||null,M(),ct=!0,e.tinh&&fn()},vai(B,tt){let st=tt?">":"<",_t=t.co||{},qt=_t[B]??_t[B+st];if(qt!==void 0)return t.kieu==="gian"?"gian":qt>=.75?"chinh":"phu";for(let A of["on","doi"])if((t[A]||[]).some(I=>I===B||I===B+st))return A;return null},chon(B,tt){return ke.chon(Me,a,n.clientWidth,n.clientHeight,B,tt,Vt)},nang:()=>Yf(t,u),lai(){s.environment=Zh,ke.matanh(),E=-1,F(),xt="",ct=!0},goc(B){R=null;let tt=Vt?[-Sr[B][0],Sr[B][1]]:Sr[B];$=tt[0]+Math.round((k-tt[0])/(2*Math.PI))*2*Math.PI,St=tt[1],Jt.copy(ft),Lt=e.phong||1,Mt=0,e.tinh&&(k=$,K=St,mt=Lt,Q.copy(Jt),fn())},chay(B){Bt=B,ct=!0},toc(B){ne=B},keo(B){for(Bt=!1;C&&!U(1e6););if(Ut=B,i.style.opacity=1,Vn=0,ct=!0,t.khoa){let tt=t.moc||[],st=0;for(;st<tt.length-1&&Ut>=tt[st+1][0];)st++;He.pha&&He.pha(st,Ut,tt[st]?.[1])}e.tinh&&fn()},phong(B){Lt=B,ct=!0,e.tinh&&(mt=B,fn())},ve:fn,dang:()=>Bt,song:()=>!oe,vi:()=>Ut,gocdo(B){Et=B,D.visible=B,ct=!0,e.tinh&&fn()},toighim(B,tt=2.1){let st=it(typeof B=="string"?B:t.y[B][0]);R=st,Ls[st](y.c,Jt),Lt=tt;{let _t=Vt?-1:1,qt=/^(nguc|bung)$/.test(st)?1:/^(lung|bavai)$/.test(st)?-1:0;if(qt){lt.set(0,0,qt).applyQuaternion(y.c.Q[/lung|bung/.test(st)?"spine03":"spine01"]);let A=Math.atan2(lt.x*_t,lt.z);if(Math.hypot(lt.x,lt.z)>.45&&Math.cos(k-A)<.05){let I=k-A;I=Math.atan2(Math.sin(I),Math.cos(I)),$=k+(I>0?-1:1)*(Math.abs(I)-1.15)}}}ct=!0,e.tinh&&(Q.copy(Jt),mt=Lt,fn())},vetam(){R=null,Jt.copy(ft),Lt=e.phong||1,ct=!0},lat(B){zt=0,T=0,Z=!1,Vt=!!B,s.scale.x=B?-1:1,k=$=B?-Nt[0]:Nt[0],ct=!0,e.tinh&&fn()},tudo(B){e.tudo=B,i.style.touchAction=B?"none":"pan-y",B||(St=Nt[1],Lt=R?Lt:e.phong||1),ct=!0},loi(B){x=B,u=B<0?f:Kh(t,t.loi[B]),nt(),qe(),F(),M(),et(),D.visible=Et;let tt=Vt?-1:1;B>=0&&t.loi[B].v==="lung"&&Math.abs(Math.sin(k))<.86?(Z=!0,$=(Math.sin(k)*tt>=0?1:-1)*tt*(Math.cos(k)<0?1.85:1.32)):B<0&&!R&&($=Nt[0]*tt,St=Nt[1]),ct=!0,e.tinh&&fn()},do:y,F:()=>u,cam:a,canh:()=>s,da_:()=>ke,nd:()=>w,tho:Ih,khoida:b,cap:B=>{let tt=y.dat(u,B);for(let st of p)st.cap&&st.cap(tt,_,B);return d.updateMatrixWorld(!0),tt},dungcu:()=>p,mt:()=>ke.sk.boneMatrices,thanh:()=>{let B=p.find(tt=>/^(thanh|ez|thanhlung|thanhhong)$/.test(tt.k));return B&&B.nhom.children[0].position},stop(){if(!oe){oe=!0,cancelAnimationFrame(P),Us.abort(),Hi.disconnect(),Ba.disconnect(),pt&&pt.remove();for(let B of z)for(let tt of B.ms)tt.userData.goc&&(tt.material=tt.userData.goc);s.remove(ke.nhom,Ql.m),C=null,w&&w.tex.dispose(),w=null,ke.xuyen(!1),ke.luoi(null),o.shadow.map&&o.shadow.map.dispose(),o.dispose&&o.dispose(),i.style.opacity=1,i.parentNode===n&&i.remove(),Ns===He&&(Ns=null)}}};return Ns=He,F(),e.am||(fn(),e.tinh||(P=requestAnimationFrame(si))),He}var Fy=null,Kl=()=>new Promise(n=>setTimeout(n,0)),Oy=()=>Fy??=(async()=>{await Uh();let n=window.DT3D&&window.DT3D.flat;if(!n)return;await Kl(),qf(),await Kl();let t=document.createElement("div");t.style.cssText="position:fixed;left:-20px;top:0;width:8px;height:8px;overflow:hidden";let e=Zf(t,n,{chay:!1,sach:1,am:1});try{await Promise.race([Me.compileAsync(e.canh(),e.cam),new Promise(i=>setTimeout(i,5e3))]),await Kl(),document.body.append(t),e.ve()}catch(i){console.warn(i)}e.stop(),t.remove(),await Kl()})(),Yh;function By(n){if(Yh)return Yh;let t=Yh=new Tn,e=(f,x,y=9e3)=>{let m=document.createElement("canvas");m.width=m.height=512;let p=m.getContext("2d");p.fillStyle=f,p.fillRect(0,0,512,512);for(let v=0;v<y;v++){let S=Math.random();p.fillStyle=S>.5?`rgba(255,255,255,${x*Math.random()})`:`rgba(0,0,0,${x*1.3*Math.random()})`,p.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*1.6,1+Math.random()*1.6)}for(let v=0;v<14;v++){let S=60+Math.random()*120,M=Math.random()*512,b=Math.random()*512,g=p.createRadialGradient(M,b,0,M,b,S);g.addColorStop(0,`rgba(255,255,255,${.035*Math.random()})`),g.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=g,p.fillRect(0,0,512,512)}let _=new Ni(m);return _.colorSpace=cn,_.wrapS=_.wrapT=Ji,_.anisotropy=8,_},i=(f,x,y,m,p=0,_=0,v=.95,S)=>{let M=new At(new Bn(f,x),new Se({color:S?"#fff":y,map:S||null,roughness:v,envMapIntensity:.6}));return M.rotation.x=-Math.PI/2,M.position.set(p,m,_),M.receiveShadow=!0,t.add(M),M},s=e("#2b6b50",.1),r=e("#1f5fae",.1);s.repeat.set(20,20),r.repeat.set(7,15),i(40,42,"",-.012,0,11,.95,s),i(10.97,23.77,"",-.008,0,11.885,.95,r);let a=(f,x,y,m)=>i(f,x,"#f6f8fa",-.004,y,m,.8);for(let f of[0,23.77])a(11.02,.1,0,f+(f?-.05:.05));for(let f of[-5.485,5.485,-4.115,4.115])a(.05,23.77,f,11.885);for(let f of[5.485,18.285])a(8.23,.05,0,f);a(.05,12.8,0,11.885);for(let f of[.15,23.62])a(.05,.2,0,f);{let f=document.createElement("canvas");f.width=512,f.height=256;let x=f.getContext("2d"),y=x.createLinearGradient(0,0,0,256);y.addColorStop(0,"#1c4c45"),y.addColorStop(.75,"#17423c"),y.addColorStop(1,"#0f2f2b"),x.fillStyle=y,x.fillRect(0,0,512,256);for(let _=0;_<512;_+=3)x.fillStyle=`rgba(255,255,255,${.012+.012*Math.sin(_*.05)})`,x.fillRect(_,0,1,256);x.fillStyle="rgba(8,24,22,.75)";for(let _ of[0,256])x.fillRect(_,0,5,256);x.fillStyle="rgba(255,255,255,.10)",x.fillRect(0,0,512,4);let m=new Ni(f);m.colorSpace=cn,m.wrapS=Ji,m.anisotropy=8;let p=(_,v,S,M)=>{let b=m.clone();b.repeat.set(_/6,1),b.needsUpdate=!0;let g=new At(new Bn(_,3.2),new Se({map:b,roughness:1,envMapIntensity:.5}));g.position.set(v,1.6,S),g.rotation.y=M,g.receiveShadow=!0,t.add(g)};p(36,0,-7.4,0),p(36,0,31.2,Math.PI),p(39,-12.5,11.9,Math.PI/2),p(39,12.5,11.9,-Math.PI/2)}let o=document.createElement("canvas");o.width=o.height=64;let l=o.getContext("2d");l.strokeStyle="rgba(10,18,30,.92)",l.lineWidth=5,l.strokeRect(0,0,64,64);let c=new Ni(o);c.wrapS=c.wrapT=Ji,c.repeat.set(12.8/.045,.96/.045),c.anisotropy=8;let h=new At(new Bn(12.8,.96),new Se({map:c,transparent:!0,side:Cn,roughness:.9,depthWrite:!1}));h.position.set(0,.48,11.885),t.add(h);let d=new At(new Fn(12.8,.065,.02),new Se({color:"#fff",roughness:.8}));d.position.set(0,.95,11.885),t.add(d);let u=new At(new Fn(.05,.93,.02),d.material);u.position.set(0,.46,11.885),t.add(u);for(let f of[-6.4,6.4]){let x=new At(new me(.04,.04,1.07,16),new Se({color:"#1c2b22",roughness:.5}));x.position.set(f,.53,11.885),t.add(x)}return t}window.GA3D={nangnhat:Yf,rd:()=>Me,bong:()=>Me&&Me.shadowMap.type,ngu(n){Xf=!!n},mount:Zf,gocten:Sr,goc:Object.keys(Sr),phien:4,docco(){},cho:Oy,choco:()=>Promise.resolve(),coten(n){let t=window.NGUOI.co.indexOf(n.replace(/[<>]$/,""));return t<0?n:window.NGUOI.coten[t]},cosau:n=>(window.NGUOI.sau||[]).includes(n.replace(/[<>]$/,"")),DC:$l,thu:{khung:Hh,giai:Rs,xuat:Gh,nuong:Kh,N:Oh,V:J,DIEM:Ls,mocs:ql,vq_:Vh,Quaternion:Le,do_nghi:Yl}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

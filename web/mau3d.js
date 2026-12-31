(()=>{var Of=Object.defineProperty;var Bf=(n,t)=>{for(var e in t)Of(n,e,{get:t[e],enumerable:!0})};var Nu=0,Ul=1,Uu=2;var Fl=0,xs=1,Fu=2,rr=3,ji=0,tn=1,Rn=2,ys=0,ar=1,Ol=2,Bl=3,zl=4,Ou=5;var vs=100,Bu=101,zu=102,ku=103,Vu=104,Gu=200,Hu=201,Wu=202,Xu=203,kl=204,Vl=205,qu=206,Yu=207,Zu=208,Ju=209,$u=210,Ku=211,Qu=212,ju=213,td=214,po=0,mo=1,go=2,Js=3,_o=4,xo=5,yo=6,vo=7,qo=0,ed=1,nd=2,vi=0,Gl=1,Hl=2,Wl=3,Xl=4,ql=5,Yl=6,_a=7,bl="attached",id="detached",Zl=300,Oi=301,ts=302,xa=303,ya=304,Yi=1e3,ci=1001,Mo=1002,Fe=1003,Yo=1004;var Jl=1005;var hn=1006,sd=1007;var Bi=1008;var Cn=1009,$l=1010,Kl=1011,es=1012,Zo=1013,ni=1014,Mn=1015,Vn=1016,Jo=1017,$o=1018,Ms=1020,Ql=35902,jl=35899,th=1021,eh=1022,In=1023,li=1026,Mi=1027,Ko=1028,Qo=1029,ns=1030,jo=1031;var or=1033,va=33776,Ma=33777,Sa=33778,ba=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,ac=37496,oc=37488,cc=37489,wa=37490,lc=37491,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,_c=37815,xc=37816,yc=37817,vc=37818,Mc=37819,Sc=37820,bc=37821,wc=36492,Ac=36494,Tc=36495,Ec=36283,Rc=36284,Aa=36285,Cc=36286;var Ur=2300,So=2301,uo=2302,wl=2303,Al=2400,Tl=2401,El=2402;var rd=3200,nh=3201;var Ta=0,ad=1,zi="",ln="srgb",Fr="srgb-linear",Or="linear",Ne="srgb";var fo=7680;var od=519,cd=512,ld=513,hd=514,ih=515,ud=516,dd=517,sh=518,rh=519,fd=35044;var ah="300 es",Wn=2e3,$s=2001;function zf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var kf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kf.Float16Array=Float16Array);function Vf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pd(){let n=Br("canvas");return n.style.display="block",n}var Jh={},Ks=null;function oh(...n){let t="THREE."+n.shift();Ks?Ks("log",t,...n):console.log(t,...n)}function md(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function se(...n){n=md(n);let t="THREE."+n.shift();if(Ks)Ks("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ae(...n){n=md(n);let t="THREE."+n.shift();if(Ks)Ks("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Xn(...n){let t=n.join(" ");t in Jh||(Jh[t]=!0,se(...n))}function gd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var _d={[po]:po,[go]:yo,[_o]:_o,[Js]:xo,[mo]:mo,[yo]:go,[vo]:vo,[xo]:Js},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zc=Math.PI/180,bo=180/Math.PI;function Ss(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function Me(n,t,e){return Math.max(t,Math.min(e,n))}function Gf(n,t){return(n%t+t)%t}function Jc(n,t,e){return(1-e)*n+e*t}function Ic(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ch(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Wf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||c!==u||l!==f||h!==_){let p=c*u+l*f+h*_+d*y;p<0&&(u=-u,f=-f,_=-_,y=-y,p=-p);let m=1-o;if(p<.9995){let x=Math.acos(p),v=Math.sin(x);m=Math.sin(m*x)/v,o=Math.sin(o*x)/v,c=c*m+u*o,l=l*m+f*o,h=h*m+_*o,d=d*m+y*o}else{c=c*m+u*o,l=l*m+f*o,h=h*m+_*o,d=d*m+y*o;let x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*d+c*f-l*u,t[e+1]=c*_+h*u+l*d-o*f,t[e+2]=l*_+h*f+o*u-c*d,t[e+3]=h*_-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),f=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*_,this._y=l*f*d-u*h*_,this._z=l*h*_+u*f*d,this._w=l*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+l*f*_,this._y=l*f*d-u*h*_,this._z=l*h*_-u*f*d,this._w=l*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-l*f*_,this._y=l*f*d+u*h*_,this._z=l*h*_+u*f*d,this._w=l*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-l*f*_,this._y=l*f*d+u*h*_,this._z=l*h*_-u*f*d,this._w=l*h*d+u*f*_;break;case"YZX":this._x=u*h*d+l*f*_,this._y=l*f*d+u*h*_,this._z=l*h*_-u*f*d,this._w=l*h*d-u*f*_;break;case"XZY":this._x=u*h*d-l*f*_,this._y=l*f*d-u*h*_,this._z=l*h*_+u*f*d,this._w=l*h*d+u*f*_;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($h.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $c.copy(this).projectOnVector(t),this.sub($c)}reflect(t){return this.sub($c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new O,$h=new Oe,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],_=i[8],y=s[0],p=s[3],m=s[6],x=s[1],v=s[4],b=s[7],M=s[2],S=s[5],g=s[8];return r[0]=a*y+o*x+c*M,r[3]=a*p+o*v+c*S,r[6]=a*m+o*b+c*g,r[1]=l*y+h*x+d*M,r[4]=l*p+h*v+d*S,r[7]=l*m+h*b+d*g,r[2]=u*y+f*x+_*M,r[5]=u*p+f*v+_*S,r[8]=u*m+f*b+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,_=e*d+i*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(s*l-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*c-l*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(t,e)),this}rotate(t){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-t)),this}translate(t,e){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new ue,Kh=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xf(){let n={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fr]:{primaries:t,whitePoint:i,transfer:Or,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var Te=Xf();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ns,wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ns===void 0&&(Ns=Br("canvas")),Ns.width=t.width,Ns.height=t.height;let s=Ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ns}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qf=0,Qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qc(s[a].image)):r.push(Qc(s[a]))}else r=Qc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Yf=0,jc=new O,dn=class n extends hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ci,s=ci,r=hn,a=Bi,o=In,c=Cn,l=n.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Ss(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Zl;dn.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],_=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(_+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,b=(f+1)/2,M=(m+1)/2,S=(h+u)/4,g=(d+y)/4,w=(_+p)/4;return v>b&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=g/i):b>M?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=w/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=g/r,s=w/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-_)*(p-_)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(d-y)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Ao{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zr=class extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,h,d,u,f,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,d,u,f,_,y,p)}set(t,e,i,s,r,a,o,c,l,h,d,u,f,_,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=_,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),a=1/Us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,_=o*h,y=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+_*l,e[5]=u-y*l,e[9]=-o*c,e[2]=y-u*l,e[6]=_+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,_=l*h,y=l*d;e[0]=u+y*o,e[4]=_*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=y+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,_=l*h,y=l*d;e[0]=u-y*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,f=a*d,_=o*h,y=o*d;e[0]=c*h,e[4]=_*l-f,e[8]=u*l+y,e[1]=c*d,e[5]=y*l+u,e[9]=f*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,_=o*c,y=o*l;e[0]=c*h,e[4]=y-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+_,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*c,f=a*l,_=o*c,y=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zf,t,Jf)}lookAt(t,e,i){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Hi.crossVectors(i,Un),Hi.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Hi.crossVectors(i,Un)),Hi.normalize(),Fa.crossVectors(Un,Hi),s[0]=Hi.x,s[4]=Fa.x,s[8]=Un.x,s[1]=Hi.y,s[5]=Fa.y,s[9]=Un.y,s[2]=Hi.z,s[6]=Fa.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],_=i[2],y=i[6],p=i[10],m=i[14],x=i[3],v=i[7],b=i[11],M=i[15],S=s[0],g=s[4],w=s[8],C=s[12],E=s[1],L=s[5],B=s[9],F=s[13],z=s[2],V=s[6],$=s[10],k=s[14],Q=s[3],H=s[7],J=s[11],ct=s[15];return r[0]=a*S+o*E+c*z+l*Q,r[4]=a*g+o*L+c*V+l*H,r[8]=a*w+o*B+c*$+l*J,r[12]=a*C+o*F+c*k+l*ct,r[1]=h*S+d*E+u*z+f*Q,r[5]=h*g+d*L+u*V+f*H,r[9]=h*w+d*B+u*$+f*J,r[13]=h*C+d*F+u*k+f*ct,r[2]=_*S+y*E+p*z+m*Q,r[6]=_*g+y*L+p*V+m*H,r[10]=_*w+y*B+p*$+m*J,r[14]=_*C+y*F+p*k+m*ct,r[3]=x*S+v*E+b*z+M*Q,r[7]=x*g+v*L+b*V+M*H,r[11]=x*w+v*B+b*$+M*J,r[15]=x*C+v*F+b*k+M*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],y=t[7],p=t[11],m=t[15],x=c*f-l*u,v=o*f-l*d,b=o*u-c*d,M=a*f-l*h,S=a*u-c*h,g=a*d-o*h;return e*(y*x-p*v+m*b)-i*(_*x-p*M+m*S)+s*(_*v-y*M+m*g)-r*(_*b-y*S+p*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],y=t[13],p=t[14],m=t[15],x=e*o-i*a,v=e*c-s*a,b=e*l-r*a,M=i*c-s*o,S=i*l-r*o,g=s*l-r*c,w=h*y-d*_,C=h*p-u*_,E=h*m-f*_,L=d*p-u*y,B=d*m-f*y,F=u*m-f*p,z=x*F-v*B+b*L+M*E-S*C+g*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/z;return t[0]=(o*F-c*B+l*L)*V,t[1]=(s*B-i*F-r*L)*V,t[2]=(y*g-p*S+m*M)*V,t[3]=(u*S-d*g-f*M)*V,t[4]=(c*E-a*F-l*C)*V,t[5]=(e*F-s*E+r*C)*V,t[6]=(p*b-_*g-m*v)*V,t[7]=(h*g-u*b+f*v)*V,t[8]=(a*B-o*E+l*w)*V,t[9]=(i*E-e*B-r*w)*V,t[10]=(_*S-y*b+m*x)*V,t[11]=(d*b-h*S-f*x)*V,t[12]=(o*C-a*L-c*w)*V,t[13]=(e*L-i*C+s*w)*V,t[14]=(y*v-_*M-p*x)*V,t[15]=(h*M-d*v+u*x)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,_=r*d,y=a*h,p=a*d,m=o*d,x=c*l,v=c*h,b=c*d,M=i.x,S=i.y,g=i.z;return s[0]=(1-(y+m))*M,s[1]=(f+b)*M,s[2]=(_-v)*M,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(u+m))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(_+v)*g,s[9]=(p-x)*g,s[10]=(1-(u+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Us.set(s[0],s[1],s[2]).length(),o=Us.set(s[4],s[5],s[6]).length(),c=Us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let l=1/a,h=1/o,d=1/c;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,e.setFromRotationMatrix($n),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Wn,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),_,y;if(c)_=r/(a-r),y=a*r/(a-r);else if(o===Wn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===$s)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Wn,c=!1){let l=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),_,y;if(c)_=1/(a-r),y=a/(a-r);else if(o===Wn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===$s)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Us=new O,$n=new he,Zf=new O(0,0,0),Jf=new O(1,1,1),Hi=new O,Fa=new O,Un=new O,jh=new he,tu=new Oe,ui=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$f=0,eu=new O,Fs=new Oe,Ei=new he,Oa=new O,wr=new O,Kf=new O,Qf=new Oe,nu=new O(1,0,0),iu=new O(0,1,0),su=new O(0,0,1),ru={type:"added"},jf={type:"removed"},Os={type:"childadded",child:null},tl={type:"childremoved",child:null},el=!0,nl=!0,vn=class n extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new ui,i=new Oe,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new ue}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=el,this.matrixWorldAutoUpdate=nl,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Oa.copy(t):Oa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(wr,Oa,this.up):Ei.lookAt(Oa,wr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),Os.child=t,this.dispatchEvent(Os),Os.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jf),tl.child=t,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Kf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),el}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),el=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl=t}};vn.DEFAULT_UP=new O(0,1,0);var An=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;l.inputState.pinching&&u>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},os={h:0,s:0,l:0};function il(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=i,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Te.workingColorSpace){if(t=Gf(t,1),e=Me(e,0,1),i=Me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=il(a,r,t+1/3),this.g=il(a,r,t),this.b=il(a,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function i(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let i=xd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Te.workingToColorSpace(xn.copy(this),t),Math.round(Me(xn.r*255,0,255))*65536+Math.round(Me(xn.g*255,0,255))*256+Math.round(Me(xn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(xn.copy(this),e);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=ln){Te.workingToColorSpace(xn.copy(this),t);let e=xn.r,i=xn.g,s=xn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(os),Kn.s===0&&(Kn.h=os.h),os.s===0&&(os.h=Kn.h);let i=Jc(Kn.h,os.h,e),s=Jc(Kn.s,os.s,e),r=Jc(Kn.l,os.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new re;re.NAMES=xd;var di=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new O,Ri=new O,sl=new O,Ci=new O,Bs=new O,zs=new O,au=new O,rl=new O,al=new O,ol=new O,cl=new Ce,ll=new Ce,hl=new Ce,Vr=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),Ri.subVectors(i,e),sl.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Ri),c=Qn.dot(sl),l=Ri.dot(Ri),h=Ri.dot(sl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,_=(a*h-o*c)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(a,Ci.y),c.addScaledVector(o,Ci.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return cl.setScalar(0),ll.setScalar(0),hl.setScalar(0),cl.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,i),hl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(ll,r.y),a.addScaledVector(hl,r.z),a}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),Ri.subVectors(t,e),Qn.cross(Ri).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Qn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,i),zs.subVectors(r,i),rl.subVectors(t,i);let c=Bs.dot(rl),l=zs.dot(rl);if(c<=0&&l<=0)return e.copy(i);al.subVectors(t,s);let h=Bs.dot(al),d=zs.dot(al);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(Bs,a);ol.subVectors(t,r);let f=Bs.dot(ol),_=zs.dot(ol);if(_>=0&&f<=_)return e.copy(r);let y=f*l-c*_;if(y<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(i).addScaledVector(zs,o);let p=h*_-f*d;if(p<=0&&d-h>=0&&f-_>=0)return au.subVectors(r,s),o=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(au,o);let m=1/(p+y+u);return a=y*m,o=u*m,e.copy(i).addScaledVector(Bs,a).addScaledVector(zs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ei=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ba.copy(i.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),za.subVectors(this.max,Ar),ks.subVectors(t.a,Ar),Vs.subVectors(t.b,Ar),Gs.subVectors(t.c,Ar),!ul(ep,ks,Vs,Gs,za)))return!1;Wi.subVectors(Vs,ks),Xi.subVectors(Gs,Vs),cs.subVectors(ks,Gs);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-cs.z,cs.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,cs.z,0,-cs.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-cs.y,cs.x,0];return ul(e,ks,Vs,Gs,za)?(ka.crossVectors(Wi,Xi),e=[ka.x,ka.y,ka.z],ul(e,ks,Vs,Gs,za)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new O,new O,new O,new O,new O,new O,new O,new O],jn=new O,Ba=new ei,ks=new O,Vs=new O,Gs=new O,Wi=new O,Xi=new O,cs=new O,Ar=new O,za=new O,ka=new O,ls=new O,ep=[1,0,0,0,1,0,0,0,1];function ul(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ls.fromArray(n,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=t.dot(ls),l=e.dot(ls),h=i.dot(ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Qe=new O,Va=new bt,np=0,Ue=class extends hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fd,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wf(t,this.array)}};var Gr=class extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Hr=class extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Re=class extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},ip=new ei,Tr=new O,dl=new O,fi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ip.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(dl)),this.expandByPoint(Tr.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sp=0,Hn=new he,fl=new vn,Hs=new O,Fn=new ei,Er=new ei,ai=new O,Ga=new O,Ha=new O,je=class n extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zf(t)?Hr:Gr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ue().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,i){return Hn.makeTranslation(t,e,i),this.applyMatrix4(Hn),this}scale(t,e,i){return Hn.makeScale(t,e,i),this.applyMatrix4(Hn),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ga.addVectors(this.boundingBox.min,Fn.min),Ha.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Ga),this.boundingBox.expandByPoint(Ha)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Ga.addVectors(Fn.min,Er.min),Ha.addVectors(Fn.max,Er.max),Fn.expandByPoint(Ga),Fn.expandByPoint(Ha)):(Fn.expandByPoint(Er.min),Fn.expandByPoint(Er.max))}Fn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ai.fromBufferAttribute(o,l),c&&(Hs.fromBufferAttribute(t,l),ai.add(Hs)),s=Math.max(s,i.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ue(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new O,c[C]=new O;let h=new O,d=new O,u=new O,f=new bt,_=new bt,y=new bt,p=new O,m=new O;function x(C,E,L){l[C]=l[E]=l[L]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,L),f.fromBufferAttribute(r,C),_.fromBufferAttribute(r,E),y.fromBufferAttribute(r,L),d.sub(h),u.sub(h),_.sub(f),y.sub(f);let B=1/(_.x*y.y-y.x*_.y);isFinite(B)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(B),m.copy(u).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(B),o[C].add(p),o[E].add(p),o[L].add(p),c[C].add(m),c[E].add(m),c[L].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,E=v.length;C<E;++C){let L=v[C],B=L.start,F=L.count;for(let z=B,V=Math.min(t.count,B+F);z<V;z+=3)x(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new O,M=new O,S=new O,g=new O;function w(C){S.fromBufferAttribute(s,C),g.copy(S);let E=o[C];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),M.crossVectors(g,E);let B=M.dot(c[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,B)}for(let C=0,E=i.count;C<E;++C)l[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,_=0;for(let y=0,p=c.length;y<p;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let m=0;m<h;m++)u[_++]=l[f++]}return new Ue(u,h,d)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pl=new O,rp=new O,ap=new ue,ti=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pl.subVectors(i,e).cross(rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ap.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},op=0,pi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=ar,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Vl,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ti().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pi=new O,ml=new O,Wa=new O,Xa=new O,Wr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ml.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Xa.copy(this.origin).sub(ml);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=Xa.dot(this.direction),c=-Xa.dot(Wa),l=Xa.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*c-o,u=a*o-c,_=r*h,d>=0)if(u>=-_)if(u<=_){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=_?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ml).addScaledVector(Wa,u),f}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=i.x-a.x,x=i.y-a.y,v=i.z-a.z,b=Math.abs(c),M=Math.abs(l),S=Math.abs(h),g,w,C,E,L,B,F,z,V,$,k,Q;if(b>=M&&b>=S?(C=c,B=d,V=_,Q=m,c>=0?(g=l,w=h,E=u,L=f,F=y,z=p,$=x,k=v):(g=h,w=l,E=f,L=u,F=p,z=y,$=v,k=x)):M>=S?(C=l,B=u,V=y,Q=x,l>=0?(g=h,w=c,E=f,L=d,F=p,z=_,$=v,k=m):(g=c,w=h,E=d,L=f,F=_,z=p,$=m,k=v)):(C=h,B=f,V=p,Q=v,h>=0?(g=c,w=l,E=d,L=u,F=_,z=y,$=m,k=x):(g=l,w=c,E=u,L=d,F=y,z=_,$=x,k=m)),C===0)return null;let H=g/C,J=w/C,ct=1/C,ft=E-H*B,Vt=L-J*B,D=F-H*V,U=z-J*V,j=$-H*Q,rt=k-J*Q,it=j*U-rt*D,It=ft*rt-Vt*j,$t=D*Vt-U*ft;if(s){if(it<0||It<0||$t<0)return null}else if((it<0||It<0||$t<0)&&(it>0||It>0||$t>0))return null;let At=it+It+$t;if(At===0)return null;let Lt=ct*(it*B+It*V+$t*Q);return(At>0?Lt<0:Lt>0)?null:this.at(Lt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mi=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ou=new he,hs=new Wr,qa=new fi,cu=new O,Ya=new O,Za=new O,Ja=new O,lu=new O,hu=new O,uu=new O,$a=new bt,Ka=new bt,Qa=new bt,gl=new Ce,ja=new Ce,du=new O,to=new O,wt=class extends vn{constructor(t=new je,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){ja.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(gl.fromBufferAttribute(a[l],e),o?ja.addScaledVector(gl,d):ja.addScaledVector(gl.sub(i),d))}i.add(ja)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(qa.containsPoint(hs.origin)===!1&&(hs.intersectSphere(qa,cu)===null||hs.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(ou.copy(r).invert(),hs.copy(t.ray).applyMatrix4(ou),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],m=a[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=x,M=v;b<M;b+=3){let S=o.getX(b),g=o.getX(b+1),w=o.getX(b+2);s=eo(this,m,t,i,l,h,d,S,g,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=_,m=y;p<m;p+=3){let x=o.getX(p),v=o.getX(p+1),b=o.getX(p+2);s=eo(this,a,t,i,l,h,d,x,v,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],m=a[p.materialIndex],x=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=x,M=v;b<M;b+=3){let S=b,g=b+1,w=b+2;s=eo(this,m,t,i,l,h,d,S,g,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let p=_,m=y;p<m;p+=3){let x=p,v=p+1,b=p+2;s=eo(this,a,t,i,l,h,d,x,v,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function cp(n,t,e,i,s,r,a,o){let c;if(t.side===tn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===ji,o),c===null)return null;to.copy(o),to.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(to);return l<e.near||l>e.far?null:{distance:l,point:to.clone(),object:n}}function eo(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Ya),n.getVertexAttribute("position",c,Za),n.getVertexAttribute("position",l,Ja);let h=cp(n,t,e,i,Ya,Za,Ja,du);if(h){let d=new O;Vr.getBarycoord(du,Ya,Za,Ja,d),s&&(n.getVertexAttribute("uv",o,$a),n.getVertexAttribute("uv",c,Ka),n.getVertexAttribute("uv",l,Qa),h.uv=new bt().addScaledVector($a,d.x).addScaledVector(Ka,d.y).addScaledVector(Qa,d.z)),r&&(n.getVertexAttribute("uv1",o,$a),n.getVertexAttribute("uv1",c,Ka),n.getVertexAttribute("uv1",l,Qa),h.uv1=new bt().addScaledVector($a,d.x).addScaledVector(Ka,d.y).addScaledVector(Qa,d.z)),a&&(n.getVertexAttribute("normal",o,lu),n.getVertexAttribute("normal",c,hu),n.getVertexAttribute("normal",l,uu),h.normal=new O().addScaledVector(lu,d.x).addScaledVector(hu,d.y).addScaledVector(uu,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new O,materialIndex:0};Vr.getNormal(Ya,Za,Ja,u.normal),h.face=u,h.barycoord=d}return h}var Rr=new Ce,fu=new Ce,pu=new Ce,mu=new Ce,Cr=new Ce,no=new O,_l=new fi,gu=new he,xl=new Wr,Xr=class extends wt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bl,this.bindMatrix=new he,this.bindMatrixInverse=new he,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,no),this.boundingBox.expandByPoint(no)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,no),this.boundingSphere.expandByPoint(no)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(s),t.ray.intersectsSphere(_l)!==!1&&(gu.copy(s).invert(),xl.copy(t.ray).applyMatrix4(gu),!(this.boundingBox!==null&&xl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,xl)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Cr.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Cr),i.x=Cr.x,i.y=Cr.y,i.z=Cr.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ce,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===id?this.bindMatrixInverse.copy(this.bindMatrix).invert():se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;fu.fromBufferAttribute(s.attributes.skinIndex,t),pu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Rr.copy(e),e.set(0,0,0,0)):(Rr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Rr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=pu.getComponent(r);if(a!==0){let o=fu.getComponent(r);mu.copy(Rr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(mu,a)}}return e.isVector4&&(e.w=Rr.w),e.applyMatrix4(this.bindMatrixInverse)}},tr=class extends vn{constructor(){super(),this.isBone=!0,this.type="Bone"}},gi=class extends dn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Fe,h=Fe,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_u=new he,lp=new he,qr=class n{constructor(t=[],e=[]){this.uuid=Ss(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new he;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:lp;_u.multiplyMatrices(o,e[r]),_u.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new gi(e,t,t,In,Mn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(se("Skeleton: No bone found with UUID:",r),a=new tr),this.bones.push(a),this.boneInverses.push(new he().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Yr=class extends Ue{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ws=new he,xu=new he,io=[],yu=new ei,hp=new he,Ir=new wt,Pr=new fi,Zr=class extends wt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ws),yu.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ws),Pr.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(i),t.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),xu.multiplyMatrices(i,Ws),Ir.matrixWorld=xu,Ir.raycast(t,io);for(let a=0,o=io.length;a<o;a++){let c=io[a];c.instanceId=r,c.object=this,e.push(c)}io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new gi(new Float32Array(s*this.count),s,this.count,Ko,Mn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new fi,up=new bt(.5,.5),so=new O,Zi=class{constructor(t=new ti,e=new ti,i=new ti,s=new ti,r=new ti,a=new ti){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],y=r[9],p=r[10],m=r[11],x=r[12],v=r[13],b=r[14],M=r[15];if(s[0].setComponents(l-a,f-h,m-_,M-x).normalize(),s[1].setComponents(l+a,f+h,m+_,M+x).normalize(),s[2].setComponents(l+o,f+d,m+y,M+v).normalize(),s[3].setComponents(l-o,f-d,m-y,M-v).normalize(),i)s[4].setComponents(c,u,p,b).normalize(),s[5].setComponents(l-c,f-u,m-p,M-b).normalize();else if(s[4].setComponents(l-c,f-u,m-p,M-b).normalize(),e===Wn)s[5].setComponents(l+c,f+u,m+p,M+b).normalize();else if(e===$s)s[5].setComponents(c,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=up.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(so.x=s.normal.x>0?t.max.x:t.min.x,so.y=s.normal.y>0?t.max.y:t.min.y,so.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new he,Eo=class n{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Zi),i[s].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Jr=class extends dn{constructor(t=[],e=Oi,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Di=class extends dn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends dn{constructor(t,e,i=ni,s,r,a,o=Fe,c=Fe,l,h=li,d=1){if(h!==li&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$r=class extends Ni{constructor(t,e=ni,i=Oi,s,r,a=Fe,o=Fe,c,l=li){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},On=class n extends je{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(d,2));function _(y,p,m,x,v,b,M,S,g,w,C){let E=b/g,L=M/w,B=b/2,F=M/2,z=S/2,V=g+1,$=w+1,k=0,Q=0,H=new O;for(let J=0;J<$;J++){let ct=J*L-F;for(let ft=0;ft<V;ft++){let Vt=ft*E-B;H[y]=Vt*x,H[p]=ct*v,H[m]=z,l.push(H.x,H.y,H.z),H[y]=0,H[p]=0,H[m]=S>0?1:-1,h.push(H.x,H.y,H.z),d.push(ft/g),d.push(1-J/w),k+=1}}for(let J=0;J<w;J++)for(let ct=0;ct<g;ct++){let ft=u+ct+V*J,Vt=u+ct+V*(J+1),D=u+(ct+1)+V*(J+1),U=u+(ct+1)+V*J;c.push(ft,Vt,U),c.push(Vt,D,U),Q+=6}o.addGroup(f,Q,C),f+=Q,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fs=class n extends je{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,_=i*2+r,y=s+1,p=new O,m=new O;for(let x=0;x<=_;x++){let v=0,b=0,M=0,S=0;if(x<=i){let C=x/i,E=C*Math.PI/2;b=-h-t*Math.cos(E),M=t*Math.sin(E),S=-t*Math.cos(E),v=C*d}else if(x<=i+r){let C=(x-i)/r;b=-h+C*e,M=t,S=0,v=d+C*u}else{let C=(x-i-r)/i,E=C*Math.PI/2;b=h+t*Math.sin(E),M=t*Math.cos(E),S=t*Math.sin(E),v=d+u+C*d}let g=Math.max(0,Math.min(1,v/f)),w=0;x===0?w=-.5/s:x===_&&(w=.5/s);for(let C=0;C<=s;C++){let E=C/s,L=E*Math.PI*2,B=Math.sin(L),F=Math.cos(L);m.x=-M*F,m.y=b,m.z=M*B,o.push(m.x,m.y,m.z),p.set(-M*F,S,M*B),p.normalize(),c.push(p.x,p.y,p.z),l.push(E+w,g)}if(x>0){let C=(x-1)*y;for(let E=0;E<s;E++){let L=C+E,B=C+E+1,F=x*y+E,z=x*y+E+1;a.push(L,B,F),a.push(B,z,F)}}}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Qr=class n extends je{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new O,h=new bt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ye=class n extends je{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],_=0,y=[],p=i/2,m=0;x(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(f,2));function x(){let b=new O,M=new O,S=0,g=(e-t)/i;for(let w=0;w<=r;w++){let C=[],E=w/r,L=E*(e-t)+t;for(let B=0;B<=s;B++){let F=B/s,z=F*c+o,V=Math.sin(z),$=Math.cos(z);M.x=L*V,M.y=-E*i+p,M.z=L*$,d.push(M.x,M.y,M.z),b.set(V,g,$).normalize(),u.push(b.x,b.y,b.z),f.push(F,1-E),C.push(_++)}y.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let E=y[C][w],L=y[C+1][w],B=y[C+1][w+1],F=y[C][w+1];(t>0||C!==0)&&(h.push(E,L,F),S+=3),(e>0||C!==r-1)&&(h.push(L,B,F),S+=3)}l.addGroup(m,S,0),m+=S}function v(b){let M=_,S=new bt,g=new O,w=0,C=b===!0?t:e,E=b===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,p*E,0),u.push(0,E,0),f.push(.5,.5),_++;let L=_;for(let B=0;B<=s;B++){let z=B/s*c+o,V=Math.cos(z),$=Math.sin(z);g.x=C*$,g.y=p*E,g.z=C*V,d.push(g.x,g.y,g.z),u.push(0,E,0),S.x=V*.5+.5,S.y=$*.5*E+.5,f.push(S.x,S.y),_++}for(let B=0;B<s;B++){let F=M+B,z=L+B;b===!0?h.push(z,z+1,F):h.push(z+1,z,F),w+=3}l.addGroup(m,w,b===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jr=class n extends ye{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new bt:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],a=[],o=new O,c=new he;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},er=class extends Bn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ro=class extends er{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Mu=new O,Su=new O,yl=new lh,vl=new lh,Ml=new lh,_i=class extends Bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Su.subVectors(s[0],s[1]).add(s[0]),l=Su);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),_<1e-4&&(_=y),p<1e-4&&(p=y),yl.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,_,y,p),vl.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,_,y,p),Ml.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,_,y,p)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),vl.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Ml.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(yl.calc(c),vl.calc(c),Ml.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function dp(n,t){let e=1-n;return e*e*t}function fp(n,t){return 2*(1-n)*n*t}function pp(n,t){return n*n*t}function Dr(n,t,e,i){return dp(n,t)+fp(n,e)+pp(n,i)}function mp(n,t){let e=1-n;return e*e*e*t}function gp(n,t){let e=1-n;return 3*e*e*n*t}function _p(n,t){return 3*(1-n)*n*n*t}function xp(n,t){return n*n*n*t}function Nr(n,t,e,i,s){return mp(n,t)+gp(n,e)+_p(n,i)+xp(n,s)}var ta=class extends Bn{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends Bn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Nr(t,s.x,r.x,a.x,o.x),Nr(t,s.y,r.y,a.y,o.y),Nr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ea=class extends Bn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Bn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Bn{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Bn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(bu(o,c.x,l.x,h.x,d.x),bu(o,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Po=Object.freeze({__proto__:null,ArcCurve:Ro,CatmullRomCurve3:_i,CubicBezierCurve:ta,CubicBezierCurve3:Co,EllipseCurve:er,LineCurve:ea,LineCurve3:Io,QuadraticBezierCurve:na,QuadraticBezierCurve3:ia,SplineCurve:sa}),Lo=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Po[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Po[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ra=class extends Lo{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ea(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new na(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new ta(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new sa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){let l=new er(t,e,i,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ps=class extends ra{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ra().fromJSON(s))}return this}};function yp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=yd(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=wp(n,t,r,e)),n.length>80*e){o=n[0],c=n[1];let h=o,d=c;for(let u=e;u<s;u+=e){let f=n[u],_=n[u+1];f<o&&(o=f),_<c&&(c=_),f>h&&(h=f),_>d&&(d=_)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return aa(r,a,e,o,c,l,0),a}function yd(n,t,e,i,s){let r;if(s===Up(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=wu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=wu(a/i|0,n[a],n[a+1],r);return r&&nr(r,r.next)&&(ca(r),r=r.next),r}function ms(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(nr(e,e.next)||Ze(e.prev,e,e.next)===0)){if(ca(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function aa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Cp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Mp(n,i,s,r):vp(n)){t.push(c.i,n.i,l.i),ca(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Sp(ms(n),t),aa(n,t,e,i,s,r,2)):a===2&&bp(n,t,e,i,s,r):aa(ms(n),t,e,i,s,r,1);break}}}function vp(n){let t=n.prev,e=n,i=n.next;if(Ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),_=i.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=d&&_.y<=f&&Lr(s,o,r,c,a,l,_.x,_.y)&&Ze(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Mp(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ze(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),_=Math.min(h,d,u),y=Math.max(o,c,l),p=Math.max(h,d,u),m=Rl(f,_,t,e,i),x=Rl(y,p,t,e,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=m&&b&&b.z<=x;){if(v.x>=f&&v.x<=y&&v.y>=_&&v.y<=p&&v!==s&&v!==a&&Lr(o,h,c,d,l,u,v.x,v.y)&&Ze(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=y&&b.y>=_&&b.y<=p&&b!==s&&b!==a&&Lr(o,h,c,d,l,u,b.x,b.y)&&Ze(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=y&&v.y>=_&&v.y<=p&&v!==s&&v!==a&&Lr(o,h,c,d,l,u,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=x;){if(b.x>=f&&b.x<=y&&b.y>=_&&b.y<=p&&b!==s&&b!==a&&Lr(o,h,c,d,l,u,b.x,b.y)&&Ze(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Sp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!nr(i,s)&&Md(i,e,e.next,s)&&oa(i,s)&&oa(s,i)&&(t.push(i.i,e.i,s.i),ca(e),ca(e.next),e=n=s),e=e.next}while(e!==n);return ms(e)}function bp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lp(a,o)){let c=Sd(a,o);a=ms(a,a.next),c=ms(c,c.next),aa(a,t,e,i,s,r,0),aa(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function wp(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=yd(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Pp(l))}s.sort(Ap);for(let r=0;r<s.length;r++)e=Tp(s[r],e);return e}function Ap(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Tp(n,t){let e=Ep(n,t);if(!e)return t;let i=Sd(e,n);return ms(i,i.next),ms(e,e.next)}function Ep(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(nr(n,e))return e;do{if(nr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&vd(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);oa(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Rp(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Rp(n,t){return Ze(n.prev,n,t.prev)<0&&Ze(t.next,n,n.next)<0}function Cp(n,t,e,i){let s=n;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ip(s)}function Ip(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Rl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Pp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function vd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Lr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&vd(n,t,e,i,s,r,a,o)}function Lp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Dp(n,t)&&(oa(n,t)&&oa(t,n)&&Np(n,t)&&(Ze(n.prev,n,t.prev)||Ze(n,t.prev,t))||nr(n,t)&&Ze(n.prev,n,n.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function nr(n,t){return n.x===t.x&&n.y===t.y}function Md(n,t,e,i){let s=ao(Ze(n,t,e)),r=ao(Ze(n,t,i)),a=ao(Ze(e,i,n)),o=ao(Ze(e,i,t));return!!(s!==r&&a!==o||s===0&&ro(n,e,t)||r===0&&ro(n,i,t)||a===0&&ro(e,n,i)||o===0&&ro(e,t,i))}function ro(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ao(n){return n>0?1:n<0?-1:0}function Dp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Md(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function oa(n,t){return Ze(n.prev,n,n.next)<0?Ze(n,t,n.next)>=0&&Ze(n,n.prev,t)>=0:Ze(n,t,n.prev)<0||Ze(n,n.next,t)<0}function Np(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Sd(n,t){let e=Cl(n.i,n.x,n.y),i=Cl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function wu(n,t,e,i){let s=Cl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ca(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Up(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Il=class{static triangulate(t,e,i=2){return yp(t,e,i)}},ds=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Au(t),Tu(i,t);let a=t.length;e.forEach(Au);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Tu(i,e[c]);let o=Il.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Au(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Tu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ir=class n extends je{constructor(t=new ps([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Re(s,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Fp,v,b=!1,M,S,g,w;if(m){v=m.getSpacedPoints(h),b=!0,u=!1;let K=m.isCatmullRomCurve3?m.closed:!1;M=m.computeFrenetFrames(h,K),S=new O,g=new O,w=new O}u||(p=0,f=0,_=0,y=0);let C=o.extractPoints(l),E=C.shape,L=C.holes;!ds.isClockWise(E)&&(E=E.reverse());for(let K=0,_t=L.length;K<_t;K++){let ht=L[K];ds.isClockWise(ht)&&(L[K]=ht.reverse())}function F(K){let ht=10000000000000001e-36,Tt=K[0];for(let Mt=1;Mt<=K.length;Mt++){let Ot=Mt%K.length,Bt=K[Ot],ce=Bt.x-Tt.x,de=Bt.y-Tt.y,xe=ce*ce+de*de,P=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Tt.x),Math.abs(Tt.y)),le=ht*P*P;if(xe<=le){K.splice(Ot,1),Mt--;continue}Tt=Bt}}F(E),L.forEach(F);let z=L.length,V=E;for(let K=0;K<z;K++){let _t=L[K];E=E.concat(_t)}function $(K,_t,ht){return _t||ae("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(_t,ht)}let k=E.length;function Q(K,_t,ht){let Tt,Mt,Ot,Bt=K.x-_t.x,ce=K.y-_t.y,de=ht.x-K.x,xe=ht.y-K.y,P=Bt*Bt+ce*ce,le=Bt*xe-ce*de;if(Math.abs(le)>Number.EPSILON){let zt=Math.sqrt(P),me=Math.sqrt(de*de+xe*xe),yt=_t.x-ce/zt,ie=_t.y+Bt/zt,Gt=ht.x-xe/me,Kt=ht.y+de/me,R=((Gt-yt)*xe-(Kt-ie)*de)/(Bt*xe-ce*de);Tt=yt+Bt*R-K.x,Mt=ie+ce*R-K.y;let A=Tt*Tt+Mt*Mt;if(A<=2)return new bt(Tt,Mt);Ot=Math.sqrt(A/2)}else{let zt=!1;Bt>Number.EPSILON?de>Number.EPSILON&&(zt=!0):Bt<-Number.EPSILON?de<-Number.EPSILON&&(zt=!0):Math.sign(ce)===Math.sign(xe)&&(zt=!0),zt?(Tt=-ce,Mt=Bt,Ot=Math.sqrt(P)):(Tt=Bt,Mt=ce,Ot=Math.sqrt(P/2))}return new bt(Tt/Ot,Mt/Ot)}let H=[];for(let K=0,_t=V.length,ht=_t-1,Tt=K+1;K<_t;K++,ht++,Tt++)ht===_t&&(ht=0),Tt===_t&&(Tt=0),H[K]=Q(V[K],V[ht],V[Tt]);let J=[],ct,ft=H.concat();for(let K=0,_t=z;K<_t;K++){let ht=L[K];ct=[];for(let Tt=0,Mt=ht.length,Ot=Mt-1,Bt=Tt+1;Tt<Mt;Tt++,Ot++,Bt++)Ot===Mt&&(Ot=0),Bt===Mt&&(Bt=0),ct[Tt]=Q(ht[Tt],ht[Ot],ht[Bt]);J.push(ct),ft=ft.concat(ct)}let Vt;if(p===0)Vt=ds.triangulateShape(V,L);else{let K=[],_t=[];for(let ht=0;ht<p;ht++){let Tt=ht/p,Mt=f*Math.cos(Tt*Math.PI/2),Ot=_*Math.sin(Tt*Math.PI/2)+y;for(let Bt=0,ce=V.length;Bt<ce;Bt++){let de=$(V[Bt],H[Bt],Ot);It(de.x,de.y,-Mt),Tt===0&&K.push(de)}for(let Bt=0,ce=z;Bt<ce;Bt++){let de=L[Bt];ct=J[Bt];let xe=[];for(let P=0,le=de.length;P<le;P++){let zt=$(de[P],ct[P],Ot);It(zt.x,zt.y,-Mt),Tt===0&&xe.push(zt)}Tt===0&&_t.push(xe)}}Vt=ds.triangulateShape(K,_t)}let D=Vt.length,U=_+y;for(let K=0;K<k;K++){let _t=u?$(E[K],ft[K],U):E[K];b?(g.copy(M.normals[0]).multiplyScalar(_t.x),S.copy(M.binormals[0]).multiplyScalar(_t.y),w.copy(v[0]).add(g).add(S),It(w.x,w.y,w.z)):It(_t.x,_t.y,0)}for(let K=1;K<=h;K++)for(let _t=0;_t<k;_t++){let ht=u?$(E[_t],ft[_t],U):E[_t];b?(g.copy(M.normals[K]).multiplyScalar(ht.x),S.copy(M.binormals[K]).multiplyScalar(ht.y),w.copy(v[K]).add(g).add(S),It(w.x,w.y,w.z)):It(ht.x,ht.y,d/h*K)}for(let K=p-1;K>=0;K--){let _t=K/p,ht=f*Math.cos(_t*Math.PI/2),Tt=_*Math.sin(_t*Math.PI/2)+y;for(let Mt=0,Ot=V.length;Mt<Ot;Mt++){let Bt=$(V[Mt],H[Mt],Tt);It(Bt.x,Bt.y,d+ht)}for(let Mt=0,Ot=L.length;Mt<Ot;Mt++){let Bt=L[Mt];ct=J[Mt];for(let ce=0,de=Bt.length;ce<de;ce++){let xe=$(Bt[ce],ct[ce],Tt);b?It(xe.x,xe.y+v[h-1].y,v[h-1].x+ht):It(xe.x,xe.y,d+ht)}}}j(),rt();function j(){let K=s.length/3;if(u){let _t=0,ht=k*_t;for(let Tt=0;Tt<D;Tt++){let Mt=Vt[Tt];$t(Mt[2]+ht,Mt[1]+ht,Mt[0]+ht)}_t=h+p*2,ht=k*_t;for(let Tt=0;Tt<D;Tt++){let Mt=Vt[Tt];$t(Mt[0]+ht,Mt[1]+ht,Mt[2]+ht)}}else{for(let _t=0;_t<D;_t++){let ht=Vt[_t];$t(ht[2],ht[1],ht[0])}for(let _t=0;_t<D;_t++){let ht=Vt[_t];$t(ht[0]+k*h,ht[1]+k*h,ht[2]+k*h)}}i.addGroup(K,s.length/3-K,0)}function rt(){let K=s.length/3,_t=0;it(V,_t),_t+=V.length;for(let ht=0,Tt=L.length;ht<Tt;ht++){let Mt=L[ht];it(Mt,_t),_t+=Mt.length}i.addGroup(K,s.length/3-K,1)}function it(K,_t){let ht=K.length;for(;--ht>=0;){let Tt=ht,Mt=ht-1;Mt<0&&(Mt=K.length-1);for(let Ot=0,Bt=h+p*2;Ot<Bt;Ot++){let ce=k*Ot,de=k*(Ot+1),xe=_t+Tt+ce,P=_t+Mt+ce,le=_t+Mt+de,zt=_t+Tt+de;At(xe,P,le,zt)}}}function It(K,_t,ht){c.push(K),c.push(_t),c.push(ht)}function $t(K,_t,ht){Lt(K),Lt(_t),Lt(ht);let Tt=s.length/3,Mt=x.generateTopUV(i,s,Tt-3,Tt-2,Tt-1);Wt(Mt[0]),Wt(Mt[1]),Wt(Mt[2])}function At(K,_t,ht,Tt){Lt(K),Lt(_t),Lt(Tt),Lt(_t),Lt(ht),Lt(Tt);let Mt=s.length/3,Ot=x.generateSideWallUV(i,s,Mt-6,Mt-3,Mt-2,Mt-1);Wt(Ot[0]),Wt(Ot[1]),Wt(Ot[3]),Wt(Ot[1]),Wt(Ot[2]),Wt(Ot[3])}function Lt(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function Wt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Op(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Po[s.type]().fromJSON(s)),new n(i,t.options)}},Fp={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new bt(r,a),new bt(o,c),new bt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],_=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new bt(a,1-c),new bt(l,1-d),new bt(u,1-_),new bt(y,1-m)]:[new bt(o,1-c),new bt(h,1-d),new bt(f,1-_),new bt(p,1-m)]}};function Op(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gs=class n extends je{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Me(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,d=new O,u=new bt,f=new O,_=new O,y=new O,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(_)}for(let x=0;x<=e;x++){let v=i+x*h*s,b=Math.sin(v),M=Math.cos(v);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*b,d.y=t[S].y,d.z=t[S].x*M,a.push(d.x,d.y,d.z),u.x=x/e,u.y=S/(t.length-1),o.push(u.x,u.y);let g=c[3*S+0]*b,w=c[3*S+1],C=c[3*S+0]*M;l.push(g,w,C)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let b=v+x*t.length,M=b,S=b+t.length,g=b+t.length+1,w=b+1;r.push(M,S,w),r.push(g,w,S)}this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("uv",new Re(o,2)),this.setAttribute("normal",new Re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var zn=class n extends je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],_=[],y=[],p=[];for(let m=0;m<h;m++){let x=m*u-a;for(let v=0;v<l;v++){let b=v*d-r;_.push(b,-x,0),y.push(0,0,1),p.push(v/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let v=x+l*m,b=x+l*(m+1),M=x+1+l*(m+1),S=x+1+l*m;f.push(v,b,S),f.push(b,M,S)}this.setIndex(f),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ui=class n extends je{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new O,u=new O,f=[],_=[],y=[],p=[];for(let m=0;m<=i;m++){let x=[],v=m/i,b=a+v*o,M=t*Math.cos(b),S=Math.sqrt(t*t-M*M),g=0;m===0&&a===0?g=.5/e:m===i&&c===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let C=w/e,E=s+C*r;d.x=-S*Math.cos(E),d.y=M,d.z=S*Math.sin(E),_.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(C+g,1-v),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let v=h[m][x+1],b=h[m][x],M=h[m+1][x],S=h[m+1][x+1];(m!==0||a>0)&&f.push(v,b,S),(m!==i-1||c<Math.PI)&&f.push(b,M,S)}this.setIndex(f),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(y,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xi=class n extends je{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new O,f=new O,_=new O;for(let y=0;y<=i;y++){let p=a+y/i*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),l.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),_.subVectors(f,u).normalize(),h.push(_.x,_.y,_.z),d.push(m/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,x=(s+1)*(y-1)+p-1,v=(s+1)*(y-1)+p,b=(s+1)*y+p;c.push(m,x,b),c.push(x,v,b)}this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Fi=class n extends je{constructor(t=new ia(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,c=new O,l=new bt,h=new O,d=[],u=[],f=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(f,2));function y(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),x(),m()}function p(v){h=t.getPointAt(v/e,h);let b=a.normals[v],M=a.binormals[v];for(let S=0;S<=s;S++){let g=S/s*Math.PI*2,w=Math.sin(g),C=-Math.cos(g);c.x=C*b.x+w*M.x,c.y=C*b.y+w*M.y,c.z=C*b.z+w*M.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=e;v++)for(let b=1;b<=s;b++){let M=(s+1)*(v-1)+(b-1),S=(s+1)*v+(b-1),g=(s+1)*v+b,w=(s+1)*(v-1)+b;_.push(M,S,w),_.push(S,g,w)}}function x(){for(let v=0;v<=e;v++)for(let b=0;b<=s;b++)l.x=v/e,l.y=b/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Po[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var la=class extends pi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new re(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Eu(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Sn(n){let t={};for(let e=0;e<n.length;e++){let i=bs(n[e]);for(let s in i)t[s]=i[s]}return t}function Eu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var bd={clone:bs,merge:Sn},zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=Bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new he().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ee=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ha=class extends Ee{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ua=class extends pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=qo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ji=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function oo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var $i=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends $i{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=t,o=2*e-i;break;case El:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Tl:a=t,c=2*i-e;break;case El:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(i-e)/(s-e),y=_*_,p=y*_,m=-u*p+2*u*y-u*_,x=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*_+1,v=(-1-f)*p+(1.5+f)*y+.5*_,b=f*p-f*y;for(let M=0;M!==o;++M)r[M]=m*a[h+M]+x*a[l+M]+v*a[c+M]+b*a[d+M];return r}},Fo=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Oo=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bo=class extends $i{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(i-e)/(s-e),y=1-_;for(let p=0;p!==o;++p)r[p]=a[l+p]*y+a[c+p]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let y=a[l+_],p=a[c+_],m=f*u+_*2,x=d[m],v=d[m+1],b=t*u+_*2,M=h[b],S=h[b+1],g=Gp(i,e,x,M,s);r[_]=wd(g,y,v,S,p)}return r}};function wd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Vp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Gp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=wd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Vp(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var kn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xs(e,this.TimeBufferType),this.values=Xs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xs(t.times,Array),values:Xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),oo(t.settings)&&(i.settings={inTangents:Xs(t.settings.inTangents,Array),outTangents:Xs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case uo:e=this.InterpolantFactoryMethodSmooth;break;case wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return se("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;oo(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;oo(this.settings)&&(Cu(this.settings.inTangents,t),Cu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ae("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ae("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Vf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ae("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*i,u=d-i,f=d+i;for(let _=0;_!==i;++_){let y=e[d+_];if(y!==e[u+_]||y!==e[f+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ru(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Cu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=So;var Ki=class extends kn{constructor(t,e,i){super(t,e,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Ur;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends kn{constructor(t,e,i,s){super(t,e,i,s)}};zo.prototype.ValueTypeName="color";var ko=class extends kn{constructor(t,e,i,s){super(t,e,i,s)}};ko.prototype.ValueTypeName="number";var Vo=class extends $i{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Oe.slerpFlat(r,0,a,l-o,a,l,c);return r}},da=class extends kn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends kn{constructor(t,e,i){super(t,e,i)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Ur;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends kn{constructor(t,e,i,s){super(t,e,i,s)}};Go.prototype.ValueTypeName="vector";var Ho=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],_=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ad=new Ho,Wo=class{constructor(t){this.manager=t!==void 0?t:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Sl=new he,Iu=new O,Pu=new O,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Sl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===$s||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},co=new O,lo=new Oe,oi=new O,ma=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(co,lo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,lo,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(co,lo,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,lo,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new O,Lu=new bt,Du=new bt,yn=class extends ma{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(Zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Lu,Du),e.subVectors(Du,Lu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pl=class extends pa{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},ga=class extends fa{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Pl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},yi=class extends ma{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends pa{constructor(){super(new yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var qs=-90,Ys=1,sr=class extends vn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(qs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new yn(qs,Ys,t,e);r.layers=this.layers,this.add(r);let a=new yn(qs,Ys,t,e);a.layers=this.layers,this.add(a);let o=new yn(qs,Ys,t,e);o.layers=this.layers,this.add(o);let c=new yn(qs,Ys,t,e);c.layers=this.layers,this.add(c);let l=new yn(qs,Ys,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$s)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Xo=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uh="\\[\\]\\.:\\/",Hp=new RegExp("["+uh+"]","g"),dh="[^"+uh+"]",Wp="[^"+uh.replace("\\.","")+"]",Xp=/((?:WC+[\/:])*)/.source.replace("WC",dh),qp=/(WCOD+)?/.source.replace("WCOD",Wp),Yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),Zp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),Jp=new RegExp("^"+Xp+qp+Yp+Zp+"$"),$p=["material","materials","bones","map"],ho=["__proto__","constructor","prototype"],Dl=class{constructor(t,e,i){let s=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hp,"")}static parseTrackName(t){let e=Jp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$p.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(ho.includes(i)||ho.includes(e.objectIndex)||ho.includes(s)||ho.includes(r)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Dl;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ay=new Float32Array(1);var Nl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function fh(n,t,e,i){let s=Kp(i);switch(e){case th:return n*t;case Ko:return n*t/s.components*s.byteLength;case Qo:return n*t/s.components*s.byteLength;case ns:return n*t*2/s.components*s.byteLength;case jo:return n*t*2/s.components*s.byteLength;case eh:return n*t*3/s.components*s.byteLength;case In:return n*t*4/s.components*s.byteLength;case or:return n*t*4/s.components*s.byteLength;case va:case Ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(n,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(n,8)*Math.max(t,8)/2;case sc:case rc:case oc:case cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ac:case wa:case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case wc:case Ac:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ec:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Aa:case Cc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kp(n){switch(n){case Cn:case $l:return{byteLength:1,components:1};case es:case Kl:case Vn:return{byteLength:2,components:1};case Jo:case $o:return{byteLength:2,components:4};case ni:case Zo:case Mn:return{byteLength:4,components:1};case Ql:case jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function jp(n){let t=new WeakMap;function e(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,h,d),c.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=n.HALF_FLOAT;else if(h instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,h){let d=l.array,u=l.updateRanges;if(n.bindBuffer(h,c),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let y=u[f],p=u[_];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,u[f]=p)}u.length=f+1;for(let _=0,y=u.length;_<y;_++){let p=u[_];n.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xm=`#ifdef USE_ANISOTROPY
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
#endif`,qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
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
#endif`,Km=`uniform sampler2D dfgLUT;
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
}`,Qm=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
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
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform float backgroundBlurriness;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
}`,og=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,Mg=`#define PHONG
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
}`,Sg=`#define PHONG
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
}`,bg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:tm,alphahash_pars_fragment:em,alphamap_fragment:nm,alphamap_pars_fragment:im,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:am,aomap_pars_fragment:om,batching_pars_vertex:cm,batching_vertex:lm,begin_vertex:hm,beginnormal_vertex:um,bsdfs:dm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:xm,color_fragment:ym,color_pars_fragment:vm,color_pars_vertex:Mm,color_vertex:Sm,common:bm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Am,displacementmap_vertex:Tm,emissivemap_fragment:Em,emissivemap_pars_fragment:Rm,colorspace_fragment:Cm,colorspace_pars_fragment:Im,envmap_fragment:Pm,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Dm,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:Xm,envmap_vertex:Um,fog_vertex:Fm,fog_pars_vertex:Om,fog_fragment:Bm,fog_pars_fragment:zm,gradientmap_pars_fragment:km,lightmap_pars_fragment:Vm,lights_lambert_fragment:Gm,lights_lambert_pars_fragment:Hm,lights_pars_begin:Wm,lights_toon_fragment:qm,lights_toon_pars_fragment:Ym,lights_phong_fragment:Zm,lights_phong_pars_fragment:Jm,lights_physical_fragment:$m,lights_physical_pars_fragment:Km,lights_fragment_begin:Qm,lights_fragment_maps:jm,lights_fragment_end:t0,lightprobes_pars_fragment:e0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:a0,map_pars_fragment:o0,map_particle_fragment:c0,map_particle_pars_fragment:l0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:u0,morphinstance_vertex:d0,morphcolor_vertex:f0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:_0,normal_fragment_maps:x0,normal_pars_fragment:y0,normal_pars_vertex:v0,normal_vertex:M0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:T0,opaque_fragment:E0,packing:R0,premultiplied_alpha_fragment:C0,project_vertex:I0,dithering_fragment:P0,dithering_pars_fragment:L0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:F0,shadowmap_vertex:O0,shadowmask_pars_fragment:B0,skinbase_vertex:z0,skinning_pars_vertex:k0,skinning_vertex:V0,skinnormal_vertex:G0,specularmap_fragment:H0,specularmap_pars_fragment:W0,tonemapping_fragment:X0,tonemapping_pars_fragment:q0,transmission_fragment:Y0,transmission_pars_fragment:Z0,uv_pars_fragment:J0,uv_pars_vertex:$0,uv_vertex:K0,worldpos_vertex:Q0,background_vert:j0,background_frag:tg,backgroundCube_vert:eg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:rg,depth_frag:ag,distance_vert:og,distance_frag:cg,equirect_vert:lg,equirect_frag:hg,linedashed_vert:ug,linedashed_frag:dg,meshbasic_vert:fg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:_g,meshmatcap_frag:xg,meshnormal_vert:yg,meshnormal_frag:vg,meshphong_vert:Mg,meshphong_frag:Sg,meshphysical_vert:bg,meshphysical_frag:wg,meshtoon_vert:Ag,meshtoon_frag:Tg,points_vert:Eg,points_frag:Rg,shadow_vert:Cg,shadow_frag:Ig,sprite_vert:Pg,sprite_frag:Lg},Ca=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:ys});r.uniforms.tEquirect.value=e;let a=new wt(s,r),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=hn),new sr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Dc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new sr(1,10,null),this._boxMesh=new wt(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Oi||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nc(n,t,e){return new Ca(n,{minFilter:Bi,generateMipmaps:t,type:Vn,colorSpace:Fr,depthBuffer:e})}function hr(n,t,e){return new Tn({name:n,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:tn,blending:ys,depthTest:!1,depthWrite:!1})}function Td(n){return hr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(n){return hr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dg=256,Rd=256,Ng=512,gh=class{constructor(t){this._cubeMapGenerator=new Dc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ic(6/r),16),Dg),o=Math.min(2*a,Rd),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Nc(a,!1,!1),i.texture.minFilter=hn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ug());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Oi||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ic(s),Rd),Ng);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ug(){return hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},bi={basic:{uniforms:Sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Sn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Sn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new re(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Sn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Sn([kt.points,kt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Sn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Sn([kt.common,kt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Sn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Sn([kt.sprite,kt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:Sn([kt.common,kt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:Sn([kt.lights,kt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};bi.physical={uniforms:Sn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var Pc={r:0,b:0,g:0},Fg=new he,Zd=new ue;Zd.set(-1,0,0,0,1,0,0,0,1);function Og(n,t,e,i,s,r){let a=new re(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,_=null;function y(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let g=S.mapping;(g===Oi||g===ts||g===xa||g===ya)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(M):S=t.get(S)}return S}function p(M){let S=M.background,g=f.get(M);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(M,g));let w=M.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==w){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;_===null&&(_=new gh(n)),g.renderTarget=_.fromTexture(S,w,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function m(M){let S=!1,g=y(M);g===null?v(a,o):g&&g.isColor&&(v(g,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(M,S){let g=y(S);g&&g.isCubeTexture?(l===void 0&&(l=new wt(new On(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:bs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Zd),l.material.toneMapped=Te.getTransfer(g.colorSpace)!==Ne,(h!==g||d!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new wt(new zn(2,2),new Tn({name:"BackgroundMaterial",uniforms:bs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Te.getTransfer(g.colorSpace)!==Ne,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function v(M,S){M.getRGB(Pc,hh(n)),e.buffers.color.setClear(Pc.r,Pc.g,Pc.b,S,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,v(a,o)},render:m,addToRenderList:x,dispose:b}}function Bg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(L,B,F,z,V){let $=!1,k=d(L,z,F,B);r!==k&&(r=k,l(r.object)),$=f(L,z,F,V),$&&_(L,z,F,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(L,B,F,z),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function d(L,B,F,z){let V=z.wireframe===!0,$=i[B.id];$===void 0&&($={},i[B.id]=$);let k=L.isInstancedMesh===!0?L.id:0,Q=$[k];Q===void 0&&(Q={},$[k]=Q);let H=Q[F.id];H===void 0&&(H={},Q[F.id]=H);let J=H[V];return J===void 0&&(J=u(c()),H[V]=J),J}function u(L){let B=[],F=[],z=[];for(let V=0;V<e;V++)B[V]=0,F[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:F,attributeDivisors:z,object:L,attributes:{},index:null}}function f(L,B,F,z){let V=r.attributes,$=B.attributes,k=0,Q=F.getAttributes();for(let H in Q)if(Q[H].location>=0){let ct=V[H],ft=$[H];if(ft===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(ft=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(ft=L.instanceColor)),ct===void 0||ct.attribute!==ft||ft&&ct.data!==ft.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function _(L,B,F,z){let V={},$=B.attributes,k=0,Q=F.getAttributes();for(let H in Q)if(Q[H].location>=0){let ct=$[H];ct===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor));let ft={};ft.attribute=ct,ct&&ct.data&&(ft.data=ct.data),V[H]=ft,k++}r.attributes=V,r.attributesNum=k,r.index=z}function y(){let L=r.newAttributes;for(let B=0,F=L.length;B<F;B++)L[B]=0}function p(L){m(L,0)}function m(L,B){let F=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;F[L]=1,z[L]===0&&(n.enableVertexAttribArray(L),z[L]=1),V[L]!==B&&(n.vertexAttribDivisor(L,B),V[L]=B)}function x(){let L=r.newAttributes,B=r.enabledAttributes;for(let F=0,z=B.length;F<z;F++)B[F]!==L[F]&&(n.disableVertexAttribArray(F),B[F]=0)}function v(L,B,F,z,V,$,k){k===!0?n.vertexAttribIPointer(L,B,F,V,$):n.vertexAttribPointer(L,B,F,z,V,$)}function b(L,B,F,z){y();let V=z.attributes,$=F.getAttributes(),k=B.defaultAttributeValues;for(let Q in $){let H=$[Q];if(H.location>=0){let J=V[Q];if(J===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let ct=J.normalized,ft=J.itemSize,Vt=t.get(J);if(Vt===void 0)continue;let D=Vt.buffer,U=Vt.type,j=Vt.bytesPerElement,rt=U===n.INT||U===n.UNSIGNED_INT||J.gpuType===Zo;if(J.isInterleavedBufferAttribute){let it=J.data,It=it.isInterleavedBuffer===!0?it.stride:it.itemSize,$t=J.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let At=0;At<H.locationSize;At++)m(H.location+At,it.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let At=0;At<H.locationSize;At++)p(H.location+At);n.bindBuffer(n.ARRAY_BUFFER,D);for(let At=0;At<H.locationSize;At++)v(H.location+At,ft/H.locationSize,U,ct,It*j,($t+ft/H.locationSize*At)*j,rt)}else{if(J.isInstancedBufferAttribute){for(let it=0;it<H.locationSize;it++)m(H.location+it,J.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let it=0;it<H.locationSize;it++)p(H.location+it);n.bindBuffer(n.ARRAY_BUFFER,D);for(let it=0;it<H.locationSize;it++)v(H.location+it,ft/H.locationSize,U,ct,ft*j,ft/H.locationSize*it*j,rt)}}else if(k!==void 0){let ct=k[Q];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(H.location,ct);break;case 3:n.vertexAttrib3fv(H.location,ct);break;case 4:n.vertexAttrib4fv(H.location,ct);break;default:n.vertexAttrib1fv(H.location,ct)}}}}x()}function M(){C();for(let L in i){let B=i[L];for(let F in B){let z=B[F];for(let V in z){let $=z[V];for(let k in $)h($[k].object),delete $[k];delete z[V]}}delete i[L]}}function S(L){if(i[L.id]===void 0)return;let B=i[L.id];for(let F in B){let z=B[F];for(let V in z){let $=z[V];for(let k in $)h($[k].object),delete $[k];delete z[V]}}delete i[L.id]}function g(L){for(let B in i){let F=i[B];for(let z in F){let V=F[z];if(V[L.id]===void 0)continue;let $=V[L.id];for(let k in $)h($[k].object),delete $[k];delete V[L.id]}}}function w(L){for(let B in i){let F=i[B],z=L.isInstancedMesh===!0?L.id:0,V=F[z];if(V!==void 0){for(let $ in V){let k=V[$];for(let Q in k)h(k[Q].object),delete k[Q];delete V[$]}delete F[z],Object.keys(F).length===0&&delete i[B]}}}function C(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function zg(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==In&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let w=g===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Cn&&g!==Mn&&!w&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(se("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:b,maxSamples:M,samples:S}}function Vg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ti,o=new ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||_===null||_.length===0||r&&!p)r?h(null):l();else{let x=r?0:i,v=x*4,b=m.clippingState||null;c.value=b,b=h(_,u,v,f);for(let M=0;M!==v;++M)b[M]=e[M];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,_){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=c.value,_!==!0||p===null){let m=f+y*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,b=f;v!==y;++v,b+=4)a.copy(d[v]).applyMatrix4(x,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var Cd=256,Gg=3,Hg=20,Jd=256,$d=16,Wg=3,Xg=new O,qg=new re,lr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Xg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,_=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(qg));let p=new sr(i,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cd,Ic(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===ts?this._setSize(t.image.length===0?Cd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Nc(t,!1,!1),i=Math.log2(t)-Gg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yg(),this._integrationMaterial=Zg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$d);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Wg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Yg(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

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
	`)}function Zg(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$d}},`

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
	`)}function Jg(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hg}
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
	`)}function $g(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===xa||f===ya)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new Ca(_.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===xa||f===ya,y=f===Oi||f===ts;if(_||y){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new lr(n)),p=_?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return _&&x&&x.height>0||y&&x&&c(x)?(i===null&&(i=new lr(n)),p=_?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===xa?u.mapping=Oi:f===ya&&(u.mapping=ts),u}function c(u){let f=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&f++;return f===_}function l(u){let f=u.target;f.removeEventListener("dispose",l);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Kg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xn("WebGLRenderer: "+i+" extension not supported."),s}}}function Qg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let p in y)t.update(y[p],n.ARRAY_BUFFER)}function d(_){let y=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let x=y!==null?y.count:p.count-1,v=p.count>=65535?Hr:Gr,b=new v(Math.ceil(x/3)*6,1),M=b.array;if(y!==null){let g=y.array;m=y.version;for(let w=0,C=0;w<x;w+=3){let E=g[w+0],L=g[w+1],B=g[w+2];M[C++]=E,M[C++]=L,M[C++]=L,M[C++]=B,M[C++]=B,M[C++]=E}}else{m=p.version;for(let g=0,w=0;g<x;g+=3){let C=g+0,E=g+1,L=g+2;M[w++]=C,M[w++]=E,M[w++]=E,M[w++]=L,M[w++]=L,M[w++]=C}}b.version=m;let S=r.get(_);S&&t.remove(S),r.set(_,b)}function u(_){let y=r.get(_);if(y){let p=_.index;p!==null&&y.version<p.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let y=s[_].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function jg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function t_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function e_(n,t,e){let i=new WeakMap,s=new Ce;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;f===!0&&(v=1),_===!0&&(v=2),y===!0&&(v=3);let b=o.attributes.position.count*v,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*M*4*d),g=new zr(S,b,M,d);g.type=Mn,g.needsUpdate=!0;let w=v*4;for(let E=0;E<d;E++){let L=p[E],B=m[E],F=x[E],z=b*M*4*E;for(let V=0;V<L.count;V++){let $=V*w;f===!0&&(s.fromBufferAttribute(L,V),S[z+$+0]=s.x,S[z+$+1]=s.y,S[z+$+2]=s.z,S[z+$+3]=0),_===!0&&(s.fromBufferAttribute(B,V),S[z+$+4]=s.x,S[z+$+5]=s.y,S[z+$+6]=s.z,S[z+$+7]=0),y===!0&&(s.fromBufferAttribute(F,V),S[z+$+8]=s.x,S[z+$+9]=s.y,S[z+$+10]=s.z,S[z+$+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new bt(b,M)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let _=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function n_(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=t.get(l,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var i_={[Gl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[_a]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function s_(n,t,e,i,s,r){let a=new fn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new je;h.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Re([0,2,0,0,2,0],2));let d=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new wt(h,d),f=new yi(-1,1,1,-1,0,1),_=null,y=null,p=!1,m,x=null,v=[],b=!1,M=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),c!==null&&c.setSize(S,g);for(let w=0;w<v.length;w++){let C=v[w];C.setSize&&C.setSize(S,g)}},this.setEffects=function(S){v=S,b=v.length>0&&v[0].isRenderPass===!0;let g=a.width,w=a.height;v.length>0&&o===null&&(o=new fn(g,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new fn(g,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&v.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new Ni(g,w),r===!0&&(l.format=Mi,l.type=Ms)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<v.length;E++){let L=v[E];L.setSize&&L.setSize(g,w),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(S,g){if(p||S.toneMapping===vi&&v.length===0)return!1;if(x=g,g!==null){let w=g.width,C=g.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return b===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=vi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=m,p=!0;let g=performance.now(),w=(g-M)/1e3;M=g;let C=a,E=o;for(let L=0;L<v.length;L++){let B=v[L];B.enabled!==!1&&(B.render(S,E,C,w),B.needsSwap!==!1&&(C=E,E=E===o?c:o))}if(_!==S.outputColorSpace||y!==S.toneMapping){_=S.outputColorSpace,y=S.toneMapping,d.defines={},Te.getTransfer(_)===Ne&&(d.defines.SRGB_TRANSFER="");let L=i_[y];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(x),S.render(u,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Kd=new dn,Qd=new Ni(1,1),jd=new $r(1),tf=new zr,ef=new To,nf=new Jr,Id=[],Pd=[],Ld=new Float32Array(16),Dd=new Float32Array(9),Nd=new Float32Array(4);function ur(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Id[s];if(r===void 0&&(r=new Float32Array(s),Id[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fc(n,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function r_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function l_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Nd.set(i),n.uniformMatrix2fv(this.addr,!1,Nd),sn(e,i)}}function h_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Dd.set(i),n.uniformMatrix3fv(this.addr,!1,Dd),sn(e,i)}}function u_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Ld.set(i),n.uniformMatrix4fv(this.addr,!1,Ld),sn(e,i)}}function d_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function g_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function Oc(n){return n.version===0&&(n.compareFunction=rh,n.needsUpdate=!0),n}function v_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Oc(Qd):r=Kd,e.setTexture2D(t||r,s)}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ef,s)}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Oc(jd):r=nf,e.setTextureCube(t||r,s)}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||tf,s)}function w_(n){switch(n){case 5126:return r_;case 35664:return a_;case 35665:return o_;case 35666:return c_;case 35674:return l_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return f_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return __;case 36295:return x_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return b_}}function A_(n,t){n.uniform1fv(this.addr,t)}function T_(n,t){let e=ur(t,this.size,2);n.uniform2fv(this.addr,e)}function E_(n,t){let e=ur(t,this.size,3);n.uniform3fv(this.addr,e)}function R_(n,t){let e=ur(t,this.size,4);n.uniform4fv(this.addr,e)}function C_(n,t){let e=ur(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function I_(n,t){let e=ur(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function P_(n,t){let e=ur(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function L_(n,t){n.uniform1iv(this.addr,t)}function D_(n,t){n.uniform2iv(this.addr,t)}function N_(n,t){n.uniform3iv(this.addr,t)}function U_(n,t){n.uniform4iv(this.addr,t)}function F_(n,t){n.uniform1uiv(this.addr,t)}function O_(n,t){n.uniform2uiv(this.addr,t)}function B_(n,t){n.uniform3uiv(this.addr,t)}function z_(n,t){n.uniform4uiv(this.addr,t)}function k_(n,t,e){let i=this.cache,s=t.length,r=Fc(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Oc(Qd):a=Kd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function V_(n,t,e){let i=this.cache,s=t.length,r=Fc(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ef,r[a])}function G_(n,t,e){let i=this.cache,s=t.length,r=Fc(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Oc(jd):a=nf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function H_(n,t,e){let i=this.cache,s=t.length,r=Fc(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tf,r[a])}function W_(n){switch(n){case 5126:return A_;case 35664:return T_;case 35665:return E_;case 35666:return R_;case 35674:return C_;case 35675:return I_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return H_}}var _h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=w_(e.type)}},xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W_(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Ud(n,t){n.seq.push(t),n.map[t.id]=t}function X_(n,t,e){let i=n.name,s=i.length;for(ph.lastIndex=0;;){let r=ph.exec(i),a=ph.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ud(e,l===void 0?new _h(o,n,t):new xh(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new yh(o),Ud(e,d)),e=d}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);X_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Fd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var q_=37297,Y_=0;function Z_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Od=new ue;function J_(n){Te._getMatrix(Od,Te.workingColorSpace,n);let t=`mat3( ${Od.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(n)){case Or:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Z_(n.getShaderSource(t),o)}else return r}function $_(n,t){let e=J_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K_={[Gl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[_a]:"Neutral",[ql]:"Custom"};function Q_(n,t){let e=K_[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lc=new O;function j_(){Te.getLuminanceCoefficients(Lc);let n=Lc.x.toFixed(4),t=Lc.y.toFixed(4),e=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function ex(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function nx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ra(n){return n!==""}function zd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(n){return n.replace(ix,sx)}function sx(n,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(n){return n.replace(rx,ax)}function ax(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var ox={[xs]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function cx(n){return ox[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lx={[ts]:"ENVMAP_MODE_REFRACTION"};function hx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ux={[qo]:"ENVMAP_BLENDING_MULTIPLY",[ed]:"ENVMAP_BLENDING_MIX",[nd]:"ENVMAP_BLENDING_ADD"};function dx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ux[n.combine]||"ENVMAP_BLENDING_NONE"}function fx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=cx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hx(e),d=dx(e),u=tx(e),f=ex(r),_=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ra).join(`
`),p.length>0&&(p+=`
`)):(y=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),p=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Se.tonemapping_pars_fragment:"",e.toneMapping!==vi?Q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,$_("linearToOutputTexel",e.outputColorSpace),j_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),a=vh(a),a=zd(a,e),a=kd(a,e),o=vh(o),o=zd(o,e),o=kd(o,e),a=Vd(a),o=Vd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+y+a,v=m+p+o,b=Fd(s,s.VERTEX_SHADER,x),M=Fd(s,s.FRAGMENT_SHADER,v);s.attachShader(_,b),s.attachShader(_,M),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(E){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(M)||"",z=L.trim(),V=B.trim(),$=F.trim(),k=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,b,M);else{let H=Bd(s,b,"vertex"),J=Bd(s,M,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+H+`
`+J)}else z!==""?se("WebGLProgram: Program Info Log:",z):(V===""||$==="")&&(Q=!1);Q&&(E.diagnostics={runnable:k,programLog:z,vertexShader:{log:V,prefix:y},fragmentShader:{log:$,prefix:p}})}s.deleteShader(b),s.deleteShader(M),g=new cr(s,_),w=nx(s,_)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,q_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=M,this}var px=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sh(t),e.set(t,i)),i}},Sh=class{constructor(t){this.id=px++,this.code=t,this.usedTimes=0}};function mx(n){return n===ns||n===wa||n===Aa}function gx(n,t,e,i,s,r){let a=new kr,o=new Mh,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,w,C,E,L,B){let F=E.fog,z=L.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||V,$),Q=u[g.type],H=i.precision;g.precision!==null&&(H=i.getMaxPrecision(g.precision),H!==g.precision&&se("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let J=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ct=J!==void 0?J.length:0,ft=0;z.morphAttributes.position!==void 0&&(ft=1),z.morphAttributes.normal!==void 0&&(ft=2),z.morphAttributes.color!==void 0&&(ft=3);let Vt,D,U,j;if(Q){let Ft=bi[Q];Vt=Ft.vertexShader,D=Ft.fragmentShader}else{Vt=g.vertexShader,D=g.fragmentShader;let Ft=o.getVertexShaderStage(g),ge=o.getFragmentShaderStage(g);o.update(g,Ft,ge),U=Ft.id,j=ge.id}let rt=n.getRenderTarget(),it=n.state.buffers.depth.getReversed(),It=L.isInstancedMesh===!0,$t=L.isBatchedMesh===!0,At=!!g.map,Lt=!!g.matcap,Wt=!!k,K=Wt&&k.isPMREMTexture===!0,_t=!!g.aoMap,ht=!!g.lightMap,Tt=!!g.bumpMap&&g.wireframe===!1,Mt=!!g.normalMap,Ot=!!g.displacementMap,Bt=!!g.emissiveMap,ce=!!g.metalnessMap,de=!!g.roughnessMap,xe=g.anisotropy>0,P=g.clearcoat>0,le=g.diffuseRoughness>0,zt=g.dispersion>0,me=g.retroreflectivity>0,yt=g.iridescence>0,ie=g.sheen>0,Gt=g.transmission>0,Kt=xe&&!!g.anisotropyMap,R=P&&!!g.clearcoatMap,A=P&&!!g.clearcoatNormalMap,Y=P&&!!g.clearcoatRoughnessMap,ut=le&&!!g.diffuseRoughnessMap,ot=yt&&!!g.iridescenceMap,St=yt&&!!g.iridescenceThicknessMap,Et=ie&&!!g.sheenColorMap,et=ie&&!!g.sheenRoughnessMap,at=!!g.specularMap,Ct=!!g.specularColorMap,Ut=!!g.specularIntensityMap,I=Gt&&!!g.transmissionMap,tt=Gt&&!!g.thicknessMap,pt=!!g.gradientMap,dt=!!g.alphaMap,Rt=g.alphaTest>0,Pt=!!g.alphaHash,Qt=!!g.extensions,gt=vi;g.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(gt=n.toneMapping);let fe=K?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,qt={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:Vt,fragmentShader:D,defines:g.defines,customVertexShaderID:U,customFragmentShaderID:j,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:$t,batchingColor:$t&&L._colorsTexture!==null,instancing:It,instancingColor:It&&L.instanceColor!==null,instancingMorph:It&&L.morphTexture!==null,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:At,matcap:Lt,envMap:Wt,envMapMode:Wt&&k.mapping,envMapPMREM:K,envMapMaxLod:K?fe.length-1:null,envMapSize:K?fe[0].width:null,aoMap:_t,lightMap:ht,bumpMap:Tt,normalMap:Mt,displacementMap:Ot,emissiveMap:Bt,normalMapObjectSpace:Mt&&g.normalMapType===ad,normalMapTangentSpace:Mt&&g.normalMapType===Ta,packedNormalMap:Mt&&g.normalMapType===Ta&&mx(g.normalMap.format),metalnessMap:ce,roughnessMap:de,anisotropy:xe,anisotropyMap:Kt,clearcoat:P,clearcoatMap:R,clearcoatNormalMap:A,clearcoatRoughnessMap:Y,diffuseRoughness:le,diffuseRoughnessMap:ut,dispersion:zt,retroreflection:me,iridescence:yt,iridescenceMap:ot,iridescenceThicknessMap:St,sheen:ie,sheenColorMap:Et,sheenRoughnessMap:et,specularMap:at,specularColorMap:Ct,specularIntensityMap:Ut,transmission:Gt,transmissionMap:I,thicknessMap:tt,gradientMap:pt,opaque:g.transparent===!1&&g.blending===ar&&g.alphaToCoverage===!1,alphaMap:dt,alphaTest:Rt,alphaHash:Pt,combine:g.combine,mapUv:At&&f(g.map.channel),aoMapUv:_t&&f(g.aoMap.channel),lightMapUv:ht&&f(g.lightMap.channel),bumpMapUv:Tt&&f(g.bumpMap.channel),normalMapUv:Mt&&f(g.normalMap.channel),displacementMapUv:Ot&&f(g.displacementMap.channel),emissiveMapUv:Bt&&f(g.emissiveMap.channel),metalnessMapUv:ce&&f(g.metalnessMap.channel),roughnessMapUv:de&&f(g.roughnessMap.channel),anisotropyMapUv:Kt&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(g.sheenRoughnessMap.channel),specularMapUv:at&&f(g.specularMap.channel),specularColorMapUv:Ct&&f(g.specularColorMap.channel),specularIntensityMapUv:Ut&&f(g.specularIntensityMap.channel),transmissionMapUv:I&&f(g.transmissionMap.channel),thicknessMapUv:tt&&f(g.thicknessMap.channel),alphaMapUv:dt&&f(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Mt||xe),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(At||dt),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&Mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:it,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ft,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:At&&g.map.isVideoTexture===!0&&Te.getTransfer(g.map.colorSpace)===Ne,decodeVideoTextureEmissive:Bt&&g.emissiveMap.isVideoTexture===!0&&Te.getTransfer(g.emissiveMap.colorSpace)===Ne,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Rn,flipSided:g.side===tn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&g.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function y(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)w.push(C),w.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(p(w,g),m(w,g)),w.push(g.customProgramCacheKey),w.join()}function p(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function m(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){let w=u[g.type],C;if(w){let E=bi[w];C=bd.clone(E.uniforms)}else C=g.uniforms;return C}function v(g,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new fx(n,w,g,s),l.push(C),h.set(w,C)),C}function b(g){if(--g.usedTimes===0){let w=l.indexOf(g);l[w]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function M(g){o.remove(g)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:x,acquireProgram:v,releaseProgram:b,releaseShaderCache:M,programs:l,dispose:S}}function _x(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function xx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Hd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,y,p,m){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},n[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=_,x.materialVariant=a(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=p,x.group=m),t++,x}function c(u,f,_,y,p,m,x){x.reversedDepth===!0&&(p=-p);let v=o(u,f,_,y,p,m);_.transmission>0?i.push(v):_.transparent===!0?s.push(v):e.push(v)}function l(u,f,_,y,p,m){let x=o(u,f,_,y,p,m);_.transmission>0?i.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||xx),i.length>1&&i.sort(f||Hd),s.length>1&&s.sort(f||Hd)}function d(){for(let u=t,f=n.length;u<f;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function yx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Wd,n.set(i,[a])):s>=r.length?(a=new Wd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function vx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new re};break;case"SpotLight":e={position:new O,direction:new O,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Sx=0;function bx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function wx(n){let t=new vx,e=Mx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new he,a=new he;function o(l){let h=0,d=0,u=0,f=0,_=0,y=0,p=0,m=0,x=0,v=0,b=0,M=0,S=0,g=0,w=0,C=0;l.sort(bx);for(let L=0,B=l.length;L<B;L++){let F=l[L],z=F.color,V=F.intensity,$=F.distance,k=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ns?k=F.shadow.map.texture:k=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=z.r*V,d+=z.g*V,u+=z.b*V;else if(F.isSunLight){let Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,J=e.get(F);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[_]=J,i.sunShadowMap[_]=k;let ct=H.getViewportCount();for(let ft=0;ft<ct;ft++)i.sunShadowMatrix[y+ft]=H.getMatrix(ft),i.sunShadowCascade[y+ft]=H._cascadeData[ft];y+=ct,_++}i.sun[f]=Q,f++}else if(F.isDirectionalLight){let Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let H=F.shadow,J=e.get(F);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=F.shadow.matrix,M++}i.directional[p]=Q,p++}else if(F.isSpotLight){let Q=t.get(F);Q.position.setFromMatrixPosition(F.matrixWorld),Q.color.copy(z).multiplyScalar(V),Q.distance=$,Q.coneCos=Math.cos(F.angle),Q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Q.decay=F.decay,i.spot[x]=Q;let H=F.shadow;if(F.map&&(i.spotLightMap[w]=F.map,w++,H.updateMatrices(F),F.castShadow&&C++),i.spotLightMatrix[x]=H.matrix,F.castShadow){let J=e.get(F);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,i.spotShadow[x]=J,i.spotShadowMap[x]=k,g++}x++}else if(F.isRectAreaLight){let Q=t.get(F);Q.color.copy(z).multiplyScalar(V),Q.halfWidth.set(F.width*.5,0,0),Q.halfHeight.set(0,F.height*.5,0),i.rectArea[v]=Q,v++}else if(F.isPointLight){let Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),Q.distance=F.distance,Q.decay=F.decay,F.castShadow){let H=F.shadow,J=e.get(F);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,J.shadowCameraNear=H.camera.near,J.shadowCameraFar=H.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=F.shadow.matrix,S++}i.point[m]=Q,m++}else if(F.isHemisphereLight){let Q=t.get(F);Q.skyColor.copy(F.color).multiplyScalar(V),Q.groundColor.copy(F.groundColor).multiplyScalar(V),i.hemi[b]=Q,b++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let E=i.hash;(E.sunLength!==f||E.directionalLength!==p||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==v||E.hemiLength!==b||E.numSunShadows!==_||E.numDirectionalShadows!==M||E.numPointShadows!==S||E.numSpotShadows!==g||E.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=p,i.spot.length=x,i.rectArea.length=v,i.point.length=m,i.hemi.length=b,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,E.sunLength=f,E.directionalLength=p,E.pointLength=m,E.spotLength=x,E.rectAreaLength=v,E.hemiLength=b,E.numSunShadows=_,E.numDirectionalShadows=M,E.numPointShadows=S,E.numSpotShadows=g,E.numSpotMaps=w,i.version=Sx++)}function c(l,h){let d=0,u=0,f=0,_=0,y=0,p=0,m=h.matrixWorldInverse;for(let x=0,v=l.length;x<v;x++){let b=l[x];if(b.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(b.isSpotLight){let M=i.spot[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),_++}else if(b.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:i}}function Xd(n){let t=new wx(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function c(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ax(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xd(n),t.set(s,[o])):r>=a.length?(o=new Xd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ex=`uniform sampler2D shadow_pass;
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
}`,Rx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Cx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],qd=new he,Ea=new O,mh=new O;function Ix(n,t,e){let i=new Zi,s=new bt,r=new bt,a=new Ce,o=new Ji,c=new No,l={},h=e.maxTextureSize,d={[ji]:tn,[tn]:ji,[Rn]:Rn},u=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Tx,fragmentShader:Ex}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new je;_.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new wt(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xs;let m=this.type;this.render=function(S,g,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Fu&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xs);let C=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ys),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let F=m!==this.type;F&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(V=>V.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,V=S.length;z<V;z++){let $=S[z],k=$.shadow;if(k===void 0){se("WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Q=k.getFrameExtents();s.multiply(Q),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===rr){if($.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new fn(s.x,s.y,{format:ns,type:Vn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),k.map.texture.name=$.name+".shadowMap",k.map.depthTexture=new Ni(s.x,s.y,Mn),k.map.depthTexture.name=$.name+".shadowMapDepth",k.map.depthTexture.format=li,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Fe,k.map.depthTexture.magFilter=Fe}else $.isPointLight?(k.map=new Ca(s.x),k.map.depthTexture=new $r(s.x,ni)):(k.map=new fn(s.x,s.y),k.map.depthTexture=new Ni(s.x,s.y,ni)),k.map.depthTexture.name=$.name+".shadowMap",k.map.depthTexture.format=li,this.type===xs?(k.map.depthTexture.compareFunction=H?sh:ih,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Fe,k.map.depthTexture.magFilter=Fe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();$.isPointLight!==!0&&k.updateMatrices($,w);let ct=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let ft=0;ft<J;ft++){let Vt=k.getCamera(ft);if($.isPointLight){let D=k.camera,U=k.matrix,j=$.distance||D.far;j!==D.far&&(D.far=j,D.updateProjectionMatrix()),Ea.setFromMatrixPosition($.matrixWorld),D.position.copy(Ea),mh.copy(D.position),mh.add(Rx[ft]),D.up.copy(Cx[ft]),D.lookAt(mh),D.updateMatrixWorld(),U.makeTranslation(-Ea.x,-Ea.y,-Ea.z),qd.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),k._frustum.setFromProjectionMatrix(qd,D.coordinateSystem,D.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ft),n.clear();else{ft===0&&(n.setRenderTarget(k.map),n.clear());let D=k.getViewport(ft);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),B.viewport(a)}i=k.getFrustum(ft),b(g,w,Vt,$,ct,this.type)}k.isPointLightShadow!==!0&&this.type===rr&&x(k,w),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(C,E,L)};function x(S,g){let w=t.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new fn(s.x,s.y,{format:ns,type:Vn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(g,null,w,u,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(g,null,w,f,y,null)}function v(S,g,w,C){let E=null,L=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)E=L;else if(E=w.isPointLight===!0?c:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=E.uuid,F=g.uuid,z=l[B];z===void 0&&(z={},l[B]=z);let V=z[F];V===void 0&&(V=E.clone(),z[F]=V,g.addEventListener("dispose",M)),E=V}if(E.visible=g.visible,E.wireframe=g.wireframe,C===rr?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:d[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=n.properties.get(E);B.light=w}return E}function b(S,g,w,C,E,L){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===rr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let z=t.update(S),V=S.material;if(Array.isArray(V)){let $=z.groups;for(let k=0,Q=$.length;k<Q;k++){let H=$[k],J=V[H.materialIndex];if(J&&J.visible){let ct=v(S,J,C,L);S.onBeforeShadow(n,S,g,w,z,ct,H),n.renderBufferDirect(w,null,z,ct,S,H),S.onAfterShadow(n,S,g,w,z,ct,H)}}}else if(V.visible){let $=v(S,V,C,L);S.onBeforeShadow(n,S,g,w,z,$,null),n.renderBufferDirect(w,null,z,$,S,null),S.onAfterShadow(n,S,g,w,z,$,null)}}let F=S.children;for(let z=0,V=F.length;z<V;z++)b(F[z],g,w,C,E,L)}function M(S){S.target.removeEventListener("dispose",M);for(let w in l){let C=l[w],E=S.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function Px(n,t){function e(){let I=!1,tt=new Ce,pt=null,dt=new Ce(0,0,0,0);return{setMask:function(Rt){pt!==Rt&&!I&&(n.colorMask(Rt,Rt,Rt,Rt),pt=Rt)},setLocked:function(Rt){I=Rt},setClear:function(Rt,Pt,Qt,gt,fe){fe===!0&&(Rt*=gt,Pt*=gt,Qt*=gt),tt.set(Rt,Pt,Qt,gt),dt.equals(tt)===!1&&(n.clearColor(Rt,Pt,Qt,gt),dt.copy(tt))},reset:function(){I=!1,pt=null,dt.set(-1,0,0,0)}}}function i(){let I=!1,tt=!1,pt=null,dt=null,Rt=null;return{setReversed:function(Pt){if(tt!==Pt){let Qt=t.get("EXT_clip_control");Pt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),tt=Pt;let gt=Rt;Rt=null,this.setClear(gt)}},getReversed:function(){return tt},setTest:function(Pt){Pt?it(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(Pt){pt!==Pt&&!I&&(n.depthMask(Pt),pt=Pt)},setFunc:function(Pt){if(tt&&(Pt=_d[Pt]),dt!==Pt){switch(Pt){case po:n.depthFunc(n.NEVER);break;case mo:n.depthFunc(n.ALWAYS);break;case go:n.depthFunc(n.LESS);break;case Js:n.depthFunc(n.LEQUAL);break;case _o:n.depthFunc(n.EQUAL);break;case xo:n.depthFunc(n.GEQUAL);break;case yo:n.depthFunc(n.GREATER);break;case vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=Pt}},setLocked:function(Pt){I=Pt},setClear:function(Pt){Rt!==Pt&&(Rt=Pt,tt&&(Pt=1-Pt),n.clearDepth(Pt))},reset:function(){I=!1,pt=null,dt=null,Rt=null,tt=!1}}}function s(){let I=!1,tt=null,pt=null,dt=null,Rt=null,Pt=null,Qt=null,gt=null,fe=null;return{setTest:function(qt){I||(qt?it(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(qt){tt!==qt&&!I&&(n.stencilMask(qt),tt=qt)},setFunc:function(qt,Ft,ge){(pt!==qt||dt!==Ft||Rt!==ge)&&(n.stencilFunc(qt,Ft,ge),pt=qt,dt=Ft,Rt=ge)},setOp:function(qt,Ft,ge){(Pt!==qt||Qt!==Ft||gt!==ge)&&(n.stencilOp(qt,Ft,ge),Pt=qt,Qt=Ft,gt=ge)},setLocked:function(qt){I=qt},setClear:function(qt){fe!==qt&&(n.clearStencil(qt),fe=qt)},reset:function(){I=!1,tt=null,pt=null,dt=null,Rt=null,Pt=null,Qt=null,gt=null,fe=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],y=null,p=!1,m=null,x=null,v=null,b=null,M=null,S=null,g=null,w=new re(0,0,0),C=0,E=!1,L=null,B=null,F=null,z=null,V=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=Q>=2);let J=null,ct={},ft=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),D=new Ce().fromArray(ft),U=new Ce().fromArray(Vt);function j(I,tt,pt,dt){let Rt=new Uint8Array(4),Pt=n.createTexture();n.bindTexture(I,Pt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<pt;Qt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(tt+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return Pt}let rt={};rt[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),rt[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),rt[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(n.DEPTH_TEST),a.setFunc(Js),Mt(!1),Ot(Ul),it(n.CULL_FACE),ht(ys);function it(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function It(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function $t(I,tt){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===tt&&u[n.READ_FRAMEBUFFER]===tt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,tt),u[n.DRAW_FRAMEBUFFER]=tt,u[n.READ_FRAMEBUFFER]=tt,!0):u[I]===tt?!1:(n.bindFramebuffer(I,tt),u[I]=tt,!0)}function At(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function Lt(I,tt){let pt=_,dt=!1;if(I){pt=f.get(tt),pt===void 0&&(pt=[],f.set(tt,pt));let Rt=I.textures;if(pt.length!==Rt.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let Pt=0,Qt=Rt.length;Pt<Qt;Pt++)pt[Pt]=n.COLOR_ATTACHMENT0+Pt;pt.length=Rt.length,dt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,dt=!0);dt&&n.drawBuffers(pt)}function Wt(I){return y!==I?(n.useProgram(I),y=I,!0):!1}let K={[vs]:n.FUNC_ADD,[Bu]:n.FUNC_SUBTRACT,[zu]:n.FUNC_REVERSE_SUBTRACT};K[ku]=n.MIN,K[Vu]=n.MAX;let _t={[Gu]:n.ZERO,[Hu]:n.ONE,[Wu]:n.SRC_COLOR,[kl]:n.SRC_ALPHA,[$u]:n.SRC_ALPHA_SATURATE,[Zu]:n.DST_COLOR,[qu]:n.DST_ALPHA,[Xu]:n.ONE_MINUS_SRC_COLOR,[Vl]:n.ONE_MINUS_SRC_ALPHA,[Ju]:n.ONE_MINUS_DST_COLOR,[Yu]:n.ONE_MINUS_DST_ALPHA,[Ku]:n.CONSTANT_COLOR,[Qu]:n.ONE_MINUS_CONSTANT_COLOR,[ju]:n.CONSTANT_ALPHA,[td]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(I,tt,pt,dt,Rt,Pt,Qt,gt,fe,qt){if(I===ys){p===!0&&(It(n.BLEND),p=!1);return}if(p===!1&&(it(n.BLEND),p=!0),I!==Ou){if(I!==m||qt!==E){if((x!==vs||M!==vs)&&(n.blendEquation(n.FUNC_ADD),x=vs,M=vs),qt)switch(I){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ol:n.blendFunc(n.ONE,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ae("WebGLState: Invalid blending: ",I);break}else switch(I){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ol:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bl:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",I);break}v=null,b=null,S=null,g=null,w.set(0,0,0),C=0,m=I,E=qt}return}Rt=Rt||tt,Pt=Pt||pt,Qt=Qt||dt,(tt!==x||Rt!==M)&&(n.blendEquationSeparate(K[tt],K[Rt]),x=tt,M=Rt),(pt!==v||dt!==b||Pt!==S||Qt!==g)&&(n.blendFuncSeparate(_t[pt],_t[dt],_t[Pt],_t[Qt]),v=pt,b=dt,S=Pt,g=Qt),(gt.equals(w)===!1||fe!==C)&&(n.blendColor(gt.r,gt.g,gt.b,fe),w.copy(gt),C=fe),m=I,E=!1}function Tt(I,tt){I.side===Rn?It(n.CULL_FACE):it(n.CULL_FACE);let pt=I.side===tn;tt&&(pt=!pt),Mt(pt),I.blending===ar&&I.transparent===!1?ht(ys):ht(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let dt=I.stencilWrite;o.setTest(dt),dt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ce(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(I){L!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),L=I)}function Ot(I){I!==Nu?(it(n.CULL_FACE),I!==B&&(I===Ul?n.cullFace(n.BACK):I===Uu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),B=I}function Bt(I){I!==F&&(k&&n.lineWidth(I),F=I)}function ce(I,tt,pt){I?(it(n.POLYGON_OFFSET_FILL),(z!==tt||V!==pt)&&(z=tt,V=pt,a.getReversed()&&(tt=-tt,pt=-pt),n.polygonOffset(tt,pt))):It(n.POLYGON_OFFSET_FILL)}function de(I){I?it(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function xe(I){I===void 0&&(I=n.TEXTURE0+$-1),J!==I&&(n.activeTexture(I),J=I)}function P(I,tt,pt){pt===void 0&&(J===null?pt=n.TEXTURE0+$-1:pt=J);let dt=ct[pt];dt===void 0&&(dt={type:void 0,texture:void 0},ct[pt]=dt),(dt.type!==I||dt.texture!==tt)&&(J!==pt&&(n.activeTexture(pt),J=pt),n.bindTexture(I,tt||rt[I]),dt.type=I,dt.texture=tt)}function le(){let I=ct[J];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function zt(){try{n.compressedTexImage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function me(){try{n.compressedTexImage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function yt(){try{n.texSubImage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function ie(){try{n.texSubImage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function R(){try{n.texStorage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function A(){try{n.texStorage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function Y(){try{n.texImage2D(...arguments)}catch(I){ae("WebGLState:",I)}}function ut(){try{n.texImage3D(...arguments)}catch(I){ae("WebGLState:",I)}}function ot(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function St(I,tt){d[I]!==tt&&(n.pixelStorei(I,tt),d[I]=tt)}function Et(I){D.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),D.copy(I))}function et(I){U.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),U.copy(I))}function at(I,tt){let pt=l.get(tt);pt===void 0&&(pt=new WeakMap,l.set(tt,pt));let dt=pt.get(I);dt===void 0&&(dt=n.getUniformBlockIndex(tt,I.name),n.uniformBlockBinding(tt,dt,dt),pt.set(I,dt))}function Ct(I,tt,pt){let Rt=l.get(tt).get(I);c[Rt]!==pt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Rt,pt),c[Rt]=pt)}function Ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,ct={},u={},c={},f=new WeakMap,_=[],y=null,p=!1,m=null,x=null,v=null,b=null,M=null,S=null,g=null,w=new re(0,0,0),C=0,E=!1,L=null,B=null,F=null,z=null,V=null,D.set(0,0,n.canvas.width,n.canvas.height),U.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:It,bindFramebuffer:$t,getBoundFramebuffer:At,drawBuffers:Lt,useProgram:Wt,setBlending:ht,setMaterial:Tt,setFlipSided:Mt,setCullFace:Ot,setLineWidth:Bt,setPolygonOffset:ce,setScissorTest:de,activeTexture:xe,bindTexture:P,unbindTexture:le,compressedTexImage2D:zt,compressedTexImage3D:me,texImage2D:Y,texImage3D:ut,pixelStorei:St,getParameter:ot,updateUBOMapping:at,uniformBlockBinding:Ct,texStorage2D:R,texStorage3D:A,texSubImage2D:yt,texSubImage3D:ie,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Kt,scissor:Et,viewport:et,reset:Ut}}function Lx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,y=new FinalizationRegistry(R=>_.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,A){return p?new OffscreenCanvas(R,A):Br("canvas")}function x(R,A,Y){let ut=1,ot=Kt(R);if((ot.width>Y||ot.height>Y)&&(ut=Y/Math.max(ot.width,ot.height)),ut<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let St=Math.floor(ut*ot.width),Et=Math.floor(ut*ot.height);u===void 0&&(u=m(St,Et));let et=A?m(St,Et):u;return et.width=St,et.height=Et,et.getContext("2d").drawImage(R,0,0,St,Et),se("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+St+"x"+Et+")."),et}else return"data"in R&&se("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),R;return R}function v(R){return R.type===Mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,A,Y,ut,ot,St=!1){if(R!==null){if(n[R]!==void 0)return n[R];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Et;ut&&(Et=t.get("EXT_texture_norm16"),Et||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=A;if(A===n.RED&&(Y===n.FLOAT&&(et=n.R32F),Y===n.HALF_FLOAT&&(et=n.R16F),Y===n.UNSIGNED_BYTE&&(et=n.R8),Y===n.UNSIGNED_SHORT&&Et&&(et=Et.R16_EXT),Y===n.SHORT&&Et&&(et=Et.R16_SNORM_EXT)),A===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(et=n.R8UI),Y===n.UNSIGNED_SHORT&&(et=n.R16UI),Y===n.UNSIGNED_INT&&(et=n.R32UI),Y===n.BYTE&&(et=n.R8I),Y===n.SHORT&&(et=n.R16I),Y===n.INT&&(et=n.R32I)),A===n.RG&&(Y===n.FLOAT&&(et=n.RG32F),Y===n.HALF_FLOAT&&(et=n.RG16F),Y===n.UNSIGNED_BYTE&&(et=n.RG8),Y===n.UNSIGNED_SHORT&&Et&&(et=Et.RG16_EXT),Y===n.SHORT&&Et&&(et=Et.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(et=n.RG8UI),Y===n.UNSIGNED_SHORT&&(et=n.RG16UI),Y===n.UNSIGNED_INT&&(et=n.RG32UI),Y===n.BYTE&&(et=n.RG8I),Y===n.SHORT&&(et=n.RG16I),Y===n.INT&&(et=n.RG32I)),A===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(et=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(et=n.RGB16UI),Y===n.UNSIGNED_INT&&(et=n.RGB32UI),Y===n.BYTE&&(et=n.RGB8I),Y===n.SHORT&&(et=n.RGB16I),Y===n.INT&&(et=n.RGB32I)),A===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),Y===n.UNSIGNED_INT&&(et=n.RGBA32UI),Y===n.BYTE&&(et=n.RGBA8I),Y===n.SHORT&&(et=n.RGBA16I),Y===n.INT&&(et=n.RGBA32I)),A===n.RGB&&(Y===n.UNSIGNED_SHORT&&Et&&(et=Et.RGB16_EXT),Y===n.SHORT&&Et&&(et=Et.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),A===n.RGBA){let at=St?Or:Te.getTransfer(ot);Y===n.FLOAT&&(et=n.RGBA32F),Y===n.HALF_FLOAT&&(et=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(et=at===Ne?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Et&&(et=Et.RGBA16_EXT),Y===n.SHORT&&Et&&(et=Et.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function g(R,A){let Y;return R?A===null||A===ni||A===Ms?Y=n.DEPTH24_STENCIL8:A===Mn?Y=n.DEPTH32F_STENCIL8:A===es&&(Y=n.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ni||A===Ms?Y=n.DEPTH_COMPONENT24:A===Mn?Y=n.DEPTH_COMPONENT32F:A===es&&(Y=n.DEPTH_COMPONENT16),Y}function w(R,A){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==hn?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function C(R){let A=new WeakRef(R);i.get(R).__ref=A,_.add(A),y.register(R,A,A)}function E(R){let A=i.get(R).__ref;A!==void 0&&(_.delete(A),y.unregister(A))}function L(R){F(R.target)}function B(R){z(R.target)}function F(R){R.removeEventListener("dispose",L),E(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function z(R){R.removeEventListener("dispose",B),E(R),Q(R)}function V(){for(let R of _){let A=R.deref();A!==void 0&&(A.isRenderTarget===!0?z(A):F(A))}_.clear(),d.clear()}function $(R){let A=i.get(R);if(A.__webglInit===void 0)return;let Y=R.source,ut=f.get(Y);if(ut){let ot=ut[A.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&k(R),Object.keys(ut).length===0&&f.delete(Y)}i.remove(R)}function k(R){let A=i.get(R);n.deleteTexture(A.__webglTexture);let Y=R.source,ut=f.get(Y);delete ut[A.__cacheKey],a.memory.textures--}function Q(R){let A=i.get(R);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Y=R.depthTexture;if(Y&&Y.renderTarget===R&&F(Y),R.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(A.__webglFramebuffer[ot]))for(let St=0;St<A.__webglFramebuffer[ot].length;St++)n.deleteFramebuffer(A.__webglFramebuffer[ot][St]);else n.deleteFramebuffer(A.__webglFramebuffer[ot]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ot])}else{if(Array.isArray(A.__webglFramebuffer))for(let ot=0;ot<A.__webglFramebuffer.length;ot++)n.deleteFramebuffer(A.__webglFramebuffer[ot]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ot=0;ot<A.__webglColorRenderbuffer.length;ot++)A.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ot]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ut=R.textures;for(let ot=0,St=ut.length;ot<St;ot++){let Et=i.get(ut[ot]);Et.__webglTexture&&(n.deleteTexture(Et.__webglTexture),a.memory.textures--),i.remove(ut[ot])}i.remove(R)}let H=0;function J(){H=0}function ct(){return H}function ft(R){H=R}function Vt(){let R=H;return R>=s.maxTextures&&se("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function D(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.mipmapsAutoUpdate),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function U(R,A){let Y=i.get(R);if(R.isVideoTexture&&ie(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){let ut=R.image;if(ut===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(Y,R,A);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+A)}function j(R,A){let Y=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){ht(Y,R,A);return}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+A)}function rt(R,A){let Y=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){ht(Y,R,A);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+A)}function it(R,A){let Y=i.get(R);if(R.version>0&&Y.__version!==R.version){Tt(Y,R,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+A)}let It={[Yi]:n.REPEAT,[ci]:n.CLAMP_TO_EDGE,[Mo]:n.MIRRORED_REPEAT},$t={[Fe]:n.NEAREST,[Yo]:n.NEAREST_MIPMAP_NEAREST,[Jl]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[sd]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},At={[cd]:n.NEVER,[rh]:n.ALWAYS,[ld]:n.LESS,[ih]:n.LEQUAL,[hd]:n.EQUAL,[sh]:n.GEQUAL,[ud]:n.GREATER,[dd]:n.NOTEQUAL};function Lt(R,A){let Y=A.magFilter,ut=A.minFilter;if(A.type===Mn&&A.format!==li&&A.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((Y!==Fe||ut!==Fe&&ut!==Yo)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Fe,ut=ut!==Fe&&ut!==hn&&A.mipmaps.length>0?Yo:Fe),n.texParameteri(R,n.TEXTURE_WRAP_S,It[A.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,It[A.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,It[A.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,$t[Y]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,$t[ut]),A.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,At[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Fe||A.minFilter!==Jl&&A.minFilter!==Bi||A.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Wt(R,A){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",L),C(A));let ut=A.source,ot=f.get(ut);ot===void 0&&(ot={},f.set(ut,ot));let St=D(A);if(St!==R.__cacheKey){ot[St]===void 0&&(ot[St]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ot[St].usedTimes++;let Et=ot[R.__cacheKey];Et!==void 0&&(ot[R.__cacheKey].usedTimes--,Et.usedTimes===0&&k(A)),R.__cacheKey=St,R.__webglTexture=ot[St].texture}return Y}function K(R,A,Y){return Math.floor(Math.floor(R/Y)/A)}function _t(R,A,Y,ut){let St=R.updateRanges;if(St.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Y,ut,A.data);else{St.sort((Ut,I)=>Ut.start-I.start);let Et=0;for(let Ut=1;Ut<St.length;Ut++){let I=St[Et],tt=St[Ut],pt=I.start+I.count,dt=K(tt.start,A.width,4),Rt=K(I.start,A.width,4);tt.start<=pt+1&&dt===Rt&&K(tt.start+tt.count-1,A.width,4)===dt?I.count=Math.max(I.count,tt.start+tt.count-I.start):(++Et,St[Et]=tt)}St.length=Et+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),at=e.getParameter(n.UNPACK_SKIP_PIXELS),Ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Ut=0,I=St.length;Ut<I;Ut++){let tt=St[Ut],pt=Math.floor(tt.start/4),dt=Math.ceil(tt.count/4),Rt=pt%A.width,Pt=Math.floor(pt/A.width),Qt=dt,gt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(n.TEXTURE_2D,0,Rt,Pt,Qt,gt,Y,ut,A.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,at),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ct)}}function ht(R,A,Y){let ut=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ut=n.TEXTURE_3D);let ot=Wt(R,A),St=A.source;e.bindTexture(ut,R.__webglTexture,n.TEXTURE0+Y);let Et=i.get(St);if(St.version!==Et.__version||ot===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let gt=Te.getPrimaries(Te.workingColorSpace),fe=A.colorSpace===zi?null:Te.getPrimaries(A.colorSpace),qt=A.colorSpace===zi||gt===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let at=x(A.image,!1,s.maxTextureSize);at=Gt(A,at);let Ct=r.convert(A.format,A.colorSpace),Ut=r.convert(A.type),I=S(A.internalFormat,Ct,Ut,A.normalized,A.colorSpace,A.isVideoTexture);Lt(ut,A);let tt,pt=A.mipmaps,dt=A.isVideoTexture!==!0,Rt=Et.__version===void 0||ot===!0,Pt=St.dataReady,Qt=w(A,at);if(A.isDepthTexture)I=g(A.format===Mi,A.type),Rt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,I,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,I,at.width,at.height,0,Ct,Ut,null));else if(A.isDataTexture)if(pt.length>0){dt&&Rt&&e.texStorage2D(n.TEXTURE_2D,Qt,I,pt[0].width,pt[0].height);for(let gt=0,fe=pt.length;gt<fe;gt++)tt=pt[gt],dt?Pt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,tt.width,tt.height,Ct,Ut,tt.data):e.texImage2D(n.TEXTURE_2D,gt,I,tt.width,tt.height,0,Ct,Ut,tt.data);A.generateMipmaps=!1}else dt?(Rt&&e.texStorage2D(n.TEXTURE_2D,Qt,I,at.width,at.height),Pt&&_t(A,at,Ct,Ut)):e.texImage2D(n.TEXTURE_2D,0,I,at.width,at.height,0,Ct,Ut,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){dt&&Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,I,pt[0].width,pt[0].height,at.depth);for(let gt=0,fe=pt.length;gt<fe;gt++)if(tt=pt[gt],A.format!==In)if(Ct!==null)if(dt){if(Pt)if(A.layerUpdates.size>0){let qt=fh(tt.width,tt.height,A.format,A.type);for(let Ft of A.layerUpdates){let ge=tt.data.subarray(Ft*qt/tt.data.BYTES_PER_ELEMENT,(Ft+1)*qt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,Ft,tt.width,tt.height,1,Ct,ge)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,tt.width,tt.height,at.depth,Ct,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,I,tt.width,tt.height,at.depth,0,tt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,tt.width,tt.height,at.depth,Ct,Ut,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,I,tt.width,tt.height,at.depth,0,Ct,Ut,tt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{dt&&Rt&&e.texStorage2D(n.TEXTURE_2D,Qt,I,pt[0].width,pt[0].height);for(let gt=0,fe=pt.length;gt<fe;gt++)tt=pt[gt],A.format!==In?Ct!==null?dt?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,tt.width,tt.height,Ct,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,I,tt.width,tt.height,0,tt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Pt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,tt.width,tt.height,Ct,Ut,tt.data):e.texImage2D(n.TEXTURE_2D,gt,I,tt.width,tt.height,0,Ct,Ut,tt.data)}else if(A.isDataArrayTexture)if(dt){if(Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,I,at.width,at.height,at.depth),Pt)if(A.layerUpdates.size>0){let gt=fh(at.width,at.height,A.format,A.type);for(let fe of A.layerUpdates){let qt=at.data.subarray(fe*gt/at.data.BYTES_PER_ELEMENT,(fe+1)*gt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,at.width,at.height,1,Ct,Ut,qt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Ct,Ut,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,at.width,at.height,at.depth,0,Ct,Ut,at.data);else if(A.isData3DTexture)dt?(Rt&&e.texStorage3D(n.TEXTURE_3D,Qt,I,at.width,at.height,at.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Ct,Ut,at.data)):e.texImage3D(n.TEXTURE_3D,0,I,at.width,at.height,at.depth,0,Ct,Ut,at.data);else if(A.isFramebufferTexture){if(Rt)if(dt)e.texStorage2D(n.TEXTURE_2D,Qt,I,at.width,at.height);else{let gt=at.width,fe=at.height;for(let qt=0;qt<Qt;qt++)e.texImage2D(n.TEXTURE_2D,qt,I,gt,fe,0,Ct,Ut,null),gt>>=1,fe>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let gt=n.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==gt){gt.appendChild(at),d.add(A),gt.onpaint=ge=>{let Le=ge.changedElements;for(let Ge of d)Le.includes(Ge.image)&&(Ge.needsUpdate=!0)},gt.requestPaint();return}let fe;try{fe=gt.getElementImageDefaultSize(at)}catch(ge){if(ge.name!=="InvalidStateError")throw ge;gt.requestPaint();return}let qt=Math.ceil(fe.width),Ft=Math.ceil(fe.height);if(qt===0||Ft===0)return;(Rt||R.__width!==qt||R.__height!==Ft)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,qt,Ft,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=qt,R.__height=Ft),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,at,{width:qt,height:Ft}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(dt&&Rt){let gt=Kt(pt[0]);e.texStorage2D(n.TEXTURE_2D,Qt,I,gt.width,gt.height)}for(let gt=0,fe=pt.length;gt<fe;gt++)tt=pt[gt],dt?Pt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Ct,Ut,tt):e.texImage2D(n.TEXTURE_2D,gt,I,Ct,Ut,tt);A.generateMipmaps=!1}else if(dt){if(Rt){let gt=Kt(at);e.texStorage2D(n.TEXTURE_2D,Qt,I,gt.width,gt.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Ut,at)}else e.texImage2D(n.TEXTURE_2D,0,I,Ct,Ut,at);v(A)&&A.mipmapsAutoUpdate===!0&&b(ut),Et.__version=St.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Tt(R,A,Y){if(A.image.length!==6)return;let ut=Wt(R,A),ot=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Y);let St=i.get(ot);if(ot.version!==St.__version||ut===!0){e.activeTexture(n.TEXTURE0+Y);let Et=Te.getPrimaries(Te.workingColorSpace),et=A.colorSpace===zi?null:Te.getPrimaries(A.colorSpace),at=A.colorSpace===zi||Et===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Ct=A.isCompressedTexture||A.image[0].isCompressedTexture,Ut=A.image[0]&&A.image[0].isDataTexture,I=[];for(let Ft=0;Ft<6;Ft++)!Ct&&!Ut?I[Ft]=x(A.image[Ft],!0,s.maxCubemapSize):I[Ft]=Ut?A.image[Ft].image:A.image[Ft],I[Ft]=Gt(A,I[Ft]);let tt=I[0],pt=r.convert(A.format,A.colorSpace),dt=r.convert(A.type),Rt=S(A.internalFormat,pt,dt,A.normalized,A.colorSpace),Pt=A.isVideoTexture!==!0,Qt=St.__version===void 0||ut===!0,gt=ot.dataReady,fe=w(A,tt);Lt(n.TEXTURE_CUBE_MAP,A);let qt;if(A.isDepthTexture){if(Rt=g(A.format===Mi,A.type),Qt)if(Pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Rt,tt.width,tt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Rt,tt.width,tt.height,0,pt,dt,null)}else if(Ct){Pt&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Rt,tt.width,tt.height);for(let Ft=0;Ft<6;Ft++){qt=I[Ft].mipmaps;for(let ge=0;ge<qt.length;ge++){let Le=qt[ge];A.format!==In?pt!==null?Pt?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ge,0,0,Le.width,Le.height,pt,Le.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ge,Rt,Le.width,Le.height,0,Le.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ge,0,0,Le.width,Le.height,pt,dt,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ge,Rt,Le.width,Le.height,0,pt,dt,Le.data)}}}else{if(qt=A.mipmaps,Pt&&Qt){qt.length>0&&fe++;let Ft=Kt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Rt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Ut){Pt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,I[Ft].width,I[Ft].height,pt,dt,I[Ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Rt,I[Ft].width,I[Ft].height,0,pt,dt,I[Ft].data);for(let ge=0;ge<qt.length;ge++){let Ge=qt[ge].image[Ft].image;Pt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ge+1,0,0,Ge.width,Ge.height,pt,dt,Ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ge+1,Rt,Ge.width,Ge.height,0,pt,dt,Ge.data)}}else{Pt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,pt,dt,I[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Rt,pt,dt,I[Ft]);for(let ge=0;ge<qt.length;ge++){let Le=qt[ge];Pt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ge+1,0,0,pt,dt,Le.image[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ge+1,Rt,pt,dt,Le.image[Ft])}}}v(A)&&A.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),St.__version=ot.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Mt(R,A,Y,ut,ot,St){let Et=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),at=S(Y.internalFormat,Et,et,Y.normalized,Y.colorSpace),Ct=i.get(A),Ut=i.get(Y);if(Ut.__renderTarget=A,!Ct.__hasExternalTextures){let I=Math.max(1,A.width>>St),tt=Math.max(1,A.height>>St);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,St,at,I,tt,A.depth,0,Et,et,null):e.texImage2D(ot,St,at,I,tt,0,Et,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),yt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,ot,Ut.__webglTexture,0,me(A)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,ot,Ut.__webglTexture,St),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(R,A,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,R),A.depthBuffer){let ut=A.depthTexture,ot=ut&&ut.isDepthTexture?ut.type:null,St=g(A.stencilBuffer,ot),Et=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me(A),St,A.width,A.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,me(A),St,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,St,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,R)}else{let ut=A.textures;for(let ot=0;ot<ut.length;ot++){let St=ut[ot],Et=r.convert(St.format,St.colorSpace),et=r.convert(St.type),at=S(St.internalFormat,Et,et,St.normalized,St.colorSpace);yt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me(A),at,A.width,A.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,me(A),at,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,at,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(R,A,Y){let ut=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=i.get(A.depthTexture);ot.__renderTarget=A;let St=ut?A.depthTexture.image[0]:A.depthTexture.image;(!ot.__webglTexture||St.width!==A.width||St.height!==A.height)&&(St.width=A.width,St.height=A.height,A.depthTexture.needsUpdate=!0),ut?it(A.depthTexture,0):U(A.depthTexture,0);let Et=ot.__webglTexture,et=me(A),at=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,Ct=A.depthTexture.format===Mi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===li)yt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,at,Et,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,at,Et,0);else if(A.depthTexture.format===Mi)yt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ct,at,Et,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,Ct,at,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(R){let A=i.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let ut=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ut){let ot=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ut.removeEventListener("dispose",ot)};ut.addEventListener("dispose",ot),A.__depthDisposeCallback=ot}A.__boundDepthTexture=ut}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(Y)for(let ut=0;ut<6;ut++)Bt(A.__webglFramebuffer[ut],R,ut);else R.texture.mipmaps.length>0?Bt(A.__webglFramebuffer[0],R,0):Bt(A.__webglFramebuffer,R,0);else if(Y){A.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ut]),A.__webglDepthbuffer[ut]===void 0)A.__webglDepthbuffer[ut]=n.createRenderbuffer(),Ot(A.__webglDepthbuffer[ut],R,!1);else{let ot=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,St)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Ot(A.__webglDepthbuffer,R,!1);else{let ot=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,St),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,St)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(R,A,Y){let ut=i.get(R);A!==void 0&&Mt(ut.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ce(R)}function xe(R){let A=R.texture,Y=i.get(R),ut=i.get(A);R.addEventListener("dispose",B),C(R);let ot=R.textures,St=R.isWebGLCubeRenderTarget===!0,Et=ot.length>1;if(Et||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=A.version,a.memory.textures++),St){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let at=0;at<A.mipmaps.length;at++)Y.__webglFramebuffer[et][at]=n.createFramebuffer()}else Y.__webglFramebuffer[et]=n.createFramebuffer()}else{if(A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)Y.__webglFramebuffer[et]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Et)for(let et=0,at=ot.length;et<at;et++){let Ct=i.get(ot[et]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&yt(R)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<ot.length;et++){let at=ot[et];Y.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);let Ct=r.convert(at.format,at.colorSpace),Ut=r.convert(at.type),I=S(at.internalFormat,Ct,Ut,at.normalized,at.colorSpace,R.isXRRenderTarget===!0),tt=me(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,I,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Ot(Y.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(St){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)Mt(Y.__webglFramebuffer[et][at],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,at);else Mt(Y.__webglFramebuffer[et],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);v(A)?b(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let et=0,at=ot.length;et<at;et++){let Ct=ot[et],Ut=i.get(Ct),I=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Ut.__webglTexture),Lt(I,Ct),Mt(Y.__webglFramebuffer,R,Ct,n.COLOR_ATTACHMENT0+et,I,0),v(Ct)&&b(I)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,ut.__webglTexture),Lt(et,A),A.mipmaps.length>0)for(let at=0;at<A.mipmaps.length;at++)Mt(Y.__webglFramebuffer[at],R,A,n.COLOR_ATTACHMENT0,et,at);else Mt(Y.__webglFramebuffer,R,A,n.COLOR_ATTACHMENT0,et,0);v(A)?b(et):A.mipmaps.length>0&&n.texParameteri(et,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ce(R)}function P(R){let A=R.textures;for(let Y=0,ut=A.length;Y<ut;Y++){let ot=A[Y];if(v(ot)&&ot.mipmapsAutoUpdate===!0){let St=M(R),Et=i.get(ot).__webglTexture;e.bindTexture(St,Et),b(St),e.unbindTexture()}}}let le=[];function zt(R){if(R.samples>0){if(yt(R)===!1){let A=R.textures,Y=R.width,ut=R.height,ot=n.COLOR_BUFFER_BIT,St=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(R),et=A.length>1;if(et)for(let Ct=0;Ct<A.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ct=0;Ct<A.length;Ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[Ct]);let Ut=i.get(A[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ut,0)}n.blitFramebuffer(0,0,Y,ut,0,0,Y,ut,ot,n.NEAREST),c===!0&&(le.length=0,le.push(n.COLOR_ATTACHMENT0+Ct),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&le.push(St),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let Ct=0;Ct<A.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,Et.__webglColorRenderbuffer[Ct]);let Ut=i.get(A[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,Ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let A=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function me(R){return Math.min(s.maxSamples,R.samples)}function yt(R){let A=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ie(R){let A=a.render.frame;h.get(R)!==A&&(h.set(R,A),R.update())}function Gt(R,A){let Y=R.colorSpace,ut=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==Fr&&Y!==zi&&(Te.getTransfer(Y)===Ne?(ut!==In||ot!==Cn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",Y)),A}function Kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Vt,this.resetTextureUnits=J,this.getTextureUnits=ct,this.setTextureUnits=ft,this.setTexture2D=U,this.setTexture2DArray=j,this.setTexture3D=rt,this.setTextureCube=it,this.rebindTextures=de,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=yt,this.dispose=V}function Dx(n,t){function e(i,s=zi){let r,a=Te.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===Jo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$o)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ql)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$l)return n.BYTE;if(i===Kl)return n.SHORT;if(i===es)return n.UNSIGNED_SHORT;if(i===Zo)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===th)return n.ALPHA;if(i===eh)return n.RGB;if(i===In)return n.RGBA;if(i===li)return n.DEPTH_COMPONENT;if(i===Mi)return n.DEPTH_STENCIL;if(i===Ko)return n.RED;if(i===Qo)return n.RED_INTEGER;if(i===ns)return n.RG;if(i===jo)return n.RG_INTEGER;if(i===or)return n.RGBA_INTEGER;if(i===va||i===Ma||i===Sa||i===ba)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tc||i===ec||i===nc||i===ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sc||i===rc||i===ac||i===oc||i===cc||i===wa||i===lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sc||i===rc)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ac)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===oc)return r.COMPRESSED_R11_EAC;if(i===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wa)return r.COMPRESSED_RG11_EAC;if(i===lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===_c||i===xc||i===yc||i===vc||i===Mc||i===Sc||i===bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_c)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wc||i===Ac||i===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wc)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ec||i===Rc||i===Aa||i===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ms?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ux=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Tn({vertexShader:Nx,fragmentShader:Ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wt(new zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends hi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,_=null,y=typeof XRWebGLBinding<"u",p=new bh,m={},x=e.getContextAttributes(),v=null,b=null,M=[],S=[],g=new bt,w=null,C=null,E=new yn;E.viewport=new Ce;let L=new yn;L.viewport=new Ce;let B=[E,L],F=new Xo,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let U=M[D];return U===void 0&&(U=new js,M[D]=U),U.getTargetRaySpace()},this.getControllerGrip=function(D){let U=M[D];return U===void 0&&(U=new js,M[D]=U),U.getGripSpace()},this.getHand=function(D){let U=M[D];return U===void 0&&(U=new js,M[D]=U),U.getHandSpace()};function $(D){let U=S.indexOf(D.inputSource);if(U===-1)return;let j=M[U];j!==void 0&&(j.update(D.inputSource,D.frame,l||a),j.dispatchEvent({type:D.type,data:D.inputSource}))}function k(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Q);for(let D=0;D<M.length;D++){let U=S[D];U!==null&&(S[D]=null,M[D].disconnect(U))}z=null,V=null,p.reset();for(let D in m)delete m[D];if(t.setRenderTarget(v),f=null,u=null,d=null,s=null,b=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),C!==null){let D=C.camera;D.fov=C.fov,D.zoom=C.zoom,D.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,i.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,i.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,rt=null,it=null;x.depth&&(it=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=x.stencil?Mi:li,rt=x.stencil?Ms:ni);let It={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new fn(u.textureWidth,u.textureHeight,{format:In,type:Cn,depthTexture:new Ni(u.textureWidth,u.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new fn(f.framebufferWidth,f.framebufferHeight,{format:In,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(D){for(let U=0;U<D.removed.length;U++){let j=D.removed[U],rt=S.indexOf(j);rt>=0&&(S[rt]=null,M[rt].disconnect(j))}for(let U=0;U<D.added.length;U++){let j=D.added[U],rt=S.indexOf(j);if(rt===-1){for(let It=0;It<M.length;It++)if(It>=S.length){S.push(j),rt=It;break}else if(S[It]===null){S[It]=j,rt=It;break}if(rt===-1)break}let it=M[rt];it&&it.connect(j)}}function H(D,U){U===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(U.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let U=D.near,j=D.far;p.texture!==null&&(p.depthNear>0&&(U=p.depthNear),p.depthFar>0&&(j=p.depthFar)),F.near=L.near=E.near=U,F.far=L.far=E.far=j,(z!==F.near||V!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,V=F.far),F.layers.mask=D.layers.mask|6,E.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let rt=D.parent,it=F.cameras;H(F,rt);for(let It=0;It<it.length;It++)H(it[It],rt);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&D.isPerspectiveCamera&&(C={camera:D,fov:D.fov,zoom:D.zoom}),J(D,F,rt)};function J(D,U,j){j===null?D.matrix.copy(U.matrixWorld):(D.matrix.copy(j.matrixWorld),D.matrix.invert(),D.matrix.multiply(U.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(U.projectionMatrix),D.projectionMatrixInverse.copy(U.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=bo*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(D){c=D,u!==null&&(u.fixedFoveation=D),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=D)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(D){return m[D]};let ct=null;function ft(D,U){if(h=U.getViewerPose(l||a),_=U,h!==null){let j=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let rt=!1;j.length!==F.cameras.length&&(F.cameras.length=0,rt=!0);for(let At=0;At<j.length;At++){let Lt=j[At],Wt=null;if(f!==null)Wt=f.getViewport(Lt);else{let _t=d.getViewSubImage(u,Lt);Wt=_t.viewport,At===0&&(t.setRenderTargetTextures(b,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(b))}let K=B[At];K===void 0&&(K=new yn,K.layers.enable(At),K.viewport=new Ce,B[At]=K),K.matrix.fromArray(Lt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Lt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),At===0&&(F.matrix.copy(K.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),rt===!0&&F.cameras.push(K)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let At=d.getDepthInformation(j[0]);At&&At.isValid&&At.texture&&p.init(At,s.renderState)}if(it&&it.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let At=0;At<j.length;At++){let Lt=j[At].camera;if(Lt){let Wt=m[Lt];Wt||(Wt=new Kr,m[Lt]=Wt);let K=d.getCameraImage(Lt);Wt.sourceTexture=K}}}}for(let j=0;j<M.length;j++){let rt=S[j],it=M[j];rt!==null&&it!==void 0&&it.update(rt,U,l||a)}ct&&ct(D,U),U.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:U}),_=null}let Vt=new Yd;Vt.setAnimationLoop(ft),this.setAnimationLoop=function(D){ct=D},this.dispose=function(){}}},Fx=new he,sf=new ue;sf.set(-1,0,0,0,1,0,0,0,1);function Ox(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,hh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,v,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,x,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),v=x.envMap,b=x.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bx(n,t,e,i){let s={},r={};function a(x,v){let b=v.program;i.uniformBlockBinding(x,b,s[x.id])}function o(x,v){let b=s[x.id];b===void 0&&(_(x),b=c(x),s[x.id]=b,x.addEventListener("dispose",p));let M=v.program;i.updateUBOMapping(x,M);let S=t.render.frame;r[x.id]!==S&&(l(x),r[x.id]=S)}function c(x){let v=n.createBuffer(),b=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function l(x){let v=s[x.id],b=x.uniforms,M=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,g=b.length;S<g;S++){let w=b[S];if(Array.isArray(w))for(let C=0,E=w.length;C<E;C++)h(w[C],S,C,M);else h(w,S,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,v,b,M){if(u(x,v,b,M)===!0){let S=x.__offset,g=x.value;if(Array.isArray(g)){let w=0;for(let C=0;C<g.length;C++){let E=g[C],L=y(E,!0);d(E,x.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function d(x,v,b){typeof x=="number"||typeof x=="boolean"?v[b]=x:x.isMatrix3?(v[b]=x.elements[0],v[b+1]=x.elements[1],v[b+2]=x.elements[2],v[b+3]=0,v[b+4]=x.elements[3],v[b+5]=x.elements[4],v[b+6]=x.elements[5],v[b+7]=0,v[b+8]=x.elements[6],v[b+9]=x.elements[7],v[b+10]=x.elements[8],v[b+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-b),b):x.toArray(v,b)}function u(x,v,b,M){let S=x.value,g=v+"_"+b;if(Array.isArray(S)){M[g]===void 0&&(M[g]=[]);let w=M[g],C=!1;for(let E=0;E<S.length;E++)f(S[E],w,E)===!0&&(C=!0);return C}return f(S,M,g)}function f(x,v,b){if(v[b]===void 0)return typeof x=="number"||typeof x=="boolean"?v[b]=x:ArrayBuffer.isView(x)?v[b]=x.slice():v[b]=x.clone(),!0;{let M=v[b];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return v[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function _(x){let v=x.uniforms,b=0,M=16;for(let g=0,w=v.length;g<w;g++){let C=Array.isArray(v[g])?v[g]:[v[g]];for(let E=0,L=C.length;E<L;E++){let B=C[E],F=Array.isArray(B.value)?B.value:[B.value],z=Array.isArray(v[g])||Array.isArray(B.value),V=b;for(let k=0,Q=F.length;k<Q;k++){let H=F[k],J=y(H,z),ct=b%M,ft=ct%J.boundary,Vt=ct+ft;b+=ft,Vt!==0&&M-Vt<J.storage&&(b+=M-Vt),k===0&&(V=b),b+=J.storage}let $=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new $((b-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let S=b%M;return S>0&&(b+=M-S),x.__size=b,x.__cache={},this}function y(x,v){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):se("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(x){let v=x.target;v.removeEventListener("dispose",p),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function kx(){return Si===null&&(Si=new gi(zx,16,16,ns,Vn),Si.name="DFG_LUT",Si.minFilter=hn,Si.magFilter=hn,Si.wrapS=ci,Si.wrapT=ci,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var Uc=class{constructor(t={}){let{canvas:e=pd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Cn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let y=f,p=new Set([or,jo,Qo]),m=new Set([Cn,ni,es,Ms,Jo,$o]),x=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,g=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,B=null,F=null,z=null,V=null;this._outputColorSpace=ln;let $=0,k=0,Q=null,H=-1,J=null,ct=new Ce,ft=new Ce,Vt=null,D=new re(0),U=0,j=e.width,rt=e.height,it=1,It=null,$t=null,At=new Ce(0,0,j,rt),Lt=new Ce(0,0,j,rt),Wt=!1,K=new Zi,_t=new Eo,ht=!1,Tt=!1,Mt=new he,Ot=new O,Bt=new Ce,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function xe(){return Q===null?it:1}let P=i;function le(T,N){return e.getContext(T,N)}let zt,me,yt,ie,Gt,Kt,R,A,Y,ut,ot,St,Et,et,at,Ct,Ut,I,tt,pt,dt,Rt,Pt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),P===null){let N="webgl2";if(P=le(N,T),P===null)throw le(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(T){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),ae("WebGLRenderer: "+T.message),T}function Qt(){zt=new Kg(P),zt.init(),dt=new Dx(P,zt),me=new kg(P,zt,t,dt),yt=new Px(P,zt),me.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),F=P.createFramebuffer(),z=P.createFramebuffer(),V=P.createFramebuffer(),ie=new t_(P),Gt=new _x,Kt=new Lx(P,zt,yt,Gt,me,dt,ie),R=new $g(E),A=new jp(P),Rt=new Bg(P,A),Y=new Qg(P,A,ie,Rt),ut=new n_(P,Y,A,Rt,ie),I=new e_(P,me,Kt),at=new Vg(Gt),ot=new gx(E,R,zt,me,Rt,at),St=new Ox(E,Gt),Et=new yx,et=new Ax(zt),Ut=new Og(E,R,yt,ut,_,c),Ct=new Ix(E,ut,me),Pt=new Bx(P,ie,me,yt),tt=new zg(P,zt,ie),pt=new jg(P,zt,ie),ie.programs=ot.programs,E.capabilities=me,E.extensions=zt,E.properties=Gt,E.renderLists=Et,E.shadowMap=Ct,E.state=yt,E.info=ie}y!==Cn&&(C=new s_(y,e.width,e.height,o,s,r));let gt=new wh(E,P);this.xr=gt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=zt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=zt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(T){T===void 0||T===it||(it=T,this.setSize(j,rt,!1))},this.getSize=function(T){return T.set(j,rt)},this.setSize=function(T,N,q=!0){if(gt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}j=T,rt=N,e.width=Math.floor(T*it),e.height=Math.floor(N*it),q===!0&&(e.style.width=T+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(j*it,rt*it).floor()},this.setDrawingBufferSize=function(T,N,q){j=T,rt=N,it=q,e.width=Math.floor(T*q),e.height=Math.floor(N*q),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(y===Cn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ct)},this.getViewport=function(T){return T.copy(At)},this.setViewport=function(T,N,q,W){T.isVector4?At.set(T.x,T.y,T.z,T.w):At.set(T,N,q,W),yt.viewport(ct.copy(At).multiplyScalar(xe()).round())},this.getScissor=function(T){return T.copy(Lt)},this.setScissor=function(T,N,q,W){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,N,q,W),yt.scissor(ft.copy(Lt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(T){yt.setScissorTest(Wt=T)},this.setOpaqueSort=function(T){It=T},this.setTransparentSort=function(T){$t=T},this.getClearColor=function(T){return T.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,q=!0){let W=0;if(T){let X=!1;if(Q!==null){let vt=Q.texture.format;X=p.has(vt)}if(X){let vt=Q.texture.type,Nt=m.has(vt),mt=Ut.getClearColor(),Dt=Ut.getClearAlpha(),Jt=mt.r,ee=mt.g,_e=mt.b;Nt?(x[0]=Jt,x[1]=ee,x[2]=_e,x[3]=Dt,P.clearBufferuiv(P.COLOR,0,x)):(v[0]=Jt,v[1]=ee,v[2]=_e,v[3]=Dt,P.clearBufferiv(P.COLOR,0,v))}else W|=P.COLOR_BUFFER_BIT}N&&(W|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),C!==null&&C.dispose(),Ut.dispose(),Et.dispose(),et.dispose(),Kt.dispose(),Gt.dispose(),R.dispose(),ut.dispose(),Y.dispose(),Rt.dispose(),Pt.dispose(),ot.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",yr),gt.removeEventListener("sessionend",vr),Gn.stop()};function fe(T){T.preventDefault(),oh("WebGLRenderer: Context Lost."),L=!0}function qt(){oh("WebGLRenderer: Context Restored."),L=!1;let T=ie.autoReset,N=Ct.enabled,q=Ct.autoUpdate,W=Ct.needsUpdate,X=Ct.type;Qt(),ie.autoReset=T,Ct.enabled=N,Ct.autoUpdate=q,Ct.needsUpdate=W,Ct.type=X}function Ft(T){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ge(T){let N=T.target;N.removeEventListener("dispose",ge),Le(N)}function Le(T){Ge(T),Gt.remove(T)}function Ge(T){let N=Gt.get(T).programs;N!==void 0&&(N.forEach(function(q){ot.releaseProgram(q)}),(T.isShaderMaterial||T.isNodeMaterial)&&ot.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,q,W,X,vt){N===null&&(N=ce);let Nt=X.isMesh&&X.matrixWorld.determinantAffine()<0,mt=Yt(T,N,q,W,X);yt.setMaterial(W,Nt);let Dt=q.index,Jt=1;if(W.wireframe===!0){if(Dt=Y.getWireframeAttribute(q),Dt===void 0)return;Jt=2}let ee=q.drawRange,_e=q.attributes.position,Xt=ee.start*Jt,pe=(ee.start+ee.count)*Jt;vt!==null&&(Xt=Math.max(Xt,vt.start*Jt),pe=Math.min(pe,(vt.start+vt.count)*Jt)),Dt!==null?(Xt=Math.max(Xt,0),pe=Math.min(pe,Dt.count)):_e!=null&&(Xt=Math.max(Xt,0),pe=Math.min(pe,_e.count));let qe=pe-Xt;if(qe<0||qe===1/0)return;Rt.setup(X,W,mt,q,Dt);let He,ze=tt;if(Dt!==null&&(He=A.get(Dt),ze=pt,ze.setIndex(He)),X.isMesh)W.wireframe===!0?(yt.setLineWidth(W.wireframeLinewidth*xe()),ze.setMode(P.LINES)):ze.setMode(P.TRIANGLES);else if(X.isLine){let mn=W.linewidth;mn===void 0&&(mn=1),yt.setLineWidth(mn*xe()),X.isLineSegments?ze.setMode(P.LINES):X.isLineLoop?ze.setMode(P.LINE_LOOP):ze.setMode(P.LINE_STRIP)}else X.isPoints?ze.setMode(P.POINTS):X.isSprite&&ze.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))ze.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let mn=X._multiDrawStarts,Zt=X._multiDrawCounts,wn=X._multiDrawCount,De=Dt?A.get(Dt).bytesPerElement:1,rs=Gt.get(W).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)rs.setValue(P,"_gl_DrawID",gn),ze.render(mn[gn]/De,Zt[gn])}else if(X.isInstancedMesh)ze.renderInstances(Xt,qe,X.count);else if(q.isInstancedBufferGeometry){let mn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Zt=Math.min(q.instanceCount,mn);ze.renderInstances(Xt,qe,Zt)}else ze.render(Xt,qe)};function Ds(T,N,q,W){B!==null&&T.isNodeMaterial&&B.setObject(W,T),ht===!0&&at.setState(T,q,!1),T.transparent===!0&&T.side===Rn&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,G(T,N,W),T.side=ji,T.needsUpdate=!0,G(T,N,W),T.side=Rn):G(T,N,W)}this.compile=function(T,N,q=null){q===null&&(q=T),B!==null&&B.renderStart(T,N,q),S=et.get(q),S.init(N),w.push(S),q.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),T!==q&&T.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Tt=this.localClippingEnabled,ht=at.init(this.clippingPlanes,Tt),ht===!0&&at.setGlobalState(this.clippingPlanes,N),B!==null&&Ct.render(S.state.shadowsArray,q,N);let W=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let Nt=0;Nt<vt.length;Nt++){let mt=vt[Nt];Ds(mt,q,N,X),W.add(mt)}else Ds(vt,q,N,X),W.add(vt)}),S=w.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(T,N,q=null){let W=this.compile(T,N,q);return new Promise(X=>{function vt(){if(W.forEach(function(Nt){let Dt=Gt.get(Nt).currentProgram;(Dt===void 0||Dt.isReady())&&W.delete(Nt)}),W.size===0){X(T);return}setTimeout(vt,10)}zt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Dn=null;function Na(T){Dn&&Dn(T)}function yr(){Gn.stop()}function vr(){Gn.start()}let Gn=new Yd;Gn.setAnimationLoop(Na),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(T){Dn=T,gt.setAnimationLoop(T),T===null?Gn.stop():Gn.start()},gt.addEventListener("sessionstart",yr),gt.addEventListener("sessionend",vr),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(T,N);let q=gt.enabled===!0&&gt.isPresenting===!0,W=C!==null&&(Q===null||q)&&C.begin(E,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(N),N=gt.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,N,Q),S=et.get(T,w.length),S.init(N),S.state.textureUnits=Kt.getTextureUnits(),w.push(S),Mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?_t.setFromArrayCamera(N):K.setFromProjectionMatrix(Mt,Wn,N.reversedDepth),Tt=this.localClippingEnabled,ht=at.init(this.clippingPlanes,Tt),M=Et.get(T,g.length),M.init(),g.push(M),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Nt=E.xr.getDepthSensingMesh();Nt!==null&&Nn(Nt,N,-1/0,E.sortObjects)}Nn(T,N,0,E.sortObjects),M.finish(),B!==null&&B.updateLights(S.state.lightsArray),E.sortObjects===!0&&M.sort(It,$t),de=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,de&&Ut.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),ht===!0&&at.beginShadows();let X=S.state.shadowsArray;if(Ct.render(X,T,N),ht===!0&&at.endShadows(),(W&&C.hasRenderPass())===!1){let Nt=M.opaque,mt=M.transmissive;if(S.setupLights(),N.isArrayCamera){let Dt=N.cameras;if(mt.length>0)for(let Jt=0,ee=Dt.length;Jt<ee;Jt++){let _e=Dt[Jt];Sr(Nt,mt,T,_e)}de&&Ut.render(T);for(let Jt=0,ee=Dt.length;Jt<ee;Jt++){let _e=Dt[Jt];Mr(M,T,_e,_e.viewport)}}else mt.length>0&&Sr(Nt,mt,T,N),de&&Ut.render(T),Mr(M,T,N)}Q!==null&&k===0&&(Kt.updateMultisampleRenderTarget(Q),Kt.updateRenderTargetMipmap(Q)),W&&C.end(E),T.isScene===!0&&T.onAfterRender(E,T,N),Rt.resetDefaultState(),H=-1,J=null,w.pop(),w.length>0?(S=w[w.length-1],Kt.setTextureUnits(S.state.textureUnits),ht===!0&&at.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?M=g[g.length-1]:M=null,B!==null&&B.renderEnd()};function Nn(T,N,q,W){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Nt=N.isArrayCamera?_t:K;if(!T.frustumCulled||T.intersectsFrustum(Nt)){W&&Bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let mt=ut.update(T),Dt=T.material;Dt.visible&&M.push(T,mt,Dt,q,Bt.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Nt=N.isArrayCamera?_t:K;if(!T.frustumCulled||T.intersectsFrustum(Nt)){let mt=ut.update(T),Dt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Bt.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Bt.copy(mt.boundingSphere.center)),Bt.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(Dt)){let Jt=mt.groups;for(let ee=0,_e=Jt.length;ee<_e;ee++){let Xt=Jt[ee],pe=Dt[Xt.materialIndex];pe&&pe.visible&&M.push(T,mt,pe,q,Bt.z,Xt,N)}}else Dt.visible&&M.push(T,mt,Dt,q,Bt.z,null,N)}}}let vt=T.children;for(let Nt=0,mt=vt.length;Nt<mt;Nt++)Nn(vt[Nt],N,q,W)}function Mr(T,N,q,W){let{opaque:X,transmissive:vt,transparent:Nt}=T;S.setupLightsView(q),ht===!0&&at.setGlobalState(E.clippingPlanes,q),W&&yt.viewport(ct.copy(W)),X.length>0&&ss(X,N,q),vt.length>0&&ss(vt,N,q),Nt.length>0&&ss(Nt,N,q),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Sr(T,N,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Xt=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new fn(1,1,{generateMipmaps:!0,type:Xt?Vn:Cn,minFilter:Bi,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let vt=S.state.transmissionRenderTarget[W.id],Nt=W.viewport||ct;vt.setSize(Nt.z*E.transmissionResolutionScale,Nt.w*E.transmissionResolutionScale);let mt=E.getRenderTarget(),Dt=E.getActiveCubeFace(),Jt=E.getActiveMipmapLevel();E.setRenderTarget(vt),E.getClearColor(D),U=E.getClearAlpha(),U<1&&E.setClearColor(16777215,.5),E.clear(),de&&Ut.render(q);let ee=E.toneMapping;E.toneMapping=vi;let _e=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),ht===!0&&at.setGlobalState(E.clippingPlanes,W),ss(T,q,W),Kt.updateMultisampleRenderTarget(vt),Kt.updateRenderTargetMipmap(vt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let pe=0,qe=N.length;pe<qe;pe++){let He=N[pe],{object:ze,geometry:mn,material:Zt,group:wn}=He;if(Zt.side===Rn&&ze.layers.test(W.layers)){let De=Zt.side;Zt.side=tn,Zt.needsUpdate=!0,br(ze,q,W,mn,Zt,wn),Zt.side=De,Zt.needsUpdate=!0,Xt=!0}}Xt===!0&&(Kt.updateMultisampleRenderTarget(vt),Kt.updateRenderTargetMipmap(vt))}E.setRenderTarget(mt,Dt,Jt),E.setClearColor(D,U),_e!==void 0&&(W.viewport=_e),E.toneMapping=ee}function ss(T,N,q){let W=N.isScene===!0?N.overrideMaterial:null;for(let X=0,vt=T.length;X<vt;X++){let Nt=T[X],{object:mt,geometry:Dt,group:Jt}=Nt,ee=Nt.material;ee.allowOverride===!0&&W!==null&&(ee=W),mt.layers.test(q.layers)&&br(mt,N,q,Dt,ee,Jt)}}function br(T,N,q,W,X,vt){B!==null&&X.isNodeMaterial&&B.setObject(T,X),T.onBeforeRender(E,N,q,W,X,vt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(E,N,q,W,T,vt),X.transparent===!0&&X.side===Rn&&X.forceSinglePass===!1?(X.side=tn,X.needsUpdate=!0,E.renderBufferDirect(q,N,W,X,T,vt),X.side=ji,X.needsUpdate=!0,E.renderBufferDirect(q,N,W,X,T,vt),X.side=Rn):E.renderBufferDirect(q,N,W,X,T,vt),T.onAfterRender(E,N,q,W,X,vt)}function Ke(T){let N=0;for(let q of T)q.texture!==null&&N++;return N}function G(T,N,q){N.isScene!==!0&&(N=ce);let W=Gt.get(T),X=S.state.lights,vt=S.state.shadowsArray,Nt=X.state.version,mt=ot.getParameters(T,X.state,vt,N,q,S.state.lightProbeGridArray),Dt=ot.getProgramCacheKey(mt),Jt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let ee=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=R.get(T.envMap||W.environment,ee),W.envMapRotation=W.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Jt===void 0&&(T.addEventListener("dispose",ge),Jt=new Map,W.programs=Jt,W.programVariants=new Map);let _e=Jt.get(Dt);if(_e!==void 0){if(W.currentProgram===_e&&W.lightsStateVersion===Nt)return xt(T,mt),_e}else mt.uniforms=ot.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,q,mt),T.onBeforeCompile(mt,E),_e=ot.acquireProgram(mt,Dt),Jt.set(Dt,_e),W.uniforms=mt.uniforms;let Xt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Xt.clippingPlanes=at.uniform),xt(T,mt),W.needsLights=jt(T),W.lightsStateVersion=Nt,W.needsLights&&(Xt.ambientLightColor.value=X.state.ambient,Xt.sunLights.value=X.state.sun,Xt.sunLightShadows.value=X.state.sunShadow,Xt.directionalLights.value=X.state.directional,Xt.directionalLightShadows.value=X.state.directionalShadow,Xt.spotLights.value=X.state.spot,Xt.spotLightShadows.value=X.state.spotShadow,Xt.rectAreaLights.value=X.state.rectArea,Xt.ltc_1.value=X.state.rectAreaLTC1,Xt.ltc_2.value=X.state.rectAreaLTC2,Xt.pointLights.value=X.state.point,Xt.pointLightShadows.value=X.state.pointShadow,Xt.hemisphereLights.value=X.state.hemi,Xt.sunShadowMatrix.value=X.state.sunShadowMatrix,Xt.sunShadowCascade.value=X.state.sunShadowCascade,Xt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xt.spotLightMatrix.value=X.state.spotLightMatrix,Xt.spotLightMap.value=X.state.spotLightMap,Xt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Ke(S.state.lightProbeGridArray),W.currentProgram=_e,W.uniformsList=null,_e}function nt(T,N,q,W,X){let vt=Gt.get(T),Nt=vt.currentProgram.id+","+W+","+X,mt=vt.programVariants.get(Nt);return mt===void 0?(mt=G(T,N,q),vt.programVariants.set(Nt,mt)):(vt.currentProgram=mt,vt.uniformsList=null,vt.outputColorSpace=W,vt.toneMapping=X),mt}function st(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=cr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function xt(T,N){let q=Gt.get(T);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Yt(T,N,q,W,X){N.isScene!==!0&&(N=ce),Kt.resetTextureUnits();let vt=N.fog,Nt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,mt=Q===null?E.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Te.workingColorSpace,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Jt=R.get(W.envMap||Nt,Dt),ee=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,_e=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Xt=!!q.morphAttributes.position,pe=!!q.morphAttributes.normal,qe=!!q.morphAttributes.color,He=vi;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(He=E.toneMapping);let ze=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,mn=ze!==void 0?ze.length:0,Zt=Gt.get(W),wn=S.state.lights;if(ht===!0&&(Tt===!0||T!==J)){let We=T===J&&W.id===H;at.setState(W,T,We)}let De=!1,rs=!1;W.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==wn.state.version||X.isBatchedMesh&&Zt.batching===!1||!X.isBatchedMesh&&Zt.batching===!0||X.isBatchedMesh&&Zt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Zt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Zt.instancing===!1||!X.isInstancedMesh&&Zt.instancing===!0||X.isSkinnedMesh&&Zt.skinning===!1||!X.isSkinnedMesh&&Zt.skinning===!0||X.isInstancedMesh&&Zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Zt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Zt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Zt.instancingMorph===!1&&X.morphTexture!==null||Zt.envMap!==Jt||W.fog===!0&&Zt.fog!==vt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==at.numPlanes||Zt.numIntersection!==at.numIntersection)||Zt.vertexAlphas!==ee||Zt.vertexTangents!==_e||Zt.morphTargets!==Xt||Zt.morphNormals!==pe||Zt.morphColors!==qe||Zt.morphTargetsCount!==mn||Zt.numLightProbeGrids!==Ke(S.state.lightProbeGridArray)?De=!0:(Zt.outputColorSpace!==mt||Zt.toneMapping!==He)&&(rs=!0):(De=!0,Zt.__version=W.version);let gn=Zt.currentProgram;(De===!0||rs===!0)&&(gn=rs===!0?nt(W,N,X,mt,He):G(W,N,X),B&&W.isNodeMaterial&&B.onUpdateProgram(W,gn,Zt));let Ua=!1,Gi=!1,as=!1,Ie=gn.getUniforms(),cn=Zt.uniforms;if(yt.useProgram(gn.program)&&(Ua=!0,Gi=!0,as=!0),W.id!==H&&(H=W.id,Gi=!0),Ua||J!==T){yt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ie.setValue(P,"projectionMatrix",T.projectionMatrix),Ie.setValue(P,"viewMatrix",T.matrixWorldInverse);let en=Ie.map.cameraPosition;en!==void 0&&en.setValue(P,Ot.setFromMatrixPosition(T.matrixWorld)),me.logarithmicDepthBuffer&&Ie.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ie.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,Gi=!0,as=!0)}if(Zt.needsLights&&(wn.state.sunShadowMap.length>0&&Ie.setValue(P,"sunShadowMap",wn.state.sunShadowMap,Kt),wn.state.directionalShadowMap.length>0&&Ie.setValue(P,"directionalShadowMap",wn.state.directionalShadowMap,Kt),wn.state.spotShadowMap.length>0&&Ie.setValue(P,"spotShadowMap",wn.state.spotShadowMap,Kt),wn.state.pointShadowMap.length>0&&Ie.setValue(P,"pointShadowMap",wn.state.pointShadowMap,Kt)),X.isSkinnedMesh){Ie.setOptional(P,X,"bindMatrix"),Ie.setOptional(P,X,"bindMatrixInverse");let We=X.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ie.setValue(P,"boneTexture",We.boneTexture,Kt))}X.isBatchedMesh&&(Ie.setOptional(P,X,"batchingTexture"),Ie.setValue(P,"batchingTexture",X._matricesTexture,Kt),Ie.setOptional(P,X,"batchingIdTexture"),Ie.setValue(P,"batchingIdTexture",X._indirectTexture,Kt),Ie.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&Ie.setValue(P,"batchingColorTexture",X._colorsTexture,Kt));let Jn=q.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&I.update(X,q,gn),(Gi||Zt.receiveShadow!==X.receiveShadow)&&(Zt.receiveShadow=X.receiveShadow,Ie.setValue(P,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(cn.envMapIntensity.value=N.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=kx()),Gi){if(Ie.setValue(P,"toneMappingExposure",E.toneMappingExposure),Zt.needsLights&&oe(cn,as),vt&&W.fog===!0&&St.refreshFogUniforms(cn,vt),St.refreshMaterialUniforms(cn,W,it,rt,S.state.transmissionRenderTarget[T.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let We=b,en=0;for(let ri of S.state.lightProbeGridArray)ri.texture!==null&&(We.textures[en]=ri.texture,We.min[en]=ri.boundingBox.min,We.max[en]=ri.boundingBox.max,We.resolution[en]=ri.resolution,We.intensity[en]=ri.intensity,en++);for(let ri in We)We[ri].length=en;cn.probesSH.value=We.textures,cn.probesMin.value=We.min,cn.probesMax.value=We.max,cn.probesResolution.value=We.resolution,cn.probesIntensity.value=We.intensity}cr.upload(P,st(Zt),cn,Kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(cr.upload(P,st(Zt),cn,Kt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ie.setValue(P,"center",X.center),Ie.setValue(P,"modelViewMatrix",X.modelViewMatrix),Ie.setValue(P,"normalMatrix",X.normalMatrix),Ie.setValue(P,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let We=W.uniformsGroups;for(let en=0,ri=We.length;en<ri;en++){let Zh=We[en];Pt.update(Zh,gn),Pt.bind(Zh,gn)}}return gn}function oe(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function jt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,N,q){let W=Gt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Gt.get(T.texture).__webglTexture=N,Gt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let q=Gt.get(T);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,q=0){Q=T,$=N,k=q;let W=null,X=!1,vt=!1;if(T){let mt=Gt.get(T);if(mt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(P.FRAMEBUFFER,mt.__webglFramebuffer),ct.copy(T.viewport),ft.copy(T.scissor),Vt=T.scissorTest,yt.viewport(ct),yt.scissor(ft),yt.setScissorTest(Vt),H=-1;return}else if(mt.__webglFramebuffer===void 0)Kt.setupRenderTarget(T);else if(mt.__hasExternalTextures)Kt.rebindTextures(T,Gt.get(T.texture).__webglTexture,Gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ee=T.depthTexture;if(mt.__boundDepthTexture!==ee){if(ee!==null&&Gt.has(ee)&&(T.width!==ee.image.width||T.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(vt=!0);let Jt=Gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Jt[N])?W=Jt[N][q]:W=Jt[N],X=!0):T.samples>0&&Kt.useMultisampledRTT(T)===!1?W=Gt.get(T).__webglMultisampledFramebuffer:Array.isArray(Jt)?W=Jt[q]:W=Jt,ct.copy(T.viewport),ft.copy(T.scissor),Vt=T.scissorTest}else ct.copy(At).multiplyScalar(it).round(),ft.copy(Lt).multiplyScalar(it).round(),Vt=Wt;if(q!==0&&(W=F),yt.bindFramebuffer(P.FRAMEBUFFER,W)&&yt.drawBuffers(T,W),yt.viewport(ct),yt.scissor(ft),yt.setScissorTest(Vt),X){let mt=Gt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,q)}else if(vt){let mt=N;for(let Dt=0;Dt<T.textures.length;Dt++){let Jt=Gt.get(T.textures[Dt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Dt,Jt.__webglTexture,q,mt)}}else if(T!==null&&q!==0){let mt=Gt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,q)}H=-1};function be(T){let N=Gt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=me.textureFormatReadable(T.format),N.__typeReadable=me.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,q,W,X,vt,Nt,mt=0){if(!(T&&T.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Dt=Dt[Nt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Jt=yt.getBoundFramebuffer(P.READ_FRAMEBUFFER);yt.bindFramebuffer(P.READ_FRAMEBUFFER,Dt);try{let ee=T.textures[mt],_e=ee.format,Xt=ee.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+mt);let pe=be(ee);if(pe.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-W&&q>=0&&q<=T.height-X&&P.readPixels(N,q,W,X,dt.convert(_e),dt.convert(Xt),vt)}finally{yt.bindFramebuffer(P.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(T,N,q,W,X,vt,Nt,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Dt=Dt[Nt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(N>=0&&N<=T.width-W&&q>=0&&q<=T.height-X){let Jt=yt.getBoundFramebuffer(P.READ_FRAMEBUFFER);yt.bindFramebuffer(P.READ_FRAMEBUFFER,Dt);let ee=T.textures[mt],_e=ee.format,Xt=ee.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+mt);let pe=be(ee);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.bufferData(P.PIXEL_PACK_BUFFER,vt.byteLength,P.STREAM_READ),P.readPixels(N,q,W,X,dt.convert(_e),dt.convert(Xt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(P.READ_FRAMEBUFFER,Jt);let He=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gd(P,He,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,vt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(qe),P.deleteSync(He),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,q=0){let W=Math.pow(2,-q),X=Math.floor(T.image.width*W),vt=Math.floor(T.image.height*W),Nt=N!==null?N.x:0,mt=N!==null?N.y:0;Kt.setTexture2D(T,0),yt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Nt,mt,X,vt),yt.unbindTexture()},this.copyTextureToTexture=function(T,N,q=null,W=null,X=0,vt=0){let Nt,mt,Dt,Jt,ee,_e,Xt,pe,qe,He=T.isCompressedTexture?T.mipmaps[vt]:T.image;if(q!==null)Nt=q.max.x-q.min.x,mt=q.max.y-q.min.y,Dt=q.isBox3?q.max.z-q.min.z:1,Jt=q.min.x,ee=q.min.y,_e=q.isBox3?q.min.z:0;else{let Ie=Math.pow(2,-X);Nt=Math.floor(T.width*Ie),mt=Math.floor(T.height*Ie),T.isDataArrayTexture?Dt=He.depth:T.isData3DTexture?Dt=Math.floor(He.depth*Ie):Dt=1,Jt=0,ee=0,_e=0}W!==null?(Xt=W.x,pe=W.y,qe=W.z):(Xt=0,pe=0,qe=0);let ze=dt.convert(N.format),mn=dt.convert(N.type),Zt;N.isData3DTexture?(Kt.setTexture3D(N,0),Zt=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Kt.setTexture2DArray(N,0),Zt=P.TEXTURE_2D_ARRAY):(Kt.setTexture2D(N,0),Zt=P.TEXTURE_2D),yt.activeTexture(P.TEXTURE0),yt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),yt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),yt.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let wn=yt.getParameter(P.UNPACK_ROW_LENGTH),De=yt.getParameter(P.UNPACK_IMAGE_HEIGHT),rs=yt.getParameter(P.UNPACK_SKIP_PIXELS),gn=yt.getParameter(P.UNPACK_SKIP_ROWS),Ua=yt.getParameter(P.UNPACK_SKIP_IMAGES);yt.pixelStorei(P.UNPACK_ROW_LENGTH,He.width),yt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,He.height),yt.pixelStorei(P.UNPACK_SKIP_PIXELS,Jt),yt.pixelStorei(P.UNPACK_SKIP_ROWS,ee),yt.pixelStorei(P.UNPACK_SKIP_IMAGES,_e);let Gi=T.isDataArrayTexture||T.isData3DTexture,as=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let Ie=Gt.get(T),cn=Gt.get(N),Jn=Gt.get(Ie.__renderTarget),We=Gt.get(cn.__renderTarget);yt.bindFramebuffer(P.READ_FRAMEBUFFER,Jn.__webglFramebuffer),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let en=0;en<Dt;en++)Gi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gt.get(T).__webglTexture,X,_e+en),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gt.get(N).__webglTexture,vt,qe+en)),P.blitFramebuffer(Jt,ee,Jt+Nt,ee+mt,Xt,pe,Xt+Nt,pe+mt,P.DEPTH_BUFFER_BIT,P.NEAREST);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Gt.has(T)){let Ie=Gt.get(T),cn=Gt.get(N);yt.bindFramebuffer(P.READ_FRAMEBUFFER,z),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,V);for(let Jn=0;Jn<Dt;Jn++)Gi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.__webglTexture,X,_e+Jn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ie.__webglTexture,X),as?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,cn.__webglTexture,vt,qe+Jn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,cn.__webglTexture,vt),X!==0?P.blitFramebuffer(Jt,ee,Jt+Nt,ee+mt,Xt,pe,Xt+Nt,pe+mt,P.COLOR_BUFFER_BIT,P.NEAREST):as?P.copyTexSubImage3D(Zt,vt,Xt,pe,qe+Jn,Jt,ee,Nt,mt):P.copyTexSubImage2D(Zt,vt,Xt,pe,Jt,ee,Nt,mt);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else as?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Zt,vt,Xt,pe,qe,Nt,mt,Dt,ze,mn,He.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Zt,vt,Xt,pe,qe,He.width,He.height,Dt,ze,He.data):P.texSubImage3D(Zt,vt,Xt,pe,qe,Nt,mt,Dt,ze,mn,He):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,vt,Xt,pe,Nt,mt,ze,mn,He.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,vt,Xt,pe,He.width,He.height,ze,He.data):P.texSubImage2D(P.TEXTURE_2D,vt,Xt,pe,Nt,mt,ze,mn,He);yt.pixelStorei(P.UNPACK_ROW_LENGTH,wn),yt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,De),yt.pixelStorei(P.UNPACK_SKIP_PIXELS,rs),yt.pixelStorei(P.UNPACK_SKIP_ROWS,gn),yt.pixelStorei(P.UNPACK_SKIP_IMAGES,Ua),vt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&P.generateMipmap(Zt),yt.unbindTexture()},this.initRenderTarget=function(T){Gt.get(T).__webglFramebuffer===void 0&&Kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Kt.setTextureCube(T,0):T.isData3DTexture?Kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Kt.setTexture2DArray(T,0):Kt.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){$=0,k=0,Q=null,yt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var Bc=class extends di{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new On;t.deleteAttribute("uv");let e=new Ee({side:tn}),i=new Ee,s=new ga(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new wt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Zr(t,i,6),o=new vn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new wt(t,dr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new wt(t,dr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new wt(t,dr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new wt(t,dr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new wt(t,dr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new wt(t,dr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function dr(n){return new ua({color:0,emissive:16777215,emissiveIntensity:n})}var Lh={};Bf(Lh,{A0:()=>ke,CHA:()=>pf,IX:()=>mf,J0:()=>an,MAU:()=>ii,N0:()=>Ln,XG:()=>rn,anhnguoi:()=>Ch,degiay:()=>Eh,docnguoi:()=>Rh,nguoi:()=>Ph,xongnguoi:()=>Ih});var fr=2048,Je=null;function rf({P:n,Q:t,si:e,sw:i,n:s,S:r,dfine:a,dmax:o,mat:c,giu:l}){let h=Array.from({length:s},()=>[]),d=t.length/4;for(let M=0;M<d;M++)for(let S=0;S<4;S++){let g=t[M*4+S],w=t[M*4+(S+1)%4];h[g].includes(w)||h[g].push(w),h[w].includes(g)||h[w].push(g)}let u=new Uint32Array(s+1),f=0;for(let M=0;M<s;M++)u[M]=f,f+=h[M].length;u[s]=f;let _=new Uint16Array(f);for(let M=0,S=0;M<s;M++)for(let g of h[M])_[S++]=g;let y=[];for(let M=0;M<s;M++)l[M]<.98&&y.push(M);Je={P:n,Q:t,si:e,sw:i,n:s,m:d,S:r,dfine:a,dmax:o,dau:u,ke:_,giu:l,dong:Uint16Array.from(y),a:new Float32Array(s*3),b:new Float32Array(s*3),N:new Float32Array(s*3),del:new Float32Array(s*3),p0:new Float32Array(s*3),x:new Float32Array(s),y:[0,1,2].map(()=>new Float32Array(r.n1)),N1:new Float32Array(r.n1*3),T:c,dv:new Float32Array(s*3)},Je.p0.set(n),af(Je.p0),of(Je.a);let{a:p,N:m,del:x}=Je,v=[0,0,0],b=[0,0,0];for(let M of Je.dong){cf(p,m,M,v,b);let S=M*3,g=n[S]-p[S],w=n[S+1]-p[S+1],C=n[S+2]-p[S+2];x[S]=g*m[S]+w*m[S+1]+C*m[S+2],x[S+1]=g*v[0]+w*v[1]+C*v[2],x[S+2]=g*b[0]+w*b[1]+C*b[2]}return Je}var Vx=26;function af(n){let{a:t,b:e,dau:i,ke:s,dong:r}=Je;t.set(n),e.set(n);for(let a=0;a<Vx;a++){for(let c=0;c<r.length;c++){let l=r[c],h=i[l],d=i[l+1],u=1/(d-h),f=0,_=0,y=0;for(let m=h;m<d;m++){let x=s[m]*3;f+=t[x],_+=t[x+1],y+=t[x+2]}let p=l*3;e[p]=f*u,e[p+1]=_*u,e[p+2]=y*u}let o=t;t=e,e=o}Je.a=t,Je.b=e}function of(n){let{Q:t,m:e,N:i,n:s}=Je;i.fill(0);for(let r=0;r<e;r++){let a=t[r*4]*3,o=t[r*4+1]*3,c=t[r*4+2]*3,l=t[r*4+3]*3,h=n[c]-n[a],d=n[c+1]-n[a+1],u=n[c+2]-n[a+2],f=n[l]-n[o],_=n[l+1]-n[o+1],y=n[l+2]-n[o+2],p=d*y-u*_,m=u*f-h*y,x=h*_-d*f;for(let v of[a,o,c,l])i[v]+=p,i[v+1]+=m,i[v+2]+=x}for(let r=0;r<s*3;r+=3){let a=1/(Math.sqrt(i[r]*i[r]+i[r+1]*i[r+1]+i[r+2]*i[r+2])||1);i[r]*=a,i[r+1]*=a,i[r+2]*=a}}function cf(n,t,e,i,s){let r=e*3,a=Je.ke[Je.dau[e]]*3,o=t[r],c=t[r+1],l=t[r+2],h=n[a]-n[r],d=n[a+1]-n[r+1],u=n[a+2]-n[r+2],f=h*o+d*c+u*l;h-=f*o,d-=f*c,u-=f*l;let _=1/(Math.sqrt(h*h+d*d+u*u)||1);i[0]=h*_,i[1]=d*_,i[2]=u*_,s[0]=c*i[2]-l*i[1],s[1]=l*i[0]-o*i[2],s[2]=o*i[1]-c*i[0]}var Ye=new Float32Array(1536);function Ah(n,t,e){let{P:i,si:s,sw:r,n:a,p0:o,giu:c,del:l,dong:h}=Je,d=n.length/4;for(let m=0;m<d;m++){let x=m*4,v=n[x],b=n[x+1],M=n[x+2],S=n[x+3],g=m*12;Ye[g]=1-2*(b*b+M*M),Ye[g+1]=2*(v*b-S*M),Ye[g+2]=2*(v*M+S*b),Ye[g+3]=t[m*3],Ye[g+4]=2*(v*b+S*M),Ye[g+5]=1-2*(v*v+M*M),Ye[g+6]=2*(b*M-S*v),Ye[g+7]=t[m*3+1],Ye[g+8]=2*(v*M-S*b),Ye[g+9]=2*(b*M+S*v),Ye[g+10]=1-2*(v*v+b*b),Ye[g+11]=t[m*3+2]}for(let m=0;m<a;m++){let x=m*3,v=i[x],b=i[x+1],M=i[x+2],S=0,g=0,w=0;for(let C=0;C<4;C++){let E=r[m*4+C];if(E===0)continue;let L=s[m*4+C]*12;S+=E*(Ye[L]*v+Ye[L+1]*b+Ye[L+2]*M+Ye[L+3]),g+=E*(Ye[L+4]*v+Ye[L+5]*b+Ye[L+6]*M+Ye[L+7]),w+=E*(Ye[L+8]*v+Ye[L+9]*b+Ye[L+10]*M+Ye[L+11])}o[x]=S,o[x+1]=g,o[x+2]=w}af(o);let u=Je.a;of(u);let f=Je.N,_=[0,0,0],y=[0,0,0],p=Je.b;p.set(o);for(let m=0;m<h.length;m++){let x=h[m];cf(u,f,x,_,y);let v=x*3,b=c[x],M=1-b;for(let S=0;S<3;S++)p[v+S]=o[v+S]*b+M*(u[v+S]+f[v+S]*l[v]+_[S]*l[v+1]+y[S]*l[v+2])}return e&&e.length&&Gx(p,e),p}function Gx(n,t){let{n:e,dv:i,dau:s,ke:r}=Je,a=0;i.fill(0);for(let c of t){let l=c.inv,h=c.mat,[d,u,f]=c.b,_=c.r,y=d-_,p=u-_,m=f-_;for(let x=0;x<e;x++){let v=x*3,b=n[v],M=n[v+1],S=n[v+2],g=l[0]*b+l[4]*M+l[8]*S+l[12];if(g>d||g<-d)continue;let w=l[1]*b+l[5]*M+l[9]*S+l[13];if(w>u||w<-u)continue;let C=l[2]*b+l[6]*M+l[10]*S+l[14];if(C>f||C<-f)continue;let E=Math.abs(g)-y,L=Math.abs(w)-p,B=Math.abs(C)-m,F=Math.max(E,0),z=Math.max(L,0),V=Math.max(B,0),$=Math.hypot(F,z,V),k=$+Math.min(Math.max(E,L,B),0)-_;if(k>=0||k<-.075)continue;let Q=0,H=0,J=0;$>1e-6?(Q=F/$*Math.sign(g),H=z/$*Math.sign(w),J=V/$*Math.sign(C)):c.truc===1||L>=E&&L>=B?H=Math.sign(w):E>=B?Q=Math.sign(g):J=Math.sign(C);let ct=-k+6e-4;i[v]+=(h[0]*Q+h[4]*H+h[8]*J)*ct,i[v+1]+=(h[1]*Q+h[5]*H+h[9]*J)*ct,i[v+2]+=(h[2]*Q+h[6]*H+h[10]*J)*ct,a=1}}if(!a)return;let o=Je.a;for(let c=0;c<2;c++){o.set(i);for(let l=0;l<e;l++){let h=l*3;if(i[h]||i[h+1]||i[h+2])continue;let d=0,u=0,f=0,_=0;for(let y=s[l];y<s[l+1];y++){let p=r[y]*3;d+=i[p],u+=i[p+1],f+=i[p+2],_++}o[h]=d/_*.55,o[h+1]=u/_*.55,o[h+2]=f/_*.55}i.set(o)}for(let c=0;c<e*3;c++)n[c]+=i[c]}function Hx(n){let{S:t,x:e,y:i,n:s,dfine:r,dmax:a,T:o,N1:c}=Je,l=t.n1,[h,d,u]=i;for(let y=0;y<3;y++){for(let p=0;p<s;p++)e[p]=n[p*3+y];t.out(e,i[y])}let f=()=>{c.fill(0);for(let y=0;y<o.length;y+=3){let p=o[y],m=o[y+1],x=o[y+2],v=h[m]-h[p],b=d[m]-d[p],M=u[m]-u[p],S=h[x]-h[p],g=d[x]-d[p],w=u[x]-u[p],C=b*w-M*g,E=M*S-v*w,L=v*g-b*S,B=p*3;c[B]+=C,c[B+1]+=E,c[B+2]+=L,B=m*3,c[B]+=C,c[B+1]+=E,c[B+2]+=L,B=x*3,c[B]+=C,c[B+1]+=E,c[B+2]+=L}for(let y=0;y<l*3;y+=3){let p=1/(Math.sqrt(c[y]*c[y]+c[y+1]*c[y+1]+c[y+2]*c[y+2])||1);c[y]*=p,c[y+1]*=p,c[y+2]*=p}};f();let _=a/127;for(let y=0;y<l;y++){let p=r[y]*_;p&&(h[y]+=c[y*3]*p,d[y]+=c[y*3+1]*p,u[y]+=c[y*3+2]*p)}f()}function*zc(n){let t=Je.S.n1,e=Math.ceil(t/fr),i=n.length,s=[9,9,9],r=[-9,-9,-9],a=[];for(let _ of n){let y=Ah(_.q,_.t,_.dem).slice();a.push(y);for(let p=0;p<y.length;p++){let m=p%3;y[p]<s[m]&&(s[m]=y[p]),y[p]>r[m]&&(r[m]=y[p])}yield 0}s=s.map(_=>_-.03),r=r.map(_=>_+.03);let o=s.map((_,y)=>65535/(r[y]-_)),c=new Uint16Array(fr*e*i*4),[l,h,d]=Je.y,u=Je.N1;for(let _=0;_<i;_++){Hx(a[_]);let y=_*fr*e*4;for(let p=0;p<t;p++,y+=4){c[y]=(l[p]-s[0])*o[0],c[y+1]=(h[p]-s[1])*o[1],c[y+2]=(d[p]-s[2])*o[2];let m=u[p*3],x=u[p*3+1],v=u[p*3+2],b=1/(Math.abs(m)+Math.abs(x)+Math.abs(v)||1),M=m*b,S=x*b;if(v<0){let g=M;M=(1-Math.abs(S))*(g>=0?1:-1),S=(1-Math.abs(g))*(S>=0?1:-1)}c[y+3]=((M*.5+.5)*255+.5|0)<<8|((S*.5+.5)*255+.5|0)}yield 1}let f=new gi(c,fr,e*i,or,es);return f.internalFormat="RGBA16UI",f.minFilter=f.magFilter=Fe,f.generateMipmaps=!1,f.unpackAlignment=8,f.needsUpdate=!0,f.onUpdate=()=>{f.image.data=null},{tex:f,K:i,R:e,lo:s,co:r.map((_,y)=>_-s[y]),tho:a}}var kc=`uniform highp usampler2D uG;uniform vec3 uLo,uCo3;uniform vec4 uGi;
vec3 giaima(uint p){vec2 e=vec2(float(p>>8u),float(p&255u))/127.5-1.;vec3 v=vec3(e,1.-abs(e.x)-abs(e.y));float t=max(-v.z,0.);v.x+=v.x>=0.?-t:t;v.y+=v.y>=0.?-t:t;return normalize(v);}
void layda(int i,out vec3 p,out vec3 n){int R=int(uGi.z);ivec2 a=ivec2(i%${fr},i/${fr});uvec4 A=texelFetch(uG,a+ivec2(0,int(uGi.x)*R),0),B=texelFetch(uG,a+ivec2(0,int(uGi.y)*R),0);p=uLo+mix(vec3(A.xyz),vec3(B.xyz),uGi.w)/65535.*uCo3;n=normalize(mix(giaima(A.w),giaima(B.w),uGi.w));}`;var Wx=n=>{let t=atob(n),e=t.length,i=new Uint8Array(e);for(let s=0;s<e;s++)i[s]=t.charCodeAt(s);return i},Xx=n=>{let t=Wx(n.b).buffer,e={};for(let i in n.mang){let[s,r,a]=n.mang[i];e[i]=s==="u2"?new Uint16Array(t,r,a):s==="i1"?new Int8Array(t,r,a):new Uint8Array(t,r,a)}return e},lf=(n,t)=>{let e=n.length,i=new Float32Array(e);for(let s=0;s<e;s++){let r=s%3;i[s]=t.lo[r]+n[s]/65535*(t.hi[r]-t.lo[r])}return i},qx=n=>{let t=n.length/2,e=new Float32Array(t*3);for(let i=0;i<t;i++){let s=n[i*2]/127,r=n[i*2+1]/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let c=s;s=(1-Math.abs(r))*(s>=0?1:-1),r=(1-Math.abs(c))*(r>=0?1:-1)}let o=Math.hypot(s,r,a)||1;e[i*3]=s/o,e[i*3+1]=r/o,e[i*3+2]=a/o}return e},hf=(n,t)=>{let e=new Float32Array(n.length);for(let i=0;i<t.length;i+=3){let s=t[i]*3,r=t[i+1]*3,a=t[i+2]*3,o=n[r]-n[s],c=n[r+1]-n[s+1],l=n[r+2]-n[s+2],h=n[a]-n[s],d=n[a+1]-n[s+1],u=n[a+2]-n[s+2],f=c*u-l*d,_=l*h-o*u,y=o*d-c*h;for(let p of[s,r,a])e[p]+=f,e[p+1]+=_,e[p+2]+=y}for(let i=0;i<e.length;i+=3){let s=Math.hypot(e[i],e[i+1],e[i+2])||1;e[i]/=s,e[i+1]/=s,e[i+2]/=s}return e};function Yx(n,t){let e=n.length/4,i=new Float64Array(e*4);for(let M=0;M<e;M++)for(let S=0;S<4;S++){let g=n[M*4+S],w=n[M*4+(S+1)%4];i[M*4+S]=g<w?g*65536+w:w*65536+g}let s=i.slice().sort(),r=[];for(let M=0;M<s.length;M++)(M===0||s[M]!==s[M-1])&&r.push(s[M]);let a=r.length,o=new Map;r.forEach((M,S)=>o.set(M,S));let c=new Uint32Array(e*4),l=new Uint32Array(a),h=new Uint32Array(a),d=new Int32Array(a*2).fill(-1),u=new Uint8Array(a);for(let M=0;M<a;M++)l[M]=Math.floor(r[M]/65536),h[M]=r[M]%65536;for(let M=0;M<e*4;M++){let S=c[M]=o.get(i[M]);u[S]<2&&(d[S*2+u[S]]=M>>2),u[S]++}let f=new Uint16Array(t),_=new Uint16Array(t),y=new Uint8Array(t);for(let M=0;M<a;M++)f[l[M]]++,f[h[M]]++,u[M]===1&&(y[l[M]]=1,y[h[M]]=1);for(let M=0;M<n.length;M++)_[n[M]]++;let p=t+a+e,m=new Uint16Array(e*16),x=0;for(let M=0;M<4;M++)for(let S=0;S<e;S++)m[x++]=n[S*4+M],m[x++]=t+c[S*4+M],m[x++]=t+a+S,m[x++]=t+c[S*4+(M+3)%4];let v=new Float32Array(e);return{n1:p,q:m,out:(M,S)=>{for(let g=0;g<e;g++){let w=g*4;S[t+a+g]=v[g]=(M[n[w]]+M[n[w+1]]+M[n[w+2]]+M[n[w+3]])*.25}for(let g=0;g<t;g++)S[g]=y[g]?.75*M[g]:(f[g]-3)/f[g]*M[g];for(let g=0;g<e;g++)for(let w=0;w<4;w++){let C=n[g*4+w];y[C]||(S[C]+=v[g]/(f[C]*_[C]))}for(let g=0;g<a;g++){let w=l[g],C=h[g],E=(M[w]+M[C])*.5;u[g]===1?(S[t+g]=E,S[w]+=.125*M[C],S[C]+=.125*M[w]):S[t+g]=.5*E+.25*(v[d[g*2]]+v[d[g*2+1]]),y[w]||(S[w]+=2/(f[w]*f[w])*E),y[C]||(S[C]+=2/(f[C]*f[C])*E)}return S},e0:l,e1:h,ne:a}}var uf=n=>{let t=new Uint16Array(n.length/4*6);for(let e=0,i=0;e<n.length;e+=4)t[i++]=n[e],t[i++]=n[e+1],t[i++]=n[e+2],t[i++]=n[e],t[i++]=n[e+2],t[i++]=n[e+3];return t},Ln,ke,rn=[],pf=[],an={},mf={},pr=null,Eh=()=>{if(pr)return pr;let n=Ln.H.giay,t=ke.giay_p.length/3,e=[];pr={L:[],R:[]};for(let i=0;i<t;i++){let s=[0,1,2].map(a=>n.lo[a]+ke.giay_p[i*3+a]/65535*(n.hi[a]-n.lo[a]));if(s[1]>.05)continue;let r=0;for(let a=0;a<4;a++)/^toe/.test(rn[ke.giay_si[i*4+a]])&&(r+=ke.giay_sw[i*4+a]/255);e.push([r>.5?1:0,s])}for(let i of["L","R"]){let s=e.filter(o=>i==="L"?o[1][0]>0:o[1][0]<0),r=Math.min(...s.map(o=>o[1][2])),a=Math.max(...s.map(o=>o[1][2]));for(let o=0;o<9;o++){let c=s.filter(l=>Math.min(8,Math.floor((l[1][2]-r)/(a-r)*9))===o);if(c.length)for(let l of[h=>h[1][1],h=>h[1][1]*3+h[1][0],h=>h[1][1]*3-h[1][0],h=>h[1][1]*2+h[1][2]*(o<4?1:-1)]){let h=c.reduce((d,u)=>l(u)<l(d)?u:d);pr[i].some(d=>d[1].distanceTo(new O(...h[1]))<1e-4)||pr[i].push([h[0],new O(...h[1])])}}}return pr};var Pn={};function Rh(){if(Ln)return;Ln=window.NGUOI,ke=Xx(Ln),rn=Ln.xuong,pf=Ln.cha,rn.forEach((D,U)=>{mf[D]=U,an[D]=new O(...Ln.J[D])});let n=Ln.H,t=ke.da_q,e=ke.da_p.length/3,i=t.length/4,s=Yx(t,e),r=lf(ke.da_p,n.da),a=new Float32Array(s.n1*3),o=new Float32Array(e),c=new Float32Array(s.n1);for(let D=0;D<3;D++){for(let U=0;U<e;U++)o[U]=r[U*3+D];s.out(o,c);for(let U=0;U<s.n1;U++)a[U*3+D]=c[U]}let l=uf(s.q),h=hf(a,l),d=n.da.dmax/127;for(let D=0;D<s.n1;D++){let U=ke.da_d[D]*d;a[D*3]+=h[D*3]*U,a[D*3+1]+=h[D*3+1]*U,a[D*3+2]+=h[D*3+2]*U}let u=rn.length,f=new Uint8Array(s.n1*4),_=new Float32Array(s.n1*4),y=new Array(u);for(let D=0;D<e*4;D++){let U=ke.da_sw[D];if(U){let j=ke.da_si[D];(y[j]||(y[j]=new Float32Array(e)))[D>>2]+=U/255}}for(let D=0;D<u;D++)if(y[D]){s.out(y[D],c);for(let U=0;U<s.n1;U++){let j=c[U];if(j<.004)continue;let rt=U*4;for(let it=1;it<4;it++)_[U*4+it]<_[rt]&&(rt=U*4+it);j>_[rt]&&(_[rt]=j,f[rt]=D)}}for(let D=0;D<s.n1;D++){let U=D*4,j=_[U]+_[U+1]+_[U+2]+_[U+3]||1;for(let rt=0;rt<4;rt++)_[U+rt]/=j}let p=hf(a,l),m=ke.da_uq,x=ke.da_uv,v=ke.da_ph,b=s.ne,M=new Map,S=[],g=[],w=[],C=[],E=(D,U,j,rt,it)=>{let It=M.get(D);return It===void 0&&(It=S.length,M.set(D,It),S.push(U),g.push(j),w.push(rt),C.push(it)),It},L=new Uint32Array(i*24),B=0,F=4398046511104;for(let D=0;D<i;D++){let U=v[D>>3]>>7-(D&7)&1,j=[],rt=[],it=0,It=0;for(let At=0;At<4;At++){let Lt=m[D*4+At],Wt=x[Lt*2],K=x[Lt*2+1];it+=Wt/4,It+=K/4,j.push(E(t[D*4+At]*131072+Lt*2+U,t[D*4+At],Wt,K,U))}for(let At=0;At<4;At++){let Lt=m[D*4+At],Wt=m[D*4+(At+1)%4],K=s.q[(At*i+D)*4+1],_t=Math.min(Lt,Wt),ht=Math.max(Lt,Wt);rt.push(E(F+(K-e)*134217728+_t*16384+ht*2+U,K,(x[Lt*2]+x[Wt*2])/2,(x[Lt*2+1]+x[Wt*2+1])/2,U))}let $t=S.length;S.push(e+b+D),g.push(it),w.push(It),C.push(U);for(let At=0;At<4;At++){let Lt=rt[(At+3)%4];L[B++]=j[At],L[B++]=rt[At],L[B++]=$t,L[B++]=j[At],L[B++]=$t,L[B++]=Lt}}let z=S.length,V=new Float32Array(z*3),$=new Float32Array(z*3),k=new Uint8Array(z*4),Q=new Float32Array(z*4),H=new Float32Array(z*2),J=new Uint8Array(z);for(let D=0;D<z;D++){let U=S[D];for(let j=0;j<3;j++)V[D*3+j]=a[U*3+j],$[D*3+j]=p[U*3+j];for(let j=0;j<4;j++)k[D*4+j]=f[U*4+j],Q[D*4+j]=_[U*4+j];H[D*2]=g[D]/65535,H[D*2+1]=w[D]/65535,J[D]=ke.da_ao[U]}let ct=new je;ct.setAttribute("position",new Ue(V,3)),ct.setAttribute("normal",new Ue($,3)),ct.setAttribute("uv",new Ue(H,2)),ct.setIndex(new Ue(L,1)),ct.setAttribute("skinIndex",new Ue(k,4)),ct.setAttribute("skinWeight",new Ue(Q,4)),ct.setAttribute("aI",new Ue(Uint16Array.from(S),1)),ct.setAttribute("aPh",new Ue(Uint8Array.from(C),1)),ct.setAttribute("aAo",new Ue(J,1,!0)),Pn.da=ct,Pn.S=s,Pn.n=e;let ft=new je;ft.setAttribute("position",new Ue(r,3)),ft.setIndex(new Ue(uf(t),1)),ft.setAttribute("skinIndex",new Ue(ke.da_si,4));let Vt=new Float32Array(e*4);for(let D=0;D<e*4;D++)Vt[D]=ke.da_sw[D]/255;ft.setAttribute("skinWeight",new Ue(Vt,4)),Pn.bong=ft;{let D=new Float32Array(e);for(let U=0;U<e*4;U++){let j=Vt[U];if(j){let rt=rn[ke.da_si[U]];D[U>>2]+=j*(/^(head|neck03|wrist|finger|foot|toe)/.test(rt)?1:/^neck02/.test(rt)?.5:0)}}Pn.D=rf({P:r,Q:t,si:ke.da_si,sw:Vt,n:e,S:s,dfine:ke.da_d,dmax:n.da.dmax,mat:l,giu:D})}{let D=new je,U=lf(ke.giay_p,n.giay),j=new Float32Array(ke.giay_sw.length);for(let rt=0;rt<j.length;rt++)j[rt]=ke.giay_sw[rt]/255;D.setAttribute("position",new Ue(U,3)),D.setAttribute("normal",new Ue(qx(ke.giay_n),3)),D.setIndex(new Ue(ke.giay_t,1)),D.setAttribute("skinIndex",new Ue(ke.giay_si,4)),D.setAttribute("skinWeight",new Ue(j,4)),Pn.giay=D}}function Zx(n,t){let e=new dn;e.generateMipmaps=!1,e.minFilter=e.magFilter=t?Fe:hn;let i=new Image;return e.cho=new Promise(s=>{i.onload=()=>{e.image=i,e.needsUpdate=!0,s()},i.onerror=s}),i.src=n,e}var Th={},Ch=()=>{if(!Th.ban)for(let n in Ln.anh)Th[n]=Zx(Ln.anh[n],n==="ban");return Th},Ih=()=>(Rh(),Promise.all(Object.values(Ch()).map(n=>n.cho))),gf="uniform float uTho;float fTho(vec3 p){return smoothstep(1.02,1.2,p.y)*(1.-smoothstep(1.34,1.44,p.y))*(.35+.65*smoothstep(-.06,.06,p.z))*(1.-smoothstep(.12,.21,abs(p.x)));}",Ia=(n,t)=>(n.onBeforeCompile=e=>{for(let i in n.userData.u)e.uniforms[i]=n.userData.u[i];t(e)},n.customProgramCacheKey=()=>n.userData.ten,n),wi=(n,t,e)=>n.replace(t,t+`
`+e),Jx=(n,t="")=>{n.vertexShader=wi(n.vertexShader,"#include <common>",kc+"attribute float aI;"),n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`vec3 gP=position,gN=vec3(normal);
#ifndef USE_SKINNING
 layda(int(aI+.5),gP,gN);
#endif
 vec3 objectNormal=gN;`),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>","vec3 transformed=gP;"+t)},df=(n,t)=>{n.vertexShader=wi(n.vertexShader,"#include <common>",(t?kc+"attribute float aI;":"")+gf+"uniform vec2 uVien;"),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`
#ifdef USE_SKINNING
 vec3 gN=objectNormal,transformed=position;
#else
 vec3 transformed,gN;${t?"layda(int(aI+.5),transformed,gN);":"transformed=position;gN=normal;"}
#endif
 transformed+=gN*fTho(position)*uTho;`),n.vertexShader=wi(n.vertexShader,"#include <project_vertex>","{vec3 v=normalize(normalMatrix*gN);gl_Position.xy+=v.xy*uVien*gl_Position.w;gl_Position.z+=.00022*gl_Position.w;}")},ii={than:new re("#8a97a5"),tron:new re("#99a5b2"),net:new re("#2f3b49"),chinh:new re("#e0201b"),phu:new re("#f59a1c"),gian:new re("#12a5d6"),vien:new re("#16222f")},ff="varying vec2 v;void main(){gl_Position=vec4(position.xy,0.,1.);}";function Ph(){Rh();let n=Ch(),t=new An,e=rn.length,i=rn.map(()=>{let U=new tr;return U.matrixAutoUpdate=!1,U}),s=new qr(i,rn.map(()=>new he));s.computeBoneTexture(),s.update=()=>{};let r=new he,a=Ln.co.length,o=()=>{let U=new fn(4,4,{depthBuffer:!1,generateMipmaps:!0,minFilter:Bi,magFilter:hn});return U.texture.anisotropy=8,U},c=o(),l=o(),h=o(),d={uTho:{value:0},uSiet:{value:0},uG:{value:null},uGi:{value:new Ce(0,0,1,0)},uLo:{value:new O},uCo3:{value:new O(1,1,1)},uCT:{value:l.texture},uCP:{value:l.texture},uNoi:{value:c.texture},uHai:{value:0},uVien:{value:new bt(.002,.002)}},u=(U,j,rt=0)=>{let it=new Xr(U,j);return it.bindMode="detached",it.bind(s,r),it.frustumCulled=!1,it.receiveShadow=!0,it.renderOrder=rt,t.add(it),it},f=(U,j,rt=0)=>{let it=new wt(U,j);return it.frustumCulled=!1,it.receiveShadow=!0,it.renderOrder=rt,it.visible=!1,t.add(it),it},_=Ia(new Ee({roughness:.58,metalness:0,envMapIntensity:.9}),U=>{Jx(U,"transformed+=objectNormal*fTho(position)*uTho;vAo=aAo;vPh=aPh;vA=uv;vR=position;"),U.vertexShader=wi(U.vertexShader,"#include <common>",gf+"attribute float aAo,aPh;varying float vAo,vPh;varying vec2 vA;varying vec3 vR;"),U.fragmentShader=wi(U.fragmentShader,"#include <common>",`varying float vAo,vPh;varying vec2 vA;varying vec3 vR;uniform sampler2D uCT,uCP,uNoi;uniform float uHai,uSiet;vec4 tC;vec3 tN;
 float toc(vec3 p){float a=abs(atan(p.x,p.z+.004))*57.2958;float y=mix(1.662,1.655,smoothstep(0.,38.,a));y=mix(y,1.600,smoothstep(44.,68.,a));y=mix(y,1.612,smoothstep(80.,98.,a));y=mix(y,1.545,smoothstep(108.,150.,a));return p.y-y;}
 mat3 khungtt(vec3 e,vec3 N,vec2 w){vec3 a=dFdx(e),b=dFdy(e);vec2 s=dFdx(w),t=dFdy(w);vec3 p=cross(b,N),q=cross(N,a),X=p*s.x+q*t.x,Y=p*s.y+q*t.y;float d=max(dot(X,X),dot(Y,Y)),k=d==0.?0.:inversesqrt(d);return mat3(X*k,Y*k,N);}`),U.fragmentShader=U.fragmentShader.replace("#include <color_fragment>","tC=texture2D(uCT,vA);if(uHai>.5)tC=mix(tC,texture2D(uCP,vA),step(.5,vPh));tN=texture2D(uNoi,vA).xyz;diffuseColor.rgb=tC.rgb*tC.rgb;diffuseColor.rgb*=mix(1.,.86+.2*uSiet,tC.a);if(vR.y>1.53){float d=toc(vR),e=fwidth(d)+1e-5;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.036,.052),smoothstep(-e,e,d));}"),U.fragmentShader=U.fragmentShader.replace("#include <normal_fragment_maps>","{vec2 d=(tN.xy*2.-1.)*1.3;normal=normalize(khungtt(-vViewPosition,normal,vA)*vec3(d*1.12,1.));}"),U.fragmentShader=U.fragmentShader.replace("#include <aomap_fragment>","float a1=mix(.24,1.,smoothstep(.10,.90,tN.z))*mix(.72,1.,smoothstep(.1,.9,vAo));reflectedLight.indirectDiffuse*=a1;reflectedLight.directDiffuse*=mix(1.,a1,.85);reflectedLight.indirectSpecular*=a1*a1;reflectedLight.directSpecular*=a1;"),U.fragmentShader=wi(U.fragmentShader,"#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*tC.a*(.16+.10*uSiet);")});_.userData={u:d,ten:"tuong1"};let y=u(Pn.da,_,2),p=f(Pn.da,_,2),m=Ia(new mi({color:ii.vien,side:tn,toneMapped:!1}),U=>df(U,1));m.userData={u:d,ten:"vien1"};let x=u(Pn.da,m,1),v=f(Pn.da,m,1),b=new Ee;b.colorWrite=!1,b.depthWrite=!1;let M=u(Pn.bong,b);M.castShadow=!0,M.receiveShadow=!1;let S=f(Pn.bong,b);S.castShadow=!0,S.receiveShadow=!1,S.customDepthMaterial=Ia(new Ji({depthPacking:nh}),U=>{U.vertexShader=wi(U.vertexShader,"#include <common>",kc),U.vertexShader=U.vertexShader.replace("#include <begin_vertex>","vec3 gP,gN;layda(gl_VertexID,gP,gN);vec3 transformed=gP-gN*.004;")}),S.customDepthMaterial.userData={u:d,ten:"bo5"};let g=Ia(new Ee({roughness:.6}),U=>{U.vertexShader=wi(U.vertexShader,"#include <common>","varying vec3 vR;"),U.vertexShader=wi(U.vertexShader,"#include <begin_vertex>","vR=position;"),U.fragmentShader=wi(U.fragmentShader,"#include <common>","varying vec3 vR;"),U.fragmentShader=U.fragmentShader.replace("#include <color_fragment>","float e=fwidth(vR.y)+1e-5,de=1.-smoothstep(.020-e,.020+e,vR.y),co=smoothstep(.096-e,.096+e,vR.y);diffuseColor.rgb=mix(mix(vec3(.030,.052,.088),vec3(.90),de),vec3(.56,.63,.70),co);")});g.userData={u:{},ten:"giay4"};let w=u(Pn.giay,g);w.castShadow=!0;let C=Ia(new mi({color:ii.vien,side:tn,toneMapped:!1}),U=>df(U,0));C.userData={u:d,ten:"vien2"},u(Pn.giay,C,1);let E=new gi(new Float32Array(256*8),256,2,In,Mn);E.minFilter=E.magFilter=Fe;let L=null,B=!1,F=!0,z=!0,V=!1,$=new Set(Ln.xuyen||[]),k=new wt(new zn(2,2)),Q=new di,H=new yi(-1,1,1,-1,0,1);k.frustumCulled=!1,Q.add(k);let J=new Tn({uniforms:{a:{value:n.nx},b:{value:n.ny},c:{value:n.khe}},vertexShader:ff,fragmentShader:"uniform sampler2D a,b,c;void main(){ivec2 p=ivec2(gl_FragCoord.xy);gl_FragColor=vec4(texelFetch(a,p,0).r,texelFetch(b,p,0).r,texelFetch(c,p,0).r,1.);}",depthTest:!1,depthWrite:!1}),ct=new Tn({uniforms:{a:{value:n.ban},t:{value:E},ph:{value:0},than:{value:ii.than},tron:{value:ii.tron},net:{value:ii.net}},vertexShader:ff,fragmentShader:`uniform sampler2D a,t;uniform float ph;uniform vec3 than,tron,net;
 int ma(float v){return int(v*255./3.+.5)-1;}
 vec4 mau(int i){return i<0?vec4(tron,0.):texelFetch(t,ivec2(i+int(ph),0),0);}
 void main(){ivec2 p=ivec2(gl_FragCoord.xy),S=textureSize(a,0)-1;vec4 o=texelFetch(a,p,0);int i0=ma(o.r);vec3 c=vec3(0.);float W=0.,F=0.,L=0.,vien=0.;
	  // gi\u1EEFa b\u1EAFp c\u01A1 th\xEC c\u1EA3 v\xF9ng quanh \u0111i\u1EC3m c\xF9ng m\u1ED9t m\xE3: kh\u1ECFi d\xF2 \u0111\u1EE7 49 \xF4
	  bool giua=true;for(int k=0;k<16;k++){ivec2 d=k<8?ivec2((k%3-1)*3,(k/3-1)*3):ivec2(((k&3)-1)*(k<12?1:2)-(k<12?0:1),(k<12?2:-1));if(k==4)d=ivec2(3,3);if(ma(texelFetch(a,clamp(p+d,ivec2(0),S),0).r)!=i0){giua=false;break;}}
	  if(giua){vec4 m=mau(i0);L=m.a>.01?1.:0.;c=m.a>.01?m.rgb:i0<0?tron:than;}else{
  for(int y=-3;y<=3;y++)for(int x=-3;x<=3;x++){int i=ma(texelFetch(a,clamp(p+ivec2(x,y),ivec2(0),S),0).r);float r2=float(x*x+y*y),w=exp(-r2/1.6);vec4 m=mau(i);vec3 k=m.a>.01?m.rgb:i<0?tron:than;c+=k*w;L+=(m.a>.01?1.:0.)*w;W+=w;F+=(i==i0?1.:0.)*exp(-r2/5.);}
  c/=W;L/=W;vien=smoothstep(.93,.56,F/13.2);}
  // c\u01A1 s\xE2u \u0111ang l\xE0m vi\u1EC7c n\u1EB1m d\u01B0\u1EDBi c\u01A1 kh\xE1c: g\u1EA1ch ch\xE9o
  float day=0.;vec3 cs=vec3(0.);if(L<.5){for(int k=0;k<2;k++){int j=ma(k==0?o.g:o.b);if(j<0)continue;vec4 m=mau(j);if(m.a>.01&&texelFetch(t,ivec2(j+int(ph),1),0).x>.5){cs=m.rgb;day=1.;break;}}}
  if(day>.5){float d=abs(fract((gl_FragCoord.x+gl_FragCoord.y)/30.)-.5)*30.,k=smoothstep(8.6,7.4,d);c=mix(c,cs,.20+.75*k);L=max(L,.2+.6*k);}
  c=mix(c,mix(net,c*.22,smoothstep(.3,.7,L)),vien*.92);gl_FragColor=vec4(sqrt(c),L);}`,depthTest:!1,depthWrite:!1}),ft=(U,j,rt)=>{let it=n.ban.image.width;rt.width!==it&&rt.setSize(it,it);let It=U.getRenderTarget(),$t=U.toneMapping;k.material=j,U.toneMapping=0,U.setRenderTarget(rt),U.render(Q,H),U.setRenderTarget(It),U.toneMapping=$t},Vt=()=>{p.visible=v.visible=S.visible=B,y.visible=x.visible=!B,M.castShadow=!B};return{nhom:t,sk:s,u:d,nM:a,MAU:ii,soan(U,j,rt,it=1.7){if(d.uVien.value.set(2*it/j,2*it/rt),!(!n.ban.image||!n.khe.image||!n.nx.image||!n.ny.image)){if(F){F=!1,ft(U,J,c);for(let It of["nx","ny","khe"])n[It].dispose()}z&&(z=!1,ct.uniforms.ph.value=0,ft(U,ct,l),V&&(ct.uniforms.ph.value=a,ft(U,ct,h),d.uCP.value=h.texture),d.uHai.value=V?1:0)}},matanh(){F=z=!0},to(U,j){L=[U,j];let rt=E.image.data,it=new re;rt.fill(0),V=!1;for(let It in U){let $t=It.slice(-1),At=$t==="<"||$t===">"?It.slice(0,-1):It,Lt=Ln.co.indexOf(At);if(Lt<0){console.warn("khong co co",At);continue}($t==="<"||$t===">")&&(V=!0);let Wt=U[It],K=j==="nhiet"?it.set("#f3d9cf").lerp(ii.chinh,Math.min(1,Wt)):j==="gian"?ii.gian:Wt>=.75?ii.chinh:ii.phu;for(let _t of[0,1]){if($t==="<"&&_t||$t===">"&&!_t)continue;let ht=(Lt+_t*a)*4;rt[ht]=K.r,rt[ht+1]=K.g,rt[ht+2]=K.b,rt[ht+3]=Math.max(.02,Wt),$.has(At)&&j!=="nhiet"&&(rt[1024+ht]=1)}}E.needsUpdate=!0,z=!0,Vt()},luoi(U){U?(d.uG.value=U.tex,d.uLo.value.set(...U.lo),d.uCo3.value.set(...U.co),d.uGi.value.set(0,Math.min(1,U.K-1),U.R,0)):d.uG.value=null,B=!!U,Vt()},khung(U,j){let rt=Math.min(1,Math.max(0,U))*(j-1),it=Math.min(j-2,Math.floor(rt));d.uGi.value.x=Math.max(0,it),d.uGi.value.y=Math.min(j-1,it+1),d.uGi.value.w=j>1?rt-it:0},dat(U,j){let rt=s.boneMatrices;for(let it=0;it<e;it++){let It=it*4,$t=U[It],At=U[It+1],Lt=U[It+2],Wt=U[It+3],K=it*16,_t=$t+$t,ht=At+At,Tt=Lt+Lt,Mt=$t*_t,Ot=$t*ht,Bt=$t*Tt,ce=At*ht,de=At*Tt,xe=Lt*Tt,P=Wt*_t,le=Wt*ht,zt=Wt*Tt;rt[K]=1-ce-xe,rt[K+1]=Ot+zt,rt[K+2]=Bt-le,rt[K+3]=0,rt[K+4]=Ot-zt,rt[K+5]=1-Mt-xe,rt[K+6]=de+P,rt[K+7]=0,rt[K+8]=Bt+le,rt[K+9]=de-P,rt[K+10]=1-Mt-ce,rt[K+11]=0,rt[K+12]=j[it*3],rt[K+13]=j[it*3+1],rt[K+14]=j[it*3+2],rt[K+15]=1}s.boneTexture.needsUpdate=!0}}}var Z=(n=0,t=0,e=0)=>new O(n,t,e),ve=Math.PI/180,$e=(n,t,e)=>Math.min(e,Math.max(t,n)),En=(n,t,e)=>n+(t-n)*e,un=n=>new Oe().setFromAxisAngle(Z(1),n*ve),ki=n=>new Oe().setFromAxisAngle(Z(0,1),n*ve),Dh=n=>new Oe().setFromAxisAngle(Z(0,0,1),n*ve),qn=(n,t)=>new Oe().setFromAxisAngle(n,t),Be=(...n)=>{let t=n[0].clone();for(let e=1;e<n.length;e++)t.multiply(n[e]);return t},ws=n=>n.clone().invert(),$x=new Oe,_f=(n,t)=>{let e=n.clone().normalize(),i=t.clone().addScaledVector(e,-t.dot(e)).normalize();return new he().makeBasis(e,i,e.clone().cross(i))},As=(n,t,e,i)=>new Oe().setFromRotationMatrix(_f(e,i).multiply(_f(n,t).transpose())),xf=(n,t)=>$x.clone().slerp(n.w<0?new Oe(-n.x,-n.y,-n.z,-n.w):n,t),Nh=(n,t)=>{let e=n.x*t.x+n.y*t.y+n.z*t.z,i=2*Math.atan2(e,n.w);for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i},yf=(n,t)=>new Oe().setFromUnitVectors(n.clone().normalize(),t.clone().normalize()),Kx={2:[8.4,20,34,37],3:[-7.7,30.5,44,46],4:[-17.5,32,34,37],5:[-23.4,14,24,28]},Qx=[[-35,22.3,-7.9],[1.6,-11.9,16],[1.6,-2.9,-28.3]],Es={},Sf,jx=[".L",".R"];function Gc(){if(!Es.L){Sf=an["upperleg01.L"].clone().add(an["upperleg01.R"]).multiplyScalar(.5);for(let n of jx){let t=u=>an[u+n],e=(u,f)=>t(u).clone().sub(t(f)),i=n===".L",s=e("lowerarm01","upperarm01"),r=e("wrist","lowerarm01"),a=e("finger3-1","wrist").normalize(),o=e("finger2-1","finger5-1");o.addScaledVector(a,-o.dot(a)).normalize();let c=a.clone().cross(o);c.dot(e("finger3-3","finger3-1"))<0&&c.negate();let l=e("lowerleg01","upperleg01"),h=e("foot","lowerleg01");Es[n[1]]={s:n,L:i,sg:i?1:-1,S:t("upperarm01"),E:t("lowerarm01"),W:t("wrist"),u:s,f:r,h:a,k:o,n:c,la:s.length(),lb:r.length(),cr:r.clone().addScaledVector(s,-r.dot(s)/s.lengthSq()).normalize(),hin:null,nam:a.clone().multiplyScalar(.083).addScaledVector(c,.035),gk:o.clone().multiplyScalar(Math.cos(12*ve)).addScaledVector(a,Math.sin(12*ve)),H:t("upperleg01"),K:t("lowerleg01"),A:t("foot"),B:t("toe"),t:l,c:h,lt:l.length(),lc:h.length(),fr:Z(0,0,1)};let d=Es[n[1]];d.hin=s.clone().cross(r).normalize()}}}function vf(n,t,e,i,s){let r=Math.sign(n.h.clone().cross(n.k).dot(n.n)),a=e.clone().applyAxisAngle(t,i*ve),o=a.clone().multiplyScalar(-r).cross(t),c=t.clone().multiplyScalar(Math.cos(s)).addScaledVector(o,-Math.sin(s));return{h:t.clone().multiplyScalar(Math.sin(s)).addScaledVector(o,Math.cos(s)),k:c,n:a}}var bf=n=>{let t=Z(...n.vt).normalize(),e=Z(...n.pm||n.vm);return e.addScaledVector(t,-e.dot(t)).normalize(),n.pm&&e.applyAxisAngle(t,-(n.gk||0)*ve),[t,e]},ty=n=>{let t=new Oe(...n).normalize();return[Z(0,1,0).applyQuaternion(t),Z(0,0,1).applyQuaternion(t)]},Fh=n=>{let[t,e]=bf(n),i=new Oe().setFromRotationMatrix(new he().makeBasis(t.clone().cross(e),t,e));return[i.x,i.y,i.z,i.w]},ey=[["spine05",.17,.03,.14],["spine04",.21,.07,.2],["spine03",.22,.16,.24],["spine02",.21,.34,.26],["spine01",.19,.4,.16]],ny=[["neck01",.28],["neck02",.27],["neck03",.2],["head",.25]],Ai={dau:.0694,than1:.1596,than2:.1633,than3:.1117,ua:.0271,la:.0162,tay:.0061,dui:.1416,cang:.0433,ban:.0137};function Mf(n,t,e,i,s){let r=t.clone().sub(n),a=r.length(),o=(e+i)*.9995;a>o&&(r.multiplyScalar(o/a),a=o),a=Math.max(a,Math.abs(e-i)+.02);let c=r.clone().normalize(),l=$e((e*e+a*a-i*i)/(2*e*a),-1,1),h=e*Math.sqrt(1-l*l),d=s.clone().addScaledVector(c,-s.dot(c));return d.lengthSq()<1e-8&&d.set(0,0,1).addScaledVector(c,-c.z),d.normalize(),[n.clone().addScaledVector(c,e*l).addScaledVector(d,h),n.clone().addScaledVector(c,a)]}var Ve=(n,t,e)=>{let i=e==="R";if(i&&n[t+"r"]!==void 0)return Array.isArray(n[t+"r"])?Z(...n[t+"r"]):n[t+"r"];let s=n[t];return Array.isArray(s)?Z(i?-s[0]:s[0],s[1],s[2]):s},Rs={bat:0,v:{}},Uh=(n,t)=>{if(!Rs.bat)return t;let e=Rs.v[n];return e!==void 0&&(t+=2*Math.PI*Math.round((e-t)/(2*Math.PI))),Rs.v[n]=t,t},Ti=.008,Pa=[-.03,-.096];function Ts(n,t){let e={},i={},s={},r=Be(ki(n.yaw||0),un(n.pit||0),ki(n.lan||0),Dh(n.rol||0)),a=Z(...n.at);a.y-=Ti,e.root=r,i.root=a.clone().add(an.root.clone().sub(Sf).applyQuaternion(r));let o=(x,v,b)=>{i[x]=i[v].clone().add(an[x].clone().sub(an[v]).applyQuaternion(e[v])),e[x]=b},c=r,l="root";for(let[x,v,b,M]of ey)c=Be(c,ki((n.tw||0)*b),un((n.sp||0)*v),Dh((n.sb||0)*M)),o(x,l,c),l=x;for(let[x,v]of ny)c=Be(c,un((n.nk||0)*v),ki((n.ny||0)*v)),o(x,l,c),l=x;let h={Q:e,X:i,Tr:s,nam:{},truc:{},long:{},S:{},E:{},W:{},H:{},K:{},A:{},B:{},goc:{}},d=e.spine01,u=ws(d),f=null;if(n.vq||n.vt){let[x,v]=n.vq?ty(n.vq):bf(n);if(f={R:x,F:v,...vf(Es.R,x,v,n.gk||0,(n.ga??38)*ve)},n.lt>0){let b=vf(Es.L,x,v.clone().negate(),-(n.gkl??0),(n.gal??38)*ve);f.L=b,f.Lp=Z(...n.hwr).addScaledVector(x,n.ld??.095)}}let _=x=>{let v=Es[x],b=v.sg,M=i.root.clone().add(v.H.clone().sub(an.root).applyQuaternion(r)),S=x==="R"&&n.tr&&!n.ftr?null:Ve(n,"ft",x),g=Ve(n,"kp",x)||Z(b*.12,0,1),w=x==="R"?n.fsr??(S&&n.ftr?0:n.fs):n.fs,C,E,L,B;if(S){let F=S.clone();if(F.y-=Ti,!w&&(n.sy??0)>-5){let z=Be(ki(n.fw||0),ki(b*(Ve(n,"fy",x)??8)),un(Ve(n,"fp",x)||0)),V=Be(z,un(-(Ve(n,"to",x)||0))),$=-9;for(let[k,Q]of Eh()[x]){let H=k?Q.clone().sub(v.B).applyQuaternion(V).add(v.B.clone().sub(v.A).applyQuaternion(z)):Q.clone().sub(v.A).applyQuaternion(z),J=n.be?H.z+F.z>n.be[1]?n.be[0]:0:n.sy??0;$=Math.max($,J-Ti-F.y-H.y)}($>0||n.cs&&$>-n.cs)&&(F.y+=$)}[C,E]=Mf(M,F,v.lt,v.lc,g),L=C.clone().sub(M).normalize(),B=E.clone().sub(C).normalize()}else L=Ve(n,"t",x).normalize(),B=Ve(n,"s",x).normalize(),C=M.clone().addScaledVector(L,v.lt),E=C.clone().addScaledVector(B,v.lc);return{H:M,K:C,A:E,T:L,Cg:B,ft:S,kp:g,fsb:w}};if(n.bam&&n.bam[0]==="hong"){let x=_("L").T.applyQuaternion(ws(r)),v=Math.atan2(x.z,-x.y),b=n.bk??.045,M=.104+b,S=.08+b,g=v<.12?-.01:$e((S-M*Math.cos(v))/Math.sin(v),-.012,.15);h.bh=Z(0,g,M).applyQuaternion(r).add(a)}for(let x of["L","R"]){let v=Es[x],b=v.sg,M=P=>P+v.s,S=t?t[x]:Ve(n,"hw",x);if(n.bam){let[P,le,zt,me]=n.bam;S=P==="hong"?h.bh.clone():P==="vai"?Z(0,i.neck01.y+zt,me):P==="goi"?(()=>{let yt=_("L"),ie=Z(0,yt.T.y,yt.T.z).normalize(),Gt=Z(0,ie.z,-ie.y);return yt.K.clone().addScaledVector(ie,-.085+me).addScaledVector(Gt,.12+zt)})():Z(0,zt??Pa[0],me??Pa[1]).applyQuaternion(e.spine01).add(i.neck01),S.x=b*le}if(n.bc&&x==="L"){let P=_("L"),le=P.T.clone().sub(P.Cg);le.addScaledVector(P.Cg,-le.dot(P.Cg)).normalize(),S=P.A.clone().addScaledVector(le,n.bc===1?.062:n.bc).addScaledVector(P.Cg,-.02)}let g=Ve(n,"u",x),w=Ve(n,"f",x),C=(n.tt&&Ve(n,"th",x)?Ve(n,"th",x).applyQuaternion(e.spine01):Ve(n,"th",x))||Z(-b,0,0),E=Ve(n,"wr",x)||0,L=Ve(n,"el",x),B=Ve(n,"pr",x)||0,F=Ve(n,"hd",x);n.tt&&(g&&g.applyQuaternion(e.spine01),w&&w.applyQuaternion(e.spine01));let z=t&&t.ep?t.ep[x]:Ve(n,"ep",x)||Z(0,-1,0),V=null;f&&(x==="R"?V=As(v.h,v.k,f.h,f.k):f.L&&(V=As(v.h,v.k,f.L.h,f.L.k),n.lt<1&&S?S=S.clone().lerp(f.Lp,n.lt):S=f.Lp)),i[M("clavicle")]=i.spine01.clone().add(an[M("clavicle")].clone().sub(an.spine01).applyQuaternion(d));let $,k,Q,H,J;for(let P=0;P<(S?6:2);P++){let le=(P||!S)&&g?g.clone():Z(b*.3,-1,0),zt=le.applyQuaternion(u).normalize(),me=Math.acos($e(-zt.y,-1,1))/ve,yt=Math.sin(Math.min(me,90)*ve),ie=(L??0)+Math.max(0,me-25)*.15,Gt=$e(zt.z,-1,1)*yt*(zt.z>0?11:14)-B,Kt=$e(zt.x*b,-1,1),R=Be(d,Dh(b*ie),ki(-b*Gt));if(e[M("clavicle")]=R,$=i[M("clavicle")].clone().add(v.S.clone().sub(an[M("clavicle")]).applyQuaternion(R)),S){let dt=H?v.nam.clone().applyQuaternion(H):(w||Z(0,1,0)).clone().normalize().multiplyScalar(.09);[k,Q]=Mf($,S.clone().sub(dt),v.la,v.lb,z),g=k.clone().sub($).normalize(),w=Q.clone().sub(k).normalize()}else g=g.clone().normalize(),w=w.clone().normalize(),k=$.clone().addScaledVector(g,v.la),Q=k.clone().addScaledVector(w,v.lb);J=w.clone().addScaledVector(g,-w.dot(g));let A=J.length();if(A<.16){let dt=S?z.clone().negate():Ve(n,"cr",x)||Z(0,0,1);dt.addScaledVector(g,-dt.dot(g)).normalize(),J.normalize().multiplyScalar(A/.16).add(dt.multiplyScalar(1-A/.16))}let Y=g.clone().cross(J).normalize(),ut=As(v.f,v.hin,w,Y),ot=F||w,St=Ve(n,"xt",x);if(St!==void 0&&C.copy(v.k).applyQuaternion(ut).applyAxisAngle(w,b*St*ve),H=As(v.h,v.k,ot,C),!F&&St===void 0&&Ve(n,"th",x)&&(Ve(n,"g",x)??1)>.55){let dt=v.n.clone().applyQuaternion(H),Rt=v.gk.clone().applyQuaternion(H),Pt=C.clone().addScaledVector(dt,-C.dot(dt)).normalize(),Qt=Math.atan2(dt.dot(Rt.clone().cross(Pt)),Rt.dot(Pt));H=Be(qn(dt,$e(Qt,-24*ve,24*ve)),H)}V&&(H=x==="R"?V:H.slerp(V,n.lt)),E&&(H=Be(qn(v.k.clone().applyQuaternion(H),(v.L?-1:1)*E*ve),H));let Et=v.f.clone().normalize(),et=Uh("tw"+x,Nh(Be(ws(ut),H),Et));h.goc["xoay"+x]=et/ve*b;{let dt=Be(ut,qn(Et,et)),Rt=v.h.clone().applyQuaternion(H),Pt=v.h.clone().applyQuaternion(dt);h.goc["gap"+x]=Math.atan2(Rt.dot(v.n.clone().applyQuaternion(dt)),Rt.dot(Pt))/ve,h.goc["lech"+x]=Math.atan2(Rt.dot(v.k.clone().applyQuaternion(dt)),Rt.dot(Pt))/ve}e[M("lowerarm01")]=Be(ut,qn(Et,et*.25)),e[M("lowerarm02")]=Be(ut,qn(Et,et*.72)),e[M("wrist")]=H;let at=As(v.u,v.cr,g,J),Ct=Be(ws(R),at),Ut=v.u.clone().normalize(),I=yf(Ut,Ut.clone().applyQuaternion(Ct)),tt=Be(ws(I),Ct),pt=Uh("ta"+x,(dt=>(dt>117?dt-360:dt<-243?dt+360:dt)*b*ve)(Nh(tt,Ut)*b/ve));h.goc["xoayvai"+x]=pt/ve*b,e[M("shoulder01")]=Be(R,xf(I,.34)),e[M("upperarm01")]=Be(R,I,qn(Ut,pt*.32)),e[M("upperarm02")]=Be(R,I,qn(Ut,pt))}i[M("shoulder01")]=null,s[M("shoulder01")]=$.clone().sub(v.S.clone().applyQuaternion(e[M("shoulder01")])),i[M("upperarm01")]=$,i[M("upperarm02")]=$.clone().add(an[M("upperarm02")].clone().sub(v.S).applyQuaternion(e[M("upperarm01")])),s[M("upperarm02")]=$.clone().sub(v.S.clone().applyQuaternion(e[M("upperarm02")])),i[M("lowerarm01")]=k,i[M("lowerarm02")]=k.clone().add(an[M("lowerarm02")].clone().sub(v.E).applyQuaternion(e[M("lowerarm01")])),s[M("lowerarm02")]=k.clone().sub(v.E.clone().applyQuaternion(e[M("lowerarm02")])),i[M("wrist")]=Q,h.S[x]=$,h.E[x]=k,h.W[x]=Q,h.nam[x]=Q.clone().add(v.nam.clone().applyQuaternion(H)),h.truc[x]=v.gk.clone().applyQuaternion(H),h.long[x]=v.n.clone().applyQuaternion(H),h.goc["khuyu"+x]=180-g.angleTo(w)/ve,h.goc["cotay"+x]=w.angleTo(v.h.clone().applyQuaternion(H))/ve,h.goc["dang"+x]=g.angleTo(Z(0,-1,0).applyQuaternion(d))/ve;let ct=Ve(n,"g",x)??1,ft=Ve(n,"gt",x)??ct,Vt=new O().crossVectors(v.h,v.n).normalize();for(let P=2;P<=5;P++){let le=M("wrist"),[zt,...me]=Kx[P];me.forEach((yt,ie)=>{let Gt=M(`finger${P}-${ie+1}`),Kt=Be(e[le],qn(Vt,yt*ct*ve));ie||(Kt=Be(Kt,qn(v.n,-v.sg*zt*Math.min(1,ct)*ve))),o(Gt,le,Kt),le=Gt})}{let P=M("wrist");Qx.forEach((le,zt)=>{let me=M(`finger1-${zt+1}`),yt=Z().addScaledVector(v.h,le[0]).addScaledVector(v.n,le[1]).addScaledVector(v.k,le[2]),ie=yt.length();o(me,P,Be(e[P],qn(yt.multiplyScalar(1/ie),-v.sg*ie*Math.min(1.25,ft)*ve))),P=me})}let{H:D,K:U,A:j,T:rt,Cg:it,ft:It,kp:$t,fsb:At}=_(x),Lt=rt.clone().sub(it);Lt.addScaledVector(rt,-Lt.dot(rt));let Wt=Lt.length();if(Wt<.14){let P=$t.clone().addScaledVector(rt,-$t.dot(rt)).normalize();Lt.normalize().multiplyScalar(Wt/.14).add(P.multiplyScalar(1-Wt/.14))}let K=As(v.t,v.fr,rt,Lt),_t=Be(ws(r),K),ht=v.t.clone().normalize(),Tt=yf(ht,ht.clone().applyQuaternion(_t)),Mt=Uh("t1"+x,Nh(Be(ws(Tt),_t),ht));e[M("pelvis")]=Be(r,xf(Tt,.26)),s[M("pelvis")]=D.clone().sub(v.H.clone().applyQuaternion(e[M("pelvis")])),i[M("pelvis")]=null,e[M("upperleg01")]=Be(r,Tt,qn(ht,Mt*.4)),e[M("upperleg02")]=Be(r,Tt,qn(ht,Mt)),i[M("upperleg01")]=D,s[M("upperleg02")]=D.clone().sub(v.H.clone().applyQuaternion(e[M("upperleg02")])),i[M("upperleg02")]=null;let Ot=rt.clone().sub(it);if(Ot.addScaledVector(it,-Ot.dot(it)),Ot.length()<.14){let P=$t.clone().addScaledVector(it,-$t.dot(it)).normalize(),le=Ot.length();Ot.normalize().multiplyScalar(le/.14).add(P.multiplyScalar(1-le/.14))}let Bt=As(v.c,v.fr,it,Ot),ce=Ve(n,"fp",x)||0,de=Ve(n,"fy",x)??8,xe=At?Be(Bt,un(ce)):Be(ki(n.fw||0),ki(b*de),un(ce));e[M("lowerleg01")]=Bt,e[M("lowerleg02")]=Bt,i[M("lowerleg01")]=U,i[M("lowerleg02")]=null,s[M("lowerleg02")]=U.clone().sub(v.K.clone().applyQuaternion(Bt)),e[M("foot")]=xe,i[M("foot")]=j,o(M("toe"),M("foot"),Be(xe,un(-(Ve(n,"to",x)||0)))),h.H[x]=D,h.K[x]=U,h.A[x]=j,h.B[x]=i[M("toe")],h.goc["goi"+x]=180-rt.angleTo(it)/ve,h.goc["hong"+x]=rt.clone().negate().angleTo(Z(0,1,0).applyQuaternion(r))/ve}let y=Z(),p=(x,v)=>y.addScaledVector(v,x),m=(x,v,b)=>x.clone().lerp(v,b);p(Ai.dau,i.head.clone().add(Z(0,.07,.03).applyQuaternion(e.head))),p(Ai.than1,i.spine01.clone().add(Z(0,.08,.055).applyQuaternion(e.spine01))),p(Ai.than2,i.spine03.clone().add(Z(0,.09,.045).applyQuaternion(e.spine03))),p(Ai.than3,a.clone().add(Z(0,.05,.01).applyQuaternion(r)));for(let x of["L","R"])p(Ai.ua,m(h.S[x],h.E[x],.577)),p(Ai.la,m(h.E[x],h.W[x],.457)),p(Ai.tay,h.nam[x]),p(Ai.dui,m(h.H[x],h.K[x],.41)),p(Ai.cang,m(h.K[x],h.A[x],.446)),p(Ai.ban,m(h.A[x],h.B[x],.5));return h.tt=y,h.at=a,h}function Oh(n,t,e){for(let i=0;i<rn.length;i++){let s=rn[i],r=n.Q[s],a=n.Tr[s]||n.X[s].clone().sub(an[s].clone().applyQuaternion(r));t[i*4]=r.x,t[i*4+1]=r.y,t[i*4+2]=r.z,t[i*4+3]=r.w,e[i*3]=a.x,e[i*3+1]=a.y+Ti,e[i*3+2]=a.z}}var iy=(n,t,e)=>Array.isArray(n)?n.map((i,s)=>typeof i=="number"?En(i,(t||n)[s],e):i):typeof n=="number"?En(n,t??n,e):n,sy=(n,t,e)=>{let i={};for(let s of new Set([...Object.keys(n),...Object.keys(t)]))i[s]=iy(n[s]??(typeof t[s]=="number"?0:t[s]),t[s]??(typeof n[s]=="number"?0:n[s]),e);return i};function ry(n,t,e){let i=n.length,s=0;for(;s<i-2&&t>n[s+1][0];)s++;let r=n[s],a=n[s+1],o=a[0]-r[0],c=$e((t-r[0])/o,0,1),l=new Set(n.flatMap(_=>Object.keys(_[1]))),h={},d=(_,y,p)=>{let m=n[y][1][_];return p===void 0?m:m[p]},u=(_,y,p)=>{let m=y===0||y===i-1;if(m&&!e)return 0;let x=m?d(_,i-2,p):d(_,y-1,p),v=m?d(_,0,p):d(_,y,p),b=m?d(_,1,p):d(_,y+1,p),M=((m?d(_,i-1,p):v)-x)/(m?n[i-1][0]-n[i-2][0]:n[y][0]-n[y-1][0]),S=(b-v)/(m?n[1][0]-n[0][0]:n[y+1][0]-n[y][0]);return M*S<=0?0:2*M*S/(M+S)*.5+(M+S)/2*.5},f=(_,y)=>{let p=d(_,s,y),m=d(_,s+1,y),x=c*c,v=x*c;return p*(2*v-3*x+1)+u(_,s,y)*o*(v-2*x+c)+m*(-2*v+3*x)+u(_,s+1,y)*o*(v-x)};for(let _ of l){let y=d(_,s);h[_]=typeof y=="number"?f(_):Array.isArray(y)?y.map((p,m)=>f(_,m)):y}for(let[_,y]of[["ft","fp"],["ftr","fpr"]]){let p=r[1][_],m=a[1][_];if(!p||!m||p[1]>.106||m[1]>.106)continue;let x=Math.hypot(m[0]-p[0],m[2]-p[2]);if(x<.05)continue;let v=$e((c-.12)/.76,0,1),b=v*v*(3-2*v),M=Math.sin(Math.PI*v);h[_]=[En(p[0],m[0],b),En(p[1],m[1],b)+Math.min(.09,.025+x*.16)*M*M,En(p[2],m[2],b)],h[y]=(h[y]||0)+(1-v)*26*M}return h}var ay=n=>{for(let t of new Set(n.flatMap(e=>Object.keys(e[1])))){let e=n.findIndex(s=>s[1][t]!==void 0),i=n[e][1][t];e>0&&/^(fpr?|tor?|sp|sb|nk|ny|tw|yaw|rol|pit|lan|pr|wr)$/.test(t)&&(i=0);for(let s of n)s[1][t]===void 0?s[1]={...s[1],[t]:i}:i=s[1][t]}if(n[0][1].vq){let t=null;n=n.map(([e,i])=>{let s=i.vq;return t&&s[0]*t[0]+s[1]*t[1]+s[2]*t[2]+s[3]*t[3]<0&&(s=s.map(r=>-r)),t=s,[e,{...i,vq:s}]})}return n},Vc=(n,t)=>{let e=t;return ay(n.khoa.map(([i,s],r)=>{e=s?oy(e,s):{...t};let a=n.kq&&n.kq[r],o={...e,...a||{}};return o.vt&&!o.vq&&(o.vq=Fh(e)),delete o.vt,delete o.vm,delete o.pm,delete o.uf,[i,o]}))},oy=(n,t)=>{let e={...n};t.pm&&delete e.vm,t.vm&&delete e.pm;for(let i in t)e[i]=t[i];return e};function Bh(n,t,e){Gc();let i=e?{...n.p,...e.p||{}}:n.p,s,r=null;if(n.khoa){let o=e?Vc(n,i):n._K||(n._K=Vc(n,i));s=ry(o,t,n.vong)}else{let o={...i,...n.a,...e?.a||{}},c={...i,...n.a,...n.b,...e?.b||{}};if(s=sy(o,c,t),n.giua){let l=4*t*(1-t);for(let h in n.giua){let d=n.giua[h];s[h]=Array.isArray(d)?s[h].map((u,f)=>u+d[f]*l):(s[h]||0)+d*l}}if(n.thang){let l=Ts(o),h=Ts(c);if(r={L:l.nam.L.lerp(h.nam.L,t),R:l.nam.R.lerp(h.nam.R,t),ep:{}},n.cong){let d=4*t*(1-t);for(let u of["L","R"])r[u].x+=n.cong[0]*d*(u==="L"?1:-1),r[u].y+=n.cong[1]*d,r[u].z+=n.cong[2]*d}for(let d of["L","R"]){let u=f=>{let _=f.W[d].clone().sub(f.S[d]).normalize(),y=f.E[d].clone().sub(f.S[d]);return y.addScaledVector(_,-y.dot(_)).normalize()};r.ep[d]=u(l).lerp(u(h),t).normalize(),r[d].y+=0}}}let a=Ts(s,r);if(s.gS||s.gE||s.gEL)for(let o=0;o<4;o++){let c=s.gEL?a.E.L:s.gE?a.E.L.clone().lerp(a.E.R,.5):a.S.L.clone().lerp(a.S.R,.5),l=c.y+Ti,h=s.gEL?[s.gEL[0]-c.x,s.gEL[1]-l,s.gEL[2]-c.z]:[0,(s.gE||s.gS)[0]-l,(s.gE||s.gS)[1]-c.z];if(Math.abs(h[0])+Math.abs(h[1])+Math.abs(h[2])<3e-4)break;s.at=s.at.map((d,u)=>d+h[u]),a=Ts(s,r)}if(n.can){let o=n.kg||0,c=66;for(let l=0;l<5;l++){let h=o?a.tt.clone().multiplyScalar(c).addScaledVector(a.nam.L,o/2).addScaledVector(a.nam.R,o/2).multiplyScalar(1/(c+o)):a.tt,d=n.can===2?a.A.L.clone().lerp(a.B.L,.45):a.A.L.clone().lerp(a.B.L,.45).add(a.A.R.clone().lerp(a.B.R,.45)).multiplyScalar(.5),u=(d.z-h.z)*.85,f=n.can===2?(d.x-h.x)*.85:0;if(Math.abs(u)+Math.abs(f)<4e-4)break;s.at=[s.at[0]+f,s.at[1],s.at[2]+u],r&&!n.codinh&&(r.L.z+=u,r.R.z+=u),a=Ts(s,r)}}return a.P=s,a}var La=new O;function Yn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;La.copy(t),La[i]=0,La.normalize();let l=.5*a/(a+o),h=1-La.angleTo(n)/c;return Math.sign(La[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Hc=class n extends On{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new O,l=new O,h=new O(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,_=d.length/6,y=new O,p=.5/a;for(let m=0,x=0;m<d.length;m+=3,x+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),d[m+0]=h.x*Math.sign(c.x)+l.x*r,d[m+1]=h.y*Math.sign(c.y)+l.y*r,d[m+2]=h.z*Math.sign(c.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/_)){case 0:y.set(1,0,0),f[x+0]=Yn(y,l,"z","y",r,i),f[x+1]=1-Yn(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),f[x+0]=1-Yn(y,l,"z","y",r,i),f[x+1]=1-Yn(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),f[x+0]=1-Yn(y,l,"x","z",r,t),f[x+1]=Yn(y,l,"z","x",r,i);break;case 3:y.set(0,-1,0),f[x+0]=1-Yn(y,l,"x","z",r,t),f[x+1]=1-Yn(y,l,"z","x",r,i);break;case 4:y.set(0,0,1),f[x+0]=1-Yn(y,l,"x","y",r,t),f[x+1]=1-Yn(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),f[x+0]=Yn(y,l,"x","y",r,t),f[x+1]=1-Yn(y,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var gr=Z(0,1,0),Is=Z(),is=Z(),_r=Z(),jS=new Oe,mr=new he,Zn=n=>n.isVector3?n:Z(...n),wf,te=()=>wf||(wf={khung:new Ee({color:"#4d6078",roughness:.48,metalness:.12}),xam:new Ee({color:"#6d7f92",roughness:.45,metalness:.3}),den:new Ee({color:"#1f2833",roughness:.66,metalness:.05}),dem:new Ee({color:"#222d3a",roughness:.62}),chi:new Ee({color:"#3f4d5e",roughness:.7}),crom:new Ee({color:"#e3e7ea",roughness:.17,metalness:1}),thep:new Ee({color:"#aab2b9",roughness:.34,metalness:.95}),cap:new Ee({color:"#14171a",roughness:.45,metalness:.3}),day:new Ee({color:"#e9b10a",roughness:.75}),thung:new Ee({color:"#e7dfcf",roughness:.9}),bong:new Ee({color:"#2b6cb8",roughness:.48}),bongta:new Ee({color:"#1f2328",roughness:.82}),tham:new Ee({color:"#2a5c8c",roughness:.95}),nuoc:new ha({color:"#9fd3f2",roughness:.08,transparent:!0,opacity:.55}),nap:new Ee({color:"#1b5dab",roughness:.5}),go:new Ee({color:"#c9a06b",roughness:.7}),tuong:new Ee({color:"#c9d3dc",roughness:.95}),nhuadd:new Ee({color:"#dff03c",roughness:.85})}),Ht=()=>new An,ne=(n,t={})=>(n.castShadow=t.bong!==0,n.receiveShadow=!0,n),si=n=>(n.userData.ro=1,n),we=(n,t,e,i,s)=>ne(new wt(new Hc(n,t,e,3,Math.min(i,n/2.01,t/2.01,e/2.01)),s));function lt(n,t,e,i,s,r){t=Zn(t),e=Zn(e);let a=t.distanceTo(e);if(a<1e-4)return;let o=r?we(i*2,a+i*.6,i*2,i*.28,s):ne(new wt(new ye(i,i,a,20),s));o.position.copy(t).lerp(e,.5);let c=e.clone().sub(t).normalize();if(r){let l=Math.abs(c.y)>.98?Z(0,0,1):Z(0,1,0),h=Z().crossVectors(c,l).normalize(),d=Z().crossVectors(h,c);o.quaternion.setFromRotationMatrix(mr.makeBasis(h,c,d))}else o.quaternion.setFromUnitVectors(gr,c);return n.add(o),o}function bn(n,t,e,i=20){let s=ne(new wt(new ye(t,t,1,i),e));return s.frustumCulled=!1,n.add(s),(r,a)=>{let o=_r.copy(a).sub(r).length();s.visible=o>.001,s.visible&&(s.position.copy(r).lerp(a,.5),s.scale.set(1,o,1),s.quaternion.setFromUnitVectors(gr,_r.multiplyScalar(1/o)))}}var cy=(n,t={})=>{let e=document.createElement("canvas");e.width=e.height=256;let i=e.getContext("2d");i.fillStyle=t.nen||"#1b1e22",i.fillRect(0,0,256,256),i.translate(128,128),i.strokeStyle=t.vien||"#8d959c",i.lineWidth=5,i.beginPath(),i.arc(0,0,117,0,7),i.stroke(),i.fillStyle=t.mau||"#cfd6dc",i.font="800 40px Archivo,Arial,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(n,0,-78),i.save(),i.rotate(Math.PI),i.fillText(n,0,-78),i.restore();let s=new Di(e);return s.colorSpace=ln,s.anisotropy=8,s},zh={};function Cs(n=.18,t=.038,e="10 KG",i){let s=Ht(),r=n+"|"+t+"|"+e;if(!zh[r]){let d=[[.026,-t/2],[n*.3,-t/2],[n*.34,-t/2+.007],[n*.84,-t/2+.007],[n*.88,-t/2],[n*.985,-t/2],[n,-t/2+.005],[n,t/2-.005],[n*.985,t/2],[n*.88,t/2],[n*.84,t/2-.007],[n*.34,t/2-.007],[n*.3,t/2],[.026,t/2]].map(u=>new bt(...u));zh[r]=[new gs(d,56),new ye(n*.84,n*.84,8e-4,48),new Ee({map:cy(e,{vien:i}),roughness:.75})]}let[a,o,c]=zh[r],l=ne(new wt(a,te().den));l.rotation.z=Math.PI/2,s.add(l);for(let d of[-1,1]){let u=new wt(o,c);u.rotation.z=-d*Math.PI/2,u.rotation.y=0,u.position.x=d*(t/2-.0066),u.receiveShadow=!0,s.add(u)}let h=ne(new wt(new ye(.036,.036,t+.004,24),te().thep));return h.rotation.z=Math.PI/2,s.add(h),s}function Af(n=1){let t=Ht(),e=.046+.017*n,i=.07+.034*n,s=new ps;for(let o=0;o<6;o++){let c=o*Math.PI/3+Math.PI/6;o?s.lineTo(Math.cos(c)*e,Math.sin(c)*e):s.moveTo(Math.cos(c)*e,Math.sin(c)*e)}s.closePath();let r=new ir(s,{depth:i-.016,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:3});r.translate(0,0,-(i-.016)/2);for(let o of[-1,1]){let c=ne(new wt(r,te().den));c.rotation.y=Math.PI/2,c.position.x=o*(.066+i/2),t.add(c);let l=ne(new wt(new ye(.03,.034,.012,24),te().thep));l.rotation.z=Math.PI/2,l.position.x=o*.062,t.add(l)}let a=ne(new wt(new gs([[1e-4,-.066],[.0135,-.066],[.0145,-.045],[.0165,0],[.0145,.045],[.0135,.066],[1e-4,.066]].map(o=>new bt(...o)),20),te().crom));return a.rotation.z=Math.PI/2,t.add(a),t}function kh(n={}){let t=Ht(),e=te(),i=(s,r,a,o)=>{let c=ne(new wt(new ye(s,s,r,24),o));c.rotation.z=Math.PI/2,c.position.x=a,t.add(c)};i(.014,1.31,0,e.crom);for(let s of[-1,1]){i(.025,.41,s*.86,e.thep),i(.037,.022,s*.655,e.thep);let r=.668;for(let[a,o,c,l]of n.dia||[[.18,.036,"10 KG","#d8c21c"]]){let h=Cs(a,o,c,l);h.position.x=s*(r+o/2),t.add(h),r+=o+.002}(n.dia||[1]).length&&i(.034,.026,s*(r+.014),e.den)}return t}function ly(){let n=Ht(),t=[[-.56,0],[-.36,0],[-.26,0],[-.17,-.034],[-.07,.012],[0,-.006],[.07,.012],[.17,-.034],[.26,0],[.36,0],[.56,0]].map(e=>Z(e[0],e[1],0));n.add(ne(new wt(new Fi(new _i(t,!1,"catmullrom",.25),90,.0135,12),te().crom)));for(let e of[-1,1]){let i=ne(new wt(new ye(.025,.025,.2,20),te().thep));i.rotation.z=Math.PI/2,i.position.x=e*.48,n.add(i);let s=Cs(.115,.03,"5 KG","#e8ecef");s.position.x=e*.42,n.add(s)}return n}function pn(n,t,e,i){let s=Ht(),r=Math.min(n,t,e)*.42,a=we(n,t,e,r,i||te().dem);if(a.userData.dem=[n,t,e],a.userData.ti={b:[n/2,t/2,e/2],r},s.add(a),!i&&t<=n&&t<=e){let o=new ps,c=n/2+8e-4,l=e/2+8e-4,h=r;o.moveTo(-c+h,-l),o.lineTo(c-h,-l),o.quadraticCurveTo(c,-l,c,-l+h),o.lineTo(c,l-h),o.quadraticCurveTo(c,l,c-h,l),o.lineTo(-c+h,l),o.quadraticCurveTo(-c,l,-c,l-h),o.lineTo(-c,-l+h),o.quadraticCurveTo(-c,-l,-c+h,-l);let d=new wt(new ir(o,{depth:.0035,bevelEnabled:!1,curveSegments:8}),te().chi);d.rotation.x=Math.PI/2,d.position.y=.002,d.receiveShadow=!0,s.add(d)}return s}var Pe=(n,t,e)=>(n.position.copy(Zn(t)),e&&n.quaternion.copy(e),n),Vi=(n,t,e,i)=>{let s=Is.copy(e).normalize(),r=is.copy(i||gr);Math.abs(s.dot(r))>.97&&r.set(0,0,1);let a=_r.crossVectors(s,r).normalize(),o=r.crossVectors(a,s);n.quaternion.setFromRotationMatrix(mr.makeBasis(s,o,a)),n.position.copy(t)},hy=(n,t,e,i,s)=>{lt(n,[0,.03,e],[0,.03,i],.026,s,1);for(let r of[e,i]){lt(n,[-t,.028,r],[t,.028,r],.026,s,1);for(let a of[-t,t]){let o=we(.06,.056,.062,.012,te().den);o.position.set(a,.028,r),n.add(o)}}},Wc=n=>Is.copy(n.nam.L).add(n.nam.R).multiplyScalar(.5);function uy(n,t,e){let i=[];for(let[s,r]of n?.X?.do||[]){if(r?.day||!/^cap(thanh|tay)$/.test(s))continue;let a=Zn(r.p).clone();if(s==="capthanh")i.push(a);else if(r.mot)i.push(a);else{let o=a.clone();o.x*=-1,i.push(Math.hypot(a.x-t,a.z-e)<=Math.hypot(o.x-t,o.z-e)?a:o)}}return i}function Tf(n,t,e){let i=te(),s=Ht(),r=ne(new wt(new xi(.04,.0095,14,36),i.den)),a=ne(new wt(new ye(.04,.04,.012,28),i.thep)),o=ne(new wt(new ye(.009,.009,.044,14),i.crom));a.rotation.x=o.rotation.x=Math.PI/2,s.add(r,a,o),s.position.copy(t),s.quaternion.setFromUnitVectors(Z(0,0,1),e),s.traverse(c=>{c.userData.rr=1}),n.add(s)}function Ef(n,t,e,i){let s=_r.copy(t).sub(n).normalize(),r=i.crossVectors(e,s).normalize();return(r.y<-.35||Math.abs(r.y)<=.35&&r.dot(s)>1)&&r.negate(),s.y<-.6&&r.z*Math.sign(n.z||1)>0&&r.negate(),r.multiplyScalar(.046).add(n)}var Xc={bang(n){let t=Ht(),e=te(),i=n.h||.42,s=n.z,r=n.w||1.15;if(n.doc){let a=n.x||0,o=n.d||.28;t.add(Pe(pn(o,.08,r),[a,i-.04,s]));for(let c of[s-r/2+.16,s+r/2-.16])lt(t,[a,i-.08,c],[a,.05,c],.026,e.khung,1),lt(t,[a-.2,.028,c],[a+.2,.028,c],.026,e.khung,1);return lt(t,[a,.14,s-r/2+.16],[a,.14,s+r/2-.16],.022,e.khung,1),{nhom:t}}t.add(Pe(pn(r,.08,n.d||.3),[n.x||0,i-.04,s]));for(let a of[-r/2+.14,r/2-.14])lt(t,[a,i-.08,s],[a,.05,s],.026,e.khung,1),lt(t,[a,.028,s-.2],[a,.028,s+.2],.026,e.khung,1);return lt(t,[-r/2+.14,.14,s],[r/2-.14,.14,s],.022,e.khung,1),{nhom:t}},taycam(n){let t=Ht(),e=te(),i=0;return{nhom:t,cap(s){if(!i++)for(let r of["L","R"]){let a=Ht(),o=ne(new wt(new ye(.016,.016,.13,18),e.den));o.rotation.z=Math.PI/2,a.add(si(o)),Vi(a,s.nam[r].clone(),s.truc[r].clone()),t.add(a);let c=s.nam[r].clone().addScaledVector(s.truc[r],(n.dau||-1)*.07),l=Zn(n.ve).clone();r==="R"&&(l.x*=-1),lt(t,c,l,.014,e.thep)}}}},bongbay(n,t){let e=Ht(),i=ne(new wt(new Ui(n.r||.11,40,28),n.m?te()[n.m]:te().bongta));e.add(i);let s=n.qd.map(([o,c,l])=>[o,c==="tay"?null:Zn(c).clone(),l]),r=Z(),a=Z();return{nhom:e,cap(o,c,l){let h=0;for(;h<s.length-2&&l>=s[h+1][0];)h++;let d=s[h],u=s[h+1];if(!d[1]&&!u[1]){i.position.copy(o.nam.L).add(o.nam.R).multiplyScalar(.5);return}r.copy(d[1]||t.tay(d[0])),a.copy(u[1]||t.tay(u[0]));let f=$e((l-d[0])/(u[0]-d[0]),0,1);i.position.lerpVectors(r,a,f),i.position.y+=(d[2]||0)*4*f*(1-f),i.rotation.x=l*9}}},ghe(n){let t=Ht(),e=te(),i=(n.a||0)*ve,s=n.h||.44,r=n.z||0,a=n.L||.8,o=n.w||.28,c=n.sl??.16,l=Ht();n.quay&&(l.rotation.y=Math.PI),t.add(l),n.ngoi!==0&&l.add(Pe(pn(o+.05,.075,c*2),[0,s-.0375,r+c]));let h=Z(0,Math.sin(i),-Math.cos(i));if(n.lung!==0){let f=Z(0,s-.0375*Math.cos(i),r-.0375*Math.sin(i)).addScaledVector(h,a/2+.012+.0375*Math.sin(i));l.add(Pe(pn(o,.075,a),f,un(i/ve)));let _=Z(0,s-.09,r-.01).addScaledVector(Z(0,-Math.cos(i),-Math.sin(i)),0);lt(l,_,_.clone().addScaledVector(h,a*.72),.02,e.khung,1),i>.15&&lt(l,_.clone().addScaledVector(h,a*.45),Z(0,.06,r-.42),.018,e.crom)}let d=r+c*2-.06,u=r-(i>.9?.5:.62);return lt(l,[0,s-.09,d+.02],[0,s-.09,r-.05],.024,e.khung,1),lt(l,[0,s-.09,r+.04],[0,.05,r-.02],.026,e.khung,1),hy(l,.23,d+.12,u,e.khung),{nhom:t}},dem(n){let t=Ht(),e=te()[n.m||"dem"];return t.add(Pe(pn(...n.s,n.m?e:null),n.p,un(n.a||0))),{nhom:t}},cot(n){let t=Ht();if(lt(t,n.a,n.b,n.r||.028,te()[n.m||"khung"],n.tron?0:1),n.de){let e=we(.3,.02,.3,.006,te()[n.m||"khung"]);e.position.set(n.a[0],.01,n.a[2]),t.add(e)}return{nhom:t}},tham(n){let t=Ht();return t.add(Pe(we(n.w||.75,.014,n.L||1.9,.006,te().tham),[n.x||0,.007,n.z||0])),{nhom:t}},buc(n){let t=Ht();return t.add(Pe(we(n.w||.6,n.h||.16,n.d||.24,.018,te().den),[n.x||0,(n.h||.16)/2,n.z])),t.add(Pe(we((n.w||.6)-.02,.006,(n.d||.24)-.02,.003,te().xam),[n.x||0,(n.h||.16)+.001,n.z])),{nhom:t}},thung(n){let t=Ht();return t.add(Pe(we(n.s[0],n.s[1],n.s[2],.012,te().go),n.p)),{nhom:t}},tuong(n){let t=Ht();return t.add(Pe(we(...n.s||[.05,2.3,2.4],.006,te().tuong),[n.x||0,(n.s||[0,2.3])[1]/2,n.z||0])),{nhom:t}},xa(n){let t=Ht(),e=te(),i=n.y,s=n.z||0,r=i>1.6,a=r?.62:s,o=ne(new wt(new ye(.016,.016,r?1.3:1.42,20),e.crom));o.rotation.z=Math.PI/2,o.position.set(0,i,s),t.add(si(o));let c=r?.65:.71;for(let l of[-c,c]){lt(t,[l,.05,a],[l,r?i+.09:i+.08,a],.034,e.khung,1),lt(t,[l,.035,a-(r?1.02:.45)],[l,.035,a+(r?.3:.45)],.032,e.khung,1);for(let h of[a-(r?1.02:.45),a+(r?.3:.45)])t.add(Pe(we(.075,.05,.09,.012,e.den),[l,.028,h]));r&&(lt(t,[l,i+.02,a],[l,i+.02,s-.03],.026,e.khung,1),lt(t,[l,i-.02,a-.34],[l,i-.36,a],.02,e.khung,1))}if(r&&(lt(t,[-c,i+.06,a],[c,i+.06,a],.03,e.khung,1),lt(t,[-c,.035,a+.3],[c,.035,a+.3],.03,e.khung,1)),n.ss)for(let l of[-n.ss,n.ss]){lt(t,[l,i,s+.01],[l,i,s-.32],.0155,e.crom);let h=lt(t,[l,i,s-.1],[l,i,s-.31],.0175,e.den),d=ne(new wt(new Ui(.019,16,12),e.den));d.position.set(l,i,s-.32),t.add(d)}return{nhom:t}},smith(n,t){let e=Ht(),i=te(),s=n.z,r=.8,a=Ht();for(let c of[-r,r]){lt(e,[c,.05,s],[c,2.18,s],.0165,i.crom),lt(e,[c,.05,s-.13],[c,2.24,s-.13],.034,i.khung,1),lt(e,[c,.035,s-.55],[c,.035,s+.55],.032,i.khung,1);for(let h of[s-.55,s+.55])e.add(Pe(we(.075,.05,.09,.012,i.den),[c,.028,h]));for(let h of[.09,2.16])lt(e,[c,h,s-.13],[c,h,s+.015],.02,i.khung,1);for(let h=0;h<11;h++){let d=c-.04*Math.sign(c);lt(e,[d,.32+h*.16,s-.13],[d,.32+h*.16,s-.045],.0075,i.thep)}let l=ne(new wt(new ye(.034,.034,.13,24),i.thep));l.position.x=c,a.add(l),a.add(Pe(we(.05,.05,.05,.01,i.den),[c,0,0]))}lt(e,[-r,2.24,s-.13],[r,2.24,s-.13],.034,i.khung,1),lt(e,[-r,.035,s-.55],[r,.035,s-.55],.03,i.khung,1),e.add(a);let o=Z();return{nhom:e,cap(c){(t?.X?.do||[]).some(h=>h[0]==="thanhlung")?o.set(0,...Pa).applyQuaternion(c.Q.spine01).add(c.X.neck01):o.copy(Wc(c)),a.position.set(0,o.y,s)}}},giado(n){let t=Ht(),e=te();for(let i of[-.52,.52])lt(t,[i,.02,n.z],[i,n.y+.1,n.z],.03,e.khung,1),lt(t,[i,.03,n.z-.3],[i,.03,n.z+.2],.028,e.khung,1),lt(t,[i,n.y-.02,n.z],[i,n.y-.02,n.z+.07],.012,e.crom),lt(t,[i,n.y-.02,n.z+.07],[i,n.y+.02,n.z+.075],.012,e.crom);return lt(t,[-.52,.06,n.z],[.52,.06,n.z],.026,e.khung,1),{nhom:t}},dan(n,t){let e=Ht(),i=te(),s=n.x||0,r=n.z,a=Ht();a.position.set(s,0,r),n.xoay&&(a.rotation.y=n.xoay*ve),e.add(a),a.updateMatrix();let o=n.lui??.16,c=n.cao||2.34;for(let b of[-.2,.2])lt(a,[b,.05,o],[b,c-.02,o],.034,i.khung,1),lt(a,[b*.55,.1,o],[b*.55,c-.06,o],.011,i.crom);lt(a,[-.2,c,o],[.2,c,o],.034,i.khung,1),a.add(Pe(we(.56,.05,.46,.012,i.khung),[0,.025,o]));for(let b of[-.24,.24])for(let M of[-.18,.18])a.add(Pe(we(.07,.02,.07,.006,i.den),[b,.008,o+M]));let l=o>0?-1:1,h=o+l*.13;lt(a,[0,.05,h],[0,c,h],.03,i.xam,1),lt(a,[0,c,h],[0,c,o],.026,i.khung,1);for(let b=0;b<11;b++)a.add(Pe(we(.012,.012,.066,.003,i.den),[0,.3+b*.17,h]));let d=a.matrix.clone().invert();for(let b of uy(t,s,r)){let M=b.clone().applyMatrix4(d),S=Math.hypot(M.x,M.z-h),g=Math.min(c-.005,M.y+.1);if(S>.1){let w=Z(M.x,0,M.z-h).normalize(),C=Z(M.x+w.x*.06,g,M.z+w.z*.06);if(lt(a,[0,g,h],C,.026,i.khung,1),S>.32){let E=.34*S;lt(a,Z(w.x*E,g-.02,h+w.z*E),Z(0,g-Math.min(.42,E*1.2),h),.02,i.khung,1)}for(let E of[-1,1]){let L=we(.006,.15,.055,.002,i.thep);L.position.set(M.x+w.z*E*.017,M.y+.03,M.z-w.x*E*.017),L.quaternion.setFromUnitVectors(Z(0,0,1),w),a.add(L)}lt(a,Z(M.x,M.y+.046,M.z),Z(0,M.y+.046,h+l*-0),.0035,i.cap)}else{let w=we(.09,.16,.1,.012,i.thep);w.position.set(0,M.y,h),a.add(w)}}let u=13,f=n.tam??5,_=.045,y=Ht(),p=Ht();for(let b=0;b<u;b++){let M=we(.27,_-.006,.13,.006,i.den);M.position.set(0,.14+b*_,o),(b<u-f?y:p).add(M)}let m=we(.2,.05,.09,.01,i.thep);m.position.set(0,.14+u*_+.005,o),p.add(m),bn(p,.0045,i.cap,8)(Z(0,.16+u*_,o),Z(0,c-.08,o)),a.add(y,p);let v=null;return{nhom:e,ta(b){v??=b,p.position.y=$e((b-v)*(n.ti||.5),-.02,1.2)}}},capthanh(n){let t=Ht(),e=te(),i=Zn(n.p),s=bn(t,.0035,e.cap,8);Tf(t,i,Z(1,0,0));let r=n.kieu||"thang",a=Ht();t.add(a);let o,c=null,l=(x,v=.0135,b=80,M=.1)=>{c=new _i(x.map(g=>Z(g[0],g[1],g[2]||0)),!1,"catmullrom",M);let S=ne(new wt(new Fi(c,b,v,14),e.crom));return a.add(S),S},h=(x,v,b=.0165)=>lt(a,x,v,b,e.den);if(r==="xo"){let x=n.w||.56;l([[-x,-.085],[-x+.13,-.035],[-x+.24,0],[0,0],[x-.24,0],[x-.13,-.035],[x,-.085]]);for(let v of[-1,1])h([v*(x-.005),-.083,0],[v*(x-.115),-.041,0])}else if(r==="thang"){let x=n.w||.26,v=ne(new wt(new ye(.0135,.0135,x*2,18),e.crom));v.rotation.z=Math.PI/2,a.add(v);for(let b of[-1,1])h([b*x,0,0],[b*(x-.15),0,0])}else if(r==="v"){l([[-.15,-.072],[-.055,-.016],[0,.016],[.055,-.016],[.15,-.072]],.0125,50,.35);for(let x of[-1,1])h([x*.147,-.07,0],[x*.06,-.019,0])}else if(r==="hep"){let x=n.w||.085,v=.066;for(let b of[-1,1]){lt(a,[b*x,0,-v-.012],[b*x,0,v+.012],.0125,e.crom),h([b*x,0,-v],[b*x,0,v],.0162);for(let M of[-1,1])lt(a,[b*x,0,M*(v+.012)],[0,.105,0],.0065,e.crom)}}else o=[bn(t,.0125,e.thung,14),bn(t,.0125,e.thung,14),...["L","R"].map(()=>{let x=ne(new wt(new Ui(.021,18,14),e.den));return t.add(x),x})];let d=ne(new wt(new xi(.016,.004,8,20),e.thep));t.add(d);let u=Z(),f=Z(),_=Z(),y=Z(),p=Z(1,0,0),m=x=>{if(!c)return 0;let v=0,b=9;for(let M=0;M<=120;M++){let S=c.getPoint(M/120),g=Math.abs(S.x-x);g<b&&(b=g,v=S.y)}return v};return{nhom:t,cap(x,v){if(u.copy(x.nam.L).add(x.nam.R).multiplyScalar(.5),o){_.copy(i).sub(u);let M=_.length();_.multiplyScalar(1/M),f.copy(u).addScaledVector(_,Math.min(n.dai||.16,M*.8)),o[0](f,x.nam.L),o[1](f,x.nam.R),["L","R"].forEach((S,g)=>{let w=Is.copy(x.nam[S]).sub(f).normalize();o[2+g].position.copy(x.nam[S]).addScaledVector(w,.062)}),Rf(o[0],f,x.nam.L),Rf(o[1],f,x.nam.R)}else{_.copy(x.nam.L).sub(x.nam.R);let M=_.length()/2;_.normalize();let S=f.copy(i).sub(u).normalize();if(r==="hep"){let g=is.copy(x.truc.L).add(x.truc.R).normalize(),w=_r.copy(S).addScaledVector(g,-S.dot(g)).normalize(),C=p.set(1,0,0).crossVectors(w,g).normalize();a.quaternion.setFromRotationMatrix(mr.makeBasis(C,w,g)),a.position.copy(u),p.set(1,0,0),f.copy(u).addScaledVector(w,.105)}else Vi(a,u,_,S.clone()),y.set(0,1,0).applyQuaternion(a.quaternion),a.position.addScaledVector(y,-m(M)),f.copy(a.position).addScaledVector(y,r==="v"?.024:.012)}d.position.copy(f),s(f,Ef(i,f,p,y));let b=f.distanceTo(i);v&&v.forEach(M=>M.ta&&M.ta(b))}}},captay(n){let t=Ht(),e=te(),i=[];for(let o of n.mot?[n.mot]:["L","R"]){let c=Zn(n.p).clone();o==="R"&&!n.mot&&(c.x*=-1),n.cheo&&!n.mot&&(c.x*=-1);let l=bn(t,n.day?.0065:.0035,n.day?e.day:e.cap,10),h=n.rx?Z(0,0,1):Z(1,0,0);if(!n.day)Tf(t,c,h);else{let u=ne(new wt(new xi(.034,.0065,10,26),e.day));u.rotation.x=Math.PI/2,u.position.copy(c),t.add(u)}let d=Ht();if(n.co){let u=ne(new wt(new xi(.036,.012,10,28),e.den));u.rotation.y=Math.PI/2,d.add(u)}else{let u=ne(new wt(new ye(.0165,.0165,.115,18),e.den));u.rotation.z=Math.PI/2,d.add(u);let f=ne(new wt(new Fi(new _i([Z(-.062,0,0),Z(-.054,.07,0),Z(0,.125,0),Z(.054,.07,0),Z(.062,0,0)]),30,.0038,8),n.day?e.day:e.thep));d.add(f)}t.add(d),i.push([o,c,l,d,h])}let s=Z(),r=Z(),a=Z();return{nhom:t,cap(o,c){let l=0;for(let[h,d,u,f,_]of i)s.copy(n.co?o.W[h]:o.nam[h]),r.copy(d).sub(s).normalize(),n.co?Vi(f,s,Is.copy(o.W[h]).sub(o.E[h]).clone(),r.clone()):Vi(f,s,o.truc[h],r.clone()),n.co?s.addScaledVector(r,.04):(a.set(0,1,0).applyQuaternion(f.quaternion),s.addScaledVector(a,.122)),u(s,n.day?d:Ef(d,s,_,a)),l+=s.distanceTo(d);c&&c.forEach(h=>h.ta&&h.ta(l/i.length))}}},don(n){let t=Ht(),e={};for(let i of n.mot?[n.mot]:["L","R"])t.add(e[i]=Af(n.kg??1));return{nhom:t,cap(i){for(let s in e)Vi(e[s],i.nam[s],i.truc[s],is.copy(i.long[s]))}}},thanh(n){let t=Ht(),e=kh(n);t.add(e);let i=Z();return{nhom:t,cap(s){i.copy(s.nam.L).add(s.nam.R).multiplyScalar(.5),e.position.set(0,i.y+(n.o?n.o[1]:0),i.z+(n.o?n.o[2]:0)),n.dan&&s.dan&&s.dan(e)}}},ez(){let n=Ht(),t=ly();return n.add(t),{nhom:n,cap(e){let i=Wc(e),s=is.copy(e.long.L).add(e.long.R);s.x=0,s.normalize();let r=Math.abs(e.nam.L.x-e.nam.R.x)/2,a=0,o=9,c=t.children[0].geometry.parameters.path;for(let l=0;l<=160;l++){let h=c.getPoint(l/160),d=Math.abs(h.x-r);d<o&&(o=d,a=h.y)}t.rotation.set(Math.atan2(s.z,s.y),0,0),t.position.set(0,i.y-s.y*a,i.z-s.z*a)}}},thanhlung(n){let t=Ht(),e=kh(n);t.add(e);let i=Z();return{nhom:t,cap(s){i.set(...n.o||[0,...Pa]).applyQuaternion(s.Q.spine01).add(s.X.neck01),e.position.set(0,i.y,i.z)}}},thanhhong(n){let t=Ht(),e=kh({dia:[[.225,.05,"20 KG","#2a62c4"]]}),i=ne(new wt(new ye(.045,.045,.42,24),te().den));i.rotation.z=Math.PI/2,e.add(i),t.add(e);let s=Z();return{nhom:t,cap(r){s.copy(r.bh||r.at),e.position.set(0,s.y,s.z)}}},mottay(){let n=Ht(),t=Af(1.5);return n.add(t),{nhom:n,cap(e){let i=Wc(e);t.position.set(i.x,i.y-.1265,i.z),t.quaternion.setFromUnitVectors(Z(1,0,0),gr)}}},chai(){let n=Ht(),t={};for(let e of["L","R"]){let i=Ht(),s=ne(new wt(new gs([[0,-.12],[.032,-.12],[.036,-.112],[.036,-.03],[.031,-.02],[.031,.02],[.036,.03],[.036,.07],[.014,.105],[.014,.12],[0,.12]].map(a=>new bt(...a)),28),te().nuoc));s.rotation.z=-Math.PI/2,i.add(s);let r=ne(new wt(new ye(.016,.016,.02,20),te().nap));r.rotation.z=Math.PI/2,r.position.x=.125,i.add(r),n.add(t[e]=i)}return{nhom:n,cap(e){for(let i in t)Vi(t[i],e.nam[i],e.truc[i])}}},bongtay(n){let t=Ht(),e=ne(new wt(new Ui(n.r||.12,40,28),te().bongta));t.add(e);for(let i=0;i<3;i++){let s=new wt(new xi((n.r||.12)*1.001,.0022,6,48),te().xam);s.rotation.set(i===0?0:Math.PI/2,i===2?Math.PI/2:0,0),e.add(s)}return{nhom:t,cap(i,s,r){e.position.copy(Wc(i))}}},bongchan(n){let t=Ht(),e=ne(new wt(new Ui(n.r,48,32),te().bong));t.add(e);for(let s=1;s<8;s++){let r=Math.sin(s*Math.PI/8)*n.r,a=new wt(new xi(r*1.0005,.0016,6,64),te().nap);a.rotation.y=Math.PI/2,a.position.x=Math.cos(s*Math.PI/8)*n.r,e.add(a)}let i=null;return{nhom:t,cap(s){let r=(s.A.L.z+s.A.R.z)/2+(n.z||0);i??=r,e.position.set(0,n.r,r),e.rotation.x=(r-i)/n.r}}},miniong(n){let t=Ht(),e=te(),i=Zn(n.p),s=r();function r(){let h=Ht(),d=(f,_,y,p)=>{let m=ne(new wt(new ye(f,f,_,20),p));m.rotation.z=Math.PI/2,m.position.x=y,h.add(m)};d(.014,n.dai||1.75,(n.dai||1.75)/2,e.crom),d(.025,.36,(n.dai||1.75)-.05,e.thep);let u=Cs(n.rd||.18,.04,"15 KG","#d8c21c");return u.position.x=n.vitri||1.45,h.add(u),h}t.add(s);let a=we(.16,.05,.16,.01,e.khung);a.position.set(i.x,.025,i.z),t.add(a);let o=n.tay?["L","R"].map(h=>{let d=Ht(),u=ne(new wt(new ye(.0165,.0165,.13,18),e.den));return u.rotation.z=Math.PI/2,d.add(u),t.add(d),[h,d,bn(t,.01,e.crom)]}):[],c=Z(),l=Z();return{nhom:t,cap(h){c.copy(n.mot?h.nam[n.mot]:h.nam.L).add(n.mot?h.nam[n.mot]:h.nam.R).multiplyScalar(.5),n.duoi&&(c.y+=n.duoi),l.copy(c).sub(i).normalize(),Vi(s,i,l),n.tay&&o.forEach(([d,u,f],_)=>{Vi(u,h.nam[d],h.truc[d]),f(h.nam[d],c)})}}},daytay(){let n=Ht(),t=bn(n,.0075,te().day);return{nhom:n,cap(e){t(e.nam.L,e.nam.R)}}},daygoi(){let n=Ht(),t=40,e=Array.from({length:t},()=>bn(n,.0105,te().day,10)),i=Z(),s=Z(),r=Array.from({length:t+1},()=>Z());return{nhom:n,cap(a){let o=i.copy(a.K.L).lerp(a.H.L,.16).clone(),c=s.copy(a.K.R).lerp(a.H.R,.16).clone(),l=o.clone().sub(c),h=l.clone().normalize(),d=Z(0,0,1).addScaledVector(h,-h.z).normalize(),u=l.length()/2,f=o.clone().add(c).multiplyScalar(.5),_=.1035;for(let y=0;y<=t;y++){let p=(y+.5)/t*2*Math.PI,m=Math.cos(p),x=Math.sin(p);r[y].copy(f).addScaledVector(h,(m>0?u:-u)+m*_).addScaledVector(d,x*_)}for(let y=0;y<t;y++)e[y](r[y],r[y+1])}}},can(n){let t=Ht(),e=te(),i=[],s=c=>n.mau?e[n.mau]:e.khung;for(let c of["L","R"]){let l=Zn(n.p).clone();c==="R"&&(l.x*=-1);let h=Ht(),d=ne(new wt(new ye(.0165,.0165,.15,18),e.den));d.rotation.z=Math.PI/2,h.add(d);for(let m of[-.078,.078]){let x=ne(new wt(new ye(.021,.021,.012,18),e.thep));x.rotation.z=Math.PI/2,x.position.x=m,h.add(x)}h.traverse(si),t.add(h);let u=bn(t,.017,e.thep),f=bn(t,.028,s()),_=bn(t,.028,s()),y=ne(new wt(new ye(.05,.05,.075,28),e.thep));y.rotation.z=Math.PI/2,y.position.copy(l),t.add(y);let p;if(n.dia){p=Ht();for(let m=0;m<(n.nd||2);m++){let x=Cs(.19,.036,"15 KG","#d8c21c");x.position.x=(c==="L"?1:-1)*(.05+m*.038),p.add(x)}t.add(p)}if(n.tru!==0){let m=n.tru??l.z-.12;lt(t,l.clone().add(Z((c==="L"?-1:1)*.055,0,0)),Z(l.x*1.04-(c==="L"?.055:-.055),.03,m),.032,e.khung,1),lt(t,Z(l.x*1.04-(c==="L"?.055:-.055),.03,m),Z(0,.03,m),.03,e.khung,1)}i.push([c,l,h,u,f,_,p])}let r=Z(),a=Z(),o=Z();return{nhom:t,cap(c,l){let h=0;for(let[d,u,f,_,y,p,m]of i){let x=d==="L"?1:-1,v=n.ngang?is.set(1,0,0):is.copy(c.truc[d]);v.x*x<0&&v.multiplyScalar(-1),r.copy(c.nam[d]);let b=v.clone();Vi(f,r,b),a.copy(r).addScaledVector(b,n.ngoai||.085),n.nam===0?_(r,r):_(r,a),n.gap?(o.copy(u).lerp(a,.5).add(Is.set(n.gap[0]*x,n.gap[1],n.gap[2])),y(u,o),p(o,a)):(y(u,a),p(a,a)),m&&(o.copy(u).lerp(a,n.dia),m.position.copy(o)),h+=Math.atan2(a.y-u.y,a.z-u.z)}l&&l.forEach(d=>d.ta&&d.ta(1.2-Math.abs(h/2-(this.l0??=h/2))*.5))}}},canchan(n){let t=Ht(),e=te(),i=Ht();for(let u of n.mot?[1]:[-1,1]){let f=si(ne(new wt(new fs(.047,.15,8,24),e.dem)));f.rotation.z=Math.PI/2,f.position.x=u*.1,i.add(f)}let s=ne(new wt(new ye(.012,.012,.6,16),e.thep));s.rotation.z=Math.PI/2,i.add(s),t.add(i);let r=bn(t,.026,e.khung),a=ne(new wt(new ye(.06,.06,.05,32),e.thep));a.rotation.z=Math.PI/2,t.add(a);let o=ne(new wt(new ye(.11,.11,.02,36),e.den));o.rotation.z=Math.PI/2,t.add(o);let c=Z(),l=Z(),h=Z(),d=Z();return{nhom:t,cap(u){let f=n.mot?0:.5;c.copy(u.A.L).lerp(u.A.R,f),l.copy(u.K.L).lerp(u.K.R,f),h.copy(c).sub(l).normalize(),d.set(0,h.z,-h.y).multiplyScalar(n.sau?-1:1),c.addScaledVector(d,n.sau?.098:.092).addScaledVector(h,-.035),c.x=n.mot?u.A.L.x:0,i.position.copy(c),c.x=.3,l.x=.3,r(c,l),a.position.copy(l),o.position.copy(l),o.position.x+=.035}}},dapdui(n){let t=Ht(),e=te(),i=Math.SQRT1_2,s=Z(0,i,i),r=Z(0,i,-i),a=n.al*ve,o=n.ag*ve,c=Z(0,Math.sin(a),-Math.cos(a)),l=Z(0,Math.cos(a),Math.sin(a)),h=Z(0,Math.sin(o),Math.cos(o)),d=Z(0,Math.cos(o),-Math.sin(o)),u=Z(0,...n.H),f=n.dl||.094,_=n.dn||.094,y=l.y*d.z-l.z*d.y,p=(f*d.z-_*l.z)/y,m=(l.y*_-d.y*f)/y,x=u.clone().sub(Z(0,p,m)),v=n.dai||.9;t.add(Pe(pn(.46,.085,v),x.clone().addScaledVector(c,.018+v/2).addScaledVector(l,-.0425),un(n.al))),t.add(Pe(pn(.44,.085,.36),x.clone().addScaledVector(h,.012+.18).addScaledVector(d,-.0425),un(-n.ag)));let b=x.clone().addScaledVector(c,.06).addScaledVector(l,-.115),M=x.clone().addScaledVector(c,v-.06).addScaledVector(l,-.115),S=x.clone().addScaledVector(h,.02).addScaledVector(d,-.112),g=x.clone().addScaledVector(h,.32).addScaledVector(d,-.112);lt(t,b,M,.03,e.khung,1),lt(t,S,g,.028,e.khung,1),lt(t,M.clone().addScaledVector(c,-.1),Z(0,.035,M.z-.1),.03,e.khung,1),lt(t,b.clone().addScaledVector(c,.16),Z(0,.035,b.z-.02),.03,e.khung,1),lt(t,g.clone().addScaledVector(h,-.07),Z(0,.035,g.z-.02),.028,e.khung,1);let w=M.z-.16,C=.335,E=(n.ng||0)*ve,L=Z(0,Math.sin(Math.PI/4-E),Math.cos(Math.PI/4-E)),B=Z(0,Math.cos(Math.PI/4-E),-Math.sin(Math.PI/4-E)),F=Z(0,...n.A0).addScaledVector(L,.081).addScaledVector(B,.045),z=F.clone().addScaledVector(B,-.31).addScaledVector(L,.1),V=Ht();{let J=Ht();J.quaternion.setFromRotationMatrix(mr.makeBasis(Z(1,0,0),L.clone().negate(),B.clone().negate()).clone()),new O(1,0,0).cross(L.clone().negate()).dot(B.clone().negate())<0&&J.quaternion.setFromRotationMatrix(mr.makeBasis(Z(-1,0,0),L.clone().negate(),B.clone().negate()).clone()),J.add(si(Pe(we(.6,.026,.44,.01,e.xam),[0,-.014,0])));for(let ft=-4;ft<=4;ft++)J.add(si(Pe(we(.55,.005,.012,.002,e.den),[0,5e-4,ft*.045])));for(let ft of[-.27,.27])J.add(si(Pe(we(.03,.05,.44,.008,e.khung),[ft,-.05,0])));J.add(Pe(we(.58,.05,.05,.01,e.khung),[0,-.06,.1])),J.add(Pe(we(.58,.05,.05,.01,e.khung),[0,-.06,-.14]));for(let ft of[-C,C]){lt(J,[ft*.82,-.06,.1],[ft,-.1,.31],.024,e.khung,1),lt(J,[ft*.82,-.06,-.14],[ft,-.1,.31],.018,e.khung,1);let Vt=ne(new wt(new ye(.036,.036,.24,24),e.thep));Vt.position.set(ft,-.1,.31),Vt.quaternion.setFromUnitVectors(gr,s.clone().negate().applyQuaternion(J.quaternion.clone().invert())),J.add(Vt)}let ct=-.27;for(let ft of[-1,1]){lt(J,[ft*.25,-.06,-.1],[ft*.25,ct,-.1],.022,e.khung,1);let Vt=ne(new wt(new ye(.0245,.0245,.36,22),e.thep));Vt.rotation.z=Math.PI/2,Vt.position.set(ft*.43,ct,-.1),J.add(Vt);for(let D=0;D<2;D++){let U=Cs(.2,.04,"20 KG","#2a62c4");U.position.set(ft*(.42+D*.042),ct,-.1),J.add(U)}}lt(J,[-.25,ct,-.1],[.25,ct,-.1],.022,e.khung,1),V.add(J)}t.add(V);for(let J of[-C,C]){let ct=z.clone().addScaledVector(s,-.3),ft=z.clone().addScaledVector(s,n.L+.34);ct.x=ft.x=J,lt(t,ct,ft,.021,e.crom);let Vt=ct.clone().addScaledVector(s,-.02),D=ft.clone().addScaledVector(s,.02);lt(t,D,Z(J,.035,D.z),.034,e.khung,1),lt(t,Vt,Z(J,.035,Vt.z-.02),.03,e.khung,1),lt(t,[J,.035,w],[J,.035,D.z+.1],.032,e.khung,1);for(let U of[ct,ft]){let j=ne(new wt(new ye(.034,.034,.05,20),e.den));j.position.copy(U),j.quaternion.setFromUnitVectors(gr,s),t.add(j)}for(let U of[w,D.z+.1])t.add(Pe(we(.075,.05,.09,.012,e.den),[J,.028,U]))}let $=z.z+(n.L+.36)*i,k=z.y+(n.L+.36)*i;lt(t,[-C,k,$],[C,k,$],.03,e.khung,1);for(let J of[w,b.z-.02,g.z-.02,$])lt(t,[-C,.035,J],[C,.035,J],.028,e.khung,1);let Q=Z(),H=Z();return{nhom:t,cap(J){Q.copy(J.A.L).add(J.A.R).multiplyScalar(.5),H.set(0,...n.A0);let ct=Q.sub(H).dot(s);V.position.copy(F).addScaledVector(s,ct)}}},hack(n){let t=Ht(),e=te(),i=n.el*ve,s=Z(0,Math.sin(i),-Math.cos(i)),r=Z(0,Math.cos(i),Math.sin(i)),a=Z(0,...n.H),o=Ht(),c=new Oe().setFromRotationMatrix(mr.makeBasis(Z(1,0,0),s,r).clone()),l=.37;o.quaternion.copy(c),o.add(Pe(pn(.4,.8,.075),[0,.34,-.094-.0375]));for(let v of[-1,1]){let b=pn(.115,.075,.23);b.position.set(v*.118,n.vai||.605,-.02),b.quaternion.copy(un(n.nv||-14)),o.add(b),lt(o,[v*.118,(n.vai||.605)+.052,-.03],[v*.118,(n.vai||.605)+.052,-.19],.022,e.khung,1),lt(o,[v*.118,(n.vai||.605)+.06,.055],[v*.235,(n.vai||.605)+.075,.075],.015,e.thep),lt(o,[v*.235,(n.vai||.605)+.075,.075],[v*.235,(n.vai||.605)-.055,.115],.0165,e.den),lt(o,[v*l,-.02,-.215],[v*l,.72,-.215],.03,e.khung,1);for(let S of[0,.7]){let g=ne(new wt(new ye(.04,.04,.13,24),e.thep));g.position.set(v*l,S,-.265),o.add(g)}let M=ne(new wt(new ye(.0245,.0245,.26,20),e.thep));M.rotation.z=Math.PI/2,M.position.set(v*(l+.15),.62,-.215),o.add(M);for(let S=0;S<2;S++){let g=Cs(.19,.038,"15 KG","#d8c21c");g.position.set(v*(l+.085+S*.04),.62,-.215),o.add(g)}}for(let v of[-0,.36,.7])lt(o,[-l,v,-.215],[l,v,-.215],.026,e.khung,1);t.add(o);let h=a.clone().addScaledVector(r,-.265).addScaledVector(s,-n.L-.16),d=a.clone().addScaledVector(r,-.265).addScaledVector(s,.92),u=d.z-.05;for(let v of[-l,l]){let b=h.clone(),M=d.clone();b.x=M.x=v,lt(t,b,M,.022,e.crom),lt(t,M.clone().addScaledVector(s,.02),Z(v,.035,M.z-.02),.035,e.khung,1),lt(t,b.clone().addScaledVector(s,-.02),Z(v,.035,b.z+.02),.032,e.khung,1),lt(t,[v,.035,u],[v,.035,n.zt],.032,e.khung,1);for(let S of[u,n.zt])t.add(Pe(we(.075,.05,.09,.012,e.den),[v,.028,S]))}lt(t,[-l,d.y+.02,d.z-.01],[l,d.y+.02,d.z-.01],.032,e.khung,1),lt(t,[-l,.035,u],[l,.035,u],.03,e.khung,1),lt(t,[-l,.035,n.zt],[l,.035,n.zt],.03,e.khung,1);let f=un(-n.ab),_=Z(0,1,0).applyQuaternion(f),y=Z(0,0,1).applyQuaternion(f),p=Zn(n.bc),m=we(.72,.026,.46,.01,e.xam);m.quaternion.copy(f),m.position.copy(p).addScaledVector(_,-.0135).addScaledVector(y,.02),t.add(si(m));for(let v=-4;v<=4;v++){let b=we(.66,.005,.012,.002,e.den);b.quaternion.copy(f),b.position.copy(m.position).addScaledVector(_,.0125).addScaledVector(y,v*.046),t.add(si(b))}for(let v of[-.27,.27]){let b=p.clone().addScaledVector(_,-.04),M=b.clone().addScaledVector(y,.2),S=b.clone().addScaledVector(y,-.17);M.x=S.x=v,lt(t,M,Z(v,.035,M.z),.026,e.khung,1),S.y>.08&&lt(t,S,Z(v,.035,S.z),.026,e.khung,1),lt(t,S,M,.022,e.khung,1)}let x=Z();return{nhom:t,cap(v){let b=x.copy(v.at).sub(a).dot(s);o.position.copy(a).addScaledVector(s,b)}}},vai(n){let t=Ht(),e=te(),i=Ht(),s=n.y??.052,r=n.z??-.03;for(let c of[-1,1]){let l=pn(.115,.08,.23);l.position.set(c*.118,s,r),i.add(l),lt(i,[c*.118,s+.055,r+.07],[c*.118,s+.055,-.4],.022,e.khung,1),lt(i,[c*.118,s+.055,r+.06],[c*.205,s+.045,r+.135],.013,e.thep),lt(i,[c*.205,s+.055,r+.135],[c*.205,s-.075,r+.15],.0165,e.den)}lt(i,[-.27,s+.055,-.4],[.27,s+.055,-.4],.03,e.khung,1);for(let c of[-1,1]){let l=we(.075,.16,.1,.012,e.thep);l.position.set(c*.27,s+.055,-.42),i.add(l)}t.add(i);let a=n.tru;for(let c of[-.27,.27]){lt(t,[c,.05,a],[c,2.02,a],.03,e.khung,1),lt(t,[c,.035,a-.24],[c,.035,a+.86],.03,e.khung,1);for(let l of[a-.24,a+.86])t.add(Pe(we(.07,.05,.08,.012,e.den),[c,.028,l]))}lt(t,[-.27,2.02,a],[.27,2.02,a],.03,e.khung,1),lt(t,[-.27,.035,a],[.27,.035,a],.028,e.khung,1);let o=Z();return{nhom:t,cap(c){o.copy(c.X.neck01),i.position.set(0,o.y,a+.42)}}},demnguc(n){let t=Ht(),e=pn(.28,.34,.07);t.add(e);let i=0;return{nhom:t,cap(s){i++||(e.position.set(0,n.y||.02,n.z||.165).applyQuaternion(s.Q.spine02).add(s.X.spine01),e.quaternion.copy(s.Q.spine02))}}},demgoi(n){let t=Ht(),e=te(),i=Ht();for(let a of[-1,1]){let o=ne(new wt(new fs(.052,.17,8,28),e.dem));o.rotation.z=Math.PI/2,o.position.x=a*.15,i.add(o);let c=ne(new wt(new ye(.028,.028,.012,20),e.thep));c.rotation.z=Math.PI/2,c.position.x=a*.294,i.add(c)}let s=ne(new wt(new ye(.013,.013,.6,16),e.thep));s.rotation.z=Math.PI/2,i.add(s),t.add(i);let r=0;return{nhom:t,cap(a){if(r++)return;let o=a.K.L.clone().add(a.K.R).multiplyScalar(.5);o.lerp(a.at,n?.f??.26),o.y+=n?.cao??.134,o.x=0,i.position.copy(o);let c=o.z+0;lt(t,[0,o.y-.02,c],[0,.05,c],.022,e.khung,1),lt(t,[0,o.y-.09,c],[0,.24,c],.027,e.xam,1);for(let l=0;l<4;l++){let h=ne(new wt(new ye(.006,.006,.058,10),e.thep));h.rotation.z=Math.PI/2,h.position.set(0,o.y-.13-l*.045,c),t.add(h)}lt(t,[0,.035,c-.05],[0,.035,n?.toi??.98],.03,e.khung,1)}}},demduoigoi(n){let t=Ht(),e=te(),i=Ht();return i.add(pn(.48,.07,.34)),lt(i,[0,-.05,-.1],[0,-.1,-.62],.03,e.khung,1),t.add(i),lt(t,[0,.02,n.z],[0,1.75,n.z],.045,e.khung,1),lt(t,[0,.03,n.z-.35],[0,.03,n.z+.6],.035,e.khung,1),lt(t,[-.4,.03,n.z+.6],[.4,.03,n.z+.6],.03,e.khung,1),{nhom:t,cap(s){let r=(s.K.L.y+s.K.R.y)/2;i.position.set(0,r-.084,(s.K.L.z+s.K.R.z)/2-.07)}}},demtrengoi(){let n=Ht(),t=te(),e=Ht();for(let h of[-1,1]){let d=pn(.19,.075,.15);d.position.set(h*.115,0,0),e.add(d)}let i=bn(n,.028,t.khung),s=ne(new wt(new ye(.045,.045,.1,28),t.thep));s.rotation.z=Math.PI/2,n.add(s),lt(e,[-.2,.052,0],[.2,.052,0],.018,t.thep);for(let h of[-1,1])lt(e,[h*.17,.052,0],[h*.17,.135,.045],.012,t.thep),lt(e,[h*.17,.135,.045],[h*.075,.135,.045],.0165,t.den);let r=ne(new wt(new ye(.0245,.0245,.34,20),t.thep));r.rotation.z=Math.PI/2,n.add(r);let a=[-1,1].map(h=>{let d=Cs(.16,.036,"10 KG","#2f9a55");return n.add(d),[h,d]}),o=null,c=Z(),l=Z();return n.add(e),{nhom:n,cap(h){let d=h.K.L.clone().add(h.K.R).multiplyScalar(.5),u=d.clone().sub(h.H.L);u.x=0,u.normalize();let f=Z(0,u.z,-u.y);if(e.position.copy(d).addScaledVector(u,-.085).addScaledVector(f,.114),e.position.x=0,e.quaternion.setFromUnitVectors(Z(0,0,1),u),!o){o=Z(0,.4,d.z+.62);for(let y of[-.09,.09])lt(n,[y,.05,o.z],[y,o.y,o.z],.026,t.khung,1);lt(n,[-.27,.035,o.z],[.27,.035,o.z],.03,t.khung,1),lt(n,[0,.035,-.45],[0,.035,o.z],.03,t.khung,1);for(let y of[-.27,.27])n.add(Pe(we(.07,.05,.07,.012,t.den),[y,.028,o.z]));s.position.copy(o)}c.copy(e.position),c.y+=.052,i(c,o);let _=l.copy(o).sub(c).normalize();r.position.copy(c).addScaledVector(_,.3),r.position.y+=.045;for(let[y,p]of a)p.position.copy(r.position),p.position.x=y*.1}}},demkhuyu(){let n=Ht(),t=te(),e=["L","R"].map(a=>{let o=ne(new wt(new fs(.036,.13,8,20),t.dem));return o.rotation.x=Math.PI/2,n.add(o),[a,o,bn(n,.02,t.thep),bn(n,.024,t.khung),bn(n,.028,t.khung)]}),i=Z(),s=Z(),r=Z();return{nhom:n,cap(a){for(let[o,c,l,h,d]of e){let u=o==="L"?1:-1,f=Is.copy(a.E[o]).sub(a.S[o]).normalize(),_=is.set(u*-f.y,Math.abs(f.x),0).normalize();i.copy(a.E[o]).addScaledVector(_,.088),c.position.copy(i),s.copy(i),s.z-=.24,r.copy(a.S[o]),r.x+=u*.03,r.y+=.02,r.z=s.z;let y=i.clone();y.z-=.09,l(y,s),h(s,r),d(r,_r.set(u*.24,.03,r.z-.08).clone())}}}},tuatay(n){let t=Ht(),e=te();return t.add(Pe(pn(.54,.075,n.L||.26),n.p,un(n.a))),lt(t,[0,.03,n.p[2]+.06],[0,n.p[1]-.05,n.p[2]+.03],.03,e.khung,1),lt(t,[0,.03,-.5],[0,.03,n.p[2]+.1],.03,e.khung,1),lt(t,[-.12,.03,n.p[2]+.1],[.12,.03,n.p[2]+.1],.028,e.khung,1),{nhom:t}},ghenang(n){let t=Ht(),e=te(),i=n.z||0,s=n.y;t.add(Pe(pn(.33,.72,.075),[0,s+.2,i-.185]));for(let r of[-1,1]){t.add(Pe(pn(.105,.06,.36),[r*.235,s,i+.08])),lt(t,[r*.235,s-.04,i+.08],[r*.33,s-.05,i-.2],.02,e.khung,1),lt(t,[r*.33,.03,i-.26],[r*.33,s+.1,i-.24],.036,e.khung,1),lt(t,[r*.33,.03,i-.55],[r*.33,.03,i+.42],.033,e.khung,1);let a=n.tay||[.235,.08,.262];lt(t,[r*a[0],s+a[1]-.062,i+a[2]-.004],[r*a[0],s+a[1]+.062,i+a[2]+.004],.0165,e.den),lt(t,[r*.235,s-.02,i+.2],[r*a[0],s+a[1]-.062,i+a[2]-.004],.013,e.thep)}return lt(t,[-.33,s+.05,i-.25],[.33,s+.05,i-.25],.03,e.khung,1),lt(t,[-.33,.03,i-.55],[.33,.03,i-.55],.03,e.khung,1),{nhom:t}},ghecheo(n){let t=Ht(),e=te(),i=n.y,s=un(-n.a),r=Z(0,1,0).applyQuaternion(s),a=Z(0,0,1).applyQuaternion(s);t.add(Pe(pn(.34,.075,.98),[0,i-.0375,-.28]));for(let c of[-.62,.02])lt(t,[0,i-.075,c],[0,.05,c],.03,e.khung,1);lt(t,[0,i-.095,-.7],[0,i-.095,.14],.026,e.khung,1),lt(t,[0,.035,-.74],[0,.035,n.toi||1],.032,e.khung,1),lt(t,[-.26,.032,-.74],[.26,.032,-.74],.03,e.khung,1);for(let c of[-.26,.26])t.add(Pe(we(.07,.06,.07,.012,e.den),[c,.032,-.74]));let o=Zn(n.bc);for(let c of[-1,1]){let l=we(.15,.022,.31,.008,e.xam);l.quaternion.copy(s),l.position.set(c*n.x,o.y,o.z).addScaledVector(r,-.0115).addScaledVector(a,.012),t.add(si(l));for(let d=-4;d<=4;d++){let u=we(.135,.004,.01,.002,e.den);u.quaternion.copy(s),u.position.copy(l.position).addScaledVector(r,.0125).addScaledVector(a,d*.031),t.add(si(u))}let h=we(.15,.055,.018,.006,e.xam);h.quaternion.copy(s),h.position.set(c*n.x,o.y,o.z).addScaledVector(a,-.148).addScaledVector(r,.014),t.add(h),lt(t,Z(c*n.x,o.y,o.z).addScaledVector(r,-.036),Z(0,o.y-.1,o.z+.13),.022,e.khung,1)}return lt(t,[0,.05,o.z+.13],[0,o.y-.07,o.z+.13],.03,e.khung,1),{nhom:t}},chandap(n){let t=Ht(),e=te();for(let i of[-1,1]){let s=we(.16,.02,.3,.006,e.xam);s.quaternion.copy(un(n.a)),s.position.set(i*(n.x||.13),n.p[1],n.p[2]),t.add(s)}return lt(t,[-.24,n.p[1]-.03,n.p[2]+.04],[.24,n.p[1]-.03,n.p[2]+.04],.024,e.khung,1),lt(t,[0,.03,n.p[2]+.06],[0,n.p[1]-.03,n.p[2]+.05],.03,e.khung,1),{nhom:t}}};function Rf(n,t,e){let i=Is.copy(e).sub(t).normalize();n(t,is.copy(e).addScaledVector(i,.055).clone())}var Ae,Hh,on,Yc,Ls=null;var Nf=!1,xr={truoc:[0,.1],cheo:[.72,.2],ngang:[Math.PI/2,.06],sau:[Math.PI-.42,.18],tren:[.55,1.02],cheosau:[2.3,.2]};function Cf(){let n=new lr(Ae);Hh=n.fromScene(new Bc,.035).texture,n.dispose()}function dy(n){try{let t=n.TEXTURE_2D,e=n.createTexture(),i=n.createFramebuffer(),s=n.createTexture(),r=n.createFramebuffer(),a=(h,d)=>{let u=n.createShader(h);return n.shaderSource(u,d),n.compileShader(u),u},o=n.createProgram(),c=n.createVertexArray();n.activeTexture(n.TEXTURE0),n.bindTexture(t,e),n.texStorage2D(t,1,n.DEPTH_COMPONENT24,4,4);for(let[h,d]of[[n.TEXTURE_MIN_FILTER,n.LINEAR],[n.TEXTURE_MAG_FILTER,n.LINEAR],[n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE],[n.TEXTURE_COMPARE_FUNC,n.LEQUAL]])n.texParameteri(t,h,d);n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,t,e,0),n.drawBuffers([n.NONE]),n.readBuffer(n.NONE),n.depthMask(!0),n.clearDepth(1),n.clear(n.DEPTH_BUFFER_BIT),n.bindTexture(t,s),n.texStorage2D(t,1,n.RGBA8,1,1),n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,t,s,0),n.bindTexture(t,e),n.attachShader(o,a(n.VERTEX_SHADER,`#version 300 es
void main(){gl_Position=vec4(0.,0.,0.,1.);gl_PointSize=4.;}`)),n.attachShader(o,a(n.FRAGMENT_SHADER,`#version 300 es
precision highp float;precision highp sampler2DShadow;uniform sampler2DShadow s;out vec4 o;void main(){o=vec4(texture(s,vec3(.5,.5,.5)),texture(s,vec3(.5,.5,1.)),0.,1.);}`)),n.linkProgram(o),n.useProgram(o),n.uniform1i(n.getUniformLocation(o,"s"),0),n.bindVertexArray(c),n.disable(n.DEPTH_TEST),n.viewport(0,0,1,1),n.drawArrays(n.POINTS,0,1);let l=new Uint8Array(4);return n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,l),n.bindVertexArray(null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(t,null),n.useProgram(null),n.deleteTexture(e),n.deleteTexture(s),n.deleteFramebuffer(i),n.deleteFramebuffer(r),n.deleteProgram(o),n.deleteVertexArray(c),l[3]!==255||l[0]>200}catch{return!0}}function Uf(n){if(Ae)return;Ae=new Uc({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!n}),Ae.toneMapping=_a,Ae.toneMappingExposure=1.02,Ae.debug.checkShaderErrors=!!n,Ae.shadowMap.enabled=!0,Ae.shadowMap.type=dy(Ae.getContext())?xs:Fl,Ae.resetState();let t=Ae.domElement;t.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;outline:0",t.setAttribute("role","img"),t.addEventListener("webglcontextrestored",()=>{Cf(),Ls&&Ls.lai()}),Cf(),on=Ph(),Yc=fy()}function fy(){let e=new fn(256,256,{type:Vn}),i=e.clone(),s=new yi(-3.2/2,3.2/2,3.2/2,-3.2/2,0,.42);s.rotation.x=Math.PI/2,s.layers.set(1);let r=new Ji({side:Rn});r.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace(/gl_FragColor = vec4\( vec3\( 1\.0 - fragCoordZ \), opacity \);/,"gl_FragColor=vec4(vec3(0.),pow(1.-fragCoordZ,1.6));")},r.depthTest=!0,r.depthWrite=!0;let a=new wt(new zn(2,2),new Tn({uniforms:{t:{value:null},d:{value:new O}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D t;uniform vec3 d;void main(){vec4 s=vec4(0.);float k=0.;for(int i=-5;i<=5;i++){float w=exp(-float(i*i)/12.);s+=texture2D(t,v+d.xy*float(i))*w;k+=w;}gl_FragColor=s/k;}",depthTest:!1,depthWrite:!1})),o=new di,c=new yi(-1,1,1,-1,0,1);o.add(a),a.frustumCulled=!1;let l=new wt(new zn(3.2,3.2),new mi({map:e.texture,transparent:!0,opacity:.62,depthWrite:!1,toneMapped:!1}));return l.rotation.x=Math.PI/2,l.material.side=Rn,l.renderOrder=-1,l.position.y=.0035,{m:l,ve(h,d,u){let f=h.scale.x<0?-1:1;s.position.set(d*f,0,u),l.scale.x=f,l.position.x=d,l.position.z=u,s.updateMatrixWorld();let _=h.environment,y=h.background,p=h.overrideMaterial,m=Ae.shadowMap.autoUpdate,x=Ae.toneMapping;Ae.toneMapping=0,h.overrideMaterial=r,h.background=null,Ae.shadowMap.autoUpdate=!1,l.visible=!1;let v=Ae.getClearAlpha();Ae.setClearAlpha(0),Ae.setRenderTarget(e),Ae.clear(),Ae.render(h,s),h.overrideMaterial=p;for(let[b,M]of[[1.5,1],[.8,1]])a.material.uniforms.t.value=e.texture,a.material.uniforms.d.value.set(b/256*1.3,0,0),Ae.setRenderTarget(i),Ae.render(o,c),a.material.uniforms.t.value=i.texture,a.material.uniforms.d.value.set(0,b/256*1.3,0),Ae.setRenderTarget(e),Ae.render(o,c);Ae.setRenderTarget(null),Ae.setClearAlpha(v),Ae.toneMapping=x,l.visible=!0,Ae.shadowMap.autoUpdate=m,h.background=y,h.environment=_}}}var Wh=["S","E","W","H","K","A","B","nam","truc","long"],Xh=["neck01","spine01","spine03","head"],If=["spine01","spine02","spine03","root","head","foot.L","foot.R","wrist.L","wrist.R"];function qh(n,t){let e=n.khoa?n.mau||160:44,i=rn.length,s=[];Rs.bat=1,Rs.v={};for(let r=0;r<=e;r++){let a=Bh(n,r/e,t),o=new Float32Array(i*4),c=new Float32Array(i*3);if(Oh(a,o,c),r){let h=s[r-1].q;for(let d=0;d<i;d++){let u=d*4;if(h[u]*o[u]+h[u+1]*o[u+1]+h[u+2]*o[u+2]+h[u+3]*o[u+3]<0)for(let f=0;f<4;f++)o[u+f]*=-1}}let l=new Float32Array(i*3);for(let h=0;h<i;h++){let d=an[rn[h]],u=Yh(o,h*4,d);l[h*3]=c[h*3]+u.x,l[h*3+1]=c[h*3+1]+u.y,l[h*3+2]=c[h*3+2]+u.z}for(let h of Wh)for(let d of["L","R"])/truc|long/.test(h)||(a[h][d].y+=Ti);for(let h of Xh)a.X[h].y+=Ti;a.at.y+=Ti,a.bh&&(a.bh.y+=Ti),s.push({q:o,x:l,o:a})}return Rs.bat=0,s}var py=Z();function Yh(n,t,e){let i=n[t],s=n[t+1],r=n[t+2],a=n[t+3],o=2*(s*e.z-r*e.y),c=2*(r*e.x-i*e.z),l=2*(i*e.y-s*e.x);return py.set(e.x+a*o+s*l-r*c,e.y+a*c+r*o-i*l,e.z+a*l+i*c-s*o)}function my(){let n=rn.length,t=new Float32Array(n*4),e=new Float32Array(n*3),i={X:{},Q:{},at:Z(),goc:{}};for(let s of Wh)i[s]={L:Z(),R:Z()};for(let s of Xh)i.X[s]=Z();for(let s of If)i.Q[s]=new Oe;return{q:t,t:e,c:i,dat(s,r){let a=s.length-1,o=$e(r,0,1)*a,c=Math.min(a-1,Math.floor(o)),l=o-c,h=s[c],d=s[c+1];for(let u=0;u<n;u++){let f=u*4,_=u*3,y=En(h.q[f],d.q[f],l),p=En(h.q[f+1],d.q[f+1],l),m=En(h.q[f+2],d.q[f+2],l),x=En(h.q[f+3],d.q[f+3],l),v=1/Math.sqrt(y*y+p*p+m*m+x*x);t[f]=y*v,t[f+1]=p*v,t[f+2]=m*v,t[f+3]=x*v;let b=Yh(t,f,an[rn[u]]);e[_]=En(h.x[_],d.x[_],l)-b.x,e[_+1]=En(h.x[_+1],d.x[_+1],l)-b.y,e[_+2]=En(h.x[_+2],d.x[_+2],l)-b.z}for(let u of Wh)for(let f of["L","R"])i[u][f].lerpVectors(h.o[u][f],d.o[u][f],l);for(let u of Xh)i.X[u].lerpVectors(h.o.X[u],d.o.X[u],l);for(let u of If)i.Q[u].slerpQuaternions(h.o.Q[u],d.o.Q[u],l);i.at.lerpVectors(h.o.at,d.o.at,l),h.o.bh&&(i.bh??=Z()).lerpVectors(h.o.bh,d.o.bh,l);for(let u in h.o.goc)i.goc[u]=En(h.o.goc[u],d.o.goc[u],l);return i.u=r,i}}}var Ps={hong:(n,t)=>t.set(.1,0,0).applyQuaternion(n.Q.root).add(n.at),lung:(n,t)=>t.set(0,-.02,-.115).applyQuaternion(n.Q.spine03).add(n.X.spine03),bung:(n,t)=>t.set(0,-.02,.1).applyQuaternion(n.Q.spine03).add(n.X.spine03),nguc:(n,t)=>t.set(.05,.05,.17).applyQuaternion(n.Q.spine01).add(n.X.spine01),bavai:(n,t)=>t.set(.06,.1,-.06).applyQuaternion(n.Q.spine01).add(n.X.spine01),vai:(n,t)=>t.copy(n.S.L),khuyu:(n,t)=>t.copy(n.E.L),cotay:(n,t)=>t.copy(n.W.L),goi:(n,t)=>t.copy(n.K.L),got:(n,t)=>t.set(0,-.05,-.045).applyQuaternion(n.Q["foot.L"]).add(n.A.L),muichan:(n,t)=>t.copy(n.B.L),co:(n,t)=>t.copy(n.X.neck01),dau:(n,t)=>t.set(0,.1,.05).applyQuaternion(n.Q.head).add(n.X.head),khuyuR:(n,t)=>t.copy(n.E.R),vaiR:(n,t)=>t.copy(n.S.R),goiR:(n,t)=>t.copy(n.K.R),cotayR:(n,t)=>t.copy(n.W.R),gotR:(n,t)=>t.set(0,-.05,-.045).applyQuaternion(n.Q["foot.R"]).add(n.A.R),hongR:(n,t)=>t.set(-.1,0,0).applyQuaternion(n.Q.root).add(n.at),nam:(n,t)=>t.copy(n.nam.L),namR:(n,t)=>t.copy(n.nam.R)},gy={khuyu:n=>[n.E.L,n.S.L,n.W.L],goi:n=>[n.K.L,n.H.L,n.A.L],hong:n=>[n.H.L,n.X.neck01,n.K.L],khuyuR:n=>[n.E.R,n.S.R,n.W.R],goiR:n=>[n.K.R,n.H.R,n.A.R],hongR:n=>[n.H.R,n.X.neck01,n.K.R],vai:n=>[n.S.L,n.H.L,n.E.L],vaiR:n=>[n.S.R,n.H.R,n.E.R]},_y=new he().makeScale(-1,1,1),Pf=new Map,xy=n=>{let t=Pf.get(n);return t||(t=n.clone(),t.transparent=!0,t.opacity=.13,t.depthWrite=!1,"clearcoat"in t&&(t.clearcoat=0),"envMapIntensity"in t&&(t.envMapIntensity=.5),Pf.set(n,t)),t},yy=()=>{let n=0,t=0,e=0;return{bac:()=>n,buoc(i){i<.004||(i>.045?(t=Math.min(46,t+1),e=0):(t=Math.max(0,t-.35),n&&i<.036&&++e>240&&(n--,e=t=0)),t>45&&n<2&&(n++,t=0))}}},Lf=n=>n*n*n*(10+n*(6*n-15)),Da=null,Df,Vh;function vy(){if(Da)return Da;let n=on.nhom.children[0].geometry,t=n.attributes.position.array,e=n.attributes.skinIndex.array,i=n.attributes.skinWeight.array;Da=[];for(let s=.955;s<1.5;s+=.075){let r=-1,a=9;for(let o=0;o<t.length;o+=3){if(t[o+2]>-.02)continue;let c=Math.abs(t[o])*2+Math.abs(t[o+1]-s);c<a&&(a=c,r=o/3)}Da.push({p:Z(t[r*3],t[r*3+1],t[r*3+2]-.004),i:[0,1,2,3].map(o=>[e[r*4+o],i[r*4+o]])})}return Da}function Ff(n,t,e={}){Uf(e.giu),Gc(),Ls&&Ls.stop();let i=Ae.domElement;n.prepend(i),i.setAttribute("aria-label",e.nhan||"M\xF4 ph\u1ECFng 3D \u0111\u1ED9ng t\xE1c");let s=new di;s.environment=Hh;let r=t.san||e.san;s.environmentIntensity=r?.56:.5;let a=new yn(26,1,.1,60);a.layers.enableAll();let o=new _s("#fff4e6",2.05);o.castShadow=!0,o.shadow.mapSize.set(e.nhe?1024:2048,e.nhe?1024:2048),o.shadow.radius=3.2,o.shadow.bias=-3e-4,o.shadow.normalBias=.014;let c=new _s("#cfe6ff",1.7),l=new _s("#ffe9d6",.35);s.add(o,o.target,c,c.target,l,l.target),Df??=new Qr(9,64),Vh??=new la({color:"#0c1a2c"}),Vh.opacity=r?.3:.15;let h=new wt(Df,Vh);h.rotation.x=-Math.PI/2,h.receiveShadow=!0,h.position.y=.002,s.add(h),s.add(Yc.m),s.add(on.nhom),on.nhom.position.set(0,0,0),r&&s.add(by(r));let d=new An;s.add(d);let u=qh(t),f=u,_=-1,y=my(),p={X:t,cam:()=>a,tay:G=>{let nt=u[Math.round($e(G,0,1)*(u.length-1))].o;return nt.nam.L.clone().add(nt.nam.R).multiplyScalar(.5)},F:()=>u},m=[];for(let[G,nt]of t.do||[]){if(!Xc[G]){console.warn("thieu dung cu",G);continue}let st=Xc[G](nt||{},p);d.add(st.nhom),st.k=G,m.push(st)}let x=m.filter(G=>G.ta);d.traverse(G=>G.layers.enable(1)),on.nhom.traverse(G=>G.layers.disable(1)),on.nhom.children.forEach(G=>{G.isSkinnedMesh&&(G.material.colorWrite===!1||G.material.userData?.ten==="giay4")&&G.layers.enable(1)});let v=()=>on.to(t.co||{},t.kieu);v();let b=G=>{let nt=y.dat(u,G);for(let xt of m)xt.cap&&xt.cap(nt,x,G);d.updateMatrixWorld(!0);let st=[];return d.traverse(xt=>{let Yt=xt.userData.ti;Yt&&st.push({b:Yt.b,r:Yt.r,tr:Yt.tr||0,mat:xt.matrixWorld.elements.slice(),inv:xt.matrixWorld.clone().invert().elements.slice()})}),{q:y.q.slice(),t:y.t.slice(),dem:st}},M=()=>{let G=u.length-1,nt=0;for(let st=0;st<rn.length;st++){if(/finger|toe/.test(rn[st]))continue;let xt=st*4;for(let Yt=1;Yt<=G;Yt++){let oe=u[Yt-1].q,jt=u[Yt].q,be=Math.abs(oe[xt]*jt[xt]+oe[xt+1]*jt[xt+1]+oe[xt+2]*jt[xt+2]+oe[xt+3]*jt[xt+3]);nt=Math.max(nt,2*Math.acos(Math.min(1,be))*G)}}return Math.round($e(nt/(8.5*ve),8,t.khoa?52:22))+1},S=null,g=null,w=-1,C=G=>{S&&S.tex.dispose(),S=G,on.luoi(G)},E=()=>{if(e.xuong){C(null);return}if(e.tinh){w=-1;return}let G=M(),nt=[];for(let Yt=0;Yt<G;Yt++)nt.push(b(Yt/(G-1)));let st=zc([Bt||!Ot?nt[0]:b(Ot)]),xt;do xt=st.next();while(!xt.done);C(xt.value),g=zc(nt)},L=G=>{let nt=performance.now();for(;g;){let st=g.next();if(st.done)return g=null,C(st.value),!0;if(performance.now()-nt>G)return!1}},B=[],F=/^(dan|smith|cot|giado|tuong|can|dapdui|hack|vai|demduoigoi|ghenang|ghecheo|xa|thanh|thanhlung|thanhhong|miniong|demtrengoi|canchan|tuatay|taycam|demkhuyu)$/;(()=>{let G=new Map,nt=(st,xt,Yt)=>{let oe=G.get(st);oe||G.set(st,oe={ms:[],ng:Yt}),oe.ms.push(xt);let jt=xt.geometry;jt.boundingBox||jt.computeBoundingBox()};for(let st of m)st.nhom.traverse(xt=>{if(!xt.isMesh)return;let Yt=xt.parent.children.some(jt=>jt.userData.ti)&&xt.parent!==st.nhom;if(xt.userData.ti||Yt)return nt(xt.userData.ti&&xt.parent===st.nhom?xt:xt.parent,xt,.17);if(xt.userData.ro)return nt(xt.parent.uuid+"ro",xt,.17);if(xt.userData.rr)return nt(xt.parent,xt,0);if(!F.test(st.k))return;if(st.k==="dan")return nt(st,xt,0);xt.geometry.boundingBox||xt.geometry.computeBoundingBox();let oe=xt.geometry.boundingBox;/^(thanh|thanhlung|thanhhong|miniong)$/.test(st.k)&&oe.max.x-oe.min.x<.09&&oe.max.z-oe.min.z<.09||nt(xt,xt,0)});B.push(...G.values())})();let V=[],$=()=>{V.length=0;let G=u.length-1;for(let nt of t.khoa?[0,.2,.4,.6,.8]:[0,.5,1]){let st=u[Math.round(nt*G)].o;for(let xt of["L","R"]){for(let Yt of["S","E","W","H","K","A"])V.push(st[Yt][xt]);V.push(st.S[xt].clone().lerp(st.H[xt],.5),st.H[xt].clone().lerp(st.K[xt],.5),st.K[xt].clone().lerp(st.A[xt],.5))}V.push(st.X.head.clone().add(Z(0,.1,0)),st.X.neck01,st.at)}};$();let k=new he,Q=Z(),H=Z(),J="",ct=()=>{let G=[a.position.x,a.position.y,a.position.z].map(xt=>xt.toFixed(2)).join()+ie+_;if(G===J)return;J=G;let nt=ie?-1:1,st=Z(a.position.x*nt,a.position.y,a.position.z);for(let xt of B){let Yt=new Uint8Array(V.length),oe=0,jt=Math.max(2,xt.ng*V.length);for(let T of xt.ms){if(oe>=jt)break;k.copy(T.matrixWorld),ie&&k.premultiply(_y),k.invert(),Q.copy(st).applyMatrix4(k);let N=T.geometry.boundingBox,q=.02;for(let W=0;W<V.length;W++){if(Yt[W])continue;H.copy(V[W]).applyMatrix4(k);let X=0,vt=.97,Nt=!0;for(let mt of["x","y","z"]){let Dt=H[mt]-Q[mt],Jt=Math.abs(T.scale[mt])||1,ee=N.min[mt]-q/Jt,_e=N.max[mt]+q/Jt;if(Math.abs(Dt)<1e-9){if(Q[mt]<ee||Q[mt]>_e){Nt=!1;break}continue}let Xt=(ee-Q[mt])/Dt,pe=(_e-Q[mt])/Dt;if(Xt>pe){let qe=Xt;Xt=pe,pe=qe}if(Xt>X&&(X=Xt),pe<vt&&(vt=pe),X>vt){Nt=!1;break}}if(Nt&&(Yt[W]=1,++oe>=jt))break}}let be=oe>=jt;for(let T of xt.ms)be!==!!T.userData.mo&&(T.userData.mo=be,T.userData.goc??=T.material,T.material=be?xy(T.userData.goc):T.userData.goc,T.renderOrder=be?5:0)}},ft=new An;s.add(ft);function Vt(){ft.clear();let G=t.vet||"tay";if(G==="khong"||e.sach)return;let nt=u.filter((jt,be)=>be%2===0).map(jt=>{let be=jt.o;return(G==="tay"?be.nam.L:G==="tayR"?be.nam.R:G==="chan"?be.A.L:G==="hong"?be.at:G==="nguc"?be.X.spine01:be.X.head).clone()}),st=0;for(let jt=1;jt<nt.length;jt++)st+=nt[jt].distanceTo(nt[jt-1]);if(st<.06)return;let xt=new mi({color:"#00b9cf",transparent:!0,opacity:.75,toneMapped:!1}),Yt=new _i(nt),oe=new wt(new Fi(Yt,60,.0038,8),xt);if(ft.add(oe),!t.khoa){let jt=new wt(new jr(.013,.036,16),xt),be=Yt.getTangent(1);jt.position.copy(nt[nt.length-1]),jt.quaternion.setFromUnitVectors(Z(0,1,0),be),ft.add(jt)}}Vt(),ft.visible=e.gocdo===!0;let D=Z(9,9,9),U=Z(-9,-9,-9);for(let G of u.filter((nt,st)=>st%4===0))for(let nt of["S","E","W","K","A","B","nam"])for(let st of["L","R"])D.min(G.o[nt][st]),U.max(G.o[nt][st]);for(let G of u.filter((nt,st)=>st%4===0)){let nt=Z(0,.17,.03).applyQuaternion(G.o.Q.head).add(G.o.X.head),st=Z(.1,.1,.1);D.min(G.o.X.head),D.min(nt.clone().sub(st)),U.max(nt.add(st.multiplyScalar(.6))),U.max(G.o.at)}(t.do||[]).some(G=>/^(thanh|smith)/.test(G[0]))&&(D.x=Math.min(D.x,-.62),U.x=Math.max(U.x,.62)),D.y=Math.min(D.y,0),t.om&&(D.min(Z(...t.om[0])),U.max(Z(...t.om[1]))),t.hop&&(D.set(...t.hop[0]),U.set(...t.hop[1]));let j=D.clone().lerp(U,.5),rt=D.distanceTo(U)/2+.05;o.target.position.copy(j),Object.assign(o.shadow.camera,{left:-rt-.35,right:rt+.35,top:rt+.35,bottom:-rt-.35,near:.3,far:9}),c.target.position.copy(j),l.target.position.copy(j);let it=G=>{let nt=ie?-1:1,st=(xt,Yt,oe,jt)=>xt.position.set(j.x*nt+Math.sin(G+Yt)*oe,j.y+jt,j.z+Math.cos(G+Yt)*oe);st(o,.62,2,4),st(c,Math.PI-.66,3.4,2.4),st(l,-.75,3.2,1),o.target.position.x=c.target.position.x=l.target.position.x=j.x*nt},It=Array.isArray(t.goc)?t.goc:xr[t.goc||"cheo"],$t=j.clone(),At=j.clone(),Lt=It[0],Wt=It[1],K=Lt,_t=Wt,ht=e.phong||1,Tt=ht,Mt=0,Ot=e.t??0,Bt=e.chay!==!1,ce=1,de=0,xe=0,P=0,le=!1,zt=!0,me=!0,yt=yy(),ie=!1,Gt=null,Kt=0,R=!1,A=null,Y=[],ut,ot=null,St=null,Et=null,et=e.gocdo===!0;e.sach||(A=document.createElement("div"),A.className="lp3",A.innerHTML='<svg aria-hidden="true"><path class="lg"/><path class="gc"/></svg>',n.append(A),ut=A.firstChild,Et=ut.children[0],ot=ut.children[1],(t.y||[]).forEach(([G],nt)=>{let st=document.createElement("button");st.className="gh",st.textContent=nt+1,st.dataset.ghim=nt,st.setAttribute("aria-label","Ch\xFA \xFD s\u1ED1 "+(nt+1)),A.append(st),Y.push([G,st])}),t.do_goc&&(St=document.createElement("b"),St.className="gsoc",A.append(St)));let at=!Object.keys(t.co||{}).some(G=>/[<>]$/.test(G)),Ct=G=>at&&Ps[G+"R"]?G+"R":null,Ut=G=>{let nt=Ct(G);if(!nt)return G;let st=y.c;Ps[G](st,Q),Ps[nt](st,H),ie&&(Q.x*=-1,H.x*=-1);let xt=H.distanceTo(a.position)-Q.distanceTo(a.position);return Ut[G]=Ut[G]?xt>-.03:xt>.03,Ut[G]===void 0&&(Ut[G]=!0),Ut[G]?G:nt},I=Z(),tt=Z(),pt=(G,nt,st)=>(I.copy(G),ie&&(I.x=-I.x),I.project(a),[(I.x*.5+.5)*nt,(-I.y*.5+.5)*st]),dt=new Oe,Rt=G=>{let nt=G[0];for(let xt of G)xt[1]>nt[1]&&(nt=xt);let st=nt[0]*4;return{x:y.q[st],y:y.q[st+1],z:y.q[st+2],w:y.q[st+3],_x:y.q[st],_y:y.q[st+1],_z:y.q[st+2],_w:y.q[st+3]}},Pt=[],Qt=0;function gt(G,nt,st){if(!A)return;Pt.length=0;for(let Yt of Y){let oe=Ut(Yt[0]),jt=Yt[1];Ps[oe](G,tt);let[be,T]=pt(tt,nt,st);Pt.push([be,T]);let N=1;if(/^(lung|bavai|nguc|bung)$/.test(oe)){let q=/nguc|bung/.test(oe)?1:-1;I.set(0,0,q).applyQuaternion(G.Q[oe==="lung"||oe==="bung"?"spine03":"spine01"]),ie&&(I.x*=-1),Q.copy(tt),ie&&(Q.x*=-1),N=I.dot(H.copy(a.position).sub(Q).normalize())>-.12?1:0}jt.style.opacity=N,jt.style.pointerEvents=N?"":"none",jt.style.transform=`translate(${be.toFixed(1)}px,${T.toFixed(1)}px)`}if(St){if(et){let[Yt,oe,jt]=gy[Ut(t.do_goc)](G),be=tt.copy(oe).sub(Yt).normalize().clone(),T=I.copy(jt).sub(Yt).normalize().clone(),N=Math.acos($e(be.dot(T),-1,1)),q=.095,W="";for(let mt=0;mt<=14;mt++){let Dt=mt/14,Jt=Math.sin(N)||.001,ee=be.clone().multiplyScalar(Math.sin((1-Dt)*N)/Jt).addScaledVector(T,Math.sin(Dt*N)/Jt).multiplyScalar(q).add(Yt),_e=pt(ee,nt,st);W+=(mt?"L":"M")+_e[0].toFixed(1)+" "+_e[1].toFixed(1)}ot.setAttribute("d",W);let X=be.clone().add(T);X.length()<.2&&X.crossVectors(be,Z(1,0,0)),X.normalize().multiplyScalar(q*1.75).add(Yt);let vt=pt(X,nt,st),Nt=0;for(let mt=0;mt<4;mt++)Pt.some(Dt=>Math.abs(Dt[0]-vt[0])<36&&Math.abs(Dt[1]-vt[1]-Nt)<28)&&(Nt-=16);Qt+=(Nt-Qt)*(e.tinh||!Bt?1:.16),St.textContent=Math.round(N/ve)+"\xB0",St.style.transform=`translate(${$e(vt[0],26,nt-90).toFixed(1)}px,${$e(vt[1]+Qt,18,st-18).toFixed(1)}px)`}St.hidden=!et,et||ot.setAttribute("d","")}let xt=_>=0&&t.loi[_].v==="lung";if(!(et&&t.lung||xt))Et.setAttribute("d","");else{let Yt=vy(),oe="",jt=!1;Yt.forEach((be,T)=>{I.set(0,0,-1).applyQuaternion(dt.copy(Rt(be.i))),ie&&(I.x*=-1);let N=I.clone();tt.set(0,0,0);let q=0;for(let[vt,Nt]of be.i){if(!Nt)continue;let mt=Yh(y.q,vt*4,be.p);tt.x+=(mt.x+y.t[vt*3])*Nt,tt.y+=(mt.y+y.t[vt*3+1])*Nt,tt.z+=(mt.z+y.t[vt*3+2])*Nt,q+=Nt}if(tt.multiplyScalar(1/q),Q.copy(tt),ie&&(Q.x*=-1),!(N.dot(H.copy(a.position).sub(Q).normalize())>-.1)){jt=!1;return}let X=pt(tt,nt,st);oe+=(jt?"L":"M")+X[0].toFixed(1)+" "+X[1].toFixed(1),jt=!0}),Et.setAttribute("d",oe)}}let fe=[],qt=(G,nt)=>fe.push([G.x-j.x,G.y-j.y,G.z-j.z,nt]),Ft=()=>{fe.length=0;let G=(nt,st)=>{for(let xt=0;xt<8;xt++)qt(Z(xt&1?st[0]:nt[0],xt&2?st[1]:nt[1],xt&4?st[2]:nt[2]),0)};if(t.hop)G(t.hop[0],t.hop[1]);else{for(let nt of u.filter((st,xt)=>xt%4===0)){let st=nt.o;for(let xt of["L","R"])for(let[Yt,oe]of[["S",.09],["E",.06],["W",.05],["K",.08],["A",.06],["B",.05],["nam",.06]])qt(st[Yt][xt],oe);qt(Z(0,.1,.02).applyQuaternion(st.Q.head).add(st.X.head),.135),qt(st.at,.16)}if((t.do||[]).some(nt=>/^(thanh|smith)/.test(nt[0])))for(let nt of u.filter((st,xt)=>xt%8===0))for(let st of[-.72,.72])qt(Z(st,(nt.o.nam.L.y+nt.o.nam.R.y)/2,(nt.o.nam.L.z+nt.o.nam.R.z)/2),.2);t.om&&G(t.om[0],t.om[1])}};Ft();let ge=(G,nt)=>{let st=ie?-1:1,xt=Math.sin(Lt),Yt=Math.cos(Lt),oe=Math.sin(Wt),jt=Math.cos(Wt),be=1/(G*nt*.95),T=1/(G*.95),N=0;for(let q of fe){let W=q[0]*st,X=W*Yt-q[2]*xt,vt=W*xt+q[2]*Yt,Nt=vt*jt+q[1]*oe,mt=q[1]*jt-vt*oe;N=Math.max(N,(Math.abs(X)+q[3])*be+Nt,(Math.abs(mt)+q[3])*T+Nt)}return Math.max(N,rt*1.45)},Le=()=>{let G=n.clientWidth,nt=n.clientHeight;if(!G||!nt)return;let st=G*nt,xt=Math.min(devicePixelRatio||1,e.dpr||3,Math.sqrt((e.toida||26e5)/st))*(Bt||Math.abs(Mt)>4e-4?1-yt.bac()*.16:1);(Math.abs(i.width-Math.round(G*xt))>1||Math.abs(i.height-Math.round(nt*xt))>1)&&(Ae.setPixelRatio(xt),Ae.setSize(G,nt,!1)),a.aspect=G/nt;let Yt=e.lech&&nt<G*1.35?e.lech:0;Yt?a.setViewOffset(G,nt,Yt,0,G,nt):a.clearViewOffset();let oe=a.fov*ve/2,jt=ge(Math.tan(oe),(G-Yt*1.6)/nt)/(e.gan||1)/ht,be=ie?-At.x:At.x;if(a.position.set(be+Math.sin(Lt)*Math.cos(Wt)*jt,Math.max(.06,At.y+Math.sin(Wt)*jt),At.z+Math.cos(Lt)*Math.cos(Wt)*jt),a.lookAt(be,At.y+(e.nang||0),At.z),a.updateProjectionMatrix(),a.updateMatrixWorld(),it(Lt),e.tinh&&!e.xuong&&w!==Ot){w=Ot;let q=zc([b(Ot)]),W;do W=q.next();while(!W.done);C(W.value)}let T=y.dat(u,Ot);on.dat(y.q,y.t),S&&on.khung(S.K>1?Ot:0,S.K);let N=t.khoa?.8:En(.25,1,Ot);on.u.uSiet.value=t.kieu==="gian"?0:N*(Bt&&Dn===2?.82:1),on.u.uTho.value=.0045*((t.khoa?.5:1-Ot)-.35)+.0012*Math.sin(Na*1.3);for(let q of m)q.cap&&q.cap(T,x,Ot);d.updateMatrixWorld(!0),ct(),on.soan(Ae,i.width,i.height,1.05*xt),Yc.ve(s,j.x,j.z),Ae.render(s,a),gt(T,G,nt)},Ge=t.nhip||[1.3,.4,2.6,.5],Ds=t.khoa?(t.dai||3)+(t.nghi??.7):Ge[0]+Ge[1]+Ge[2]+Ge[3],Dn=0,Na=0,yr=G=>{if(le)return;de=requestAnimationFrame(yr);let nt=Math.min(.05,(G-xe)/1e3||0);if(xe=G,!i.isConnected){Ke.stop();return}if(document.hidden||!me||Nf)return;if(Na+=nt,g){if(Bt&&Ot!==0&&(Ot=0,P=0),!L(12)){(zt||Gt)&&(zt=!1,Le());return}zt=!0,Bt&&(P=0),Ke.san&&Ke.san()}if(g||yt.buoc(nt),e.dao&&!R&&(Kt+=nt,K=(ie?-It[0]:It[0])+e.dao*Math.sin(Kt*.42),zt=!0),Bt){if(P=(P+nt*ce)%Ds,e.giutu&&t.kieu==="gian"&&(P=Math.min(P,Ge[0]+Ge[1]*.5)),t.khoa){Ot=$e(P/(t.dai||3),0,1);let xt=t.moc||[],Yt=0;for(;Yt<xt.length-1&&Ot>=xt[Yt+1][0];)Yt++;(Yt!==Dn||!Ke.d)&&(Dn=Yt,Ke.d=1),Ke.pha&&Ke.pha(Yt,Ot,xt[Yt]?.[1]),t.cat&&(i.style.opacity=$e(Math.min((Ds-P)/.16,P/.16),0,1))}else Dn=P<Ge[0]?0:P<Ge[0]+Ge[1]?1:P<Ds-Ge[3]?2:3,Ot=Dn===0?Lf(P/Ge[0]):Dn===1?1:Dn===2?1-Lf((P-Ge[0]-Ge[1])/Ge[2]):0,Ke.pha&&Ke.pha(Dn,Ot);zt=!0}Math.abs(Mt)>4e-4&&(K+=Mt,Lt+=Mt,Mt*=Math.pow(.0025,nt),zt=!0),Gt&&Ps[Gt](y.c,$t);let st=1-Math.pow(6e-4,nt);(Math.abs(K-Lt)+Math.abs(_t-Wt)+Math.abs(Tt-ht)>8e-4||At.distanceTo($t)>8e-4)&&(Lt+=(K-Lt)*st,Wt+=(_t-Wt)*st,ht+=(Tt-ht)*st,At.lerp($t,st),zt=!0),zt&&(zt=!1,Le())},vr=new AbortController,Gn=(G,nt,st={})=>i.addEventListener(G,nt,{signal:vr.signal,...st}),Nn=new Map,Mr=0,Sr=1;i.style.touchAction=e.tudo?"none":"pan-y",Gn("pointerdown",G=>{if(Nn.set(G.pointerId,[G.clientX,G.clientY]),i.setPointerCapture(G.pointerId),Mt=0,Nn.size===2){let[nt,st]=[...Nn.values()];Mr=Math.hypot(nt[0]-st[0],nt[1]-st[1]),Sr=Tt}}),Gn("pointermove",G=>{let nt=Nn.get(G.pointerId);if(!nt)return;Nn.size<2&&Gt&&Math.abs(G.clientX-nt[0])>3&&(Gt=null);let st=G.clientX-nt[0],xt=G.clientY-nt[1];if(Nn.set(G.pointerId,[G.clientX,G.clientY]),Nn.size===2){let[Yt,oe]=[...Nn.values()],jt=Math.hypot(Yt[0]-oe[0],Yt[1]-oe[1]);Tt=$e(Sr*jt/Mr,.7,4);return}R=!0,Mt=-st*.0085,K+=Mt,Lt+=Mt,(G.pointerType==="mouse"||e.tudo)&&(_t=Wt=$e(Wt+xt*.007,-.12,1.45)),zt=!0,Ke.xoay&&Ke.xoay()});for(let G of["pointerup","pointercancel"])Gn(G,nt=>{Nn.delete(nt.pointerId)});Gn("wheel",G=>{e.tudo&&(G.preventDefault(),Tt=$e(Tt*Math.exp(-G.deltaY*.0012),.7,4))},{passive:!1});let ss=new ResizeObserver(()=>{zt=!0});ss.observe(n);let br=new IntersectionObserver(G=>{me=G[0].isIntersecting});br.observe(n);let Ke={lai(){s.environment=Hh,on.matanh(),w=-1,E(),J="",zt=!0},goc(G){Gt=null;let nt=ie?[-xr[G][0],xr[G][1]]:xr[G];K=nt[0]+Math.round((Lt-nt[0])/(2*Math.PI))*2*Math.PI,_t=nt[1],$t.copy(j),Tt=e.phong||1,Mt=0,e.tinh&&(Lt=K,Wt=_t,ht=Tt,At.copy($t),Le())},chay(G){Bt=G,zt=!0},toc(G){ce=G},keo(G){for(Bt=!1;g&&!L(1e6););if(Ot=G,i.style.opacity=1,Dn=0,zt=!0,t.khoa){let nt=t.moc||[],st=0;for(;st<nt.length-1&&Ot>=nt[st+1][0];)st++;Ke.pha&&Ke.pha(st,Ot,nt[st]?.[1])}e.tinh&&Le()},phong(G){Tt=G,zt=!0,e.tinh&&(ht=G,Le())},ve:Le,dang:()=>Bt,song:()=>!le,vi:()=>Ot,gocdo(G){et=G,ft.visible=G,zt=!0,e.tinh&&Le()},toighim(G,nt=2.1){let st=Ut(typeof G=="string"?G:t.y[G][0]);Gt=st,Ps[st](y.c,$t),Tt=nt;{let xt=ie?-1:1,Yt=/^(nguc|bung)$/.test(st)?1:/^(lung|bavai)$/.test(st)?-1:0;if(Yt){I.set(0,0,Yt).applyQuaternion(y.c.Q[/lung|bung/.test(st)?"spine03":"spine01"]);let oe=Math.atan2(I.x*xt,I.z);if(Math.hypot(I.x,I.z)>.45&&Math.cos(Lt-oe)<.05){let jt=Lt-oe;jt=Math.atan2(Math.sin(jt),Math.cos(jt)),K=Lt+(jt>0?-1:1)*(Math.abs(jt)-1.15)}}}zt=!0,e.tinh&&(At.copy($t),ht=Tt,Le())},vetam(){Gt=null,$t.copy(j),Tt=e.phong||1,zt=!0},lat(G){P=0,Kt=0,R=!1,ie=!!G,s.scale.x=G?-1:1,Lt=K=G?-It[0]:It[0],zt=!0,e.tinh&&Le()},tudo(G){e.tudo=G,i.style.touchAction=G?"none":"pan-y",G||(_t=It[1],Tt=Gt?Tt:e.phong||1),zt=!0},loi(G){if(_=G,u=G<0?f:qh(t,t.loi[G]),$(),Ft(),E(),G>=0){let st={...t.co||{}};on.to(st,t.kieu)}else v();Vt(),ft.visible=et;let nt=ie?-1:1;G>=0&&t.loi[G].v==="lung"&&Math.abs(Math.sin(Lt))<.86?(R=!0,K=(Math.sin(Lt)*nt>=0?1:-1)*nt*(Math.cos(Lt)<0?1.85:1.32)):G<0&&!Gt&&(K=It[0]*nt,_t=It[1]),zt=!0,e.tinh&&Le()},do:y,F:()=>u,cam:a,canh:()=>s,da_:()=>on,nd:()=>S,tho:Ah,khoida:b,cap:G=>{let nt=y.dat(u,G);for(let st of m)st.cap&&st.cap(nt,x,G);return d.updateMatrixWorld(!0),nt},dungcu:()=>m,mt:()=>on.sk.boneMatrices,thanh:()=>{let G=m.find(nt=>/^(thanh|ez|thanhlung|thanhhong)$/.test(nt.k));return G&&G.nhom.children[0].position},stop(){if(!le){le=!0,cancelAnimationFrame(de),vr.abort(),ss.disconnect(),br.disconnect(),A&&A.remove();for(let G of B)for(let nt of G.ms)nt.userData.goc&&(nt.material=nt.userData.goc);s.remove(on.nhom,Yc.m),g=null,S&&S.tex.dispose(),S=null,on.luoi(null),o.shadow.map&&o.shadow.map.dispose(),o.dispose&&o.dispose(),i.style.opacity=1,i.parentNode===n&&i.remove(),Ls===Ke&&(Ls=null)}}};return Ls=Ke,E(),e.am||(Le(),e.tinh||(de=requestAnimationFrame(yr))),Ke}var My=null,qc=()=>new Promise(n=>setTimeout(n,0)),Sy=()=>My??=(async()=>{await Ih();let n=window.DT3D&&window.DT3D.flat;if(!n)return;await qc(),Uf(),await qc();let t=document.createElement("div");t.style.cssText="position:fixed;left:-20px;top:0;width:8px;height:8px;overflow:hidden";let e=Ff(t,n,{chay:!1,sach:1,am:1});try{await Promise.race([Ae.compileAsync(e.canh(),e.cam),new Promise(i=>setTimeout(i,5e3))]),await qc(),document.body.append(t),e.ve()}catch(i){console.warn(i)}e.stop(),t.remove(),await qc()})(),Gh;function by(n){if(Gh)return Gh;let t=Gh=new An,e=(f,_,y=9e3)=>{let p=document.createElement("canvas");p.width=p.height=512;let m=p.getContext("2d");m.fillStyle=f,m.fillRect(0,0,512,512);for(let v=0;v<y;v++){let b=Math.random();m.fillStyle=b>.5?`rgba(255,255,255,${_*Math.random()})`:`rgba(0,0,0,${_*1.3*Math.random()})`,m.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*1.6,1+Math.random()*1.6)}for(let v=0;v<14;v++){let b=60+Math.random()*120,M=Math.random()*512,S=Math.random()*512,g=m.createRadialGradient(M,S,0,M,S,b);g.addColorStop(0,`rgba(255,255,255,${.035*Math.random()})`),g.addColorStop(1,"rgba(255,255,255,0)"),m.fillStyle=g,m.fillRect(0,0,512,512)}let x=new Di(p);return x.colorSpace=ln,x.wrapS=x.wrapT=Yi,x.anisotropy=8,x},i=(f,_,y,p,m=0,x=0,v=.95,b)=>{let M=new wt(new zn(f,_),new Ee({color:b?"#fff":y,map:b||null,roughness:v,envMapIntensity:.6}));return M.rotation.x=-Math.PI/2,M.position.set(m,p,x),M.receiveShadow=!0,t.add(M),M},s=e("#2b6b50",.1),r=e("#1f5fae",.1);s.repeat.set(20,20),r.repeat.set(7,15),i(40,42,"",-.012,0,11,.95,s),i(10.97,23.77,"",-.008,0,11.885,.95,r);let a=(f,_,y,p)=>i(f,_,"#f6f8fa",-.004,y,p,.8);for(let f of[0,23.77])a(11.02,.1,0,f+(f?-.05:.05));for(let f of[-5.485,5.485,-4.115,4.115])a(.05,23.77,f,11.885);for(let f of[5.485,18.285])a(8.23,.05,0,f);a(.05,12.8,0,11.885);for(let f of[.15,23.62])a(.05,.2,0,f);{let f=document.createElement("canvas");f.width=512,f.height=256;let _=f.getContext("2d"),y=_.createLinearGradient(0,0,0,256);y.addColorStop(0,"#1c4c45"),y.addColorStop(.75,"#17423c"),y.addColorStop(1,"#0f2f2b"),_.fillStyle=y,_.fillRect(0,0,512,256);for(let x=0;x<512;x+=3)_.fillStyle=`rgba(255,255,255,${.012+.012*Math.sin(x*.05)})`,_.fillRect(x,0,1,256);_.fillStyle="rgba(8,24,22,.75)";for(let x of[0,256])_.fillRect(x,0,5,256);_.fillStyle="rgba(255,255,255,.10)",_.fillRect(0,0,512,4);let p=new Di(f);p.colorSpace=ln,p.wrapS=Yi,p.anisotropy=8;let m=(x,v,b,M)=>{let S=p.clone();S.repeat.set(x/6,1),S.needsUpdate=!0;let g=new wt(new zn(x,3.2),new Ee({map:S,roughness:1,envMapIntensity:.5}));g.position.set(v,1.6,b),g.rotation.y=M,g.receiveShadow=!0,t.add(g)};m(36,0,-7.4,0),m(36,0,31.2,Math.PI),m(39,-12.5,11.9,Math.PI/2),m(39,12.5,11.9,-Math.PI/2)}let o=document.createElement("canvas");o.width=o.height=64;let c=o.getContext("2d");c.strokeStyle="rgba(10,18,30,.92)",c.lineWidth=5,c.strokeRect(0,0,64,64);let l=new Di(o);l.wrapS=l.wrapT=Yi,l.repeat.set(12.8/.045,.96/.045),l.anisotropy=8;let h=new wt(new zn(12.8,.96),new Ee({map:l,transparent:!0,side:Rn,roughness:.9,depthWrite:!1}));h.position.set(0,.48,11.885),t.add(h);let d=new wt(new On(12.8,.065,.02),new Ee({color:"#fff",roughness:.8}));d.position.set(0,.95,11.885),t.add(d);let u=new wt(new On(.05,.93,.02),d.material);u.position.set(0,.46,11.885),t.add(u);for(let f of[-6.4,6.4]){let _=new wt(new ye(.04,.04,1.07,16),new Ee({color:"#1c2b22",roughness:.5}));_.position.set(f,.53,11.885),t.add(_)}return t}window.GA3D={rd:()=>Ae,bong:()=>Ae&&Ae.shadowMap.type,ngu(n){Nf=!!n},mount:Ff,gocten:xr,goc:Object.keys(xr),phien:4,docco(){},cho:Sy,choco:()=>Promise.resolve(),coten(n){let t=window.NGUOI.co.indexOf(n.replace(/[<>]$/,""));return t<0?n:window.NGUOI.coten[t]},cosau:n=>(window.NGUOI.sau||[]).includes(n.replace(/[<>]$/,"")),DC:Xc,thu:{khung:Bh,giai:Ts,xuat:Oh,nuong:qh,N:Lh,V:Z,DIEM:Ps,mocs:Vc,vq_:Fh,Quaternion:Oe,do_nghi:Gc}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

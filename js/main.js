var vu=0,vh=1,xu=2;var pa=1,yu=2,wr=3,Cn=0,bi=1,se=2,Pn=0,vs=1,xh=2,yh=3,bh=4,Ge=5;var Ws=100,bu=101,_u=102,Mu=103,wu=104,Be=200,re=201,qo=202,Su=203,Yn=204,rn=205,Eu=206,Tu=207,Au=208,Ru=209,Cu=210,Pu=211,Iu=212,Lu=213,Du=214,mo=0,go=1,vo=2,cs=3,xo=4,yo=5,bo=6,_o=7,_h=0,Nu=1,ku=2,dn=0,Mh=1,wh=2,Sh=3,Eh=4,Th=5,Ah=6,Rh=7;var Ch=300,xs=301,qs=302,Xo=303,Yo=304,ma=306,Vi=1e3,Ii=1001,Mo=1002,Xe=1003,Fu=1004;var ga=1005;var Te=1006,$o=1007;var ei=1008;var _i=1009,Ph=1010,Ih=1011,Sr=1012,Ko=1013,pn=1014,gi=1015,Mi=1016,Zo=1017,Jo=1018,Er=1020,Lh=35902,Dh=35899,Nh=1021,kh=1022,ii=1023,Sn=1026,ys=1027,Tr=1028,jo=1029,bs=1030,Qo=1031;var tl=1033,va=33776,xa=33777,ya=33778,ba=33779,el=35840,il=35841,nl=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37488,cl=37489,_a=37490,hl=37491,fl=37808,ul=37809,dl=37810,pl=37811,ml=37812,gl=37813,vl=37814,xl=37815,yl=37816,bl=37817,_l=37818,Ml=37819,wl=37820,Sl=37821,El=36492,Tl=36494,Al=36495,Rl=36283,Cl=36284,Ma=36285,Pl=36286;var Zr=2300,wo=2301,uo=2302,fh=2303,uh=2400,dh=2401,ph=2402;var Uu=3200;var Fh=0,zu=1,Gi="",Qe="srgb",Jr="srgb-linear",jr="linear",Le="srgb";var po=7680;var Ou=519,Bu=512,Hu=513,Vu=514,Il=515,Gu=516,Wu=517,Ll=518,qu=519,Uh=35044,si=35048;var zh="300 es",un=2e3,Qr=2001;function qp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Xp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ta(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xu(){let r=ta("canvas");return r.style.display="block",r}var Zf={},yr=null;function ea(...r){let t="THREE."+r.shift();yr?yr("log",t,...r):console.log(t,...r)}function Yu(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Qt(...r){r=Yu(r);let t="THREE."+r.shift();if(yr)yr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function ee(...r){r=Yu(r);let t="THREE."+r.shift();if(yr)yr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Hs(...r){let t=r.join(" ");t in Zf||(Zf[t]=!0,Qt(...r))}function $u(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Ku={[mo]:go,[vo]:bo,[xo]:_o,[cs]:yo,[go]:mo,[bo]:vo,[_o]:xo,[yo]:cs},En=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},Ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gc=Math.PI/180,So=180/Math.PI;function ls(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ci[r&255]+Ci[r>>8&255]+Ci[r>>16&255]+Ci[r>>24&255]+"-"+Ci[t&255]+Ci[t>>8&255]+"-"+Ci[t>>16&15|64]+Ci[t>>24&255]+"-"+Ci[e&63|128]+Ci[e>>8&255]+"-"+Ci[e>>16&255]+Ci[e>>24&255]+Ci[i&255]+Ci[i>>8&255]+Ci[i>>16&255]+Ci[i>>24&255]).toLowerCase()}function _e(r,t,e){return Math.max(t,Math.min(e,r))}function Yp(r,t){return(r%t+t)%t}function Wc(r,t,e){return(1-e)*r+e*t}function wn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Fe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var jt=class r{static{r.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],f=i[n+2],u=i[n+3],h=s[a+0],d=s[a+1],p=s[a+2],m=s[a+3];if(u!==m||l!==h||c!==d||f!==p){let v=l*h+c*d+f*p+u*m;v<0&&(h=-h,d=-d,p=-p,m=-m,v=-v);let g=1-o;if(v<.9995){let x=Math.acos(v),b=Math.sin(x);g=Math.sin(g*x)/b,o=Math.sin(o*x)/b,l=l*g+h*o,c=c*g+d*o,f=f*g+p*o,u=u*g+m*o}else{l=l*g+h*o,c=c*g+d*o,f=f*g+p*o,u=u*g+m*o;let x=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=x,c*=x,f*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],f=i[n+3],u=s[a],h=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+f*u+l*d-c*h,t[e+1]=l*p+f*h+c*u-o*d,t[e+2]=c*p+f*d+o*h-l*u,t[e+3]=f*p-o*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(n/2),u=o(s/2),h=l(i/2),d=l(n/2),p=l(s/2);switch(a){case"XYZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"YZX":this._x=h*f*u+c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u-h*d*p;break;case"XZY":this._x=h*f*u-c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u+h*d*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=i+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(a-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(s-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+a*o+n*c-s*l,this._y=n*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-n*o,this._w=a*f-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class r{static{r.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),f=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+l*c+a*u-o*f,this.y=i+l*f+o*c-s*u,this.z=n+l*u+s*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new G,Jf=new nn,ie=class r{static{r.prototype.isMatrix3=!0}constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=n,f[2]=o,f[3]=e,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],d=i[5],p=i[8],m=n[0],v=n[3],g=n[6],x=n[1],b=n[4],_=n[7],w=n[2],S=n[5],E=n[8];return s[0]=a*m+o*x+l*w,s[3]=a*v+o*b+l*S,s[6]=a*g+o*_+l*E,s[1]=c*m+f*x+u*w,s[4]=c*v+f*b+u*S,s[7]=c*g+f*_+u*E,s[2]=h*m+d*x+p*w,s[5]=h*v+d*b+p*S,s[8]=h*g+d*_+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-i*s*f+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=f*a-o*c,h=o*l-f*s,d=c*s-a*l,p=e*u+i*h+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(n*c-f*i)*m,t[2]=(o*i-n*a)*m,t[3]=h*m,t[4]=(f*e-n*l)*m,t[5]=(n*s-o*e)*m,t[6]=d*m,t[7]=(i*l-c*e)*m,t[8]=(a*e-i*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(t,e)),this}rotate(t){return Hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-t)),this}translate(t,e){return Hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new ie,jf=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qf=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $p(){let r={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Le&&(n.r=Gn(n.r),n.g=Gn(n.g),n.b=Gn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Le&&(n.r=xr(n.r),n.g=xr(n.g),n.b=xr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gi?jr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Hs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Hs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Jr]:{primaries:t,whitePoint:i,transfer:jr,toXYZ:jf,fromXYZ:Qf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:i,transfer:Le,toXYZ:jf,fromXYZ:Qf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),r}var be=$p();function Gn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var sr,Eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{sr===void 0&&(sr=ta("canvas")),sr.width=t.width,sr.height=t.height;let n=sr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=sr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Gn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gn(e[i]/255)*255):e[i]=Gn(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kp=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Yc(n[a].image)):s.push(Yc(n[a]))}else s=Yc(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Yc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Eo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Zp=0,$c=new G,hi=class r extends En{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Ii,n=Ii,s=Te,a=ei,o=ii,l=_i,c=r.DEFAULT_ANISOTROPY,f=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ls(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=Ch;hi.DEFAULT_ANISOTROPY=1;var ne=class r{static{r.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],p=l[9],m=l[2],v=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-m)<.01&&Math.abs(p-v)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+m)<.1&&Math.abs(p+v)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(d+1)/2,w=(g+1)/2,S=(f+h)/4,E=(u+m)/4,y=(p+v)/4;return b>_&&b>w?b<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(b),n=S/i,s=E/i):_>w?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=S/n,s=y/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=E/s,n=y/s),this.set(i,n,s,e),this}let x=Math.sqrt((v-p)*(v-p)+(u-m)*(u-m)+(h-f)*(h-f));return Math.abs(x)<.001&&(x=1),this.x=(v-p)/x,this.y=(u-m)/x,this.z=(h-f)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},To=class extends En{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let n={width:t,height:e,depth:i.depth},s=new hi(n),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new br(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends To{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},hs=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ia=class extends Ke{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new hs(null,t,e,i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}},Ao=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ee=class r{static{r.prototype.isMatrix4=!0}constructor(t,e,i,n,s,a,o,l,c,f,u,h,d,p,m,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,f,u,h,d,p,m,v)}set(t,e,i,n,s,a,o,l,c,f,u,h,d,p,m,v){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=m,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/rr.setFromMatrixColumn(t,0).length(),s=1/rr.setFromMatrixColumn(t,1).length(),a=1/rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),f=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let h=a*f,d=a*u,p=o*f,m=o*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=h-m*c,e[9]=-o*l,e[2]=m-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,p=c*f,m=c*u;e[0]=h+m*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=m+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,p=c*f,m=c*u;e[0]=h-m*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=m-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,d=a*u,p=o*f,m=o*u;e[0]=l*f,e[4]=p*c-d,e[8]=h*c+m,e[1]=l*u,e[5]=m*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,m=o*c;e[0]=l*f,e[4]=m-h*u,e[8]=p*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*u+p,e[10]=h-m*u}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,m=o*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+m,e[5]=a*f,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*f,e[10]=m*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jp,t,jp)}lookAt(t,e,i){let n=this.elements;return Xi.subVectors(t,e),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),is.crossVectors(i,Xi),is.lengthSq()===0&&(Math.abs(i.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),is.crossVectors(i,Xi)),is.normalize(),Xa.crossVectors(Xi,is),n[0]=is.x,n[4]=Xa.x,n[8]=Xi.x,n[1]=is.y,n[5]=Xa.y,n[9]=Xi.y,n[2]=is.z,n[6]=Xa.z,n[10]=Xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],d=i[13],p=i[2],m=i[6],v=i[10],g=i[14],x=i[3],b=i[7],_=i[11],w=i[15],S=n[0],E=n[4],y=n[8],M=n[12],T=n[1],R=n[5],C=n[9],k=n[13],I=n[2],N=n[6],B=n[10],O=n[14],U=n[3],P=n[7],D=n[11],F=n[15];return s[0]=a*S+o*T+l*I+c*U,s[4]=a*E+o*R+l*N+c*P,s[8]=a*y+o*C+l*B+c*D,s[12]=a*M+o*k+l*O+c*F,s[1]=f*S+u*T+h*I+d*U,s[5]=f*E+u*R+h*N+d*P,s[9]=f*y+u*C+h*B+d*D,s[13]=f*M+u*k+h*O+d*F,s[2]=p*S+m*T+v*I+g*U,s[6]=p*E+m*R+v*N+g*P,s[10]=p*y+m*C+v*B+g*D,s[14]=p*M+m*k+v*O+g*F,s[3]=x*S+b*T+_*I+w*U,s[7]=x*E+b*R+_*N+w*P,s[11]=x*y+b*C+_*B+w*D,s[15]=x*M+b*k+_*O+w*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],p=t[3],m=t[7],v=t[11],g=t[15],x=l*d-c*h,b=o*d-c*u,_=o*h-l*u,w=a*d-c*f,S=a*h-l*f,E=a*u-o*f;return e*(m*x-v*b+g*_)-i*(p*x-v*w+g*S)+n*(p*b-m*w+g*E)-s*(p*_-m*S+v*E)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-i*(s*f-o*l)+n*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],p=t[12],m=t[13],v=t[14],g=t[15],x=e*o-i*a,b=e*l-n*a,_=e*c-s*a,w=i*l-n*o,S=i*c-s*o,E=n*c-s*l,y=f*m-u*p,M=f*v-h*p,T=f*g-d*p,R=u*v-h*m,C=u*g-d*m,k=h*g-d*v,I=x*k-b*C+_*R+w*T-S*M+E*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return t[0]=(o*k-l*C+c*R)*N,t[1]=(n*C-i*k-s*R)*N,t[2]=(m*E-v*S+g*w)*N,t[3]=(h*S-u*E-d*w)*N,t[4]=(l*T-a*k-c*M)*N,t[5]=(e*k-n*T+s*M)*N,t[6]=(v*_-p*E-g*b)*N,t[7]=(f*E-h*_+d*b)*N,t[8]=(a*C-o*T+c*y)*N,t[9]=(i*T-e*C-s*y)*N,t[10]=(p*S-m*_+g*x)*N,t[11]=(u*_-f*S-d*x)*N,t[12]=(o*M-a*R-l*y)*N,t[13]=(e*R-i*M+n*y)*N,t[14]=(m*b-p*w-v*x)*N,t[15]=(f*w-u*b+h*x)*N,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,f*o+i,f*l-n*a,0,c*l-n*o,f*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,f=a+a,u=o+o,h=s*c,d=s*f,p=s*u,m=a*f,v=a*u,g=o*u,x=l*c,b=l*f,_=l*u,w=i.x,S=i.y,E=i.z;return n[0]=(1-(m+g))*w,n[1]=(d+_)*w,n[2]=(p-b)*w,n[3]=0,n[4]=(d-_)*S,n[5]=(1-(h+g))*S,n[6]=(v+x)*S,n[7]=0,n[8]=(p+b)*E,n[9]=(v-x)*E,n[10]=(1-(h+m))*E,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=rr.set(n[0],n[1],n[2]).length(),o=rr.set(n[4],n[5],n[6]).length(),l=rr.set(n[8],n[9],n[10]).length();s<0&&(a=-a),cn.copy(this);let c=1/a,f=1/o,u=1/l;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=f,cn.elements[5]*=f,cn.elements[6]*=f,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=un,l=!1){let c=this.elements,f=2*s/(e-t),u=2*s/(i-n),h=(e+t)/(e-t),d=(i+n)/(i-n),p,m;if(l)p=s/(a-s),m=a*s/(a-s);else if(o===un)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Qr)p=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=un,l=!1){let c=this.elements,f=2/(e-t),u=2/(i-n),h=-(e+t)/(e-t),d=-(i+n)/(i-n),p,m;if(l)p=1/(a-s),m=a/(a-s);else if(o===un)p=-2/(a-s),m=-(a+s)/(a-s);else if(o===Qr)p=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},rr=new G,cn=new Ee,Jp=new G(0,0,0),jp=new G(1,1,1),is=new G,Xa=new G,Xi=new G,tu=new Ee,eu=new nn,Tn=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],f=n[9],u=n[2],h=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qp=0,iu=new G,ar=new nn,Un=new Ee,Ya=new G,Wr=new G,tm=new G,em=new nn,nu=new G(1,0,0),su=new G(0,1,0),ru=new G(0,0,1),au={type:"added"},im={type:"removed"},or={type:"childadded",child:null},Kc={type:"childremoved",child:null},sn=class r extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new G,e=new Tn,i=new nn,n=new G(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ie}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ya.copy(t):Ya.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Wr,Ya,this.up):Un.lookAt(Ya,Wr,this.up),this.quaternion.setFromRotationMatrix(Un),n&&(Un.extractRotation(n.matrixWorld),ar.setFromRotationMatrix(Un),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),or.child=t,this.dispatchEvent(or),or.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(im),Kc.child=t,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};sn.DEFAULT_UP=new G(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var de=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let m of t.hand.values()){let v=e.getJointPose(m,i),g=this._getHandJoint(c,m);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new de;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Zc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var ce=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=be.workingColorSpace){if(t=Yp(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Zc(a,s,t+1/3),this.g=Zc(a,s,t),this.b=Zc(a,s,t-1/3)}return be.colorSpaceToWorking(this,n),this}setStyle(t,e=Qe){function i(s){s!==void 0&&parseFloat(s)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let i=Zu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return be.workingToColorSpace(Pi.copy(this),t),Math.round(_e(Pi.r*255,0,255))*65536+Math.round(_e(Pi.g*255,0,255))*256+Math.round(_e(Pi.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Pi.copy(this),e);let i=Pi.r,n=Pi.g,s=Pi.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Pi.copy(this),e),t.r=Pi.r,t.g=Pi.g,t.b=Pi.b,t}getStyle(t=Qe){be.workingToColorSpace(Pi.copy(this),t);let e=Pi.r,i=Pi.g,n=Pi.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL($a);let i=Wc(ns.h,$a.h,e),n=Wc(ns.s,$a.s,e),s=Wc(ns.l,$a.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pi=new ce;ce.NAMES=Zu;var Wn=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hn=new G,zn=new G,Jc=new G,On=new G,lr=new G,cr=new G,ou=new G,jc=new G,Qc=new G,th=new G,eh=new ne,ih=new ne,nh=new ne,os=class r{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),hn.subVectors(t,e),n.cross(hn);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){hn.subVectors(n,e),zn.subVectors(i,e),Jc.subVectors(t,e);let a=hn.dot(hn),o=hn.dot(zn),l=hn.dot(Jc),c=zn.dot(zn),f=zn.dot(Jc),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(c*l-o*f)*h,p=(a*f-o*l)*h;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return eh.setScalar(0),ih.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(t,e),ih.fromBufferAttribute(t,i),nh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(eh,s.x),a.addScaledVector(ih,s.y),a.addScaledVector(nh,s.z),a}static isFrontFacing(t,e,i,n){return hn.subVectors(i,e),zn.subVectors(t,e),hn.cross(zn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),hn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;lr.subVectors(n,i),cr.subVectors(s,i),jc.subVectors(t,i);let l=lr.dot(jc),c=cr.dot(jc);if(l<=0&&c<=0)return e.copy(i);Qc.subVectors(t,n);let f=lr.dot(Qc),u=cr.dot(Qc);if(f>=0&&u<=f)return e.copy(n);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(i).addScaledVector(lr,a);th.subVectors(t,s);let d=lr.dot(th),p=cr.dot(th);if(p>=0&&d<=p)return e.copy(s);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(cr,o);let v=f*p-d*u;if(v<=0&&u-f>=0&&d-p>=0)return ou.subVectors(s,n),o=(u-f)/(u-f+(d-p)),e.copy(n).addScaledVector(ou,o);let g=1/(v+m+h);return a=m*g,o=h*g,e.copy(i).addScaledVector(lr,a).addScaledVector(cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},An=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fn):fn.fromBufferAttribute(s,a),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ka.copy(i.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),Za.subVectors(this.max,qr),hr.subVectors(t.a,qr),fr.subVectors(t.b,qr),ur.subVectors(t.c,qr),ss.subVectors(fr,hr),rs.subVectors(ur,fr),Us.subVectors(hr,ur);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Us.z,Us.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Us.z,0,-Us.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Us.y,Us.x,0];return!sh(e,hr,fr,ur,Za)||(e=[1,0,0,0,1,0,0,0,1],!sh(e,hr,fr,ur,Za))?!1:(Ja.crossVectors(ss,rs),e=[Ja.x,Ja.y,Ja.z],sh(e,hr,fr,ur,Za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bn=[new G,new G,new G,new G,new G,new G,new G,new G],fn=new G,Ka=new An,hr=new G,fr=new G,ur=new G,ss=new G,rs=new G,Us=new G,qr=new G,Za=new G,Ja=new G,zs=new G;function sh(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){zs.fromArray(r,s);let o=n.x*Math.abs(zs.x)+n.y*Math.abs(zs.y)+n.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),f=i.dot(zs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Vn=sm();function sm(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,s[l]=c|f}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}function rm(r){Math.abs(r)>65504&&Qt("DataUtils.toHalfFloat(): Value out of range."),r=_e(r,-65504,65504),Vn.floatView[0]=r;let t=Vn.uint32View[0],e=t>>23&511;return Vn.baseTable[e]+((t&8388607)>>Vn.shiftTable[e])}function am(r){let t=r>>10;return Vn.uint32View[0]=Vn.mantissaTable[Vn.offsetTable[t]+(r&1023)]+Vn.exponentTable[t],Vn.floatView[0]}var sa=class{static toHalfFloat(t){return rm(t)}static fromHalfFloat(t){return am(t)}},oi=new G,ja=new jt,om=0,Kt=class extends En{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:om++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Uh,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ja.fromBufferAttribute(this,e),ja.applyMatrix3(t),this.setXY(e,ja.x,ja.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix3(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ra=class extends Kt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var aa=class extends Kt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var pe=class extends Kt{constructor(t,e,i){super(new Float32Array(t),e,i)}},lm=new An,Xr=new G,rh=new G,fs=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):lm.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Xr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(rh)),this.expandByPoint(Xr.copy(t.center).sub(rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cm=0,en=new Ee,ah=new sn,dr=new G,Yi=new An,Yr=new An,pi=new G,we=class r extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qp(t)?aa:ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ie().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,i){return en.makeTranslation(t,e,i),this.applyMatrix4(en),this}scale(t,e,i){return en.makeScale(t,e,i),this.applyMatrix4(en),this}lookAt(t){return ah.lookAt(t),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Yi.setFromBufferAttribute(s),this.morphTargetsRelative?(pi.addVectors(this.boundingBox.min,Yi.min),this.boundingBox.expandByPoint(pi),pi.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint(pi)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(Yi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(pi.addVectors(Yi.min,Yr.min),Yi.expandByPoint(pi),pi.addVectors(Yi.max,Yr.max),Yi.expandByPoint(pi)):(Yi.expandByPoint(Yr.min),Yi.expandByPoint(Yr.max))}Yi.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)pi.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(pi));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)pi.fromBufferAttribute(o,c),l&&(dr.fromBufferAttribute(t,c),pi.add(dr)),n=Math.max(n,i.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let y=0;y<i.count;y++)o[y]=new G,l[y]=new G;let c=new G,f=new G,u=new G,h=new jt,d=new jt,p=new jt,m=new G,v=new G;function g(y,M,T){c.fromBufferAttribute(i,y),f.fromBufferAttribute(i,M),u.fromBufferAttribute(i,T),h.fromBufferAttribute(s,y),d.fromBufferAttribute(s,M),p.fromBufferAttribute(s,T),f.sub(c),u.sub(c),d.sub(h),p.sub(h);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),v.copy(u).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(R),o[y].add(m),o[M].add(m),o[T].add(m),l[y].add(v),l[M].add(v),l[T].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let y=0,M=x.length;y<M;++y){let T=x[y],R=T.start,C=T.count;for(let k=R,I=R+C;k<I;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let b=new G,_=new G,w=new G,S=new G;function E(y){w.fromBufferAttribute(n,y),S.copy(w);let M=o[y];b.copy(M),b.sub(w.multiplyScalar(w.dot(M))).normalize(),_.crossVectors(S,M);let R=_.dot(l[y])<0?-1:1;a.setXYZW(y,b.x,b.y,b.z,R)}for(let y=0,M=x.length;y<M;++y){let T=x[y],R=T.start,C=T.count;for(let k=R,I=R+C;k<I;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let n=new G,s=new G,a=new G,o=new G,l=new G,c=new G,f=new G,u=new G;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),m=t.getX(h+1),v=t.getX(h+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,v),f.subVectors(a,s),u.subVectors(n,s),f.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),o.add(f),l.add(f),c.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)n.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,s),u.subVectors(n,s),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),d=0,p=0;for(let m=0,v=l.length;m<v;m++){o.isInterleavedBufferAttribute?d=l[m]*o.data.stride+o.offset:d=l[m]*f;for(let g=0;g<f;g++)h[p++]=c[d++]}return new Kt(h,f,u)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(n[l]=f,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let f=n[c];this.setAttribute(c,f.clone(e))}let s=t.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ro=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ls()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ls()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},zi=new G,ci=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)zi.fromBufferAttribute(this,e),zi.applyMatrix4(t),this.setXYZ(e,zi.x,zi.y,zi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)zi.fromBufferAttribute(this,e),zi.applyNormalMatrix(t),this.setXYZ(e,zi.x,zi.y,zi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)zi.fromBufferAttribute(this,e),zi.transformDirection(t),this.setXYZ(e,zi.x,zi.y,zi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=wn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),n=Fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Kt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},oh=new G,hm=new G,fm=new ie,$i=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=oh.subVectors(i,e).cross(hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(oh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||fm.getNormalMatrix(t),n=this.coplanarPoint(oh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},um=0,Vs=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=vs,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yn,this.blendDst=rn,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new $i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hn=new G,lh=new G,Qa=new G,to=new G,Co=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){lh.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),to.copy(this.origin).sub(lh);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Qa),o=to.dot(this.direction),l=-to.dot(Qa),c=to.lengthSq(),f=Math.abs(1-a*a),u,h,d,p;if(f>0)if(u=a*l-o,h=a*o-l,p=s*f,u>=0)if(h>=-p)if(h<=p){let m=1/f;u*=m,h*=m,d=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(lh).addScaledVector(Qa,h),d}intersectSphere(t,e){if(t.radius<0)return null;Hn.subVectors(t.center,this.origin);let i=Hn.dot(this.direction),n=Hn.dot(Hn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,n=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,n=(t.min.x-h.x)*c),f>=0?(s=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(s=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,m=e.y-a.y,v=e.z-a.z,g=i.x-a.x,x=i.y-a.y,b=i.z-a.z,_=Math.abs(l),w=Math.abs(c),S=Math.abs(f),E,y,M,T,R,C,k,I,N,B,O,U;if(_>=w&&_>=S?(M=l,C=u,N=p,U=g,l>=0?(E=c,y=f,T=h,R=d,k=m,I=v,B=x,O=b):(E=f,y=c,T=d,R=h,k=v,I=m,B=b,O=x)):w>=S?(M=c,C=h,N=m,U=x,c>=0?(E=f,y=l,T=d,R=u,k=v,I=p,B=b,O=g):(E=l,y=f,T=u,R=d,k=p,I=v,B=g,O=b)):(M=f,C=d,N=v,U=b,f>=0?(E=l,y=c,T=u,R=h,k=p,I=m,B=g,O=x):(E=c,y=l,T=h,R=u,k=m,I=p,B=x,O=g)),M===0)return null;let P=E/M,D=y/M,F=1/M,H=T-P*C,Y=R-D*C,nt=k-P*N,et=I-D*N,K=B-P*U,V=O-D*U,W=K*et-V*nt,J=H*V-Y*K,ct=nt*Y-et*H;if(n){if(W<0||J<0||ct<0)return null}else if((W<0||J<0||ct<0)&&(W>0||J>0||ct>0))return null;let at=W+J+ct;if(at===0)return null;let pt=F*(W*C+J*N+ct*U);return(at>0?pt<0:pt>0)?null:this.at(pt/at,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends Vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lu=new Ee,Os=new Co,eo=new fs,cu=new G,io=new G,no=new G,so=new G,ch=new G,ro=new G,hu=new G,ao=new G,It=class extends sn{constructor(t=new we,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){ro.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=o[l],u=s[l];f!==0&&(ch.fromBufferAttribute(u,t),a?ro.addScaledVector(ch,f):ro.addScaledVector(ch.sub(e),f))}e.add(ro)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(s),Os.copy(t.ray).recast(t.near),!(eo.containsPoint(Os.origin)===!1&&(Os.intersectSphere(eo,cu)===null||Os.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(s).invert(),Os.copy(t.ray).applyMatrix4(lu),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,m=h.length;p<m;p++){let v=h[p],g=a[v.materialIndex],x=Math.max(v.start,d.start),b=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let _=x,w=b;_<w;_+=3){let S=o.getX(_),E=o.getX(_+1),y=o.getX(_+2);n=oo(this,g,t,i,c,f,u,S,E,y),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=v.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let x=o.getX(v),b=o.getX(v+1),_=o.getX(v+2);n=oo(this,a,t,i,c,f,u,x,b,_),n&&(n.faceIndex=Math.floor(v/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,m=h.length;p<m;p++){let v=h[p],g=a[v.materialIndex],x=Math.max(v.start,d.start),b=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let _=x,w=b;_<w;_+=3){let S=_,E=_+1,y=_+2;n=oo(this,g,t,i,c,f,u,S,E,y),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=v.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let x=v,b=v+1,_=v+2;n=oo(this,a,t,i,c,f,u,x,b,_),n&&(n.faceIndex=Math.floor(v/3),e.push(n))}}}};function dm(r,t,e,i,n,s,a,o){let l;if(t.side===bi?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Cn,o),l===null)return null;ao.copy(o),ao.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ao);return c<e.near||c>e.far?null:{distance:c,point:ao.clone(),object:r}}function oo(r,t,e,i,n,s,a,o,l,c){r.getVertexPosition(o,io),r.getVertexPosition(l,no),r.getVertexPosition(c,so);let f=dm(r,t,e,i,io,no,so,hu);if(f){let u=new G;os.getBarycoord(hu,io,no,so,u),n&&(f.uv=os.getInterpolatedAttribute(n,o,l,c,u,new jt)),s&&(f.uv1=os.getInterpolatedAttribute(s,o,l,c,u,new jt)),a&&(f.normal=os.getInterpolatedAttribute(a,o,l,c,u,new G),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new G,materialIndex:0};os.getNormal(io,no,so,h.normal),f.face=h,f.barycoord=u}return f}var Li=class extends hi{constructor(t=null,e=1,i=1,n,s,a,o,l,c=Xe,f=Xe,u,h){super(null,a,o,l,c,f,n,s,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class extends Kt{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new Ee,fu=new Ee,lo=[],uu=new An,pm=new Ee,$r=new It,Kr=new fs,Gs=class extends It{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,pm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new An),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pr),uu.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pr),Kr.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),t.ray.intersectsSphere(Kr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,pr),fu.multiplyMatrices(i,pr),$r.matrixWorld=fu,$r.raycast(t,lo);for(let a=0,o=lo.length;a<o;a++){let l=lo[a];l.instanceId=s,l.object=this,e.push(l)}lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(n*this.count),n,this.count,Tr,gi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bs=new fs,mm=new jt(.5,.5),co=new G,oa=class{constructor(t=new $i,e=new $i,i=new $i,n=new $i,s=new $i,a=new $i){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=un,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],d=s[7],p=s[8],m=s[9],v=s[10],g=s[11],x=s[12],b=s[13],_=s[14],w=s[15];if(n[0].setComponents(c-a,d-f,g-p,w-x).normalize(),n[1].setComponents(c+a,d+f,g+p,w+x).normalize(),n[2].setComponents(c+o,d+u,g+m,w+b).normalize(),n[3].setComponents(c-o,d-u,g-m,w-b).normalize(),i)n[4].setComponents(l,h,v,_).normalize(),n[5].setComponents(c-l,d-h,g-v,w-_).normalize();else if(n[4].setComponents(c-l,d-h,g-v,w-_).normalize(),e===un)n[5].setComponents(c+l,d+h,g+v,w+_).normalize();else if(e===Qr)n[5].setComponents(l,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=mm.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(co.x=n.normal.x>0?t.max.x:t.min.x,co.y=n.normal.y>0?t.max.y:t.min.y,co.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var la=class extends hi{constructor(t=[],e=xs,i,n,s,a,o,l,c,f){super(t,e,i,n,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qn=class extends hi{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends hi{constructor(t,e,i=pn,n,s,a,o=Xe,l=Xe,c,f=Sn,u=1){if(f!==Sn&&f!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,n,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Po=class extends us{constructor(t,e=pn,i=xs,n,s,a=Xe,o=Xe,l,c=Sn){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,i,n,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends hi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mi=class r extends we{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(u,2));function p(m,v,g,x,b,_,w,S,E,y,M){let T=_/E,R=w/y,C=_/2,k=w/2,I=S/2,N=E+1,B=y+1,O=0,U=0,P=new G;for(let D=0;D<B;D++){let F=D*R-k;for(let H=0;H<N;H++){let Y=H*T-C;P[m]=Y*x,P[v]=F*b,P[g]=I,c.push(P.x,P.y,P.z),P[m]=0,P[v]=0,P[g]=S>0?1:-1,f.push(P.x,P.y,P.z),u.push(H/E),u.push(1-D/y),O+=1}}for(let D=0;D<y;D++)for(let F=0;F<E;F++){let H=h+F+N*D,Y=h+F+N*(D+1),nt=h+(F+1)+N*(D+1),et=h+(F+1)+N*D;l.push(H,Y,et),l.push(Y,nt,et),U+=6}o.addGroup(d,U,M),d+=U,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ds=class r extends we{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let f=[],u=[],h=[],d=[],p=0,m=[],v=i/2,g=0;x(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function x(){let _=new G,w=new G,S=0,E=(e-t)/i;for(let y=0;y<=s;y++){let M=[],T=y/s,R=T*(e-t)+t;for(let C=0;C<=n;C++){let k=C/n,I=k*l+o,N=Math.sin(I),B=Math.cos(I);w.x=R*N,w.y=-T*i+v,w.z=R*B,u.push(w.x,w.y,w.z),_.set(N,E,B).normalize(),h.push(_.x,_.y,_.z),d.push(k,1-T),M.push(p++)}m.push(M)}for(let y=0;y<n;y++)for(let M=0;M<s;M++){let T=m[M][y],R=m[M+1][y],C=m[M+1][y+1],k=m[M][y+1];(t>0||M!==0)&&(f.push(T,R,k),S+=3),(e>0||M!==s-1)&&(f.push(R,C,k),S+=3)}c.addGroup(g,S,0),g+=S}function b(_){let w=p,S=new jt,E=new G,y=0,M=_===!0?t:e,T=_===!0?1:-1;for(let C=1;C<=n;C++)u.push(0,v*T,0),h.push(0,T,0),d.push(.5,.5),p++;let R=p;for(let C=0;C<=n;C++){let I=C/n*l+o,N=Math.cos(I),B=Math.sin(I);E.x=M*B,E.y=v*T,E.z=M*N,u.push(E.x,E.y,E.z),h.push(0,T,0),S.x=N*.5+.5,S.y=B*.5*T+.5,d.push(S.x,S.y),p++}for(let C=0;C<n;C++){let k=w+C,I=R+C;_===!0?f.push(I,I+1,k):f.push(I+1,I,k),y+=3}c.addGroup(g,y,_===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ha=class r extends ds{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ye=class r extends we{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,f=l+1,u=t/o,h=e/l,d=[],p=[],m=[],v=[];for(let g=0;g<f;g++){let x=g*h-a;for(let b=0;b<c;b++){let _=b*u-s;p.push(_,-x,0),m.push(0,0,1),v.push(b/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let b=x+c*g,_=x+c*(g+1),w=x+1+c*(g+1),S=x+1+c*g;d.push(b,_,S),d.push(_,w,S)}this.setIndex(d),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(m,3)),this.setAttribute("uv",new pe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var fa=class r extends we{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new G,h=new G,d=[],p=[],m=[],v=[];for(let g=0;g<=i;g++){let x=[],b=g/i,_=a+b*o,w=t*Math.cos(_),S=Math.sqrt(t*t-w*w),E=0;g===0&&a===0?E=.5/e:g===i&&l===Math.PI&&(E=-.5/e);for(let y=0;y<=e;y++){let M=y/e,T=n+M*s;u.x=-S*Math.cos(T),u.y=w,u.z=S*Math.sin(T),p.push(u.x,u.y,u.z),h.copy(u).normalize(),m.push(h.x,h.y,h.z),v.push(M+E,1-b),x.push(c++)}f.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let b=f[g][x+1],_=f[g][x],w=f[g+1][x],S=f[g+1][x+1];(g!==0||a>0)&&d.push(b,_,S),(g!==i-1||l<Math.PI)&&d.push(_,w,S)}this.setIndex(d),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(m,3)),this.setAttribute("uv",new pe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Xs(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(du(n))n.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(du(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Di(r){let t={};for(let e=0;e<r.length;e++){let i=Xs(r[e]);for(let n in i)t[n]=i[n]}return t}function du(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function gm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Oh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Ju={clone:Xs,merge:Di},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends Vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new ce().setHex(n.value);break;case"v2":this.uniforms[i].value=new jt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new G().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ne().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ee().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Io=class extends kt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Lo=class extends Vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Do=class extends Vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function hh(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var ps=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},No=class extends ps{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:s=t,o=2*e-i;break;case ph:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:a=t,l=2*i-e;break;case ph:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),m=p*p,v=m*p,g=-h*v+2*h*m-h*p,x=(1+h)*v+(-1.5-2*h)*m+(-.5+h)*p+1,b=(-1-d)*v+(1.5+d)*m+.5*p,_=d*v-d*m;for(let w=0;w!==o;++w)s[w]=g*a[f+w]+x*a[c+w]+b*a[l+w]+_*a[u+w];return s}},ko=class extends ps{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-e)/(n-e),u=1-f;for(let h=0;h!==o;++h)s[h]=a[c+h]*u+a[l+h]*f;return s}},Fo=class extends ps{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Uo=class extends ps{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(i-e)/(n-e),m=1-p;for(let v=0;v!==o;++v)s[v]=a[c+v]*m+a[l+v]*p;return s}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let m=a[c+p],v=a[l+p],g=d*h+p*2,x=u[g],b=u[g+1],_=t*h+p*2,w=f[_],S=f[_+1],E=bm(i,e,x,w,n);s[p]=ju(E,m,b,S,v)}return s}};function ju(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function ym(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function bm(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=ju(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=ym(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ki=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),hh(t.settings)&&(i.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Uo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case uo:e=this.InterpolantFactoryMethodSmooth;break;case fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;hh(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Xp(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===uo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,h=u-i,d=u+i;for(let p=0;p!==i;++p){let m=e[u+p];if(m!==e[h+p]||m!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[u+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,hh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Ki.prototype.ValueTypeName="";Ki.prototype.TimeBufferType=Float32Array;Ki.prototype.ValueBufferType=Float32Array;Ki.prototype.DefaultInterpolation=wo;var ms=class extends Ki{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Zr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Ki{constructor(t,e,i,n){super(t,e,i,n)}};zo.prototype.ValueTypeName="color";var Oo=class extends Ki{constructor(t,e,i,n){super(t,e,i,n)}};Oo.prototype.ValueTypeName="number";var Bo=class extends ps{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let f=c+o;c!==f;c+=4)nn.slerpFlat(s,0,a,c-o,a,c,l);return s}},ua=class extends Ki{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Ki{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Zr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Ki{constructor(t,e,i,n){super(t,e,i,n)}};Ho.prototype.ValueTypeName="vector";var Vo=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&n.onStart!==void 0&&n.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,n.onProgress!==void 0&&n.onProgress(f,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(f){n.onError!==void 0&&n.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qu=new Vo,Go=class{constructor(t){this.manager=t!==void 0?t:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=new G,fo=new nn,Mn=new G,da=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,fo,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,fo,Mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ho,fo,Mn),Mn.x===1&&Mn.y===1&&Mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,fo,Mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},as=new G,mu=new jt,gu=new jt,li=class extends da{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(Gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xn=class extends da{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Oi=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gr=-90,vr=1,Mr=class extends sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new li(gr,vr,t,e);n.layers=this.layers,this.add(n);let s=new li(gr,vr,t,e);s.layers=this.layers,this.add(s);let a=new li(gr,vr,t,e);a.layers=this.layers,this.add(a);let o=new li(gr,vr,t,e);o.layers=this.layers,this.add(o);let l=new li(gr,vr,t,e);l.layers=this.layers,this.add(l);let c=new li(gr,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===un)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,n),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Wo=class extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Bh="\\[\\]\\.:\\/",_m=new RegExp("["+Bh+"]","g"),Hh="[^"+Bh+"]",Mm="[^"+Bh.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",Hh),Sm=/(WCOD+)?/.source.replace("WCOD",Mm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Am=new RegExp("^"+wm+Sm+Em+Tm+"$"),Rm=["material","materials","bones","map"],mh=class{constructor(t,e,i){let n=i||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},qe=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(t){let e=Am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Rm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=mh;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gy=new Float32Array(1);var Bi=class extends Ro{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var gh=class r{static{r.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};function Vh(r,t,e,i){let n=Cm(i);switch(e){case Nh:return r*t;case Tr:return r*t/n.components*n.byteLength;case jo:return r*t/n.components*n.byteLength;case bs:return r*t*2/n.components*n.byteLength;case Qo:return r*t*2/n.components*n.byteLength;case kh:return r*t*3/n.components*n.byteLength;case ii:return r*t*4/n.components*n.byteLength;case tl:return r*t*4/n.components*n.byteLength;case va:case xa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ya:case ba:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case il:case sl:return Math.max(r,16)*Math.max(t,8)/4;case el:case nl:return Math.max(r,8)*Math.max(t,8)/2;case rl:case al:case ll:case cl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ol:case _a:case hl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case El:case Tl:case Al:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Rl:case Cl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ma:case Pl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cm(r){switch(r){case _i:case Ph:return{byteLength:1,components:1};case Sr:case Ih:case Mi:return{byteLength:2,components:1};case Zo:case Jo:return{byteLength:2,components:4};case pn:case Ko:case gi:return{byteLength:4,components:1};case Lh:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function _d(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Im(r){let t=new WeakMap;function e(o,l){let c=o.array,f=o.usage,u=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let f=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,f);else{u.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<u.length;d++){let p=u[h],m=u[d];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++h,u[h]=m)}u.length=h+1;for(let d=0,p=u.length;d<p;d++){let m=u[d];r.bufferSubData(c,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Xm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,i0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,S0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,P0=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,I0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Og=`#if DEPTH_PACKING == 3200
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
}`,Bg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Zg=`#define MATCAP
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
}`,Jg=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,t1=`#define PHONG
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
}`,e1=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,i1=`#define STANDARD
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
}`,n1=`#define STANDARD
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
}`,s1=`#define TOON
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
}`,r1=`#define TOON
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
}`,a1=`uniform float size;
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 color;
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
}`,h1=`uniform float rotation;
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
}`,f1=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Lm,alphahash_pars_fragment:Dm,alphamap_fragment:Nm,alphamap_pars_fragment:km,alphatest_fragment:Fm,alphatest_pars_fragment:Um,aomap_fragment:zm,aomap_pars_fragment:Om,batching_pars_vertex:Bm,batching_vertex:Hm,begin_vertex:Vm,beginnormal_vertex:Gm,bsdfs:Wm,iridescence_fragment:qm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Km,clipping_planes_vertex:Zm,color_fragment:Jm,color_pars_fragment:jm,color_pars_vertex:Qm,color_vertex:t0,common:e0,cube_uv_reflection_fragment:i0,defaultnormal_vertex:n0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:a0,emissivemap_pars_fragment:o0,colorspace_fragment:l0,colorspace_pars_fragment:c0,envmap_fragment:h0,envmap_common_pars_fragment:f0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:S0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:v0,fog_pars_fragment:x0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:b0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:M0,lights_pars_begin:w0,lights_toon_fragment:E0,lights_toon_pars_fragment:T0,lights_phong_fragment:A0,lights_phong_pars_fragment:R0,lights_physical_fragment:C0,lights_physical_pars_fragment:P0,lights_fragment_begin:I0,lights_fragment_maps:L0,lights_fragment_end:D0,lightprobes_pars_fragment:N0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:z0,map_fragment:O0,map_pars_fragment:B0,map_particle_fragment:H0,map_particle_pars_fragment:V0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:W0,morphinstance_vertex:q0,morphcolor_vertex:X0,morphnormal_vertex:Y0,morphtarget_pars_vertex:$0,morphtarget_vertex:K0,normal_fragment_begin:Z0,normal_fragment_maps:J0,normal_pars_fragment:j0,normal_pars_vertex:Q0,normal_vertex:tg,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:ag,packing:og,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:fg,roughnessmap_fragment:ug,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:vg,skinbase_vertex:xg,skinning_pars_vertex:yg,skinning_vertex:bg,skinnormal_vertex:_g,specularmap_fragment:Mg,specularmap_pars_fragment:wg,tonemapping_fragment:Sg,tonemapping_pars_fragment:Eg,transmission_fragment:Tg,transmission_pars_fragment:Ag,uv_pars_fragment:Rg,uv_pars_vertex:Cg,uv_vertex:Pg,worldpos_vertex:Ig,background_vert:Lg,background_frag:Dg,backgroundCube_vert:Ng,backgroundCube_frag:kg,cube_vert:Fg,cube_frag:Ug,depth_vert:zg,depth_frag:Og,distance_vert:Bg,distance_frag:Hg,equirect_vert:Vg,equirect_frag:Gg,linedashed_vert:Wg,linedashed_frag:qg,meshbasic_vert:Xg,meshbasic_frag:Yg,meshlambert_vert:$g,meshlambert_frag:Kg,meshmatcap_vert:Zg,meshmatcap_frag:Jg,meshnormal_vert:jg,meshnormal_frag:Qg,meshphong_vert:t1,meshphong_frag:e1,meshphysical_vert:i1,meshphysical_frag:n1,meshtoon_vert:s1,meshtoon_frag:r1,points_vert:a1,points_frag:o1,shadow_vert:l1,shadow_frag:c1,sprite_vert:h1,sprite_frag:f1},Et={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Ln={basic:{uniforms:Di([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Di([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Di([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Di([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Di([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new ce(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Di([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Di([Et.points,Et.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Di([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Di([Et.common,Et.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Di([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Di([Et.sprite,Et.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Di([Et.common,Et.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Di([Et.lights,Et.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Ln.physical={uniforms:Di([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Dl={r:0,b:0,g:0},u1=new Ee,Md=new ie;Md.set(-1,0,0,0,1,0,0,0,1);function d1(r,t,e,i,n,s){let a=new ce(0),o=n===!0?0:1,l,c,f=null,u=0,h=null;function d(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let _=x.backgroundBlurriness>0;b=t.get(b,_)}return b}function p(x){let b=!1,_=d(x);_===null?v(a,o):_&&_.isColor&&(v(_,1),b=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(x,b){let _=d(b);_&&(_.isCubeTexture||_.mapping===ma)?(c===void 0&&(c=new It(new mi(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:Xs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u1.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Md),c.material.toneMapped=be.getTransfer(_.colorSpace)!==Le,(f!==_||u!==_.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,h=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new It(new Ye(2,2),new kt({name:"BackgroundMaterial",uniforms:Xs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=be.getTransfer(_.colorSpace)!==Le,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,f=_,u=_.version,h=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function v(x,b){x.getRGB(Dl,Oh(r)),e.buffers.color.setClear(Dl.r,Dl.g,Dl.b,b,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),o=b,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,v(a,o)},render:p,addToRenderList:m,dispose:g}}function p1(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=h(null),s=n,a=!1;function o(R,C,k,I,N){let B=!1,O=u(R,I,k,C);s!==O&&(s=O,c(s.object)),B=d(R,I,k,N),B&&p(R,I,k,N),N!==null&&t.update(N,r.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(R,C,k,I),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return r.createVertexArray()}function c(R){return r.bindVertexArray(R)}function f(R){return r.deleteVertexArray(R)}function u(R,C,k,I){let N=I.wireframe===!0,B=i[C.id];B===void 0&&(B={},i[C.id]=B);let O=R.isInstancedMesh===!0?R.id:0,U=B[O];U===void 0&&(U={},B[O]=U);let P=U[k.id];P===void 0&&(P={},U[k.id]=P);let D=P[N];return D===void 0&&(D=h(l()),P[N]=D),D}function h(R){let C=[],k=[],I=[];for(let N=0;N<e;N++)C[N]=0,k[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:I,object:R,attributes:{},index:null}}function d(R,C,k,I){let N=s.attributes,B=C.attributes,O=0,U=k.getAttributes();for(let P in U)if(U[P].location>=0){let F=N[P],H=B[P];if(H===void 0&&(P==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),P==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),F===void 0||F.attribute!==H||H&&F.data!==H.data)return!0;O++}return s.attributesNum!==O||s.index!==I}function p(R,C,k,I){let N={},B=C.attributes,O=0,U=k.getAttributes();for(let P in U)if(U[P].location>=0){let F=B[P];F===void 0&&(P==="instanceMatrix"&&R.instanceMatrix&&(F=R.instanceMatrix),P==="instanceColor"&&R.instanceColor&&(F=R.instanceColor));let H={};H.attribute=F,F&&F.data&&(H.data=F.data),N[P]=H,O++}s.attributes=N,s.attributesNum=O,s.index=I}function m(){let R=s.newAttributes;for(let C=0,k=R.length;C<k;C++)R[C]=0}function v(R){g(R,0)}function g(R,C){let k=s.newAttributes,I=s.enabledAttributes,N=s.attributeDivisors;k[R]=1,I[R]===0&&(r.enableVertexAttribArray(R),I[R]=1),N[R]!==C&&(r.vertexAttribDivisor(R,C),N[R]=C)}function x(){let R=s.newAttributes,C=s.enabledAttributes;for(let k=0,I=C.length;k<I;k++)C[k]!==R[k]&&(r.disableVertexAttribArray(k),C[k]=0)}function b(R,C,k,I,N,B,O){O===!0?r.vertexAttribIPointer(R,C,k,N,B):r.vertexAttribPointer(R,C,k,I,N,B)}function _(R,C,k,I){m();let N=I.attributes,B=k.getAttributes(),O=C.defaultAttributeValues;for(let U in B){let P=B[U];if(P.location>=0){let D=N[U];if(D===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(D=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(D=R.instanceColor)),D!==void 0){let F=D.normalized,H=D.itemSize,Y=t.get(D);if(Y===void 0)continue;let nt=Y.buffer,et=Y.type,K=Y.bytesPerElement,V=et===r.INT||et===r.UNSIGNED_INT||D.gpuType===Ko;if(D.isInterleavedBufferAttribute){let W=D.data,J=W.stride,ct=D.offset;if(W.isInstancedInterleavedBuffer){for(let at=0;at<P.locationSize;at++)g(P.location+at,W.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let at=0;at<P.locationSize;at++)v(P.location+at);r.bindBuffer(r.ARRAY_BUFFER,nt);for(let at=0;at<P.locationSize;at++)b(P.location+at,H/P.locationSize,et,F,J*K,(ct+H/P.locationSize*at)*K,V)}else{if(D.isInstancedBufferAttribute){for(let W=0;W<P.locationSize;W++)g(P.location+W,D.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let W=0;W<P.locationSize;W++)v(P.location+W);r.bindBuffer(r.ARRAY_BUFFER,nt);for(let W=0;W<P.locationSize;W++)b(P.location+W,H/P.locationSize,et,F,H*K,H/P.locationSize*W*K,V)}}else if(O!==void 0){let F=O[U];if(F!==void 0)switch(F.length){case 2:r.vertexAttrib2fv(P.location,F);break;case 3:r.vertexAttrib3fv(P.location,F);break;case 4:r.vertexAttrib4fv(P.location,F);break;default:r.vertexAttrib1fv(P.location,F)}}}}x()}function w(){M();for(let R in i){let C=i[R];for(let k in C){let I=C[k];for(let N in I){let B=I[N];for(let O in B)f(B[O].object),delete B[O];delete I[N]}}delete i[R]}}function S(R){if(i[R.id]===void 0)return;let C=i[R.id];for(let k in C){let I=C[k];for(let N in I){let B=I[N];for(let O in B)f(B[O].object),delete B[O];delete I[N]}}delete i[R.id]}function E(R){for(let C in i){let k=i[C];for(let I in k){let N=k[I];if(N[R.id]===void 0)continue;let B=N[R.id];for(let O in B)f(B[O].object),delete B[O];delete N[R.id]}}}function y(R){for(let C in i){let k=i[C],I=R.isInstancedMesh===!0?R.id:0,N=k[I];if(N!==void 0){for(let B in N){let O=N[B];for(let U in O)f(O[U].object),delete O[U];delete N[B]}delete k[I],Object.keys(k).length===0&&delete i[C]}}}function M(){T(),a=!0,s!==n&&(s=n,c(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:M,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:v,disableUnusedAttributes:x}}function m1(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,f){f!==0&&(r.drawArraysInstanced(i,l,c,f),e.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];e.update(h,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function g1(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(E){return!(E!==ii&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let y=E===Mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==_i&&E!==gi&&!y&&i.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_TEXTURE_SIZE),v=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,maxSamples:w,samples:S}}function v1(r){let t=this,e=null,i=0,n=!1,s=!1,a=new $i,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||n;return n=h,i=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,m=u.clipIntersection,v=u.clipShadows,g=r.get(u);if(!n||p===null||p.length===0||s&&!v)s?f(null):c();else{let x=s?0:i,b=x*4,_=g.clippingState||null;l.value=_,_=f(p,h,b,d);for(let w=0;w!==b;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,h,d,p){let m=u!==null?u.length:0,v=null;if(m!==0){if(v=l.value,p!==!0||v===null){let g=d+m*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<g)&&(v=new Float32Array(g));for(let b=0,_=d;b!==m;++b,_+=4)a.copy(u[b]).applyMatrix4(x,o),a.normal.toArray(v,_),v[_+3]=a.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,v}}var Rr=4,x1=6,y1=20,b1=256,wa=new Xn,td=new ce,Gh=null,Wh=0,qh=0,Xh=!1,_1=new G,Ys=new G,kl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=_1}=s;Gh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Gh,Wh,qh),this._renderer.xr.enabled=Xh,t.scissorTest=!1,Ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gh=this._renderer.getRenderTarget(),Wh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Te,minFilter:Te,generateMipmaps:!1,type:Mi,format:ii,colorSpace:Jr,depthBuffer:!1},n=ed(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ed(t,e,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=M1(s)),this._blurMaterial=S1(s,t,e),this._ggxMaterial=w1(s,t,e)}return n}_compileMaterial(t){let e=new It(new we,t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,i,n,s){let l=new li(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(td),u.toneMapping=dn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new It(new mi,new Rn({name:"PMREM.Background",side:bi,depthWrite:!1,depthTest:!1})));let m=this._backgroundBox,v=m.material,g=!1,x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,g=!0):(v.color.copy(td),g=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[b],s.y,s.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[b]));let w=this._cubeSize;Ar(n,_*w,b>2?w:0,w,w),u.setRenderTarget(n),g&&u.render(m,l),u.render(t,l)}u.toneMapping=d,u.autoClear=h,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===xs||t.mapping===qs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());let s=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=t;let l=this._cubeSize;Ar(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,wa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodMeshes.length;for(let s=1;s<n;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=i}_applyGGXFilter(t,e,i){let n=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-f*f),h=c*1.25,d=u*h,{_lodMax:p}=this,m=this._sizeLods[i],v=3*m*(i>p-Rr?i-p+Rr:0),g=4*(this._cubeSize-m);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=p-e,Ar(s,v,g,3*m,2*m),n.setRenderTarget(s),n.render(o,wa),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=p-i,Ar(t,v,g,3*m,2*m),n.setRenderTarget(t),n.render(o,wa)}_blur(t,e,i,n){let s=this._pingPongRenderTarget,a=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,i,a),this._blurPass(s,t,i,i,a)}_blurPass(t,e,i,n,s){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-i;let f=this._sizeLods[n],u=3*f*(n>this._lodMax-Rr?n-this._lodMax+Rr:0),h=4*(this._cubeSize-f);Ar(e,u,h,3*f,2*f),a.setRenderTarget(e),a.render(l,wa)}};function M1(r){let t=[],e=[],i=r,n=r-Rr+1+x1;for(let s=0;s<n;s++){let a=Math.pow(2,i);t.push(a);let o=1/(a-2),l=-o,c=1+o,f=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,h=6,d=3,p=new Float32Array(d*h*u),m=new Float32Array(d*h*u);for(let g=0;g<u;g++){let x=g%3*2/3-1,b=g>2?0:-1,_=[x,b,0,x+2/3,b,0,x+2/3,b+1,0,x,b,0,x+2/3,b+1,0,x,b+1,0];p.set(_,d*h*g);for(let w=0;w<h;w++){let S=f[w*2]*2-1,E=f[w*2+1]*2-1;g===0?Ys.set(1,E,S):g===1?Ys.set(-S,1,-E):g===2?Ys.set(-S,E,1):g===3?Ys.set(-1,E,-S):g===4?Ys.set(-S,-1,E):Ys.set(S,E,-1),Ys.toArray(m,(g*h+w)*d)}}let v=new we;v.setAttribute("position",new Kt(p,d)),v.setAttribute("outputDirection",new Kt(m,d)),e.push(new It(v,null)),i>Rr&&i--}return{lodMeshes:e,sizeLods:t}}function ed(r,t,e){let i=new Ke(r,t,e);return i.texture.mapping=ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ar(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function w1(r,t,e){return new kt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:b1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ul(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function S1(r,t,e){return new kt({name:"SphericalGaussianBlur",defines:{SAMPLES:y1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ul(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function id(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function nd(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Ul(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Pr=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new la(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new mi(5,5,5),s=new kt({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bi,blending:Pn});s.uniforms.tEquirect.value=e;let a=new It(n,s),o=e.minFilter;return e.minFilter===ei&&(e.minFilter=Te),new Mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}};function E1(r){let t=new WeakMap,e=new WeakMap,i=null;function n(h,d=!1){return h==null?null:d?a(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Xo||d===Yo)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let m=new Pr(p.height);return m.fromEquirectangularTexture(r,h),t.set(h,m),h.addEventListener("dispose",c),o(m.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let d=h.mapping,p=d===Xo||d===Yo,m=d===xs||d===qs;if(p||m){let v=e.get(h),g=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new kl(r)),v=p?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),v.texture;if(v!==void 0)return v.texture;{let x=h.image;return p&&x&&x.height>0||m&&x&&l(x)?(i===null&&(i=new kl(r)),v=p?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),h.addEventListener("dispose",f),v.texture):null}}}return h}function o(h,d){return d===Xo?h.mapping=xs:d===Yo&&(h.mapping=qs),h}function l(h){let d=0,p=6;for(let m=0;m<p;m++)h[m]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function T1(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Hs("WebGLRenderer: "+i+" extension not supported."),n}}}function A1(r,t,e,i){let n={},s=new WeakMap;function a(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);h.removeEventListener("dispose",a),delete n[h.id];let d=s.get(h);d&&(t.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(u,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,e.memory.geometries++),h}function l(u){let h=u.attributes;for(let d in h)t.update(h[d],r.ARRAY_BUFFER)}function c(u){let h=[],d=u.index,p=u.attributes.position,m=0;if(p===void 0)return;if(d!==null){let x=d.array;m=d.version;for(let b=0,_=x.length;b<_;b+=3){let w=x[b+0],S=x[b+1],E=x[b+2];h.push(w,S,S,E,E,w)}}else{let x=p.array;m=p.version;for(let b=0,_=x.length/3-1;b<_;b+=3){let w=b+0,S=b+1,E=b+2;h.push(w,S,S,E,E,w)}}let v=new(p.count>=65535?aa:ra)(h,1);v.version=m;let g=s.get(u);g&&t.remove(g),s.set(u,v)}function f(u){let h=s.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function R1(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,h){r.drawElements(i,h,s,u*a),e.update(h,i,1)}function c(u,h,d){d!==0&&(r.drawElementsInstanced(i,h,s,u*a,d),e.update(h,i,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,u,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v];e.update(m,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function C1(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function P1(r,t,e){let i=new WeakMap,n=new ne;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==u){let M=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),m===!0&&(b=3);let _=o.attributes.position.count*b,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*w*4*u),E=new hs(S,_,w,u);E.type=gi,E.needsUpdate=!0;let y=b*4;for(let T=0;T<u;T++){let R=v[T],C=g[T],k=x[T],I=_*w*4*T;for(let N=0;N<R.count;N++){let B=N*y;d===!0&&(n.fromBufferAttribute(R,N),S[I+B+0]=n.x,S[I+B+1]=n.y,S[I+B+2]=n.z,S[I+B+3]=0),p===!0&&(n.fromBufferAttribute(C,N),S[I+B+4]=n.x,S[I+B+5]=n.y,S[I+B+6]=n.z,S[I+B+7]=0),m===!0&&(n.fromBufferAttribute(k,N),S[I+B+8]=n.x,S[I+B+9]=n.y,S[I+B+10]=n.z,S[I+B+11]=k.itemSize===4?n.w:1)}}h={count:u,texture:E,size:new jt(_,w)},i.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function I1(r,t,e,i,n){let s=new WeakMap;function a(c){let f=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==f&&(t.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==f&&(d.update(),s.set(d,f))}return h}function o(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var L1={[Mh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function D1(r,t,e,i,n,s){let a=new Ke(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new we;c.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new pe([0,2,0,0,2,0],2));let f=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new It(c,f),h=new Xn(-1,1,1,-1,0,1),d=null,p=null,m=!1,v,g=null,x=[],b=!1;this.setSize=function(_,w){a.setSize(_,w),o!==null&&o.setSize(_,w),l!==null&&l.setSize(_,w);for(let S=0;S<x.length;S++){let E=x[S];E.setSize&&E.setSize(_,w)}},this.setEffects=function(_){x=_,b=x.length>0&&x[0].isRenderPass===!0;let w=a.width,S=a.height;x.length>0&&o===null&&(o=new Ke(w,S,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(w,S,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<x.length;E++){let y=x[E];y.setSize&&y.setSize(w,S)}},this.begin=function(_,w){if(m||_.toneMapping===dn&&x.length===0)return!1;if(g=w,w!==null){let S=w.width,E=w.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return b===!1&&_.setRenderTarget(a),v=_.toneMapping,_.toneMapping=dn,!0},this.hasRenderPass=function(){return b},this.end=function(_,w){_.toneMapping=v,m=!0;let S=a,E=o;for(let y=0;y<x.length;y++){let M=x[y];M.enabled!==!1&&(M.render(_,E,S,w),M.needsSwap!==!1&&(S=E,E=E===o?l:o))}if(d!==_.outputColorSpace||p!==_.toneMapping){d=_.outputColorSpace,p=_.toneMapping,f.defines={},be.getTransfer(d)===Le&&(f.defines.SRGB_TRANSFER="");let y=L1[p];y&&(f.defines[y]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(g),_.render(u,h),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var wd=new hi,Kh=new us(1,1),Sd=new hs,Ed=new Ao,Td=new la,sd=[],rd=[],ad=new Float32Array(16),od=new Float32Array(9),ld=new Float32Array(4);function Ir(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=sd[n];if(s===void 0&&(s=new Float32Array(n),sd[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function fi(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ui(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function zl(r,t){let e=rd[t];e===void 0&&(e=new Int32Array(t),rd[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function N1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function k1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;r.uniform2fv(this.addr,t),ui(e,t)}}function F1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fi(e,t))return;r.uniform3fv(this.addr,t),ui(e,t)}}function U1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;r.uniform4fv(this.addr,t),ui(e,t)}}function z1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ui(e,t)}else{if(fi(e,i))return;ld.set(i),r.uniformMatrix2fv(this.addr,!1,ld),ui(e,i)}}function O1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ui(e,t)}else{if(fi(e,i))return;od.set(i),r.uniformMatrix3fv(this.addr,!1,od),ui(e,i)}}function B1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ui(e,t)}else{if(fi(e,i))return;ad.set(i),r.uniformMatrix4fv(this.addr,!1,ad),ui(e,i)}}function H1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function V1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;r.uniform2iv(this.addr,t),ui(e,t)}}function G1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;r.uniform3iv(this.addr,t),ui(e,t)}}function W1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;r.uniform4iv(this.addr,t),ui(e,t)}}function q1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function X1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;r.uniform2uiv(this.addr,t),ui(e,t)}}function Y1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;r.uniform3uiv(this.addr,t),ui(e,t)}}function $1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;r.uniform4uiv(this.addr,t),ui(e,t)}}function K1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Kh.compareFunction=e.isReversedDepthBuffer()?Ll:Il,s=Kh):s=wd,e.setTexture2D(t||s,n)}function Z1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ed,n)}function J1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Td,n)}function j1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Sd,n)}function Q1(r){switch(r){case 5126:return N1;case 35664:return k1;case 35665:return F1;case 35666:return U1;case 35674:return z1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return H1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return W1;case 5125:return q1;case 36294:return X1;case 36295:return Y1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return j1}}function tv(r,t){r.uniform1fv(this.addr,t)}function ev(r,t){let e=Ir(t,this.size,2);r.uniform2fv(this.addr,e)}function iv(r,t){let e=Ir(t,this.size,3);r.uniform3fv(this.addr,e)}function nv(r,t){let e=Ir(t,this.size,4);r.uniform4fv(this.addr,e)}function sv(r,t){let e=Ir(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function rv(r,t){let e=Ir(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function av(r,t){let e=Ir(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function ov(r,t){r.uniform1iv(this.addr,t)}function lv(r,t){r.uniform2iv(this.addr,t)}function cv(r,t){r.uniform3iv(this.addr,t)}function hv(r,t){r.uniform4iv(this.addr,t)}function fv(r,t){r.uniform1uiv(this.addr,t)}function uv(r,t){r.uniform2uiv(this.addr,t)}function dv(r,t){r.uniform3uiv(this.addr,t)}function pv(r,t){r.uniform4uiv(this.addr,t)}function mv(r,t,e){let i=this.cache,n=t.length,s=zl(e,n);fi(i,s)||(r.uniform1iv(this.addr,s),ui(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Kh:a=wd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function gv(r,t,e){let i=this.cache,n=t.length,s=zl(e,n);fi(i,s)||(r.uniform1iv(this.addr,s),ui(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Ed,s[a])}function vv(r,t,e){let i=this.cache,n=t.length,s=zl(e,n);fi(i,s)||(r.uniform1iv(this.addr,s),ui(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Td,s[a])}function xv(r,t,e){let i=this.cache,n=t.length,s=zl(e,n);fi(i,s)||(r.uniform1iv(this.addr,s),ui(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Sd,s[a])}function yv(r){switch(r){case 5126:return tv;case 35664:return ev;case 35665:return iv;case 35666:return nv;case 35674:return sv;case 35675:return rv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return hv;case 5125:return fv;case 36294:return uv;case 36295:return dv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return xv}}var Zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Q1(e.type)}},Jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yv(e.type)}},jh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function cd(r,t){r.seq.push(t),r.map[t.id]=t}function bv(r,t,e){let i=r.name,n=i.length;for(Yh.lastIndex=0;;){let s=Yh.exec(i),a=Yh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){cd(e,c===void 0?new Zh(o,r,t):new Jh(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new jh(o),cd(e,u)),e=u}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);bv(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function hd(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var _v=37297,Mv=0;function wv(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var fd=new ie;function Sv(r){be._getMatrix(fd,be.workingColorSpace,r);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(r)){case jr:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ud(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+wv(r.getShaderSource(t),o)}else return s}function Ev(r,t){let e=Sv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Tv={[Mh]:"Linear",[wh]:"Reinhard",[Sh]:"Cineon",[Eh]:"ACESFilmic",[Ah]:"AgX",[Rh]:"Neutral",[Th]:"Custom"};function Av(r,t){let e=Tv[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new G;function Rv(){be.getLuminanceCoefficients(Nl);let r=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function Pv(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Iv(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Ea(r){return r!==""}function dd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(r){return r.replace(Lv,Nv)}var Dv=new Map;function Nv(r,t){let e=me[t];if(e===void 0){let i=Dv.get(t);if(i!==void 0)e=me[i],Qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Qh(e)}var kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(r){return r.replace(kv,Fv)}function Fv(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function gd(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Uv={[pa]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function zv(r){return Uv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ov={[xs]:"ENVMAP_TYPE_CUBE",[qs]:"ENVMAP_TYPE_CUBE",[ma]:"ENVMAP_TYPE_CUBE_UV"};function Bv(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":Ov[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var Hv={[qs]:"ENVMAP_MODE_REFRACTION"};function Vv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Hv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[_h]:"ENVMAP_BLENDING_MULTIPLY",[Nu]:"ENVMAP_BLENDING_MIX",[ku]:"ENVMAP_BLENDING_ADD"};function Wv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Gv[r.combine]||"ENVMAP_BLENDING_NONE"}function qv(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Xv(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=zv(e),c=Bv(e),f=Vv(e),u=Wv(e),h=qv(e),d=Cv(e),p=Pv(s),m=n.createProgram(),v,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ea).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ea).join(`
`),g.length>0&&(g+=`
`)):(v=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),g=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==dn?"#define TONE_MAPPING":"",e.toneMapping!==dn?me.tonemapping_pars_fragment:"",e.toneMapping!==dn?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Ev("linearToOutputTexel",e.outputColorSpace),Rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Qh(a),a=dd(a,e),a=pd(a,e),o=Qh(o),o=dd(o,e),o=pd(o,e),a=md(a),o=md(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=x+v+a,_=x+g+o,w=hd(n,n.VERTEX_SHADER,b),S=hd(n,n.FRAGMENT_SHADER,_);n.attachShader(m,w),n.attachShader(m,S),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function E(R){if(r.debug.checkShaderErrors){let C=n.getProgramInfoLog(m)||"",k=n.getShaderInfoLog(w)||"",I=n.getShaderInfoLog(S)||"",N=C.trim(),B=k.trim(),O=I.trim(),U=!0,P=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,w,S);else{let D=ud(n,w,"vertex"),F=ud(n,S,"fragment");ee("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+D+`
`+F)}else N!==""?Qt("WebGLProgram: Program Info Log:",N):(B===""||O==="")&&(P=!1);P&&(R.diagnostics={runnable:U,programLog:N,vertexShader:{log:B,prefix:v},fragmentShader:{log:O,prefix:g}})}n.deleteShader(w),n.deleteShader(S),y=new Cr(n,m),M=Iv(n,m)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(m,_v)),T},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=S,this}var Yv=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ef(t),e.set(t,i)),i}},ef=class{constructor(t){this.id=Yv++,this.code=t,this.usedTimes=0}};function $v(r){return r===bs||r===_a||r===Ma}function Kv(r,t,e,i,n,s){let a=new na,o=new tf,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,h=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,T,R,C,k){let I=R.fog,N=C.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=t.get(y.envMap||B,O),P=U&&U.mapping===ma?U.image.height:null,D=d[y.type];y.precision!==null&&(h=i.getMaxPrecision(y.precision),h!==y.precision&&Qt("WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));let F=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,H=F!==void 0?F.length:0,Y=0;N.morphAttributes.position!==void 0&&(Y=1),N.morphAttributes.normal!==void 0&&(Y=2),N.morphAttributes.color!==void 0&&(Y=3);let nt,et,K,V;if(D){let He=Ln[D];nt=He.vertexShader,et=He.fragmentShader}else{nt=y.vertexShader,et=y.fragmentShader;let He=o.getVertexShaderStage(y),Pe=o.getFragmentShaderStage(y);o.update(y,He,Pe),K=He.id,V=Pe.id}let W=r.getRenderTarget(),J=r.state.buffers.depth.getReversed(),ct=C.isInstancedMesh===!0,at=C.isBatchedMesh===!0,pt=!!y.map,At=!!y.matcap,wt=!!U,Rt=!!y.aoMap,Ft=!!y.lightMap,Wt=!!y.bumpMap&&y.wireframe===!1,Ot=!!y.normalMap,he=!!y.displacementMap,Ce=!!y.emissiveMap,Me=!!y.metalnessMap,Re=!!y.roughnessMap,q=y.anisotropy>0,je=y.clearcoat>0,ye=y.dispersion>0,z=y.retroreflectivity>0,A=y.iridescence>0,Z=y.sheen>0,it=y.transmission>0,ot=q&&!!y.anisotropyMap,gt=je&&!!y.clearcoatMap,xt=je&&!!y.clearcoatNormalMap,lt=je&&!!y.clearcoatRoughnessMap,ft=A&&!!y.iridescenceMap,yt=A&&!!y.iridescenceThicknessMap,Xt=Z&&!!y.sheenColorMap,St=Z&&!!y.sheenRoughnessMap,bt=!!y.specularMap,Yt=!!y.specularColorMap,Jt=!!y.specularIntensityMap,le=it&&!!y.transmissionMap,$=it&&!!y.thicknessMap,_t=!!y.gradientMap,ht=!!y.alphaMap,Mt=y.alphaTest>0,Lt=!!y.alphaHash,dt=!!y.extensions,$t=dn;y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&($t=r.toneMapping);let Bt={shaderID:D,shaderType:y.type,shaderName:y.name,vertexShader:nt,fragmentShader:et,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:V,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:at,batchingColor:at&&C._colorsTexture!==null,instancing:ct,instancingColor:ct&&C.instanceColor!==null,instancingMorph:ct&&C.morphTexture!==null,outputColorSpace:W===null?r.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:pt,matcap:At,envMap:wt,envMapMode:wt&&U.mapping,envMapCubeUVHeight:P,aoMap:Rt,lightMap:Ft,bumpMap:Wt,normalMap:Ot,displacementMap:he,emissiveMap:Ce,normalMapObjectSpace:Ot&&y.normalMapType===zu,normalMapTangentSpace:Ot&&y.normalMapType===Fh,packedNormalMap:Ot&&y.normalMapType===Fh&&$v(y.normalMap.format),metalnessMap:Me,roughnessMap:Re,anisotropy:q,anisotropyMap:ot,clearcoat:je,clearcoatMap:gt,clearcoatNormalMap:xt,clearcoatRoughnessMap:lt,dispersion:ye,retroreflection:z,iridescence:A,iridescenceMap:ft,iridescenceThicknessMap:yt,sheen:Z,sheenColorMap:Xt,sheenRoughnessMap:St,specularMap:bt,specularColorMap:Yt,specularIntensityMap:Jt,transmission:it,transmissionMap:le,thicknessMap:$,gradientMap:_t,opaque:y.transparent===!1&&y.blending===vs&&y.alphaToCoverage===!1,alphaMap:ht,alphaTest:Mt,alphaHash:Lt,combine:y.combine,mapUv:pt&&p(y.map.channel),aoMapUv:Rt&&p(y.aoMap.channel),lightMapUv:Ft&&p(y.lightMap.channel),bumpMapUv:Wt&&p(y.bumpMap.channel),normalMapUv:Ot&&p(y.normalMap.channel),displacementMapUv:he&&p(y.displacementMap.channel),emissiveMapUv:Ce&&p(y.emissiveMap.channel),metalnessMapUv:Me&&p(y.metalnessMap.channel),roughnessMapUv:Re&&p(y.roughnessMap.channel),anisotropyMapUv:ot&&p(y.anisotropyMap.channel),clearcoatMapUv:gt&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:xt&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:St&&p(y.sheenRoughnessMap.channel),specularMapUv:bt&&p(y.specularMap.channel),specularColorMapUv:Yt&&p(y.specularColorMap.channel),specularIntensityMapUv:Jt&&p(y.specularIntensityMap.channel),transmissionMapUv:le&&p(y.transmissionMap.channel),thicknessMapUv:$&&p(y.thicknessMap.channel),alphaMapUv:ht&&p(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ot||q),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(pt||ht),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&Ot===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Y,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&T.length>0,shadowMapType:r.shadowMap.type,toneMapping:$t,decodeVideoTexture:pt&&y.map.isVideoTexture===!0&&be.getTransfer(y.map.colorSpace)===Le,decodeVideoTextureEmissive:Ce&&y.emissiveMap.isVideoTexture===!0&&be.getTransfer(y.emissiveMap.colorSpace)===Le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===se,flipSided:y.side===bi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:dt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&y.extensions.multiDraw===!0||at)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function v(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)M.push(T),M.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(g(M,y),x(M,y),M.push(r.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function b(y){let M=d[y.type],T;if(M){let R=Ln[M];T=Ju.clone(R.uniforms)}else T=y.uniforms;return T}function _(y,M){let T=f.get(M);return T!==void 0?++T.usedTimes:(T=new Xv(r,M,y,n),c.push(T),f.set(M,T)),T}function w(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),f.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:b,acquireProgram:_,releaseProgram:w,releaseShaderCache:S,programs:c,dispose:E}}function Zv(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Jv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function vd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function xd(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,m,v,g){let x=r[t];return x===void 0?(x={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},r[t]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=p,x.materialVariant=a(h),x.groupOrder=m,x.renderOrder=h.renderOrder,x.z=v,x.group=g),t++,x}function l(h,d,p,m,v,g,x){x.reversedDepth===!0&&(v=-v);let b=o(h,d,p,m,v,g);p.transmission>0?i.push(b):p.transparent===!0?n.push(b):e.push(b)}function c(h,d,p,m,v,g){let x=o(h,d,p,m,v,g);p.transmission>0?i.unshift(x):p.transparent===!0?n.unshift(x):e.unshift(x)}function f(h,d){e.length>1&&e.sort(h||Jv),i.length>1&&i.sort(d||vd),n.length>1&&n.sort(d||vd)}function u(){for(let h=t,d=r.length;h<d;h++){let p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:f}}function jv(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new xd,r.set(i,[a])):n>=s.length?(a=new xd,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Qv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new ce};break;case"SpotLight":e={position:new G,direction:new G,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new G,halfWidth:new G,halfHeight:new G};break}return r[t.id]=e,e}}}function tx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var ex=0;function ix(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function nx(r){let t=new Qv,e=tx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let n=new G,s=new Ee,a=new Ee;function o(c){let f=0,u=0,h=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let d=0,p=0,m=0,v=0,g=0,x=0,b=0,_=0,w=0,S=0,E=0,y=0,M=0,T=0;c.sort(ix);for(let C=0,k=c.length;C<k;C++){let I=c[C],N=I.color,B=I.intensity,O=I.distance,U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===bs?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=N.r*B,u+=N.g*B,h+=N.b*B;else if(I.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(I.sh.coefficients[P],B);T++}else if(I.isSunLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let D=I.shadow,F=e.get(I);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[p]=F,i.sunShadowMap[p]=U;let H=D.getViewportCount();for(let Y=0;Y<H;Y++)i.sunShadowMatrix[m+Y]=D.getMatrix(Y),i.sunShadowCascade[m+Y]=D._cascadeData[Y];m+=H,p++}i.sun[d]=P,d++}else if(I.isDirectionalLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let D=I.shadow,F=e.get(I);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,i.directionalShadow[v]=F,i.directionalShadowMap[v]=U,i.directionalShadowMatrix[v]=I.shadow.matrix,w++}i.directional[v]=P,v++}else if(I.isSpotLight){let P=t.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(N).multiplyScalar(B),P.distance=O,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,i.spot[x]=P;let D=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,D.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[x]=D.matrix,I.castShadow){let F=e.get(I);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=U,E++}x++}else if(I.isRectAreaLight){let P=t.get(I);P.color.copy(N).multiplyScalar(B),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=P,b++}else if(I.isPointLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let D=I.shadow,F=e.get(I);F.shadowIntensity=D.intensity,F.shadowBias=D.bias,F.shadowNormalBias=D.normalBias,F.shadowRadius=D.radius,F.shadowMapSize=D.mapSize,F.shadowCameraNear=D.camera.near,F.shadowCameraFar=D.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=P,g++}else if(I.isHemisphereLight){let P=t.get(I);P.skyColor.copy(I.color).multiplyScalar(B),P.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[_]=P,_++}}b>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;let R=i.hash;(R.sunLength!==d||R.directionalLength!==v||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==b||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==E||R.numSpotMaps!==y||R.numLightProbes!==T)&&(i.sun.length=d,i.directional.length=v,i.spot.length=x,i.rectArea.length=b,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=E,i.spotShadowMap.length=E,i.spotLightMatrix.length=E+y-M,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,R.sunLength=d,R.directionalLength=v,R.pointLength=g,R.spotLength=x,R.rectAreaLength=b,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=E,R.numSpotMaps=y,R.numLightProbes=T,i.version=ex++)}function l(c,f){let u=0,h=0,d=0,p=0,m=0,v=0,g=f.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let _=c[x];if(_.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),h++}else if(_.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let w=i.rectArea[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let w=i.hemi[v];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function yd(r){let t=new nx(r),e=[],i=[],n=[];function s(h){u.camera=h,e.length=0,i.length=0,n.length=0}function a(h){e.push(h)}function o(h){i.push(h)}function l(h){n.push(h)}function c(){t.setup(e)}function f(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function sx(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new yd(r),t.set(n,[o])):s>=a.length?(o=new yd(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ox=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],lx=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],bd=new Ee,Sa=new G,$h=new G;function cx(r,t,e){let i=new oa,n=new jt,s=new jt,a=new ne,o=new Lo,l=new Do,c={},f=e.maxTextureSize,u={[Cn]:bi,[bi]:Cn,[se]:se},h=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:rx,fragmentShader:ax}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new It(p,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pa;let g=this.type;this.render=function(S,E,y){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===yu&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pa);let M=r.getRenderTarget(),T=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),C=r.state;C.setBlending(Pn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let k=g!==this.type;k&&E.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=S.length;I<N;I++){let B=S[I],O=B.shadow;if(O===void 0){Qt("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let U=O.getFrameExtents();n.multiply(U),s.copy(O.mapSize),(n.x>f||n.y>f)&&(n.x>f&&(s.x=Math.floor(f/U.x),n.x=s.x*U.x,O.mapSize.x=s.x),n.y>f&&(s.y=Math.floor(f/U.y),n.y=s.y*U.y,O.mapSize.y=s.y));let P=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=P,O.map===null||k===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===wr){if(B.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ke(n.x,n.y,{format:bs,type:Mi,minFilter:Te,magFilter:Te,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new us(n.x,n.y,gi),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=Sn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Xe,O.map.depthTexture.magFilter=Xe}else B.isPointLight?(O.map=new Pr(n.x),O.map.depthTexture=new Po(n.x,pn)):(O.map=new Ke(n.x,n.y),O.map.depthTexture=new us(n.x,n.y,pn)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=Sn,this.type===pa?(O.map.depthTexture.compareFunction=P?Ll:Il,O.map.depthTexture.minFilter=Te,O.map.depthTexture.magFilter=Te):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Xe,O.map.depthTexture.magFilter=Xe);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let D=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,y);for(let F=0;F<D;F++){let H=O.getCamera(F);if(B.isPointLight){let Y=O.camera,nt=O.matrix,et=B.distance||Y.far;et!==Y.far&&(Y.far=et,Y.updateProjectionMatrix()),Sa.setFromMatrixPosition(B.matrixWorld),Y.position.copy(Sa),$h.copy(Y.position),$h.add(ox[F]),Y.up.copy(lx[F]),Y.lookAt($h),Y.updateMatrixWorld(),nt.makeTranslation(-Sa.x,-Sa.y,-Sa.z),bd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(bd,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,F),r.clear();else{F===0&&(r.setRenderTarget(O.map),r.clear());let Y=O.getViewport(F);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),C.viewport(a)}i=O.getFrustum(F),_(E,y,H,B,this.type)}O.isPointLightShadow!==!0&&this.type===wr&&x(O,y),O.needsUpdate=!1}g=this.type,v.needsUpdate=!1,r.setRenderTarget(M,T,R)};function x(S,E){let y=t.update(m);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ke(n.x,n.y,{format:bs,type:Mi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(E,null,y,h,m,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(E,null,y,d,m,null)}function b(S,E,y,M){let T=null,R=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)T=R;else if(T=y.isPointLight===!0?l:o,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let C=T.uuid,k=E.uuid,I=c[C];I===void 0&&(I={},c[C]=I);let N=I[k];N===void 0&&(N=T.clone(),I[k]=N,E.addEventListener("dispose",w)),T=N}if(T.visible=E.visible,T.wireframe=E.wireframe,M===wr?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:u[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=r.properties.get(T);C.light=y}return T}function _(S,E,y,M,T){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===wr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let k=t.update(S),I=S.material;if(Array.isArray(I)){let N=k.groups;for(let B=0,O=N.length;B<O;B++){let U=N[B],P=I[U.materialIndex];if(P&&P.visible){let D=b(S,P,M,T);S.onBeforeShadow(r,S,E,y,k,D,U),r.renderBufferDirect(y,null,k,D,S,U),S.onAfterShadow(r,S,E,y,k,D,U)}}}else if(I.visible){let N=b(S,I,M,T);S.onBeforeShadow(r,S,E,y,k,N,null),r.renderBufferDirect(y,null,k,N,S,null),S.onAfterShadow(r,S,E,y,k,N,null)}}let C=S.children;for(let k=0,I=C.length;k<I;k++)_(C[k],E,y,M,T)}function w(S){S.target.removeEventListener("dispose",w);for(let y in c){let M=c[y],T=S.target.uuid;T in M&&(M[T].dispose(),delete M[T])}}}function hx(r,t){function e(){let $=!1,_t=new ne,ht=null,Mt=new ne(0,0,0,0);return{setMask:function(Lt){ht!==Lt&&!$&&(r.colorMask(Lt,Lt,Lt,Lt),ht=Lt)},setLocked:function(Lt){$=Lt},setClear:function(Lt,dt,$t,Bt,He){He===!0&&(Lt*=Bt,dt*=Bt,$t*=Bt),_t.set(Lt,dt,$t,Bt),Mt.equals(_t)===!1&&(r.clearColor(Lt,dt,$t,Bt),Mt.copy(_t))},reset:function(){$=!1,ht=null,Mt.set(-1,0,0,0)}}}function i(){let $=!1,_t=!1,ht=null,Mt=null,Lt=null;return{setReversed:function(dt){if(_t!==dt){let $t=t.get("EXT_clip_control");dt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),_t=dt;let Bt=Lt;Lt=null,this.setClear(Bt)}},getReversed:function(){return _t},setTest:function(dt){dt?W(r.DEPTH_TEST):J(r.DEPTH_TEST)},setMask:function(dt){ht!==dt&&!$&&(r.depthMask(dt),ht=dt)},setFunc:function(dt){if(_t&&(dt=Ku[dt]),Mt!==dt){switch(dt){case mo:r.depthFunc(r.NEVER);break;case go:r.depthFunc(r.ALWAYS);break;case vo:r.depthFunc(r.LESS);break;case cs:r.depthFunc(r.LEQUAL);break;case xo:r.depthFunc(r.EQUAL);break;case yo:r.depthFunc(r.GEQUAL);break;case bo:r.depthFunc(r.GREATER);break;case _o:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Mt=dt}},setLocked:function(dt){$=dt},setClear:function(dt){Lt!==dt&&(Lt=dt,_t&&(dt=1-dt),r.clearDepth(dt))},reset:function(){$=!1,ht=null,Mt=null,Lt=null,_t=!1}}}function n(){let $=!1,_t=null,ht=null,Mt=null,Lt=null,dt=null,$t=null,Bt=null,He=null;return{setTest:function(Pe){$||(Pe?W(r.STENCIL_TEST):J(r.STENCIL_TEST))},setMask:function(Pe){_t!==Pe&&!$&&(r.stencilMask(Pe),_t=Pe)},setFunc:function(Pe,ln,bn){(ht!==Pe||Mt!==ln||Lt!==bn)&&(r.stencilFunc(Pe,ln,bn),ht=Pe,Mt=ln,Lt=bn)},setOp:function(Pe,ln,bn){(dt!==Pe||$t!==ln||Bt!==bn)&&(r.stencilOp(Pe,ln,bn),dt=Pe,$t=ln,Bt=bn)},setLocked:function(Pe){$=Pe},setClear:function(Pe){He!==Pe&&(r.clearStencil(Pe),He=Pe)},reset:function(){$=!1,_t=null,ht=null,Mt=null,Lt=null,dt=null,$t=null,Bt=null,He=null}}}let s=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap,f={},u={},h={},d=new WeakMap,p=[],m=null,v=!1,g=null,x=null,b=null,_=null,w=null,S=null,E=null,y=new ce(0,0,0),M=0,T=!1,R=null,C=null,k=null,I=null,N=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,U=0,P=r.getParameter(r.VERSION);P.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(P)[1]),O=U>=1):P.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),O=U>=2);let D=null,F={},H=r.getParameter(r.SCISSOR_BOX),Y=r.getParameter(r.VIEWPORT),nt=new ne().fromArray(H),et=new ne().fromArray(Y);function K($,_t,ht,Mt){let Lt=new Uint8Array(4),dt=r.createTexture();r.bindTexture($,dt),r.texParameteri($,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri($,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $t=0;$t<ht;$t++)$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?r.texImage3D(_t,0,r.RGBA,1,1,Mt,0,r.RGBA,r.UNSIGNED_BYTE,Lt):r.texImage2D(_t+$t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Lt);return dt}let V={};V[r.TEXTURE_2D]=K(r.TEXTURE_2D,r.TEXTURE_2D,1),V[r.TEXTURE_CUBE_MAP]=K(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[r.TEXTURE_2D_ARRAY]=K(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),V[r.TEXTURE_3D]=K(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),W(r.DEPTH_TEST),a.setFunc(cs),Wt(!1),Ot(vh),W(r.CULL_FACE),Rt(Pn);function W($){f[$]!==!0&&(r.enable($),f[$]=!0)}function J($){f[$]!==!1&&(r.disable($),f[$]=!1)}function ct($,_t){return h[$]!==_t?(r.bindFramebuffer($,_t),h[$]=_t,$===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=_t),$===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=_t),!0):!1}function at($,_t){let ht=p,Mt=!1;if($){ht=d.get(_t),ht===void 0&&(ht=[],d.set(_t,ht));let Lt=$.textures;if(ht.length!==Lt.length||ht[0]!==r.COLOR_ATTACHMENT0){for(let dt=0,$t=Lt.length;dt<$t;dt++)ht[dt]=r.COLOR_ATTACHMENT0+dt;ht.length=Lt.length,Mt=!0}}else ht[0]!==r.BACK&&(ht[0]=r.BACK,Mt=!0);Mt&&r.drawBuffers(ht)}function pt($){return m!==$?(r.useProgram($),m=$,!0):!1}let At={[Ws]:r.FUNC_ADD,[bu]:r.FUNC_SUBTRACT,[_u]:r.FUNC_REVERSE_SUBTRACT};At[Mu]=r.MIN,At[wu]=r.MAX;let wt={[Be]:r.ZERO,[re]:r.ONE,[qo]:r.SRC_COLOR,[Yn]:r.SRC_ALPHA,[Cu]:r.SRC_ALPHA_SATURATE,[Au]:r.DST_COLOR,[Eu]:r.DST_ALPHA,[Su]:r.ONE_MINUS_SRC_COLOR,[rn]:r.ONE_MINUS_SRC_ALPHA,[Ru]:r.ONE_MINUS_DST_COLOR,[Tu]:r.ONE_MINUS_DST_ALPHA,[Pu]:r.CONSTANT_COLOR,[Iu]:r.ONE_MINUS_CONSTANT_COLOR,[Lu]:r.CONSTANT_ALPHA,[Du]:r.ONE_MINUS_CONSTANT_ALPHA};function Rt($,_t,ht,Mt,Lt,dt,$t,Bt,He,Pe){if($===Pn){v===!0&&(J(r.BLEND),v=!1);return}if(v===!1&&(W(r.BLEND),v=!0),$!==Ge){if($!==g||Pe!==T){if((x!==Ws||w!==Ws)&&(r.blendEquation(r.FUNC_ADD),x=Ws,w=Ws),Pe)switch($){case vs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xh:r.blendFunc(r.ONE,r.ONE);break;case yh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ee("WebGLState: Invalid blending: ",$);break}else switch($){case vs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case yh:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",$);break}b=null,_=null,S=null,E=null,y.set(0,0,0),M=0,g=$,T=Pe}return}Lt=Lt||_t,dt=dt||ht,$t=$t||Mt,(_t!==x||Lt!==w)&&(r.blendEquationSeparate(At[_t],At[Lt]),x=_t,w=Lt),(ht!==b||Mt!==_||dt!==S||$t!==E)&&(r.blendFuncSeparate(wt[ht],wt[Mt],wt[dt],wt[$t]),b=ht,_=Mt,S=dt,E=$t),(Bt.equals(y)===!1||He!==M)&&(r.blendColor(Bt.r,Bt.g,Bt.b,He),y.copy(Bt),M=He),g=$,T=!1}function Ft($,_t){$.side===se?J(r.CULL_FACE):W(r.CULL_FACE);let ht=$.side===bi;_t&&(ht=!ht),Wt(ht),$.blending===vs&&$.transparent===!1?Rt(Pn):Rt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),s.setMask($.colorWrite);let Mt=$.stencilWrite;o.setTest(Mt),Mt&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Ce($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?W(r.SAMPLE_ALPHA_TO_COVERAGE):J(r.SAMPLE_ALPHA_TO_COVERAGE)}function Wt($){R!==$&&($?r.frontFace(r.CW):r.frontFace(r.CCW),R=$)}function Ot($){$!==vu?(W(r.CULL_FACE),$!==C&&($===vh?r.cullFace(r.BACK):$===xu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):J(r.CULL_FACE),C=$}function he($){$!==k&&(O&&r.lineWidth($),k=$)}function Ce($,_t,ht){$?(W(r.POLYGON_OFFSET_FILL),(I!==_t||N!==ht)&&(I=_t,N=ht,a.getReversed()&&(_t=-_t),r.polygonOffset(_t,ht))):J(r.POLYGON_OFFSET_FILL)}function Me($){$?W(r.SCISSOR_TEST):J(r.SCISSOR_TEST)}function Re($){$===void 0&&($=r.TEXTURE0+B-1),D!==$&&(r.activeTexture($),D=$)}function q($,_t,ht){ht===void 0&&(D===null?ht=r.TEXTURE0+B-1:ht=D);let Mt=F[ht];Mt===void 0&&(Mt={type:void 0,texture:void 0},F[ht]=Mt),(Mt.type!==$||Mt.texture!==_t)&&(D!==ht&&(r.activeTexture(ht),D=ht),r.bindTexture($,_t||V[$]),Mt.type=$,Mt.texture=_t)}function je(){let $=F[D];$!==void 0&&$.type!==void 0&&(r.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ye(){try{r.compressedTexImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function z(){try{r.compressedTexImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function A(){try{r.texSubImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function Z(){try{r.texSubImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function it(){try{r.compressedTexSubImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function ot(){try{r.compressedTexSubImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function gt(){try{r.texStorage2D(...arguments)}catch($){ee("WebGLState:",$)}}function xt(){try{r.texStorage3D(...arguments)}catch($){ee("WebGLState:",$)}}function lt(){try{r.texImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function ft(){try{r.texImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function yt($){return u[$]!==void 0?u[$]:r.getParameter($)}function Xt($,_t){u[$]!==_t&&(r.pixelStorei($,_t),u[$]=_t)}function St($){nt.equals($)===!1&&(r.scissor($.x,$.y,$.z,$.w),nt.copy($))}function bt($){et.equals($)===!1&&(r.viewport($.x,$.y,$.z,$.w),et.copy($))}function Yt($,_t){let ht=c.get(_t);ht===void 0&&(ht=new WeakMap,c.set(_t,ht));let Mt=ht.get($);Mt===void 0&&(Mt=r.getUniformBlockIndex(_t,$.name),ht.set($,Mt))}function Jt($,_t){let Mt=c.get(_t).get($);l.get(_t)!==Mt&&(r.uniformBlockBinding(_t,Mt,$.__bindingPointIndex),l.set(_t,Mt))}function le(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),f={},u={},D=null,F={},h={},d=new WeakMap,p=[],m=null,v=!1,g=null,x=null,b=null,_=null,w=null,S=null,E=null,y=new ce(0,0,0),M=0,T=!1,R=null,C=null,k=null,I=null,N=null,nt.set(0,0,r.canvas.width,r.canvas.height),et.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:W,disable:J,bindFramebuffer:ct,drawBuffers:at,useProgram:pt,setBlending:Rt,setMaterial:Ft,setFlipSided:Wt,setCullFace:Ot,setLineWidth:he,setPolygonOffset:Ce,setScissorTest:Me,activeTexture:Re,bindTexture:q,unbindTexture:je,compressedTexImage2D:ye,compressedTexImage3D:z,texImage2D:lt,texImage3D:ft,pixelStorei:Xt,getParameter:yt,updateUBOMapping:Yt,uniformBlockBinding:Jt,texStorage2D:gt,texStorage3D:xt,texSubImage2D:A,texSubImage3D:Z,compressedTexSubImage2D:it,compressedTexSubImage3D:ot,scissor:St,viewport:bt,reset:le}}function fx(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,f=new WeakMap,u=new Set,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,A){return p?new OffscreenCanvas(z,A):ta("canvas")}function v(z,A,Z){let it=1,ot=ye(z);if((ot.width>Z||ot.height>Z)&&(it=Z/Math.max(ot.width,ot.height)),it<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let gt=Math.floor(it*ot.width),xt=Math.floor(it*ot.height);h===void 0&&(h=m(gt,xt));let lt=A?m(gt,xt):h;return lt.width=gt,lt.height=xt,lt.getContext("2d").drawImage(z,0,0,gt,xt),Qt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+gt+"x"+xt+")."),lt}else return"data"in z&&Qt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),z;return z}function g(z){return z.generateMipmaps}function x(z){r.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?r.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(z,A,Z,it,ot,gt=!1){if(z!==null){if(r[z]!==void 0)return r[z];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let xt;it&&(xt=t.get("EXT_texture_norm16"),xt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=A;if(A===r.RED&&(Z===r.FLOAT&&(lt=r.R32F),Z===r.HALF_FLOAT&&(lt=r.R16F),Z===r.UNSIGNED_BYTE&&(lt=r.R8),Z===r.UNSIGNED_SHORT&&xt&&(lt=xt.R16_EXT),Z===r.SHORT&&xt&&(lt=xt.R16_SNORM_EXT)),A===r.RED_INTEGER&&(Z===r.UNSIGNED_BYTE&&(lt=r.R8UI),Z===r.UNSIGNED_SHORT&&(lt=r.R16UI),Z===r.UNSIGNED_INT&&(lt=r.R32UI),Z===r.BYTE&&(lt=r.R8I),Z===r.SHORT&&(lt=r.R16I),Z===r.INT&&(lt=r.R32I)),A===r.RG&&(Z===r.FLOAT&&(lt=r.RG32F),Z===r.HALF_FLOAT&&(lt=r.RG16F),Z===r.UNSIGNED_BYTE&&(lt=r.RG8),Z===r.UNSIGNED_SHORT&&xt&&(lt=xt.RG16_EXT),Z===r.SHORT&&xt&&(lt=xt.RG16_SNORM_EXT)),A===r.RG_INTEGER&&(Z===r.UNSIGNED_BYTE&&(lt=r.RG8UI),Z===r.UNSIGNED_SHORT&&(lt=r.RG16UI),Z===r.UNSIGNED_INT&&(lt=r.RG32UI),Z===r.BYTE&&(lt=r.RG8I),Z===r.SHORT&&(lt=r.RG16I),Z===r.INT&&(lt=r.RG32I)),A===r.RGB_INTEGER&&(Z===r.UNSIGNED_BYTE&&(lt=r.RGB8UI),Z===r.UNSIGNED_SHORT&&(lt=r.RGB16UI),Z===r.UNSIGNED_INT&&(lt=r.RGB32UI),Z===r.BYTE&&(lt=r.RGB8I),Z===r.SHORT&&(lt=r.RGB16I),Z===r.INT&&(lt=r.RGB32I)),A===r.RGBA_INTEGER&&(Z===r.UNSIGNED_BYTE&&(lt=r.RGBA8UI),Z===r.UNSIGNED_SHORT&&(lt=r.RGBA16UI),Z===r.UNSIGNED_INT&&(lt=r.RGBA32UI),Z===r.BYTE&&(lt=r.RGBA8I),Z===r.SHORT&&(lt=r.RGBA16I),Z===r.INT&&(lt=r.RGBA32I)),A===r.RGB&&(Z===r.UNSIGNED_SHORT&&xt&&(lt=xt.RGB16_EXT),Z===r.SHORT&&xt&&(lt=xt.RGB16_SNORM_EXT),Z===r.UNSIGNED_INT_5_9_9_9_REV&&(lt=r.RGB9_E5),Z===r.UNSIGNED_INT_10F_11F_11F_REV&&(lt=r.R11F_G11F_B10F)),A===r.RGBA){let ft=gt?jr:be.getTransfer(ot);Z===r.FLOAT&&(lt=r.RGBA32F),Z===r.HALF_FLOAT&&(lt=r.RGBA16F),Z===r.UNSIGNED_BYTE&&(lt=ft===Le?r.SRGB8_ALPHA8:r.RGBA8),Z===r.UNSIGNED_SHORT&&xt&&(lt=xt.RGBA16_EXT),Z===r.SHORT&&xt&&(lt=xt.RGBA16_SNORM_EXT),Z===r.UNSIGNED_SHORT_4_4_4_4&&(lt=r.RGBA4),Z===r.UNSIGNED_SHORT_5_5_5_1&&(lt=r.RGB5_A1)}return(lt===r.R16F||lt===r.R32F||lt===r.RG16F||lt===r.RG32F||lt===r.RGBA16F||lt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function w(z,A){let Z;return z?A===null||A===pn||A===Er?Z=r.DEPTH24_STENCIL8:A===gi?Z=r.DEPTH32F_STENCIL8:A===Sr&&(Z=r.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===pn||A===Er?Z=r.DEPTH_COMPONENT24:A===gi?Z=r.DEPTH_COMPONENT32F:A===Sr&&(Z=r.DEPTH_COMPONENT16),Z}function S(z,A){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==Xe&&z.minFilter!==Te?Math.log2(Math.max(A.width,A.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?A.mipmaps.length:1}function E(z){let A=z.target;A.removeEventListener("dispose",E),M(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&u.delete(A)}function y(z){let A=z.target;A.removeEventListener("dispose",y),R(A)}function M(z){let A=i.get(z);if(A.__webglInit===void 0)return;let Z=z.source,it=d.get(Z);if(it){let ot=it[A.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&T(z),Object.keys(it).length===0&&d.delete(Z)}i.remove(z)}function T(z){let A=i.get(z);r.deleteTexture(A.__webglTexture);let Z=z.source,it=d.get(Z);delete it[A.__cacheKey],a.memory.textures--}function R(z){let A=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(A.__webglFramebuffer[it]))for(let ot=0;ot<A.__webglFramebuffer[it].length;ot++)r.deleteFramebuffer(A.__webglFramebuffer[it][ot]);else r.deleteFramebuffer(A.__webglFramebuffer[it]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[it])}else{if(Array.isArray(A.__webglFramebuffer))for(let it=0;it<A.__webglFramebuffer.length;it++)r.deleteFramebuffer(A.__webglFramebuffer[it]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let it=0;it<A.__webglColorRenderbuffer.length;it++)A.__webglColorRenderbuffer[it]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[it]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Z=z.textures;for(let it=0,ot=Z.length;it<ot;it++){let gt=i.get(Z[it]);gt.__webglTexture&&(r.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(Z[it])}i.remove(z)}let C=0;function k(){C=0}function I(){return C}function N(z){C=z}function B(){let z=C;return z>=n.maxTextures&&Qt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+n.maxTextures),C+=1,z}function O(z){let A=[];return A.push(z.wrapS),A.push(z.wrapT),A.push(z.wrapR||0),A.push(z.magFilter),A.push(z.minFilter),A.push(z.anisotropy),A.push(z.internalFormat),A.push(z.format),A.push(z.type),A.push(z.generateMipmaps),A.push(z.premultiplyAlpha),A.push(z.flipY),A.push(z.unpackAlignment),A.push(z.colorSpace),A.join()}function U(z,A){let Z=i.get(z);if(z.isVideoTexture&&q(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&Z.__version!==z.version){let it=z.image;if(it===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{J(Z,z,A);return}}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,Z.__webglTexture,r.TEXTURE0+A)}function P(z,A){let Z=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){J(Z,z,A);return}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,Z.__webglTexture,r.TEXTURE0+A)}function D(z,A){let Z=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){J(Z,z,A);return}e.bindTexture(r.TEXTURE_3D,Z.__webglTexture,r.TEXTURE0+A)}function F(z,A){let Z=i.get(z);if(z.isCubeDepthTexture!==!0&&z.version>0&&Z.__version!==z.version){ct(Z,z,A);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Z.__webglTexture,r.TEXTURE0+A)}let H={[Vi]:r.REPEAT,[Ii]:r.CLAMP_TO_EDGE,[Mo]:r.MIRRORED_REPEAT},Y={[Xe]:r.NEAREST,[Fu]:r.NEAREST_MIPMAP_NEAREST,[ga]:r.NEAREST_MIPMAP_LINEAR,[Te]:r.LINEAR,[$o]:r.LINEAR_MIPMAP_NEAREST,[ei]:r.LINEAR_MIPMAP_LINEAR},nt={[Bu]:r.NEVER,[qu]:r.ALWAYS,[Hu]:r.LESS,[Il]:r.LEQUAL,[Vu]:r.EQUAL,[Ll]:r.GEQUAL,[Gu]:r.GREATER,[Wu]:r.NOTEQUAL};function et(z,A){if(A.type===gi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Te||A.magFilter===$o||A.magFilter===ga||A.magFilter===ei||A.minFilter===Te||A.minFilter===$o||A.minFilter===ga||A.minFilter===ei)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(z,r.TEXTURE_WRAP_S,H[A.wrapS]),r.texParameteri(z,r.TEXTURE_WRAP_T,H[A.wrapT]),(z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY)&&r.texParameteri(z,r.TEXTURE_WRAP_R,H[A.wrapR]),r.texParameteri(z,r.TEXTURE_MAG_FILTER,Y[A.magFilter]),r.texParameteri(z,r.TEXTURE_MIN_FILTER,Y[A.minFilter]),A.compareFunction&&(r.texParameteri(z,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(z,r.TEXTURE_COMPARE_FUNC,nt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Xe||A.minFilter!==ga&&A.minFilter!==ei||A.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");r.texParameterf(z,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function K(z,A){let Z=!1;z.__webglInit===void 0&&(z.__webglInit=!0,A.addEventListener("dispose",E));let it=A.source,ot=d.get(it);ot===void 0&&(ot={},d.set(it,ot));let gt=O(A);if(gt!==z.__cacheKey){ot[gt]===void 0&&(ot[gt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ot[gt].usedTimes++;let xt=ot[z.__cacheKey];xt!==void 0&&(ot[z.__cacheKey].usedTimes--,xt.usedTimes===0&&T(A)),z.__cacheKey=gt,z.__webglTexture=ot[gt].texture}return Z}function V(z,A,Z){return Math.floor(Math.floor(z/Z)/A)}function W(z,A,Z,it){let gt=z.updateRanges;if(gt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,Z,it,A.data);else{gt.sort((Xt,St)=>Xt.start-St.start);let xt=0;for(let Xt=1;Xt<gt.length;Xt++){let St=gt[xt],bt=gt[Xt],Yt=St.start+St.count,Jt=V(bt.start,A.width,4),le=V(St.start,A.width,4);bt.start<=Yt+1&&Jt===le&&V(bt.start+bt.count-1,A.width,4)===Jt?St.count=Math.max(St.count,bt.start+bt.count-St.start):(++xt,gt[xt]=bt)}gt.length=xt+1;let lt=e.getParameter(r.UNPACK_ROW_LENGTH),ft=e.getParameter(r.UNPACK_SKIP_PIXELS),yt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let Xt=0,St=gt.length;Xt<St;Xt++){let bt=gt[Xt],Yt=Math.floor(bt.start/4),Jt=Math.ceil(bt.count/4),le=Yt%A.width,$=Math.floor(Yt/A.width),_t=Jt,ht=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,le),e.pixelStorei(r.UNPACK_SKIP_ROWS,$),e.texSubImage2D(r.TEXTURE_2D,0,le,$,_t,ht,Z,it,A.data)}z.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,lt),e.pixelStorei(r.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(r.UNPACK_SKIP_ROWS,yt)}}function J(z,A,Z){let it=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(it=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(it=r.TEXTURE_3D);let ot=K(z,A),gt=A.source;e.bindTexture(it,z.__webglTexture,r.TEXTURE0+Z);let xt=i.get(gt);if(gt.version!==xt.__version||ot===!0){if(e.activeTexture(r.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ht=be.getPrimaries(be.workingColorSpace),Mt=A.colorSpace===Gi?null:be.getPrimaries(A.colorSpace),Lt=A.colorSpace===Gi||ht===Mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment);let ft=v(A.image,!1,n.maxTextureSize);ft=je(A,ft);let yt=s.convert(A.format,A.colorSpace),Xt=s.convert(A.type),St=_(A.internalFormat,yt,Xt,A.normalized,A.colorSpace,A.isVideoTexture);et(it,A);let bt,Yt=A.mipmaps,Jt=A.isVideoTexture!==!0,le=xt.__version===void 0||ot===!0,$=gt.dataReady,_t=S(A,ft);if(A.isDepthTexture)St=w(A.format===ys,A.type),le&&(Jt?e.texStorage2D(r.TEXTURE_2D,1,St,ft.width,ft.height):e.texImage2D(r.TEXTURE_2D,0,St,ft.width,ft.height,0,yt,Xt,null));else if(A.isDataTexture)if(Yt.length>0){Jt&&le&&e.texStorage2D(r.TEXTURE_2D,_t,St,Yt[0].width,Yt[0].height);for(let ht=0,Mt=Yt.length;ht<Mt;ht++)bt=Yt[ht],Jt?$&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,bt.width,bt.height,yt,Xt,bt.data):e.texImage2D(r.TEXTURE_2D,ht,St,bt.width,bt.height,0,yt,Xt,bt.data);A.generateMipmaps=!1}else Jt?(le&&e.texStorage2D(r.TEXTURE_2D,_t,St,ft.width,ft.height),$&&W(A,ft,yt,Xt)):e.texImage2D(r.TEXTURE_2D,0,St,ft.width,ft.height,0,yt,Xt,ft.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Jt&&le&&e.texStorage3D(r.TEXTURE_2D_ARRAY,_t,St,Yt[0].width,Yt[0].height,ft.depth);for(let ht=0,Mt=Yt.length;ht<Mt;ht++)if(bt=Yt[ht],A.format!==ii)if(yt!==null)if(Jt){if($)if(A.layerUpdates.size>0){let Lt=Vh(bt.width,bt.height,A.format,A.type);for(let dt of A.layerUpdates){let $t=bt.data.subarray(dt*Lt/bt.data.BYTES_PER_ELEMENT,(dt+1)*Lt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,dt,bt.width,bt.height,1,yt,$t)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,0,bt.width,bt.height,ft.depth,yt,bt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ht,St,bt.width,bt.height,ft.depth,0,bt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?$&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ht,0,0,0,bt.width,bt.height,ft.depth,yt,Xt,bt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ht,St,bt.width,bt.height,ft.depth,0,yt,Xt,bt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Jt&&le&&e.texStorage2D(r.TEXTURE_2D,_t,St,Yt[0].width,Yt[0].height);for(let ht=0,Mt=Yt.length;ht<Mt;ht++)bt=Yt[ht],A.format!==ii?yt!==null?Jt?$&&e.compressedTexSubImage2D(r.TEXTURE_2D,ht,0,0,bt.width,bt.height,yt,bt.data):e.compressedTexImage2D(r.TEXTURE_2D,ht,St,bt.width,bt.height,0,bt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?$&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,bt.width,bt.height,yt,Xt,bt.data):e.texImage2D(r.TEXTURE_2D,ht,St,bt.width,bt.height,0,yt,Xt,bt.data)}else if(A.isDataArrayTexture)if(Jt){if(le&&e.texStorage3D(r.TEXTURE_2D_ARRAY,_t,St,ft.width,ft.height,ft.depth),$)if(A.layerUpdates.size>0){let ht=Vh(ft.width,ft.height,A.format,A.type);for(let Mt of A.layerUpdates){let Lt=ft.data.subarray(Mt*ht/ft.data.BYTES_PER_ELEMENT,(Mt+1)*ht/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Mt,ft.width,ft.height,1,yt,Xt,Lt)}A.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,yt,Xt,ft.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,St,ft.width,ft.height,ft.depth,0,yt,Xt,ft.data);else if(A.isData3DTexture)Jt?(le&&e.texStorage3D(r.TEXTURE_3D,_t,St,ft.width,ft.height,ft.depth),$&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,yt,Xt,ft.data)):e.texImage3D(r.TEXTURE_3D,0,St,ft.width,ft.height,ft.depth,0,yt,Xt,ft.data);else if(A.isFramebufferTexture){if(le)if(Jt)e.texStorage2D(r.TEXTURE_2D,_t,St,ft.width,ft.height);else{let ht=ft.width,Mt=ft.height;for(let Lt=0;Lt<_t;Lt++)e.texImage2D(r.TEXTURE_2D,Lt,St,ht,Mt,0,yt,Xt,null),ht>>=1,Mt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in r){let ht=r.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),ft.parentNode!==ht){ht.appendChild(ft),u.add(A),ht.onpaint=Mt=>{let Lt=Mt.changedElements;for(let dt of u)Lt.includes(dt.image)&&(dt.needsUpdate=!0)},ht.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ft);else{let Lt=r.RGBA,dt=r.RGBA,$t=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Lt,dt,$t,ft)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Yt.length>0){if(Jt&&le){let ht=ye(Yt[0]);e.texStorage2D(r.TEXTURE_2D,_t,St,ht.width,ht.height)}for(let ht=0,Mt=Yt.length;ht<Mt;ht++)bt=Yt[ht],Jt?$&&e.texSubImage2D(r.TEXTURE_2D,ht,0,0,yt,Xt,bt):e.texImage2D(r.TEXTURE_2D,ht,St,yt,Xt,bt);A.generateMipmaps=!1}else if(Jt){if(le){let ht=ye(ft);e.texStorage2D(r.TEXTURE_2D,_t,St,ht.width,ht.height)}$&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,Xt,ft)}else e.texImage2D(r.TEXTURE_2D,0,St,yt,Xt,ft);g(A)&&x(it),xt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function ct(z,A,Z){if(A.image.length!==6)return;let it=K(z,A),ot=A.source;e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+Z);let gt=i.get(ot);if(ot.version!==gt.__version||it===!0){e.activeTexture(r.TEXTURE0+Z);let xt=be.getPrimaries(be.workingColorSpace),lt=A.colorSpace===Gi?null:be.getPrimaries(A.colorSpace),ft=A.colorSpace===Gi||xt===lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let yt=A.isCompressedTexture||A.image[0].isCompressedTexture,Xt=A.image[0]&&A.image[0].isDataTexture,St=[];for(let dt=0;dt<6;dt++)!yt&&!Xt?St[dt]=v(A.image[dt],!0,n.maxCubemapSize):St[dt]=Xt?A.image[dt].image:A.image[dt],St[dt]=je(A,St[dt]);let bt=St[0],Yt=s.convert(A.format,A.colorSpace),Jt=s.convert(A.type),le=_(A.internalFormat,Yt,Jt,A.normalized,A.colorSpace),$=A.isVideoTexture!==!0,_t=gt.__version===void 0||it===!0,ht=ot.dataReady,Mt=S(A,bt);et(r.TEXTURE_CUBE_MAP,A);let Lt;if(yt){$&&_t&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Mt,le,bt.width,bt.height);for(let dt=0;dt<6;dt++){Lt=St[dt].mipmaps;for(let $t=0;$t<Lt.length;$t++){let Bt=Lt[$t];A.format!==ii?Yt!==null?$?ht&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t,0,0,Bt.width,Bt.height,Yt,Bt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t,le,Bt.width,Bt.height,0,Bt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t,0,0,Bt.width,Bt.height,Yt,Jt,Bt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t,le,Bt.width,Bt.height,0,Yt,Jt,Bt.data)}}}else{if(Lt=A.mipmaps,$&&_t){Lt.length>0&&Mt++;let dt=ye(St[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Mt,le,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(Xt){$?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,St[dt].width,St[dt].height,Yt,Jt,St[dt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,le,St[dt].width,St[dt].height,0,Yt,Jt,St[dt].data);for(let $t=0;$t<Lt.length;$t++){let He=Lt[$t].image[dt].image;$?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t+1,0,0,He.width,He.height,Yt,Jt,He.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t+1,le,He.width,He.height,0,Yt,Jt,He.data)}}else{$?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Yt,Jt,St[dt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,le,Yt,Jt,St[dt]);for(let $t=0;$t<Lt.length;$t++){let Bt=Lt[$t];$?ht&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t+1,0,0,Yt,Jt,Bt.image[dt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,$t+1,le,Yt,Jt,Bt.image[dt])}}}g(A)&&x(r.TEXTURE_CUBE_MAP),gt.__version=ot.version,A.onUpdate&&A.onUpdate(A)}z.__version=A.version}function at(z,A,Z,it,ot,gt){let xt=s.convert(Z.format,Z.colorSpace),lt=s.convert(Z.type),ft=_(Z.internalFormat,xt,lt,Z.normalized,Z.colorSpace),yt=i.get(A),Xt=i.get(Z);if(Xt.__renderTarget=A,!yt.__hasExternalTextures){let St=Math.max(1,A.width>>gt),bt=Math.max(1,A.height>>gt);ot===r.TEXTURE_3D||ot===r.TEXTURE_2D_ARRAY?e.texImage3D(ot,gt,ft,St,bt,A.depth,0,xt,lt,null):e.texImage2D(ot,gt,ft,St,bt,0,xt,lt,null)}e.bindFramebuffer(r.FRAMEBUFFER,z),Re(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,it,ot,Xt.__webglTexture,0,Me(A)):(ot===r.TEXTURE_2D||ot>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,it,ot,Xt.__webglTexture,gt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function pt(z,A,Z){if(r.bindRenderbuffer(r.RENDERBUFFER,z),A.depthBuffer){let it=A.depthTexture,ot=it&&it.isDepthTexture?it.type:null,gt=w(A.stencilBuffer,ot),xt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Re(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Me(A),gt,A.width,A.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Me(A),gt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,gt,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xt,r.RENDERBUFFER,z)}else{let it=A.textures;for(let ot=0;ot<it.length;ot++){let gt=it[ot],xt=s.convert(gt.format,gt.colorSpace),lt=s.convert(gt.type),ft=_(gt.internalFormat,xt,lt,gt.normalized,gt.colorSpace);Re(A)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Me(A),ft,A.width,A.height):Z?r.renderbufferStorageMultisample(r.RENDERBUFFER,Me(A),ft,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,ft,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function At(z,A,Z){let it=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,z),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=i.get(A.depthTexture);if(ot.__renderTarget=A,(!ot.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),it){if(ot.__webglInit===void 0&&(ot.__webglInit=!0,A.depthTexture.addEventListener("dispose",E)),ot.__webglTexture===void 0){ot.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,ot.__webglTexture),et(r.TEXTURE_CUBE_MAP,A.depthTexture);let yt=s.convert(A.depthTexture.format),Xt=s.convert(A.depthTexture.type),St;A.depthTexture.format===Sn?St=r.DEPTH_COMPONENT24:A.depthTexture.format===ys&&(St=r.DEPTH24_STENCIL8);for(let bt=0;bt<6;bt++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,St,A.width,A.height,0,yt,Xt,null)}}else U(A.depthTexture,0);let gt=ot.__webglTexture,xt=Me(A),lt=it?r.TEXTURE_CUBE_MAP_POSITIVE_X+Z:r.TEXTURE_2D,ft=A.depthTexture.format===ys?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(A.depthTexture.format===Sn)Re(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,lt,gt,0,xt):r.framebufferTexture2D(r.FRAMEBUFFER,ft,lt,gt,0);else if(A.depthTexture.format===ys)Re(A)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,lt,gt,0,xt):r.framebufferTexture2D(r.FRAMEBUFFER,ft,lt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(z){let A=i.get(z),Z=z.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==z.depthTexture){let it=z.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),it){let ot=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,it.removeEventListener("dispose",ot)};it.addEventListener("dispose",ot),A.__depthDisposeCallback=ot}A.__boundDepthTexture=it}if(z.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let it=0;it<6;it++)At(A.__webglFramebuffer[it],z,it);else{let it=z.texture.mipmaps;it&&it.length>0?At(A.__webglFramebuffer[0],z,0):At(A.__webglFramebuffer,z,0)}else if(Z){A.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[it]),A.__webglDepthbuffer[it]===void 0)A.__webglDepthbuffer[it]=r.createRenderbuffer(),pt(A.__webglDepthbuffer[it],z,!1);else{let ot=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[it];r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,gt)}}else{let it=z.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),pt(A.__webglDepthbuffer,z,!1);else{let ot=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,gt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ot,r.RENDERBUFFER,gt)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Rt(z,A,Z){let it=i.get(z);A!==void 0&&at(it.__webglFramebuffer,z,z.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Z!==void 0&&wt(z)}function Ft(z){let A=z.texture,Z=i.get(z),it=i.get(A);z.addEventListener("dispose",y);let ot=z.textures,gt=z.isWebGLCubeRenderTarget===!0,xt=ot.length>1;if(xt||(it.__webglTexture===void 0&&(it.__webglTexture=r.createTexture()),it.__version=A.version,a.memory.textures++),gt){Z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[lt]=[];for(let ft=0;ft<A.mipmaps.length;ft++)Z.__webglFramebuffer[lt][ft]=r.createFramebuffer()}else Z.__webglFramebuffer[lt]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let lt=0;lt<A.mipmaps.length;lt++)Z.__webglFramebuffer[lt]=r.createFramebuffer()}else Z.__webglFramebuffer=r.createFramebuffer();if(xt)for(let lt=0,ft=ot.length;lt<ft;lt++){let yt=i.get(ot[lt]);yt.__webglTexture===void 0&&(yt.__webglTexture=r.createTexture(),a.memory.textures++)}if(z.samples>0&&Re(z)===!1){Z.__webglMultisampledFramebuffer=r.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let lt=0;lt<ot.length;lt++){let ft=ot[lt];Z.__webglColorRenderbuffer[lt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Z.__webglColorRenderbuffer[lt]);let yt=s.convert(ft.format,ft.colorSpace),Xt=s.convert(ft.type),St=_(ft.internalFormat,yt,Xt,ft.normalized,ft.colorSpace,z.isXRRenderTarget===!0),bt=Me(z);r.renderbufferStorageMultisample(r.RENDERBUFFER,bt,St,z.width,z.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.RENDERBUFFER,Z.__webglColorRenderbuffer[lt])}r.bindRenderbuffer(r.RENDERBUFFER,null),z.depthBuffer&&(Z.__webglDepthRenderbuffer=r.createRenderbuffer(),pt(Z.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(gt){e.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture),et(r.TEXTURE_CUBE_MAP,A);for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0)for(let ft=0;ft<A.mipmaps.length;ft++)at(Z.__webglFramebuffer[lt][ft],z,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ft);else at(Z.__webglFramebuffer[lt],z,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(A)&&x(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let lt=0,ft=ot.length;lt<ft;lt++){let yt=ot[lt],Xt=i.get(yt),St=r.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(St=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(St,Xt.__webglTexture),et(St,yt),at(Z.__webglFramebuffer,z,yt,r.COLOR_ATTACHMENT0+lt,St,0),g(yt)&&x(St)}e.unbindTexture()}else{let lt=r.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(lt=z.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(lt,it.__webglTexture),et(lt,A),A.mipmaps&&A.mipmaps.length>0)for(let ft=0;ft<A.mipmaps.length;ft++)at(Z.__webglFramebuffer[ft],z,A,r.COLOR_ATTACHMENT0,lt,ft);else at(Z.__webglFramebuffer,z,A,r.COLOR_ATTACHMENT0,lt,0);g(A)&&x(lt),e.unbindTexture()}z.depthBuffer&&wt(z)}function Wt(z){let A=z.textures;for(let Z=0,it=A.length;Z<it;Z++){let ot=A[Z];if(g(ot)){let gt=b(z),xt=i.get(ot).__webglTexture;e.bindTexture(gt,xt),x(gt),e.unbindTexture()}}}let Ot=[],he=[];function Ce(z){if(z.samples>0){if(Re(z)===!1){let A=z.textures,Z=z.width,it=z.height,ot=r.COLOR_BUFFER_BIT,gt=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xt=i.get(z),lt=A.length>1;if(lt)for(let yt=0;yt<A.length;yt++)e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);let ft=z.texture.mipmaps;ft&&ft.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let yt=0;yt<A.length;yt++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ot|=r.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ot|=r.STENCIL_BUFFER_BIT)),lt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xt.__webglColorRenderbuffer[yt]);let Xt=i.get(A[yt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Xt,0)}r.blitFramebuffer(0,0,Z,it,0,0,Z,it,ot,r.NEAREST),l===!0&&(Ot.length=0,he.length=0,Ot.push(r.COLOR_ATTACHMENT0+yt),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&(Ot.push(gt),he.push(gt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,he)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),lt)for(let yt=0;yt<A.length;yt++){e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,xt.__webglColorRenderbuffer[yt]);let Xt=i.get(A[yt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,Xt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let A=z.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function Me(z){return Math.min(n.maxSamples,z.samples)}function Re(z){let A=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function q(z){let A=a.render.frame;f.get(z)!==A&&(f.set(z,A),z.update())}function je(z,A){let Z=z.colorSpace,it=z.format,ot=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Z!==Jr&&Z!==Gi&&(be.getTransfer(Z)===Le?(it!==ii||ot!==_i)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",Z)),A}function ye(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.getTextureUnits=I,this.setTextureUnits=N,this.setTexture2D=U,this.setTexture2DArray=P,this.setTexture3D=D,this.setTextureCube=F,this.rebindTextures=Rt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Re,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function ux(r,t){function e(i,n=Gi){let s,a=be.getTransfer(n);if(i===_i)return r.UNSIGNED_BYTE;if(i===Zo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Jo)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Lh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ph)return r.BYTE;if(i===Ih)return r.SHORT;if(i===Sr)return r.UNSIGNED_SHORT;if(i===Ko)return r.INT;if(i===pn)return r.UNSIGNED_INT;if(i===gi)return r.FLOAT;if(i===Mi)return r.HALF_FLOAT;if(i===Nh)return r.ALPHA;if(i===kh)return r.RGB;if(i===ii)return r.RGBA;if(i===Sn)return r.DEPTH_COMPONENT;if(i===ys)return r.DEPTH_STENCIL;if(i===Tr)return r.RED;if(i===jo)return r.RED_INTEGER;if(i===bs)return r.RG;if(i===Qo)return r.RG_INTEGER;if(i===tl)return r.RGBA_INTEGER;if(i===va||i===xa||i===ya||i===ba)if(a===Le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===il||i===nl||i===sl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===el)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===al||i===ol||i===ll||i===cl||i===_a||i===hl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===rl||i===al)return a===Le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ol)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ll)return s.COMPRESSED_R11_EAC;if(i===cl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===_a)return s.COMPRESSED_RG11_EAC;if(i===hl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fl||i===ul||i===dl||i===pl||i===ml||i===gl||i===vl||i===xl||i===yl||i===bl||i===_l||i===Ml||i===wl||i===Sl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fl)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dl)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pl)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ml)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gl)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xl)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_l)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wl)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===El||i===Tl||i===Al)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===El)return a===Le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rl||i===Cl||i===Ma||i===Pl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Cl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ma)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Er?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new kt({vertexShader:dx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new It(new Ye(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends En{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,p=null,m=typeof XRWebGLBinding<"u",v=new nf,g={},x=e.getContextAttributes(),b=null,_=null,w=[],S=[],E=new jt,y=null,M=null,T=new li;T.viewport=new ne;let R=new li;R.viewport=new ne;let C=[T,R],k=new Wo,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let W=w[V];return W===void 0&&(W=new _r,w[V]=W),W.getTargetRaySpace()},this.getControllerGrip=function(V){let W=w[V];return W===void 0&&(W=new _r,w[V]=W),W.getGripSpace()},this.getHand=function(V){let W=w[V];return W===void 0&&(W=new _r,w[V]=W),W.getHandSpace()};function B(V){let W=S.indexOf(V.inputSource);if(W===-1)return;let J=w[W];J!==void 0&&(J.update(V.inputSource,V.frame,c||a),J.dispatchEvent({type:V.type,data:V.inputSource}))}function O(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",U);for(let V=0;V<w.length;V++){let W=S[V];W!==null&&(S[V]=null,w[V].disconnect(W))}I=null,N=null,v.reset();for(let V in g)delete g[V];if(t.setRenderTarget(b),d=null,h=null,u=null,n=null,_=null,K.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(E.width,E.height,!1),M!==null){let V=M.camera;V.fov=M.fov,V.zoom=M.zoom,V.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",O),n.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(E),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ct=null,at=null;x.depth&&(at=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=x.stencil?ys:Sn,ct=x.stencil?Er:pn);let pt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(pt),n.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new Ke(h.textureWidth,h.textureHeight,{format:ii,type:_i,depthTexture:new us(h.textureWidth,h.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let J={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,J),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ke(d.framebufferWidth,d.framebufferHeight,{format:ii,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),K.setContext(n),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(V){for(let W=0;W<V.removed.length;W++){let J=V.removed[W],ct=S.indexOf(J);ct>=0&&(S[ct]=null,w[ct].disconnect(J))}for(let W=0;W<V.added.length;W++){let J=V.added[W],ct=S.indexOf(J);if(ct===-1){for(let pt=0;pt<w.length;pt++)if(pt>=S.length){S.push(J),ct=pt;break}else if(S[pt]===null){S[pt]=J,ct=pt;break}if(ct===-1)break}let at=w[ct];at&&at.connect(J)}}let P=new G,D=new G;function F(V,W,J){P.setFromMatrixPosition(W.matrixWorld),D.setFromMatrixPosition(J.matrixWorld);let ct=P.distanceTo(D),at=W.projectionMatrix.elements,pt=J.projectionMatrix.elements,At=at[14]/(at[10]-1),wt=at[14]/(at[10]+1),Rt=(at[9]+1)/at[5],Ft=(at[9]-1)/at[5],Wt=(at[8]-1)/at[0],Ot=(pt[8]+1)/pt[0],he=At*Wt,Ce=At*Ot,Me=ct/(-Wt+Ot),Re=Me*-Wt;if(W.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Re),V.translateZ(Me),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),at[10]===-1)V.projectionMatrix.copy(W.projectionMatrix),V.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let q=At+Me,je=wt+Me,ye=he-Re,z=Ce+(ct-Re),A=Rt*wt/je*q,Z=Ft*wt/je*q;V.projectionMatrix.makePerspective(ye,z,A,Z,q,je),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function H(V,W){W===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(W.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let W=V.near,J=V.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(J=v.depthFar)),k.near=R.near=T.near=W,k.far=R.far=T.far=J,(I!==k.near||N!==k.far)&&(n.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,N=k.far),k.layers.mask=V.layers.mask|6,T.layers.mask=k.layers.mask&-5,R.layers.mask=k.layers.mask&-3;let ct=V.parent,at=k.cameras;H(k,ct);for(let pt=0;pt<at.length;pt++)H(at[pt],ct);at.length===2?F(k,T,R):k.projectionMatrix.copy(T.projectionMatrix),M===null&&V.isPerspectiveCamera&&(M={camera:V,fov:V.fov,zoom:V.zoom}),Y(V,k,ct)};function Y(V,W,J){J===null?V.matrix.copy(W.matrixWorld):(V.matrix.copy(J.matrixWorld),V.matrix.invert(),V.matrix.multiply(W.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(W.projectionMatrix),V.projectionMatrixInverse.copy(W.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=So*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(k)},this.getCameraTexture=function(V){return g[V]};let nt=null;function et(V,W){if(f=W.getViewerPose(c||a),p=W,f!==null){let J=f.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let ct=!1;J.length!==k.cameras.length&&(k.cameras.length=0,ct=!0);for(let wt=0;wt<J.length;wt++){let Rt=J[wt],Ft=null;if(d!==null)Ft=d.getViewport(Rt);else{let Ot=u.getViewSubImage(h,Rt);Ft=Ot.viewport,wt===0&&(t.setRenderTargetTextures(_,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(_))}let Wt=C[wt];Wt===void 0&&(Wt=new li,Wt.layers.enable(wt),Wt.viewport=new ne,C[wt]=Wt),Wt.matrix.fromArray(Rt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Rt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),wt===0&&(k.matrix.copy(Wt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ct===!0&&k.cameras.push(Wt)}let at=n.enabledFeatures;if(at&&at.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let wt=u.getDepthInformation(J[0]);wt&&wt.isValid&&wt.texture&&v.init(wt,n.renderState)}if(at&&at.includes("camera-access")&&m){t.state.unbindTexture(),u=i.getBinding();for(let wt=0;wt<J.length;wt++){let Rt=J[wt].camera;if(Rt){let Ft=g[Rt];Ft||(Ft=new ca,g[Rt]=Ft);let Wt=u.getCameraImage(Rt);Ft.sourceTexture=Wt}}}}for(let J=0;J<w.length;J++){let ct=S[J],at=w[J];ct!==null&&at!==void 0&&at.update(ct,W,c||a)}nt&&nt(V,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),p=null}let K=new _d;K.setAnimationLoop(et),this.setAnimationLoop=function(V){nt=V},this.dispose=function(){}}},mx=new Ee,Ad=new ie;Ad.set(-1,0,0,0,1,0,0,0,1);function gx(r,t){function e(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function i(v,g){g.color.getRGB(v.fogColor.value,Oh(r)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function n(v,g,x,b,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(v,g):g.isMeshLambertMaterial?(s(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(v,g),u(v,g)):g.isMeshPhongMaterial?(s(v,g),f(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(v,g),h(v,g),g.isMeshPhysicalMaterial&&d(v,g,_)):g.isMeshMatcapMaterial?(s(v,g),p(v,g)):g.isMeshDepthMaterial?s(v,g):g.isMeshDistanceMaterial?(s(v,g),m(v,g)):g.isMeshNormalMaterial?s(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,x,b):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,e(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===bi&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,e(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===bi&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,e(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,e(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let x=t.get(g),b=x.envMap,_=x.envMapRotation;b&&(v.envMap.value=b,v.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Ad),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,x,b){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*x,v.scale.value=b*.5,g.map&&(v.map.value=g.map,e(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function f(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function u(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function h(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function d(v,g,x){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bi&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,g){g.matcap&&(v.matcap.value=g.matcap)}function m(v,g){let x=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function vx(r,t,e,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let S=w.program;i.uniformBlockBinding(_,S)}function c(_,w){let S=n[_.id];S===void 0&&(v(_),S=f(_),n[_.id]=S,_.addEventListener("dispose",x));let E=w.program;i.updateUBOMapping(_,E);let y=t.render.frame;s[_.id]!==y&&(h(_),s[_.id]=y)}function f(_){let w=u();_.__bindingPointIndex=w;let S=r.createBuffer(),E=_.__size,y=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,E,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,w,S),S}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return ee("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let w=n[_.id],S=_.uniforms,E=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let y=0,M=S.length;y<M;y++){let T=S[y];if(Array.isArray(T))for(let R=0,C=T.length;R<C;R++)d(T[R],y,R,E);else d(T,y,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,w,S,E){if(m(_,w,S,E)===!0){let y=_.__offset,M=_.value;if(Array.isArray(M)){let T=0;for(let R=0;R<M.length;R++){let C=M[R],k=g(C);p(C,_.__data,T),typeof C!="number"&&typeof C!="boolean"&&!C.isMatrix3&&!ArrayBuffer.isView(C)&&(T+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(M,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,y,_.__data)}}function p(_,w,S){typeof _=="number"||typeof _=="boolean"?w[0]=_:_.isMatrix3?(w[0]=_.elements[0],w[1]=_.elements[1],w[2]=_.elements[2],w[3]=0,w[4]=_.elements[3],w[5]=_.elements[4],w[6]=_.elements[5],w[7]=0,w[8]=_.elements[6],w[9]=_.elements[7],w[10]=_.elements[8],w[11]=0):ArrayBuffer.isView(_)?w.set(new _.constructor(_.buffer,_.byteOffset,w.length)):_.toArray(w,S)}function m(_,w,S,E){let y=_.value,M=w+"_"+S;if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let T=E[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function v(_){let w=_.uniforms,S=0,E=16;for(let M=0,T=w.length;M<T;M++){let R=Array.isArray(w[M])?w[M]:[w[M]];for(let C=0,k=R.length;C<k;C++){let I=R[C],N=Array.isArray(I.value)?I.value:[I.value];for(let B=0,O=N.length;B<O;B++){let U=N[B],P=g(U),D=S%E,F=D%P.boundary,H=D+F;S+=F,H!==0&&E-H<P.storage&&(S+=E-H),I.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=S,S+=P.storage}}}let y=S%E;return y>0&&(S+=E-y),_.__size=S,_.__cache={},this}function g(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",_),w}function x(_){let w=_.target;w.removeEventListener("dispose",x);let S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),r.deleteBuffer(n[w.id]),delete n[w.id],delete s[w.id]}function b(){for(let _ in n)r.deleteBuffer(n[_]);a=[],n={},s={}}return{bind:l,update:c,dispose:b}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),In=null;function yx(){return In===null&&(In=new Li(xx,16,16,bs,Mi),In.name="DFG_LUT",In.minFilter=Te,In.magFilter=Te,In.wrapS=Ii,In.wrapT=Ii,In.generateMipmaps=!1,In.needsUpdate=!0),In}var Fl=class{constructor(t={}){let{canvas:e=Xu(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=_i}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=d,v=new Set([tl,Qo,jo]),g=new Set([_i,pn,Sr,Er,Zo,Jo]),x=new Uint32Array(4),b=new Int32Array(4),_=new G,w=null,S=null,E=[],y=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,C=null,k=null,I=null,N=null;this._outputColorSpace=Qe;let B=0,O=0,U=null,P=-1,D=null,F=new ne,H=new ne,Y=null,nt=new ce(0),et=0,K=e.width,V=e.height,W=1,J=null,ct=null,at=new ne(0,0,K,V),pt=new ne(0,0,K,V),At=!1,wt=new oa,Rt=!1,Ft=!1,Wt=new Ee,Ot=new G,he=new ne,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Re(){return U===null?W:1}let q=i;function je(L,X){return e.getContext(L,X)}let ye,z,A,Z,it,ot,gt,xt,lt,ft,yt,Xt,St,bt,Yt,Jt,le,$,_t,ht,Mt,Lt,dt;try{let L={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",He,!1),e.addEventListener("webglcontextrestored",Pe,!1),e.addEventListener("webglcontextcreationerror",ln,!1),q===null){let X="webgl2";if(q=je(X,L),q===null)throw je(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(L){throw e.removeEventListener("webglcontextlost",He,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",ln,!1),ee("WebGLRenderer: "+L.message),L}function $t(){ye=new T1(q),ye.init(),Mt=new ux(q,ye),z=new g1(q,ye,t,Mt),A=new hx(q,ye),z.reversedDepthBuffer&&h&&A.buffers.depth.setReversed(!0),k=q.createFramebuffer(),I=q.createFramebuffer(),N=q.createFramebuffer(),Z=new C1(q),it=new Zv,ot=new fx(q,ye,A,it,z,Mt,Z),gt=new E1(T),xt=new Im(q),Lt=new p1(q,xt),lt=new A1(q,xt,Z,Lt),ft=new I1(q,lt,xt,Lt,Z),$=new P1(q,z,ot),Yt=new v1(it),yt=new Kv(T,gt,ye,z,Lt,Yt),Xt=new gx(T,it),St=new jv,bt=new sx(ye),le=new d1(T,gt,A,ft,p,l),Jt=new cx(T,ft,z),dt=new vx(q,Z,z,A),_t=new m1(q,ye,Z),ht=new R1(q,ye,Z),Z.programs=yt.programs,T.capabilities=z,T.extensions=ye,T.properties=it,T.renderLists=St,T.shadowMap=Jt,T.state=A,T.info=Z}m!==_i&&(M=new D1(m,e.width,e.height,o,n,s));let Bt=new sf(T,q);this.xr=Bt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let L=ye.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ye.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(L){L!==void 0&&(W=L,this.setSize(K,V,!1))},this.getSize=function(L){return L.set(K,V)},this.setSize=function(L,X,st=!0){if(Bt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}K=L,V=X,e.width=Math.floor(L*W),e.height=Math.floor(X*W),st===!0&&(e.style.width=L+"px",e.style.height=X+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,L,X)},this.getDrawingBufferSize=function(L){return L.set(K*W,V*W).floor()},this.setDrawingBufferSize=function(L,X,st){K=L,V=X,W=st,e.width=Math.floor(L*st),e.height=Math.floor(X*st),this.setViewport(0,0,L,X)},this.setEffects=function(L){if(m===_i){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let X=0;X<L.length;X++)if(L[X].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(F)},this.getViewport=function(L){return L.copy(at)},this.setViewport=function(L,X,st,j){L.isVector4?at.set(L.x,L.y,L.z,L.w):at.set(L,X,st,j),A.viewport(F.copy(at).multiplyScalar(W).round())},this.getScissor=function(L){return L.copy(pt)},this.setScissor=function(L,X,st,j){L.isVector4?pt.set(L.x,L.y,L.z,L.w):pt.set(L,X,st,j),A.scissor(H.copy(pt).multiplyScalar(W).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(L){A.setScissorTest(At=L)},this.setOpaqueSort=function(L){J=L},this.setTransparentSort=function(L){ct=L},this.getClearColor=function(L){return L.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(L=!0,X=!0,st=!0){let j=0;if(L){let Q=!1;if(U!==null){let Pt=U.texture.format;Q=v.has(Pt)}if(Q){let Pt=U.texture.type,Nt=g.has(Pt),Ct=le.getClearColor(),Ut=le.getClearAlpha(),Ht=Ct.r,ue=Ct.g,ve=Ct.b;Nt?(x[0]=Ht,x[1]=ue,x[2]=ve,x[3]=Ut,q.clearBufferuiv(q.COLOR,0,x)):(b[0]=Ht,b[1]=ue,b[2]=ve,b[3]=Ut,q.clearBufferiv(q.COLOR,0,b))}else j|=q.COLOR_BUFFER_BIT}X&&(j|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(j|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),C=L},this.dispose=function(){e.removeEventListener("webglcontextlost",He,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",ln,!1),le.dispose(),St.dispose(),bt.dispose(),it.dispose(),gt.dispose(),ft.dispose(),Lt.dispose(),dt.dispose(),yt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",Hf),Bt.removeEventListener("sessionend",Vf),Fs.stop()};function He(L){L.preventDefault(),ea("WebGLRenderer: Context Lost."),R=!0}function Pe(){ea("WebGLRenderer: Context Restored."),R=!1;let L=Z.autoReset,X=Jt.enabled,st=Jt.autoUpdate,j=Jt.needsUpdate,Q=Jt.type;$t(),Z.autoReset=L,Jt.enabled=X,Jt.autoUpdate=st,Jt.needsUpdate=j,Jt.type=Q}function ln(L){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function bn(L){let X=L.target;X.removeEventListener("dispose",bn),zp(X)}function zp(L){Op(L),it.remove(L)}function Op(L){let X=it.get(L).programs;X!==void 0&&(X.forEach(function(st){yt.releaseProgram(st)}),L.isShaderMaterial&&yt.releaseShaderCache(L))}this.renderBufferDirect=function(L,X,st,j,Q,Pt){X===null&&(X=Ce);let Nt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ct=Vp(L,X,st,j,Q);A.setMaterial(j,Nt);let Ut=st.index,Ht=1;if(j.wireframe===!0){if(Ut=lt.getWireframeAttribute(st),Ut===void 0)return;Ht=2}let ue=st.drawRange,ve=st.attributes.position,zt=ue.start*Ht,Ie=(ue.start+ue.count)*Ht;Pt!==null&&(zt=Math.max(zt,Pt.start*Ht),Ie=Math.min(Ie,(Pt.start+Pt.count)*Ht)),Ut!==null?(zt=Math.max(zt,0),Ie=Math.min(Ie,Ut.count)):ve!=null&&(zt=Math.max(zt,0),Ie=Math.min(Ie,ve.count));let ai=Ie-zt;if(ai<0||ai===1/0)return;Lt.setup(Q,j,Ct,st,Ut);let We,Oe=_t;if(Ut!==null&&(We=xt.get(Ut),Oe=ht,Oe.setIndex(We)),Q.isMesh)j.wireframe===!0?(A.setLineWidth(j.wireframeLinewidth*Re()),Oe.setMode(q.LINES)):Oe.setMode(q.TRIANGLES);else if(Q.isLine){let Ri=j.linewidth;Ri===void 0&&(Ri=1),A.setLineWidth(Ri*Re()),Q.isLineSegments?Oe.setMode(q.LINES):Q.isLineLoop?Oe.setMode(q.LINE_LOOP):Oe.setMode(q.LINE_STRIP)}else Q.isPoints?Oe.setMode(q.POINTS):Q.isSprite&&Oe.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Oe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ri=Q._multiDrawStarts,Dt=Q._multiDrawCounts,Ui=Q._multiDrawCount,Ae=Ut?xt.get(Ut).bytesPerElement:1,tn=it.get(j).currentProgram.getUniforms();for(let _n=0;_n<Ui;_n++)tn.setValue(q,"_gl_DrawID",_n),Oe.render(Ri[_n]/Ae,Dt[_n])}else if(Q.isInstancedMesh)Oe.renderInstances(zt,ai,Q.count);else if(st.isInstancedBufferGeometry){let Ri=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Dt=Math.min(st.instanceCount,Ri);Oe.renderInstances(zt,ai,Dt)}else Oe.render(zt,ai)};function Bf(L,X,st,j){C!==null&&L.isNodeMaterial&&C.setObject(j,L),Rt===!0&&Yt.setState(L,st,!1),L.transparent===!0&&L.side===se&&L.forceSinglePass===!1?(L.side=bi,L.needsUpdate=!0,qa(L,X,j),L.side=Cn,L.needsUpdate=!0,qa(L,X,j),L.side=se):qa(L,X,j)}this.compile=function(L,X,st=null){st===null&&(st=L),C!==null&&C.renderStart(L,X,st),S=bt.get(st),S.init(X),y.push(S),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),L!==st&&L.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),Ft=this.localClippingEnabled,Rt=Yt.init(this.clippingPlanes,Ft),Rt===!0&&Yt.setGlobalState(this.clippingPlanes,X),C!==null&&Jt.render(S.state.shadowsArray,st,X);let j=new Set;return L.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Pt=Q.material;if(Pt)if(Array.isArray(Pt))for(let Nt=0;Nt<Pt.length;Nt++){let Ct=Pt[Nt];Bf(Ct,st,X,Q),j.add(Ct)}else Bf(Pt,st,X,Q),j.add(Pt)}),S=y.pop(),C!==null&&C.renderEnd(),j},this.compileAsync=function(L,X,st=null){let j=this.compile(L,X,st);return new Promise(Q=>{function Pt(){if(j.forEach(function(Nt){let Ut=it.get(Nt).currentProgram;(Ut===void 0||Ut.isReady())&&j.delete(Nt)}),j.size===0){Q(L);return}setTimeout(Pt,10)}ye.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Hc=null;function Bp(L){Hc&&Hc(L)}function Hf(){Fs.stop()}function Vf(){Fs.start()}let Fs=new _d;Fs.setAnimationLoop(Bp),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(L){Hc=L,Bt.setAnimationLoop(L),L===null?Fs.stop():Fs.start()},Bt.addEventListener("sessionstart",Hf),Bt.addEventListener("sessionend",Vf),this.render=function(L,X){if(X!==void 0&&X.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(L,X);let st=Bt.enabled===!0&&Bt.isPresenting===!0,j=M!==null&&(U===null||st)&&M.begin(T,U);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(X),X=Bt.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,X,U),S=bt.get(L,y.length),S.init(X),S.state.textureUnits=ot.getTextureUnits(),y.push(S),Wt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),wt.setFromProjectionMatrix(Wt,un,X.reversedDepth),Ft=this.localClippingEnabled,Rt=Yt.init(this.clippingPlanes,Ft),w=St.get(L,E.length),w.init(),E.push(w),Bt.enabled===!0&&Bt.isPresenting===!0){let Nt=T.xr.getDepthSensingMesh();Nt!==null&&Vc(Nt,X,-1/0,T.sortObjects)}Vc(L,X,0,T.sortObjects),w.finish(),C!==null&&C.updateLights(S.state.lightsArray),T.sortObjects===!0&&w.sort(J,ct),Me=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,Me&&le.addToRenderList(w,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Rt===!0&&Yt.beginShadows();let Q=S.state.shadowsArray;if(Jt.render(Q,L,X),Rt===!0&&Yt.endShadows(),(j&&M.hasRenderPass())===!1){let Nt=w.opaque,Ct=w.transmissive;if(S.setupLights(),X.isArrayCamera){let Ut=X.cameras;if(Ct.length>0)for(let Ht=0,ue=Ut.length;Ht<ue;Ht++){let ve=Ut[Ht];Wf(Nt,Ct,L,ve)}Me&&le.render(L);for(let Ht=0,ue=Ut.length;Ht<ue;Ht++){let ve=Ut[Ht];Gf(w,L,ve,ve.viewport)}}else Ct.length>0&&Wf(Nt,Ct,L,X),Me&&le.render(L),Gf(w,L,X)}U!==null&&O===0&&(ot.updateMultisampleRenderTarget(U),ot.updateRenderTargetMipmap(U)),j&&M.end(T),L.isScene===!0&&L.onAfterRender(T,L,X),Lt.resetDefaultState(),P=-1,D=null,y.pop(),y.length>0?(S=y[y.length-1],ot.setTextureUnits(S.state.textureUnits),Rt===!0&&Yt.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?w=E[E.length-1]:w=null,C!==null&&C.renderEnd()};function Vc(L,X,st,j){if(L.visible===!1)return;if(L.layers.test(X.layers)){if(L.isGroup)st=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(X);else if(L.isLightProbeGrid)S.pushLightProbeGrid(L);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(wt)){j&&he.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Wt);let Nt=ft.update(L),Ct=L.material;Ct.visible&&w.push(L,Nt,Ct,st,he.z,null,X)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(wt))){let Nt=ft.update(L),Ct=L.material;if(j&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),he.copy(L.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),he.copy(Nt.boundingSphere.center)),he.applyMatrix4(L.matrixWorld).applyMatrix4(Wt)),Array.isArray(Ct)){let Ut=Nt.groups;for(let Ht=0,ue=Ut.length;Ht<ue;Ht++){let ve=Ut[Ht],zt=Ct[ve.materialIndex];zt&&zt.visible&&w.push(L,Nt,zt,st,he.z,ve,X)}}else Ct.visible&&w.push(L,Nt,Ct,st,he.z,null,X)}}let Pt=L.children;for(let Nt=0,Ct=Pt.length;Nt<Ct;Nt++)Vc(Pt[Nt],X,st,j)}function Gf(L,X,st,j){let{opaque:Q,transmissive:Pt,transparent:Nt}=L;S.setupLightsView(st),Rt===!0&&Yt.setGlobalState(T.clippingPlanes,st),j&&A.viewport(F.copy(j)),Q.length>0&&Wa(Q,X,st),Pt.length>0&&Wa(Pt,X,st),Nt.length>0&&Wa(Nt,X,st),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Wf(L,X,st,j){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let zt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new Ke(1,1,{generateMipmaps:!0,type:zt?Mi:_i,minFilter:ei,samples:Math.max(4,z.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Pt=S.state.transmissionRenderTarget[j.id],Nt=j.viewport||F;Pt.setSize(Nt.z*T.transmissionResolutionScale,Nt.w*T.transmissionResolutionScale);let Ct=T.getRenderTarget(),Ut=T.getActiveCubeFace(),Ht=T.getActiveMipmapLevel();T.setRenderTarget(Pt),T.getClearColor(nt),et=T.getClearAlpha(),et<1&&T.setClearColor(16777215,.5),T.clear(),Me&&le.render(st);let ue=T.toneMapping;T.toneMapping=dn;let ve=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),Rt===!0&&Yt.setGlobalState(T.clippingPlanes,j),Wa(L,st,j),ot.updateMultisampleRenderTarget(Pt),ot.updateRenderTargetMipmap(Pt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Ie=0,ai=X.length;Ie<ai;Ie++){let We=X[Ie],{object:Oe,geometry:Ri,material:Dt,group:Ui}=We;if(Dt.side===se&&Oe.layers.test(j.layers)){let Ae=Dt.side;Dt.side=bi,Dt.needsUpdate=!0,qf(Oe,st,j,Ri,Dt,Ui),Dt.side=Ae,Dt.needsUpdate=!0,zt=!0}}zt===!0&&(ot.updateMultisampleRenderTarget(Pt),ot.updateRenderTargetMipmap(Pt))}T.setRenderTarget(Ct,Ut,Ht),T.setClearColor(nt,et),ve!==void 0&&(j.viewport=ve),T.toneMapping=ue}function Wa(L,X,st){let j=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,Pt=L.length;Q<Pt;Q++){let Nt=L[Q],{object:Ct,geometry:Ut,group:Ht}=Nt,ue=Nt.material;ue.allowOverride===!0&&j!==null&&(ue=j),Ct.layers.test(st.layers)&&qf(Ct,X,st,Ut,ue,Ht)}}function qf(L,X,st,j,Q,Pt){C!==null&&Q.isNodeMaterial&&C.setObject(L,Q),L.onBeforeRender(T,X,st,j,Q,Pt),L.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Q.onBeforeRender(T,X,st,j,L,Pt),Q.transparent===!0&&Q.side===se&&Q.forceSinglePass===!1?(Q.side=bi,Q.needsUpdate=!0,T.renderBufferDirect(st,X,j,Q,L,Pt),Q.side=Cn,Q.needsUpdate=!0,T.renderBufferDirect(st,X,j,Q,L,Pt),Q.side=se):T.renderBufferDirect(st,X,j,Q,L,Pt),L.onAfterRender(T,X,st,j,Q,Pt)}function qa(L,X,st){X.isScene!==!0&&(X=Ce);let j=it.get(L),Q=S.state.lights,Pt=S.state.shadowsArray,Nt=Q.state.version,Ct=yt.getParameters(L,Q.state,Pt,X,st,S.state.lightProbeGridArray),Ut=yt.getProgramCacheKey(Ct),Ht=j.programs;j.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let ue=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;j.envMap=gt.get(L.envMap||j.environment,ue),j.envMapRotation=j.environment!==null&&L.envMap===null?X.environmentRotation:L.envMapRotation,Ht===void 0&&(L.addEventListener("dispose",bn),Ht=new Map,j.programs=Ht);let ve=Ht.get(Ut);if(ve!==void 0){if(j.currentProgram===ve&&j.lightsStateVersion===Nt)return Yf(L,Ct),ve}else Ct.uniforms=yt.getUniforms(L),C!==null&&L.isNodeMaterial&&C.build(L,st,Ct),L.onBeforeCompile(Ct,T),ve=yt.acquireProgram(Ct,Ut),Ht.set(Ut,ve),j.uniforms=Ct.uniforms;let zt=j.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(zt.clippingPlanes=Yt.uniform),Yf(L,Ct),j.needsLights=Wp(L),j.lightsStateVersion=Nt,j.needsLights&&(zt.ambientLightColor.value=Q.state.ambient,zt.lightProbe.value=Q.state.probe,zt.sunLights.value=Q.state.sun,zt.sunLightShadows.value=Q.state.sunShadow,zt.directionalLights.value=Q.state.directional,zt.directionalLightShadows.value=Q.state.directionalShadow,zt.spotLights.value=Q.state.spot,zt.spotLightShadows.value=Q.state.spotShadow,zt.rectAreaLights.value=Q.state.rectArea,zt.ltc_1.value=Q.state.rectAreaLTC1,zt.ltc_2.value=Q.state.rectAreaLTC2,zt.pointLights.value=Q.state.point,zt.pointLightShadows.value=Q.state.pointShadow,zt.hemisphereLights.value=Q.state.hemi,zt.sunShadowMatrix.value=Q.state.sunShadowMatrix,zt.sunShadowCascade.value=Q.state.sunShadowCascade,zt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,zt.spotLightMatrix.value=Q.state.spotLightMatrix,zt.spotLightMap.value=Q.state.spotLightMap,zt.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.lightProbeGrid=S.state.lightProbeGridArray.length>0,j.currentProgram=ve,j.uniformsList=null,ve}function Xf(L){if(L.uniformsList===null){let X=L.currentProgram.getUniforms();L.uniformsList=Cr.seqWithValue(X.seq,L.uniforms)}return L.uniformsList}function Yf(L,X){let st=it.get(L);st.outputColorSpace=X.outputColorSpace,st.batching=X.batching,st.batchingColor=X.batchingColor,st.instancing=X.instancing,st.instancingColor=X.instancingColor,st.instancingMorph=X.instancingMorph,st.skinning=X.skinning,st.morphTargets=X.morphTargets,st.morphNormals=X.morphNormals,st.morphColors=X.morphColors,st.morphTargetsCount=X.morphTargetsCount,st.numClippingPlanes=X.numClippingPlanes,st.numIntersection=X.numClipIntersection,st.vertexAlphas=X.vertexAlphas,st.vertexTangents=X.vertexTangents,st.toneMapping=X.toneMapping}function Hp(L,X){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;_.setFromMatrixPosition(X.matrixWorld);for(let st=0,j=L.length;st<j;st++){let Q=L[st];if(Q.texture!==null&&Q.boundingBox.containsPoint(_))return Q}return null}function Vp(L,X,st,j,Q){X.isScene!==!0&&(X=Ce),ot.resetTextureUnits();let Pt=X.fog,Nt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,Ct=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:be.workingColorSpace,Ut=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ht=gt.get(j.envMap||Nt,Ut),ue=j.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ve=!!st.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),zt=!!st.morphAttributes.position,Ie=!!st.morphAttributes.normal,ai=!!st.morphAttributes.color,We=dn;j.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(We=T.toneMapping);let Oe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Ri=Oe!==void 0?Oe.length:0,Dt=it.get(j),Ui=S.state.lights;if(Rt===!0&&(Ft===!0||L!==D)){let Ve=L===D&&j.id===P;Yt.setState(j,L,Ve)}let Ae=!1;j.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ui.state.version||Dt.outputColorSpace!==Ct||Q.isBatchedMesh&&Dt.batching===!1||!Q.isBatchedMesh&&Dt.batching===!0||Q.isBatchedMesh&&Dt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Dt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Dt.instancing===!1||!Q.isInstancedMesh&&Dt.instancing===!0||Q.isSkinnedMesh&&Dt.skinning===!1||!Q.isSkinnedMesh&&Dt.skinning===!0||Q.isInstancedMesh&&Dt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Dt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Dt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Dt.instancingMorph===!1&&Q.morphTexture!==null||Dt.envMap!==Ht||j.fog===!0&&Dt.fog!==Pt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Yt.numPlanes||Dt.numIntersection!==Yt.numIntersection)||Dt.vertexAlphas!==ue||Dt.vertexTangents!==ve||Dt.morphTargets!==zt||Dt.morphNormals!==Ie||Dt.morphColors!==ai||Dt.toneMapping!==We||Dt.morphTargetsCount!==Ri||!!Dt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Ae=!0):(Ae=!0,Dt.__version=j.version);let tn=Dt.currentProgram;Ae===!0&&(tn=qa(j,X,Q),C&&j.isNodeMaterial&&C.onUpdateProgram(j,tn,Dt));let _n=!1,Qn=!1,ir=!1,ke=tn.getUniforms(),ni=Dt.uniforms;if(A.useProgram(tn.program)&&(_n=!0,Qn=!0,ir=!0),j.id!==P&&(P=j.id,Qn=!0),Dt.needsLights){let Ve=Hp(S.state.lightProbeGridArray,Q);Dt.lightProbeGrid!==Ve&&(Dt.lightProbeGrid=Ve,Qn=!0)}if(_n||D!==L){A.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ke.setValue(q,"projectionMatrix",L.projectionMatrix),ke.setValue(q,"viewMatrix",L.matrixWorldInverse);let es=ke.map.cameraPosition;es!==void 0&&es.setValue(q,Ot.setFromMatrixPosition(L.matrixWorld)),z.logarithmicDepthBuffer&&ke.setValue(q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ke.setValue(q,"isOrthographic",L.isOrthographicCamera===!0),D!==L&&(D=L,Qn=!0,ir=!0)}if(Dt.needsLights&&(Ui.state.sunShadowMap.length>0&&ke.setValue(q,"sunShadowMap",Ui.state.sunShadowMap,ot),Ui.state.directionalShadowMap.length>0&&ke.setValue(q,"directionalShadowMap",Ui.state.directionalShadowMap,ot),Ui.state.spotShadowMap.length>0&&ke.setValue(q,"spotShadowMap",Ui.state.spotShadowMap,ot),Ui.state.pointShadowMap.length>0&&ke.setValue(q,"pointShadowMap",Ui.state.pointShadowMap,ot)),Q.isSkinnedMesh){ke.setOptional(q,Q,"bindMatrix"),ke.setOptional(q,Q,"bindMatrixInverse");let Ve=Q.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ke.setValue(q,"boneTexture",Ve.boneTexture,ot))}Q.isBatchedMesh&&(ke.setOptional(q,Q,"batchingTexture"),ke.setValue(q,"batchingTexture",Q._matricesTexture,ot),ke.setOptional(q,Q,"batchingIdTexture"),ke.setValue(q,"batchingIdTexture",Q._indirectTexture,ot),ke.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ke.setValue(q,"batchingColorTexture",Q._colorsTexture,ot));let ts=st.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&$.update(Q,st,tn),(Qn||Dt.receiveShadow!==Q.receiveShadow)&&(Dt.receiveShadow=Q.receiveShadow,ke.setValue(q,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(ni.envMapIntensity.value=X.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=yx()),Qn){if(ke.setValue(q,"toneMappingExposure",T.toneMappingExposure),Dt.needsLights&&Gp(ni,ir),Pt&&j.fog===!0&&Xt.refreshFogUniforms(ni,Pt),Xt.refreshMaterialUniforms(ni,j,W,V,S.state.transmissionRenderTarget[L.id]),Dt.needsLights&&Dt.lightProbeGrid){let Ve=Dt.lightProbeGrid;ni.probesSH.value=Ve.texture,ni.probesMin.value.copy(Ve.boundingBox.min),ni.probesMax.value.copy(Ve.boundingBox.max),ni.probesResolution.value.copy(Ve.resolution)}Cr.upload(q,Xf(Dt),ni,ot)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Cr.upload(q,Xf(Dt),ni,ot),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ke.setValue(q,"center",Q.center),ke.setValue(q,"modelViewMatrix",Q.modelViewMatrix),ke.setValue(q,"normalMatrix",Q.normalMatrix),ke.setValue(q,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let Ve=j.uniformsGroups;for(let es=0,nr=Ve.length;es<nr;es++){let Kf=Ve[es];dt.update(Kf,tn),dt.bind(Kf,tn)}}return tn}function Gp(L,X){L.ambientLightColor.needsUpdate=X,L.lightProbe.needsUpdate=X,L.sunLights.needsUpdate=X,L.sunLightShadows.needsUpdate=X,L.directionalLights.needsUpdate=X,L.directionalLightShadows.needsUpdate=X,L.pointLights.needsUpdate=X,L.pointLightShadows.needsUpdate=X,L.spotLights.needsUpdate=X,L.spotLightShadows.needsUpdate=X,L.rectAreaLights.needsUpdate=X,L.hemisphereLights.needsUpdate=X}function Wp(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(L,X,st){let j=it.get(L);j.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),it.get(L.texture).__webglTexture=X,it.get(L.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:st,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,X){let st=it.get(L);st.__webglFramebuffer=X,st.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(L,X=0,st=0){U=L,B=X,O=st;let j=null,Q=!1,Pt=!1;if(L){let Ct=it.get(L);if(Ct.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(q.FRAMEBUFFER,Ct.__webglFramebuffer),F.copy(L.viewport),H.copy(L.scissor),Y=L.scissorTest,A.viewport(F),A.scissor(H),A.setScissorTest(Y),P=-1;return}else if(Ct.__webglFramebuffer===void 0)ot.setupRenderTarget(L);else if(Ct.__hasExternalTextures)ot.rebindTextures(L,it.get(L.texture).__webglTexture,it.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ue=L.depthTexture;if(Ct.__boundDepthTexture!==ue){if(ue!==null&&it.has(ue)&&(L.width!==ue.image.width||L.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(L)}}let Ut=L.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Pt=!0);let Ht=it.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ht[X])?j=Ht[X][st]:j=Ht[X],Q=!0):L.samples>0&&ot.useMultisampledRTT(L)===!1?j=it.get(L).__webglMultisampledFramebuffer:Array.isArray(Ht)?j=Ht[st]:j=Ht,F.copy(L.viewport),H.copy(L.scissor),Y=L.scissorTest}else F.copy(at).multiplyScalar(W).floor(),H.copy(pt).multiplyScalar(W).floor(),Y=At;if(st!==0&&(j=k),A.bindFramebuffer(q.FRAMEBUFFER,j)&&A.drawBuffers(L,j),A.viewport(F),A.scissor(H),A.setScissorTest(Y),Q){let Ct=it.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ct.__webglTexture,st)}else if(Pt){let Ct=X;for(let Ut=0;Ut<L.textures.length;Ut++){let Ht=it.get(L.textures[Ut]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ut,Ht.__webglTexture,st,Ct)}}else if(L!==null&&st!==0){let Ct=it.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ct.__webglTexture,st)}P=-1};function $f(L){let X=it.get(L);return(X.__readFormat!==L.format||X.__readType!==L.type)&&(X.__readFormat=L.format,X.__readType=L.type,X.__formatReadable=z.textureFormatReadable(L.format),X.__typeReadable=z.textureTypeReadable(L.type)),X}this.readRenderTargetPixels=function(L,X,st,j,Q,Pt,Nt,Ct=0){if(!(L&&L.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=it.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){A.bindFramebuffer(q.FRAMEBUFFER,Ut);try{let Ht=L.textures[Ct],ue=Ht.format,ve=Ht.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ct);let zt=$f(Ht);if(zt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=L.width-j&&st>=0&&st<=L.height-Q&&q.readPixels(X,st,j,Q,Mt.convert(ue),Mt.convert(ve),Pt)}finally{let Ht=U!==null?it.get(U).__webglFramebuffer:null;A.bindFramebuffer(q.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(L,X,st,j,Q,Pt,Nt,Ct=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=it.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut)if(X>=0&&X<=L.width-j&&st>=0&&st<=L.height-Q){A.bindFramebuffer(q.FRAMEBUFFER,Ut);let Ht=L.textures[Ct],ue=Ht.format,ve=Ht.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ct);let zt=$f(Ht);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ie),q.bufferData(q.PIXEL_PACK_BUFFER,Pt.byteLength,q.STREAM_READ),q.readPixels(X,st,j,Q,Mt.convert(ue),Mt.convert(ve),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let ai=U!==null?it.get(U).__webglFramebuffer:null;A.bindFramebuffer(q.FRAMEBUFFER,ai);let We=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await $u(q,We,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ie),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Pt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ie),q.deleteSync(We),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,X=null,st=0){let j=Math.pow(2,-st),Q=Math.floor(L.image.width*j),Pt=Math.floor(L.image.height*j),Nt=X!==null?X.x:0,Ct=X!==null?X.y:0;ot.setTexture2D(L,0),q.copyTexSubImage2D(q.TEXTURE_2D,st,0,0,Nt,Ct,Q,Pt),A.unbindTexture()},this.copyTextureToTexture=function(L,X,st=null,j=null,Q=0,Pt=0){let Nt,Ct,Ut,Ht,ue,ve,zt,Ie,ai,We=L.isCompressedTexture?L.mipmaps[Pt]:L.image;if(st!==null)Nt=st.max.x-st.min.x,Ct=st.max.y-st.min.y,Ut=st.isBox3?st.max.z-st.min.z:1,Ht=st.min.x,ue=st.min.y,ve=st.isBox3?st.min.z:0;else{let ni=Math.pow(2,-Q);Nt=Math.floor(We.width*ni),Ct=Math.floor(We.height*ni),L.isDataArrayTexture?Ut=We.depth:L.isData3DTexture?Ut=Math.floor(We.depth*ni):Ut=1,Ht=0,ue=0,ve=0}j!==null?(zt=j.x,Ie=j.y,ai=j.z):(zt=0,Ie=0,ai=0);let Oe=Mt.convert(X.format),Ri=Mt.convert(X.type),Dt;X.isData3DTexture?(ot.setTexture3D(X,0),Dt=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ot.setTexture2DArray(X,0),Dt=q.TEXTURE_2D_ARRAY):(ot.setTexture2D(X,0),Dt=q.TEXTURE_2D),A.activeTexture(q.TEXTURE0),A.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),A.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),A.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);let Ui=A.getParameter(q.UNPACK_ROW_LENGTH),Ae=A.getParameter(q.UNPACK_IMAGE_HEIGHT),tn=A.getParameter(q.UNPACK_SKIP_PIXELS),_n=A.getParameter(q.UNPACK_SKIP_ROWS),Qn=A.getParameter(q.UNPACK_SKIP_IMAGES);A.pixelStorei(q.UNPACK_ROW_LENGTH,We.width),A.pixelStorei(q.UNPACK_IMAGE_HEIGHT,We.height),A.pixelStorei(q.UNPACK_SKIP_PIXELS,Ht),A.pixelStorei(q.UNPACK_SKIP_ROWS,ue),A.pixelStorei(q.UNPACK_SKIP_IMAGES,ve);let ir=L.isDataArrayTexture||L.isData3DTexture,ke=X.isDataArrayTexture||X.isData3DTexture;if(L.isDepthTexture){let ni=it.get(L),ts=it.get(X),Ve=it.get(ni.__renderTarget),es=it.get(ts.__renderTarget);A.bindFramebuffer(q.READ_FRAMEBUFFER,Ve.__webglFramebuffer),A.bindFramebuffer(q.DRAW_FRAMEBUFFER,es.__webglFramebuffer);for(let nr=0;nr<Ut;nr++)ir&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,it.get(L).__webglTexture,Q,ve+nr),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,it.get(X).__webglTexture,Pt,ai+nr)),q.blitFramebuffer(Ht,ue,Nt,Ct,zt,Ie,Nt,Ct,q.DEPTH_BUFFER_BIT,q.NEAREST);A.bindFramebuffer(q.READ_FRAMEBUFFER,null),A.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||L.isRenderTargetTexture||it.has(L)){let ni=it.get(L),ts=it.get(X);A.bindFramebuffer(q.READ_FRAMEBUFFER,I),A.bindFramebuffer(q.DRAW_FRAMEBUFFER,N);for(let Ve=0;Ve<Ut;Ve++)ir?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ni.__webglTexture,Q,ve+Ve):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ni.__webglTexture,Q),ke?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ts.__webglTexture,Pt,ai+Ve):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ts.__webglTexture,Pt),Q!==0?q.blitFramebuffer(Ht,ue,Nt,Ct,zt,Ie,Nt,Ct,q.COLOR_BUFFER_BIT,q.NEAREST):ke?q.copyTexSubImage3D(Dt,Pt,zt,Ie,ai+Ve,Ht,ue,Nt,Ct):q.copyTexSubImage2D(Dt,Pt,zt,Ie,Ht,ue,Nt,Ct);A.bindFramebuffer(q.READ_FRAMEBUFFER,null),A.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ke?L.isDataTexture||L.isData3DTexture?q.texSubImage3D(Dt,Pt,zt,Ie,ai,Nt,Ct,Ut,Oe,Ri,We.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(Dt,Pt,zt,Ie,ai,Nt,Ct,Ut,Oe,We.data):q.texSubImage3D(Dt,Pt,zt,Ie,ai,Nt,Ct,Ut,Oe,Ri,We):L.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Pt,zt,Ie,Nt,Ct,Oe,Ri,We.data):L.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Pt,zt,Ie,We.width,We.height,Oe,We.data):q.texSubImage2D(q.TEXTURE_2D,Pt,zt,Ie,Nt,Ct,Oe,Ri,We);A.pixelStorei(q.UNPACK_ROW_LENGTH,Ui),A.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ae),A.pixelStorei(q.UNPACK_SKIP_PIXELS,tn),A.pixelStorei(q.UNPACK_SKIP_ROWS,_n),A.pixelStorei(q.UNPACK_SKIP_IMAGES,Qn),Pt===0&&X.generateMipmaps&&q.generateMipmap(Dt),A.unbindTexture()},this.initRenderTarget=function(L){it.get(L).__webglFramebuffer===void 0&&ot.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ot.setTextureCube(L,0):L.isData3DTexture?ot.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ot.setTexture2DArray(L,0):ot.setTexture2D(L,0),A.unbindTexture()},this.resetState=function(){B=0,O=0,U=null,A.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var rt=(r,t=0,e=1)=>r<t?t:r>e?e:r,ae=(r,t,e)=>r+(t-r)*e,Ue=(r,t=0,e=1)=>{let i=rt((r-t)/(e-t));return i*i*(3-2*i)},xe=(r,t,e,i)=>ae(r,t,1-Math.exp(-e*i));function Ni(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Rd=[[280,0,0,0],[190,36,0,0],[140,0,0,0],[170,-52,0,0],[190,0,0,0],[170,42,0,0],[130,-26,0,0],[160,0,8,1],[160,30,6,1],[240,0,0,1],[270,-46,0,1],[200,20,0,1],[190,0,0,1],[190,0,-1.2,1],[270,55,0,1],[240,-30,0,1],[160,0,0,1],[180,-20,-9,1],[130,0,-11,2],[200,0,0,2],[270,52,0,2],[250,-62,0,2],[200,0,0,2],[230,36,0,2],[260,-31,0,2],[140,0,0,2],[160,0,7.2,3],[160,0,0,3],[160,46,0,3],[180,0,0,3],[170,-56,0,3],[150,0,0,4],[170,32,0,3],[210,0,0,3],[170,-20,0,3],[260,0,0,3],[220,0,0,3]],Ze=2,bx=[7.6,6.6,6.2,7.4,7],Ol=class{constructor(){let t=0;for(let h of Rd)t+=h[0];this.L=t;let e=this.N=Math.floor(t/Ze)+1,i=new Float32Array(e),n=new Float32Array(e);this.zone=new Uint8Array(e),this.hw=new Float32Array(e);let s=0;this.segs=[];for(let[h,d,p,m]of Rd){this.segs.push({s0:s,s1:s+h,z:m,t:d});for(let v=Math.ceil(s/Ze);v*Ze<s+h&&v<e;v++){let g=(v*Ze-s)/h,x=Math.min(1,Math.min(g,1-g)/.3);i[v]=d*Math.PI/180/h*x/.7,n[v]=p/h*x/.7,this.zone[v]=m,this.hw[v]=bx[m]}s+=h}for(let[h,d,p,m=1]of[[2,0,0],[4,17,0],[6,0,3.2],[9,-20,0],[11,0,5.2],[12,19,0],[15,0,4.6],[16,-15,0],[19,0,-3.4],[22,17,-2.4],[25,-9,0],[27,14,0],[29,0,0],[32,0,2.4],[34,0,2.2]]){let v=this.segs[h],g=v.s1-v.s0;for(let x=Math.ceil(v.s0/Ze);x*Ze<v.s1;x++){let b=(x*Ze-v.s0)/g;i[x]+=d*Math.PI/180*Math.PI/g*Math.sin(2*Math.PI*b),n[x]+=p*Math.PI/g*Math.sin(2*Math.PI*b)}}for(let[h,d,p,m]of[[70,980,.72,122],[1290,2520,.95,136],[2660,3480,.95,128],[5290,5960,.8,112],[6230,6690,.75,104]]){let v=g=>{let x=Math.min(1,(g-h)/70,(d-g)/70),b=x*x*(3-2*x);return g<=h||g>=d?0:b*(p*Math.sin(2*Math.PI*(g-h)/m)+p*.3*Math.sin(2*Math.PI*(g-h)/(m*.61)+1.1)+p*.1*Math.sin(2*Math.PI*(g-h)/(m*.37)+2.3))};for(let g=Math.ceil(h/Ze);g*Ze<d;g++)n[g]+=(v(g*Ze+Ze)-v(g*Ze))/Ze}this.zone[e-1]=3,this.hw[e-1]=7.4;for(let h=0;h*Ze<426;h++)this.hw[h]=4;for(let h=0;h<3;h++){let d=this.hw.slice();for(let p=4;p<e-4;p++){let m=0;for(let v=-4;v<=4;v++)m+=d[p+v];this.hw[p]=m/9}}this.k=i,this.g=n,this.x=new Float32Array(e),this.y=new Float32Array(e),this.z=new Float32Array(e),this.th=new Float32Array(e),this.bank=new Float32Array(e);let a=0,o=0,l=0,c=0;for(let h=0;h<e;h++)this.x[h]=a,this.y[h]=o,this.z[h]=l,this.th[h]=c,this.bank[h]=rt(i[h]*(this.zone[h]==0?4:9),-.11,.11),c+=i[h]*Ze,a+=Math.sin(c)*Ze,l-=Math.cos(c)*Ze,o+=n[h]*Ze;let f=(h,d=0)=>this.segs[h].s0+d;this.zoneAt=h=>this.zone[rt(Math.round(h/Ze),0,e-1)],this.ramp=[f(7),f(9)],this.gap=[f(13,96),f(13,122)],this.tunnel=[f(18,0),f(26,16)],this.inside=[f(31),f(32)],this.under=[998,1258],this.finish=f(36,40),this.start=36,this.cross=[f(0,62),f(2,40),f(4,150),f(6,60)],this.kick=[[this.gap[0]-20,this.gap[0],1.55],[f(29,70),f(29,86),1.5],[f(33,60),f(33,76),1.7]],this.pots=[];let u=Ni(8123);for(let h=0;h<Math.ceil(t/12);h++){let d=h*12+1.4+u()*9.2,p=u(),m=u(),v=u(),g=u(),x=d>60&&d<1240,b=d>1300&&d<3490,_=d>5290&&d<6980,w=x?.34:b?.15:_?.42:0,S=(M,T)=>d>M&&d<T,E=this.cross.some(M=>Math.abs(d-M)<6)||this.kick.some(M=>S(M[0]-14,M[1]+30))||S(this.inside[0]-8,this.inside[1]+8)||S(this.finish-12,this.finish+12)||b&&Math.abs(d%36-18)<2.2;if(p>=w||E){this.pots.push(null);continue}let y=d<424?2.6:x?5.6:5.2;this.pots.push({s:d,x:(m*2-1)*y,r:.24+v*v*.4,k:g*6.28})}this.sectors=[0,f(7),f(18),f(26),this.finish]}f(t){let e=rt(t/Ze,0,this.N-1.001),i=e|0,n=e-i,s=a=>a[i]+(a[i+1]-a[i])*n;return{x:s(this.x),y:s(this.y),z:s(this.z),th:s(this.th),k:s(this.k),g:s(this.g),bank:s(this.bank),hw:s(this.hw),zone:this.zone[i]}}off(t,e,i){for(let x=0;x<2;x++){let b=this.f(e);e+=(t.x-b.x)*Math.sin(b.th)-(t.z-b.z)*Math.cos(b.th)}let n=this.f(e),s=Math.sin(n.th),a=Math.cos(n.th),o=Math.sin(-n.bank),l=Math.cos(n.bank),c=(t.x-n.x)*a+(t.z-n.z)*s,f=t.y-n.y,u=c*l+f*o,h=-c*o+f*l,d=Math.abs(u),p=0,m=1;if(n.zone===2&&d>n.hw){let x=d-n.hw,b=4.4-h,_=Math.hypot(x,b)||1;i.d=4.4-_,p=-Math.sign(u)*x/_,m=b/_}else i.d=h;let v=p*l-m*o,g=1/Math.sqrt(1+n.g*n.g);return i.d*=g,i.x=a*v-0,i.y=p*o+m*l,i.z=s*v,i.s=e,i.lx=u,i}lift(t,e){for(let[i,n,s]of this.kick)if(t>=i&&t<n&&(n===this.gap[0]||Math.abs(e)<3.1))return s*((t-i)/(n-i))**1.6;return 0}liftG(t,e){return this.lift(t+.5,e)-this.lift(t-.5,e)}hasRoad(t){return t<this.gap[0]||t>this.gap[1]}sec(t,e,i){if(t!==2)return{lx:e,ly:0,a:0};let n=i-0,s=Math.abs(e)-n;if(s<=0)return{lx:e,ly:0,a:0};let a=4.4,o=Math.min(s/a,1.5),l=Math.sign(e);return{lx:l*(n+a*Math.sin(o)),ly:a*(1-Math.cos(o)),a:-l*o}}at(t,e=0,i=0,n={}){let s=this.f(t),a=this.sec(s.zone,e,s.hw),o=Math.sin(s.th),l=Math.cos(s.th),c=Math.sin(-s.bank),f=Math.cos(s.bank),u=Math.sin(a.a),h=Math.cos(a.a),d=a.lx+u*i,p=a.ly+h*i,m=d*f-p*c,v=d*c+p*f;return n.x=s.x+l*m,n.y=s.y+v,n.z=s.z+o*m,n.th=s.th,n.slope=Math.atan(s.g),n.roll=a.a+s.bank,n.zone=s.zone,n.hw=s.hw,n.k=s.k,n.sa=a.a,n}},Ta=async r=>new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),rf=["conc","concd","conb","shut","corr","cont","tild","tilw","subw","panl","pmet","gird","plas","pla2","brok","pave","tact","ceil","plnk","galv","rust","fabr","plst","asph","wood"],Lr=["aL0","aL1","aL2","aR0","aR1","aR2","n0","n1","n2","n3","u0","u1","ha","hb","hc","hg0","hg1","hg2","hg3","tw0","tw1","to0","to1","p0","p1","p2","p3","pg0","pg1","o0","o1"],Bl=class{constructor(t,e){this.b=t,this.onp=e,this.n=0,this.tot=0,this.T={}}tick(){this.onp&&this.onp(++this.n/Math.max(1,this.tot))}async get(t){for(let e=0;;e++)try{let i=await fetch(this.b+t);if(!i.ok)throw Error(t+" "+i.status);return i}catch(i){if(e>2)throw i;await new Promise(n=>setTimeout(n,400*(e+1)))}}async json(t){this.tot++;let e=await(await this.get(t)).json();return this.tick(),e}async bin(t){this.tot++;let e=await(await this.get(t)).arrayBuffer(),i=new DataView(e).getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,i)));return n.z=new Uint8Array(e,8+i),this.tick(),n}async pack(t){let e=await this.bin(t);return{man:e.man,b:await Ta(e.z)}}async img(t){this.tot++;let e=await(await this.get(t)).blob(),i=await createImageBitmap(e,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});return this.tick(),i}async tex(t,e={}){let i=await this.img((e.f||t)+".webp"),n=new hi(i);return n.flipY=!1,n.colorSpace=e.srgb?Qe:Gi,n.wrapS=n.wrapT=e.clamp?Ii:Vi,n.anisotropy=e.an??8,e.nomip&&(n.generateMipmaps=!1,n.minFilter=Te),n.needsUpdate=!0,this.T[t]=n}};function Aa(r,t,e,i,n,s=!0){let a=new hs(null,e,i,t.length);a.format=ii,a.type=_i,a.colorSpace=n?Qe:Gi,a.wrapS=a.wrapT=s?Vi:Ii,a.magFilter=Te,a.minFilter=s?ei:Te,a.generateMipmaps=s,a.anisotropy=s?8:1,a.needsUpdate=!0,a.source.dataReady=!1,r.initTexture(a);let o=r.getContext(),l=r.properties.get(a).__webglTexture;r.state.activeTexture(o.TEXTURE0),r.state.bindTexture(o.TEXTURE_2D_ARRAY,l),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.NONE),o.pixelStorei(o.UNPACK_ALIGNMENT,4);let c=t.some(u=>u.width!==e||u.height!==i)?Object.assign(document.createElement("canvas"),{width:e,height:i}):null,f=c&&c.getContext("2d",{willReadFrequently:!1});return t.forEach((u,h)=>{let d=u;(u.width!==e||u.height!==i)&&(f.drawImage(u,0,0,e,i),d=c),o.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,h,e,i,1,o.RGBA,o.UNSIGNED_BYTE,d),u.close&&u.close()}),s&&o.generateMipmap(o.TEXTURE_2D_ARRAY),r.state.unbindTexture(),a}var Nr=6,Ra=3,af=2,Dr=(r,t)=>Array.from({length:r},t),Hl=()=>new ne,wi={shT:{value:null},shM:{value:Dr(Nr,()=>new Ee)},shL:{value:Dr(Nr,Hl)},shF:{value:new Array(Nr).fill(1)},shO:{value:new Array(Nr).fill(0)},shC:{value:Dr(4,Hl)},shB:{value:0},aoS:{value:Dr(15,Hl)},aoA:{value:Dr(15,Hl)},aoN:{value:0}},Cd=`uniform highp sampler2D shT;uniform mat4 shM[6];uniform vec4 shL[6];uniform float shF[6];uniform float shO[6];uniform vec4 shC[4];uniform float shB;uniform vec4 aoS[15];uniform vec4 aoA[15];uniform int aoN;
float shd(int k,vec3 p,vec3 n){if(shO[k]<.5)return 1.;vec3 lv=normalize(shL[k].xyz-p);float gz=1.-abs(dot(lv,n));vec4 q=shM[k]*vec4(p+n*(.018+.030*gz)*sign(dot(lv,n)+.001)+lv*(.010+.045*gz*gz),1.);if(q.w<.2)return 1.;vec2 c=q.xy/q.w*.5+.5;if(min(c.x,c.y)<.004||max(c.x,c.y)>.996)return 1.;
 float z=q.w,zb=0.,s=0.,ru=shL[k].w*shF[k]*.5/z,ph=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;vec2 o=vec2(float(k-(k/3)*3),float(k/3)),S=vec2(1./3.,.5);
 for(int i=0;i<8;i++){float a=ph+float(i)*2.39996,r=sqrt((float(i)+.1)/8.)*max(ru*1.7,.002);float d=textureLod(shT,(clamp(c+vec2(cos(a),sin(a))*r,.003,.997)+o)*S,0.).r;if(d*(z-.035)>1.){s+=1.;zb+=1./d;}}
 if(s<.5)return 1.;zb/=s;float w=clamp(ru*(z-zb)/zb,.0011,.07),l=0.;
 for(int i=0;i<16;i++){float a=ph+float(i)*2.39996,r=sqrt((float(i)+.5)/16.)*w;l+=clamp((textureLod(shT,(clamp(c+vec2(cos(a),sin(a))*r,.003,.997)+o)*S,0.).r*(z-.035)-1.)*70.+.5,0.,1.);}
 return 1.-l/16.;}
// cosine law for a baked fixture, softened by the size of the fixture itself
float csn(vec3 n,vec3 l){return .22+1.03*max(dot(n,l),0.);}
// irradiance the moving occluders take out of the baked light
vec3 lampS(vec3 p,vec3 n){vec3 L=vec3(0.);for(int k=0;k<4;k++){if(shO[k]<.5)continue;float s=1.-shd(k,p,n);if(s<=0.)continue;vec3 d=shL[k].xyz-p;float d2=dot(d,d),q=d2/shC[k].w,w=1.-q/10.24;if(w<=0.)continue;L+=shC[k].rgb*s*w*w/(1.+q*2.2)*csn(n,d/sqrt(d2));}return L;}
// cosine-weighted sphere occlusion (closed form)
// the wedge between a tyre and the ground: nothing gets in there, lamp, sky or mirror image. x: tight core, y: soft skirt
float tyre(vec3 p,vec3 n){float o=1.;for(int i=0;i<5;i++){if(i==2||i>=aoN)continue;float R=aoS[i].w;vec3 d=p-aoS[i].xyz;if(dot(d,d)>R*R*9.)continue;vec3 A=aoA[i].xyz;float an=dot(A,n),ht=.5*R/(aoA[i].w+1.),k=smoothstep(.03,.22,abs(an));vec3 e=normalize(A-n*an),q=normalize(A*an-n)*R-A*sign(an)*ht*k;float w=ht*mix(1.,.5,k),x=abs(dot(d-q,e)),y=dot(d,cross(e,n)); float g=clamp(1.-abs(dot(d-q,n))/.30,0.,1.);g*=g;float sx=smoothstep(w+.32,w*.6,x),sy=exp(-y*y/(R*R*.95)),cx=smoothstep(w+.04,w*.8,x),cy=exp(-y*y/(R*R*.12));o*=(1.-.74*sx*sy*g)*(1.-.90*cx*cy*g);}return o;}
float occ(vec3 p,vec3 n){float o=1.;for(int i=0;i<15;i++){if(i>=aoN)break;vec3 d=aoS[i].xyz-p;d+=aoA[i].xyz*dot(d,aoA[i].xyz)*aoA[i].w;float l2=dot(d,d),r2=aoS[i].w*aoS[i].w;if(l2>r2*36.)continue;o*=1.-max(0.,dot(n,d)/sqrt(l2))*r2/max(l2,r2);}return o;}
`,Vl=class{constructor(t,e){this.R=t,this.scene=e,this.on=0,this.cams=Dr(Nr,()=>{let i=new li(60,1,.3,60);return i.layers.set(4),i}),this.mat=new kt({side:se,vertexShader:`varying float z;void main(){vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
vec4 v=modelViewMatrix*p;z=-v.z;gl_Position=projectionMatrix*v;}`,fragmentShader:"precision highp float;varying float z;void main(){gl_FragColor=vec4(1./max(z,.01),0.,0.,1.);}"}),this.bg=new ce(0)}quality(t){let e=[0,512,1024,1536,2048][t],i=[0,2,4,4,4][t];if(this.n=i,this.head=t>0,e===this.s||(this.s=e,this.rt?.dispose(),this.rt=null,wi.shT.value=null,wi.shO.value.fill(0),!e))return;let n=this.R.extensions.has("EXT_color_buffer_float");this.rt=new Ke(e*Ra,e*af,{format:n?Tr:ii,type:n?gi:Mi,minFilter:Xe,magFilter:Xe,generateMipmaps:!1,depthBuffer:!0}),wi.shT.value=this.rt.texture}cast(t){t.traverse(e=>{e.isMesh&&!e.material.transparent&&e.layers.enable(4)})}aim(t,e,i,n,s,a,o){let l=this.cams[t];l.fov=n,l.near=s,l.far=a,l.position.copy(e),l.up.set(0,1,0),Math.abs(i.x-e.x)+Math.abs(i.z-e.z)<.4*Math.abs(i.y-e.y)&&l.up.set(0,0,1),l.lookAt(i),l.updateProjectionMatrix(),l.updateMatrixWorld(!0),wi.shM.value[t].multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),wi.shL.value[t].set(e.x,e.y,e.z,o),wi.shF.value[t]=l.projectionMatrix.elements[0],wi.shO.value[t]=1}render(){if(!this.rt)return;let t=this.R,e=this.scene,i=this.s,n=this.rt,s=e.background,a=t.autoClear;t.setClearColor(0,1),e.background=null,n.viewport.set(0,0,i*Ra,i*af),n.scissorTest=!1,t.setRenderTarget(n),t.clear(),e.overrideMaterial=this.mat,t.autoClear=!1,e.updateMatrixWorld();let o=e.matrixWorldAutoUpdate;e.matrixWorldAutoUpdate=!1,n.scissorTest=!0;for(let l=0;l<Nr;l++){if(!wi.shO.value[l])continue;let c=l%Ra*i,f=(l/Ra|0)*i;n.viewport.set(c,f,i,i),n.scissor.set(c,f,i,i),t.setRenderTarget(n),t.render(e,this.cams[l])}e.matrixWorldAutoUpdate=o,e.overrideMaterial=null,n.scissorTest=!1,n.viewport.set(0,0,i*Ra,i*af),t.autoClear=a,e.background=s,t.setRenderTarget(null)}};var Gl=(r,t=()=>new G)=>Array.from({length:r},t),of=r=>Array.from({length:r},()=>new ne),mn=8,tt={...wi,rh:{value:0},time:{value:0},env:{value:null},envK:{value:1},cubeP:{value:0},rainT:{value:null},wet:{value:1},kL:{value:of(mn)},kC:{value:Gl(mn)},kD:{value:of(mn)},kN:{value:0},pr:{value:Gl(6,()=>new G(.02,.03,.04))},hp:{value:Gl(2)},hd:{value:Gl(2,()=>new G(0,0,-1))},hi:{value:[0,0]},hc:{value:new ce(.8,.91,1)},hs:{value:0},tl:{value:of(2)},blast:{value:new ne},blastC:{value:new ce(1,1,1)},fogC:{value:new ce(.0062,.009,.0112)},fogD:{value:.0032},flash:{value:0},power:{value:1}},Si="uniform vec3 fogC;uniform float fogD,flash;vec3 aerial(vec3 c,float d){float f=1.-exp(-d*fogD);return mix(c,fogC*(1.+flash*14.),f);}",_x=`
const float PI=3.14159265,HB=46.;
float D_G(float a,float nh){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(PI*d*d);}
float V_S(float a,float nl,float nv){float a2=a*a;return .5/(nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2)+1e-5);}
vec3 F_S(vec3 f0,float vh){float f=pow(max(1.-vh,0.),5.);return f0+(max(vec3(1.)-f0,0.))*f;}
vec2 envAB(float r,float nv){vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04),q=r*c0+c1;float a004=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;return vec2(-1.04,1.04)*a004+q.zw;}
`,Ca=Cd+_x+`
uniform samplerCube env;uniform float envK;uniform vec4 kL[${mn}];uniform vec3 kC[${mn}];uniform vec4 kD[${mn}];uniform int kN;uniform vec3 pr[6];uniform vec3 hp[2],hd[2];uniform float hi[2];uniform vec3 hc;uniform vec4 blast;uniform vec3 blastC;uniform int hs;uniform vec4 tl[2];
vec3 probe(vec3 n){vec3 s=n*n;return s.x*(n.x>0.?pr[0]:pr[1])+s.y*(n.y>0.?pr[2]:pr[3])+s.z*(n.z>0.?pr[4]:pr[5]);}
vec3 envS(vec3 r,float a){return textureLod(env,r,sqrt(a)*6.2).rgb*envK;}
float hsh(int i,vec3 p,vec3 n){return i==hs?shd(4,p,n):shB<.5?shd(5,p,n):1.;}
struct Mt{vec3 a;float r;float m;float c;float cr;float o;vec3 n;vec3 g;};
vec3 gN=vec3(0.);
// one emitter against one surface: diffuse + base lobe + lacquer / water lobe
void lamp(Mt M,vec3 V,vec3 L,vec3 E,float sz,float d,inout vec3 di,inout vec3 sp){float nl=dot(M.n,L);float ng=dot(M.g,L);if(dot(gN,gN)>.5)ng=min(ng,dot(gN,L)+.03);float k=smoothstep(-.12,.12,ng);if(k<=0.)return;nl=max(nl,0.);float nv=max(dot(M.n,V),.03);vec3 H=normalize(V+L);float vh=max(dot(V,H),0.);
 di+=E*nl*k;float w=clamp(sz/(2.*d),0.,.4),a=M.r*M.r,a1=min(1.,a+w),q=a/a1;vec3 f0=mix(vec3(.04),M.a,M.m);if(nl>0.)sp+=E*nl*k*PI*min(D_G(a1,max(dot(M.n,H),0.))*q*q*V_S(a1,nl,nv),40.)*F_S(f0,vh);
 if(M.c>0.){float nl2=max(dot(M.g,L),0.);if(nl2>0.){float b=M.cr*M.cr,b1=min(1.,b+w),q2=b/b1;sp+=E*nl2*PI*M.c*min(D_G(b1,max(dot(M.g,H),0.))*q2*q2*V_S(b1,nl2,max(dot(M.g,V),.03)),60.)*F_S(vec3(.04),vh);}}}
vec3 shade(Mt M,vec3 P,vec3 V,float selfK){
 float nv=max(dot(M.n,V),.02);vec3 f0=mix(vec3(.04),M.a,M.m),di=vec3(0.),sp=vec3(0.);
 for(int i=0;i<${mn};i++){if(i>=kN)break;vec3 l=kL[i].xyz-P;float d2=dot(l,l),d=sqrt(d2);l/=d;float cn=kD[i].w>-1.?smoothstep(kD[i].w,kD[i].w+.35,dot(-l,kD[i].xyz)):1.;if(cn<=0.||dot(M.g,l)<=-.12)continue;float s=i<4?shd(i,P,M.g):1.;lamp(M,V,l,kC[i]*cn*s/(d2+.25),kL[i].w,d,di,sp);}
 for(int i=0;i<2;i++){vec3 v=hp[i]-P;float d2=dot(v,v),d=sqrt(d2);v/=d;float c=dot(-v,hd[i]),k=hi[i]*(smoothstep(.86,.985,c)*1.+.06*smoothstep(.2,.9,c));if(k<=.001||dot(M.g,v)<=-.12)continue;lamp(M,V,v,hc*k*300./(d2+HB)*hsh(i,P,M.g),.22,d,di,sp);}
 for(int i=0;i<2;i++){if(tl[i].w<=.001)continue;vec3 v=tl[i].xyz-P;float d2=dot(v,v),d=sqrt(d2);lamp(M,V,v/d,vec3(1.,.035,.045)*tl[i].w*.22/(d2+.45),.2,d,di,sp);}
 if(blast.w>.01){vec3 v=blast.xyz-P;float d2=dot(v,v),d=sqrt(d2);lamp(M,V,v/d,blastC*blast.w*90./(d2+9.)*(shB>.5?shd(5,P,M.g):1.),3.,d,di,sp);}
 vec3 am=probe(M.n)*M.o;vec2 ab=envAB(M.r,nv);vec3 R=reflect(-V,M.n);float so=clamp(pow(nv+M.o,exp2(-16.*M.r-1.))-1.+M.o,0.,1.);vec3 e=envS(R,M.r*M.r)*so,c=vec3(0.);
 // reflections that would leave the hemisphere of the real surface are self hits
 e*=smoothstep(-.35,.15,dot(R,M.g));
 vec3 o=(di*(.35+.65*M.o)/PI+am)*M.a*(1.-M.m)+e*(f0*ab.x+ab.y)+sp*(.25+.75*M.o)/PI*1.;
 if(M.c>0.){float ng=max(dot(M.g,V),.02);float fc=(.04+.96*pow(max(1.-ng,0.),5.))*M.c;o=o*(1.-fc)+envS(reflect(-V,M.g),M.cr*M.cr)*fc*(.15+.85*M.o);}
 return o;}
// tangent frame from the uv gradients
vec3 bump(vec3 N,vec3 p,vec2 uv,vec3 m,float k){vec3 a=dFdx(p),b=dFdy(p);vec2 c=dFdx(uv),d=dFdy(uv);vec3 q=cross(b,N),r=cross(N,a);vec3 T=q*c.x+r*d.x,B=q*c.y+r*d.y;float s=max(dot(T,T),dot(B,B));if(s<1e-20)return N;s=inversesqrt(s);return normalize(T*s*m.x*k+B*s*m.y*k+N*m.z);}
`,Mx=`uniform sampler2D rainT;uniform float wet,time,rh;
vec3 drops(vec3 o,vec3 on,float sc,out float film){vec3 w=abs(on);vec2 u;vec3 t,b;if(w.x>w.y&&w.x>w.z){u=o.zy;t=vec3(0.,0.,1.);b=vec3(0.,1.,0.);}else if(w.y>w.z){u=o.xz;t=vec3(1.,0.,0.);b=vec3(0.,0.,1.);}else{u=o.xy;t=vec3(1.,0.,0.);b=vec3(0.,1.,0.);}
 vec4 a=texture2D(rainT,u*sc),r=texture2D(rainT,u*sc*.43+vec2(.37,rh*.05*step(w.y,.7)));vec2 n=(a.xy*2.-1.)*step(.02,a.z)*1.+(r.xy*2.-1.)*.6*r.z;film=max(a.z,r.z*.7)*wet;return (t*n.x+b*n.y)*wet;}`,Pd=`uniform vec3 air;vec3 sh3(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
vec3 stream(vec3 o,vec3 on,float sc,out float film){float k=air.y;vec3 w=abs(on);vec3 sk=vec3(sin(time*83.+o.y*140.+o.z*60.),sin(time*97.+o.z*150.),sin(time*71.+o.x*130.+o.y*50.))*.0011*air.z;
 vec3 d0=drops(o+sk,on,sc,film);if(k<.01)return d0;d0*=1.-.72*k;film*=1.-.6*k;
 vec3 F,C;float sg=1.;if(w.x>w.y&&w.x>w.z){F=normalize(vec3(0.,-.45*(1.-k)-.05,1.));C=vec3(0.,F.z,-F.y);}else if(w.y>w.z){F=normalize(vec3(sign(o.x)*.10*smoothstep(.02,.2,abs(o.x)),0.,1.));C=vec3(F.z,0.,-F.x);}else{F=vec3(0.,1.,0.);C=vec3(1.,0.,0.);sg=on.z>0.?.25:.8;}
 float f=dot(o,F),c=dot(o,C);vec3 N=vec3(0.);float fm=0.;
 for(int i=0;i<3;i++){float fi=float(i),W=i==0?.021:i==1?.013:.0085,L=i==0?.46:i==1?.31:.19;float cc=c+.0016*sin(f*37.+fi*2.)+.0009*sin(f*91.+fi*5.);float id=floor(cc/W+fi*.37);vec3 h=sh3(vec2(id,fi*17.+3.));if(h.x>.62)continue;
  float s1=.50+1.2*h.y,tr=air.x*s1+.030*sin(air.x*s1*21.+h.z*6.28)+.004*k*sin(time*(31.+20.*h.x)+h.y*6.28);float q=fract((tr-f)/L+h.z);float d=q*L,R=W*(.17+.13*h.z);float run=floor((tr-f)/L+h.z);vec3 h2=sh3(vec2(id+run*7.,fi+11.));R*=.7+.5*h2.x;
  float x=(fract(cc/W+fi*.37)-.5-(h2.y-.5)*.34)*W+air.z*.00055*sin(time*(57.+30.*h.y)+f*210.);
  // the head: blunt in front, drawn out behind
  float y=d-R*1.2;vec2 e=vec2(y/(y<0.?R*1.05:R*2.1),x/R);float r2=dot(e,e);if(r2<1.){float a=sqrt(1.-r2);N+=(-F*e.x+C*e.y)*1.15*smoothstep(0.,.35,a);fm=max(fm,a);}
  float t=clamp((d-R*2.)/(L*.55),0.,1.);if(d>R*2.&&t<1.){
   float tw=R*(.34+.25*sin(f*260.+h.x*40.)*.5)*(1.-t)*(1.-.55*k*t),xt=x+R*.5*t*k*sin(f*120.+time*43.+h.z*9.);float et=xt/max(tw,1e-4);if(abs(et)<1.){float a=sqrt(1.-et*et);N+=C*et*.75*(1.-t);fm=max(fm,a*.7*(1.-t));}
   float B=R*1.9,ci=floor(f/B);vec3 b=sh3(vec2(ci,id*3.+fi+run));if(b.x<.80-.35*t){float rb=R*(.16+.34*b.y)*(1.-.6*t),sp=R*(.5+3.6*t*(.4+.6*k));vec2 g=vec2((fract(f/B)-.5)*B,x-(b.z-.5)*2.*min(sp,W*.42))/rb;float g2=dot(g,g);if(g2<1.){float a=sqrt(1.-g2);N+=(F*g.x+C*g.y)*.9*smoothstep(0.,.4,a);fm=max(fm,a*.8);}}}}
 film=max(film,fm*k*sg*wet);return d0+N*1.9*k*sg*wet;}`,wx="varying vec3 vW,vN,vO,vON;varying vec2 vU;varying float vA,vD;attribute float ao;void main(){vU=uv;vA=ao;vO=position;vON=normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vec4 m=viewMatrix*w;vD=length(m.xyz);gl_Position=projectionMatrix*m;}",Sx="precision highp float;varying vec3 vW,vN,vO,vON;varying vec2 vU;varying float vA,vD;uniform float cubeP;",Ex=r=>r.replace(/void\s+main\s*\(\s*\)/,"void main_()")+`
void main(){main_();gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(220.));uvec3 nb=floatBitsToUint(gl_FragColor.rgb)&uvec3(0x7f800000u);if(nb.x==0x7f800000u||nb.y==0x7f800000u||nb.z==0x7f800000u)gl_FragColor.rgb=fogC;}`;function vi(r,t={},e={}){return new kt({vertexShader:e.vs||wx,fragmentShader:Sx+Si+Ca+Mx+Ex(r),uniforms:{...tt,...t},defines:e.defines||{},side:e.side??Cn,transparent:!!e.transparent,depthWrite:e.depthWrite??!0,...e.blend||{}})}var Tx="uvec4 nb=floatBitsToUint(gl_FragColor)&uvec4(0x7f800000u);if(any(equal(nb,uvec4(0x7f800000u))))gl_FragColor=";function Wl(r){let t=new Set;r.traverse(e=>{for(let i of[].concat(e.material||[]))if(i.isShaderMaterial&&i.colorWrite!==!1&&!t.has(i)){t.add(i);let n=i.fragmentShader;if(n.includes("0x7f800000u")||!/void\s+main\s*\(\s*\)/.test(n))continue;let s=i.transparent||i.blending!==vs;i.fragmentShader=n.replace(/void\s+main\s*\(\s*\)/,"void main_g()")+`
void main(){main_g();`+Tx+(s?"vec4(0.)":"vec4(.004,.006,.008,.02)")+";}",i.needsUpdate=!0}})}function ql(r,t,e){let i=r.material;if(!i.userData.dz){i.vertexShader="invariant gl_Position;"+i.vertexShader,i.needsUpdate=!0;let s=i.userData.dz=new kt({vertexShader:i.vertexShader,fragmentShader:t||"void main(){gl_FragColor=vec4(0.);}",uniforms:i.uniforms,defines:i.defines,side:i.side,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:8});s.uniforms=t?{...i.uniforms,pc:{value:0}}:i.uniforms}let n=new It(r.geometry,i.userData.dz);return n.layers.mask=r.layers.mask&-17,n.renderOrder=-30,n.frustumCulled=r.frustumCulled,n.matrixAutoUpdate=!1,t&&(n.onBeforeRender=(s,a,o,l,c)=>{c.uniforms.pc.value=e(),c.uniformsNeedUpdate=!0}),r.add(n),n}function Id(r,t=512){let e=new Float32Array(t*t),i=(()=>{let o=77;return()=>(o=o*16807%2147483647,o/2147483647)})(),n=(o,l,c,f)=>{let u=Math.ceil(c*f+2);for(let h=-u;h<=u;h++)for(let d=-u;d<=u;d++){let p=d*d/(c*c)+h*h/(c*c*f*f);if(p<1){let m=((l+h+t*4)%t|0)*t+((o+d+t*4)%t|0),v=Math.sqrt(1-p)*c;v>e[m]&&(e[m]=v)}}};for(let o=0;o<620;o++)n(i()*t|0,i()*t|0,.8+i()**5*5.2,1+i()*.35);for(let o=0;o<9;o++){let l=i()*t,c=i()*t,f=1.6+i()*1.8,u=40+i()*150;for(let h=0;h<u;h++)n(l|0,c+h|0,f*(.55+.45*h/u),1),l+=(i()-.5)*.9;n(l|0,c+u|0,f*1.7,1.4)}let s=new Uint8Array(t*t*4);for(let o=0;o<t;o++)for(let l=0;l<t;l++){let c=o*t+l,f=e[o*t+(l+1)%t]-e[o*t+(l+t-1)%t],u=e[(o+1)%t*t+l]-e[(o+t-1)%t*t+l];s[c*4]=127.5-Math.max(-1,Math.min(1,f*.42))*127,s[c*4+1]=127.5-Math.max(-1,Math.min(1,u*.42))*127,s[c*4+2]=Math.min(255,e[c]*90),s[c*4+3]=255}let a=new Li(s,t,t);return a.wrapS=a.wrapT=Vi,a.magFilter=Te,a.minFilter=ei,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,tt.rainT.value=a,a}var Ld={side:se,transparent:!0,depthWrite:!1,blending:Ge,blendSrc:re,blendDst:re,blendSrcAlpha:Be,blendDstAlpha:re},gn=()=>{let r=new Oi;return r.setAttribute("position",new Kt(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),r},Dd=Mi,Nd=`vec4 seg(vec3 a,vec3 b,float w,out float al){vec4 A=projectionMatrix*viewMatrix*vec4(a,1.),B=projectionMatrix*viewMatrix*vec4(b,1.);al=1.;if(A.w<.12||B.w<.12){al=0.;return vec4(0.,0.,-9.,1.);}
 vec2 p=A.xy/A.w*res*.5,q=B.xy/B.w*res*.5,d=q-p;float l=length(d);vec2 t=l>.01?d/l:vec2(0.,1.),n=vec2(-t.y,t.x);float px=w*projectionMatrix[1][1]*res.y*.5/A.w,m=max(px,1.05);al=px/m*min(1.,(px*2.+2.)/(l+px*2.+2.)*7.);vec4 C=mix(A,B,position.y);vec2 o=n*position.x*m+t*(position.y*2.-1.)*m;return vec4((C.xy/C.w+o/(res*.5))*C.w,C.zw);}`,Xl=class{constructor(t,e){let i=gn(),n=Ni(9),s=new Float32Array(t*4);for(let f=0;f<t*4;f++)s[f]=n();i.setAttribute("r",new ti(s,4)),i.instanceCount=t,this.n=t,this.u={res:{value:new jt},cam:{value:new G},vel:{value:new G},off:{value:new G},L:{value:[0,1,2,3].map(()=>new G)},fwd:{value:new G(0,0,-1)},kL:tt.kL,kC:tt.kC,kD:tt.kD,hp:tt.hp,hd:tt.hd,hi:tt.hi,cov:{value:[new ne(0,0,0,-1),new ne(0,0,0,-1)]},k:{value:1}};let a=new kt({...Ld,uniforms:this.u,vertexShader:`attribute vec4 r;uniform vec2 res;uniform vec3 cam,vel,off,fwd;uniform vec3 L[4];uniform vec3 hp[2],hd[2];uniform float hi[2];uniform vec4 kL[8];uniform vec3 kC[8];uniform vec4 kD[8];uniform vec4 cov[2];uniform float k;varying vec3 c;varying float e;${Nd}
void main(){vec3 B=vec3(46.,22.,46.);vec3 p=mod(r.xyz*B+off,B)-B*.5;p+=cam+fwd*17.+vec3(0.,3.,0.);vec3 rv=vec3(1.2,-8.6-r.w*1.4,.6)-vel;float al;gl_Position=seg(p,p-rv*.0135,.00062+r.w*.00045,al);e=position.x;
 if(dot(cov[0],vec4(p,1.))>0.&&dot(cov[1],vec4(p,1.))>0.)al=0.;
 float d=dot(p-cam,fwd)/14.;vec3 l=mix(mix(L[0],L[1],clamp(d,0.,1.)),mix(L[2],L[3],clamp(d-2.,0.,1.)),clamp(d-1.,0.,1.));for(int i=0;i<2;i++){vec3 v=p-hp[i];float q=length(v);l+=vec3(.75,.88,1.)*smoothstep(.86,.985,dot(v/q,hd[i]))*hi[i]*.9/(1.+q*q*.02);}
 l*=.35;for(int i=0;i<8;i++){vec3 v=p-kL[i].xyz;float d2=dot(v,v);l+=kC[i]*(.15+.85*max(dot(v,kD[i].xyz)*inversesqrt(d2+.01),0.))*.030/(d2+.6);}float nd=length(p-cam);c=(l*5.5+vec3(.05,.075,.09))*al*k*smoothstep(.5,2.2,nd)*smoothstep(38.,20.,nd);}`,fragmentShader:"varying vec3 c;varying float e;void main(){gl_FragColor=vec4(c*(1.-e*e),0.);}"});this.m=new It(i,a),this.m.frustumCulled=!1,this.m.layers.set(2),this.m.renderOrder=30,e.add(this.m);let o=gn(),l=Math.floor(t*.5),c=new Float32Array(l*4);for(let f=0;f<l*4;f++)c[f]=n();o.setAttribute("r",new ti(c,4)),o.instanceCount=l,this.v={res:this.u.res,cam:this.u.cam,fwd:this.u.fwd,L:this.u.L,cov:this.u.cov,k:this.u.k,time:tt.time,pl:{value:new ne(0,1,0,0)},hp:tt.hp,hd:tt.hd,hi:tt.hi},this.sp=new It(o,new kt({...Ld,uniforms:this.v,vertexShader:`attribute vec4 r;uniform vec3 cam,fwd;uniform vec3 L[4];uniform vec4 pl;uniform vec4 cov[2];uniform vec3 hp[2],hd[2];uniform float hi[2];uniform float time,k;varying vec2 q;varying vec3 c;varying float t;
void main(){float T=time*(5.+r.z*2.)+r.w*31.;t=fract(T);float s=floor(T);vec2 B=vec2(30.);vec2 h=fract(r.xy+vec2(fract(s*.754877),fract(s*.569840)));vec2 ctr=cam.xz+fwd.xz*13.;vec2 w=mod(h*B-ctr,B)-B*.5+ctr;vec3 p=vec3(w.x,0.,w.y);p.y=-(pl.w+pl.x*p.x+pl.z*p.z)/pl.y+.004;q=vec2(position.x,position.y);float sz=(.012+r.z*.020)*(.5+t);vec3 rt=normalize(cross(fwd,vec3(0.,1.,0.)));vec3 P=p+rt*position.x*sz*1.25+vec3(0.,1.,0.)*position.y*sz*1.5;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 float al=1.-t;if(dot(cov[0],vec4(p,1.))>0.&&dot(cov[1],vec4(p,1.))>0.)al=0.;float d=dot(p-cam,fwd)/14.;vec3 l=mix(L[0],mix(L[1],L[2],clamp(d-1.,0.,1.)),clamp(d,0.,1.));for(int i=0;i<2;i++){vec3 v=p-hp[i];float z=length(v);l+=vec3(.75,.88,1.)*smoothstep(.86,.985,dot(v/z,hd[i]))*hi[i]*1.2/(1.+z*z*.02);}c=(l*.45+vec3(.006,.009,.012))*al*k*smoothstep(26.,12.,length(p-cam));}`,fragmentShader:"varying vec2 q;varying vec3 c;varying float t;void main(){float a=0.;for(int i=0;i<6;i++){float f=float(i)*.4-1.,h=fract(float(i)*.618+.31);vec2 d=vec2(f*(.20+.75*t),(2.6+h*1.6)*t-(3.0+h)*t*t);float w=length((q-d)*vec2(1.,.75));a+=smoothstep(.085,.0,w)*(.5+.5*h);}a+=exp(-dot(q*vec2(1.6,7.),q*vec2(1.6,7.)))*(1.-t)*.35;gl_FragColor=vec4(c*a,0.);}"})),this.sp.frustumCulled=!1,this.sp.layers.set(2),this.sp.renderOrder=29,e.add(this.sp)}set(t){this.m.geometry.instanceCount=t,this.sp.geometry.instanceCount=Math.floor(t*.5)}},Yl=class{constructor(t,e){this.n=t,this.i=0;let i=gn(),n=this.a=new Float32Array(t*12).fill(0);for(let a=0;a<t;a++)n[a*12+3]=-99;let s=this.b=new Bi(n,12);s.setUsage(si),i.setAttribute("A",new ci(s,4,0)),i.setAttribute("B",new ci(s,4,4)),i.setAttribute("C",new ci(s,4,8)),i.instanceCount=t,this.u={res:{value:new jt},vel:{value:new G},time:tt.time,lit:{value:new G},hp:tt.hp,hd:tt.hd,hi:tt.hi,tl:{value:[new ne(0,0,0,0),new ne(0,0,0,0)]},cam:{value:new G},gy:{value:0},pl:{value:new ne(0,1,0,1e4)},blast:tt.blast},this.m=new It(i,new kt({side:se,transparent:!0,depthWrite:!1,blending:Ge,blendSrc:re,blendDst:rn,blendSrcAlpha:Be,blendDstAlpha:re,uniforms:this.u,vertexShader:`attribute vec4 A,B,C;uniform vec2 res;uniform vec3 vel,lit,cam;uniform float time,gy;uniform vec3 hp[2],hd[2];uniform float hi[2];uniform vec4 tl[2];uniform vec4 blast,pl;varying vec4 c;varying vec2 q;varying float kd;${Nd}
vec3 P(float t){float k=C.z;vec3 p=A.xyz+B.xyz*(1.-exp(-k*t))/k;if(C.x<1.5||C.x>4.5)p.y-=4.905*t*t;if(C.x>.5&&(C.x<1.5||C.x>4.5)){float g=dot(pl.xyz,p)+pl.w;if(g<.006&&g>-14.)p+=pl.xyz*(-g*(1.+.42*exp(-t*1.5)*(.5+C.w))+.006);}return p;}
void main(){float t=time-A.w,L=B.w;kd=C.x;c=vec4(0.);q=vec2(position.x,position.y*2.-1.);if(t<0.||t>L){gl_Position=vec4(0.,0.,-9.,1.);return;}float u=t/L;vec3 p=P(t);
 vec3 l=lit*1.2+vec3(.02,.03,.045);for(int i=0;i<2;i++){vec3 v=p-hp[i];float d=length(v);l+=vec3(.75,.88,1.)*smoothstep(.86,.985,dot(v/d,hd[i]))*hi[i]/(1.+d*d*.02);vec3 w=p-tl[i].xyz;l+=vec3(1.,.035,.05)*tl[i].w*(kd>1.5&&kd<4.5?.30:.75)/(1.+dot(w,w)*2.2);}{vec3 w=p-blast.xyz;l+=vec3(.8,.9,1.)*blast.w*(kd<1.5?.4:.045)/(1.+dot(w,w)*.05);}
 {float lm=max(l.x,max(l.y,l.z));l/=1.+max(0.,lm-.55)*.55;}
 if(kd<1.5||kd>4.5){float al;float sh=kd<.5?.006:kd>4.5?.0014:.012;vec3 p0=P(max(0.,t-sh))+vel*min(t,sh);gl_Position=seg(p,p0,C.y*(kd<.5?1.:clamp(length(p-cam)/8.,.12,1.)),al);float nr=smoothstep(1.4,4.4,length(p-cam));if(kd<.5)c=vec4((l*2.3+vec3(.03,.045,.065))*al*nr*(1.-u*u),al*.08*nr);else if(kd>4.5){float m=C.w<.25?.075:C.w<.5?.17:C.w<.75?.42:.016;float e=al*nr*(1.-u*u*u);c=vec4((l*1.5+vec3(.02,.028,.036))*m*e,e*.92);if(kd>5.5)c=vec4((l*1.7+vec3(.02,.024,.026))*vec3(.62,.45,.27)*(.35+.9*C.w)*e,e*.95);}else{float h=1.-u;vec3 hot=mix(vec3(1.25,.24,.04),vec3(1.5,1.02,.55),h*h);vec3 wh=mix(vec3(1.35,.42,.10),vec3(1.05,1.08,1.12),smoothstep(.25,.75,h));c=vec4(mix(hot,wh,step(.3,C.w))*al*h*h*30.,0.);}}
 else{float s=C.y*(kd<2.5?(.35+u*1.9):(.5+u*2.4));vec4 v=viewMatrix*vec4(p,1.);float a=C.w*6.28+t*(C.w-.5)*2.;mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));v.xy+=R*q*s;gl_Position=projectionMatrix*v;float f=smoothstep(0.,.12,u)*(1.-u)*(1.-u)*smoothstep(1.7,4.2,-v.z);if(kd<2.5)c=vec4((l*.75+vec3(.012,.018,.026))*f,.14*f)*.42;else c=vec4(l*.20*f+vec3(.70,.86,1.)*exp(-u*26.)*2.6*step(3.5,kd)*1.,.50*f)*.30;}}`,fragmentShader:"varying vec4 c;varying vec2 q;varying float kd;void main(){if(kd<1.5||kd>4.5)gl_FragColor=c*(1.-q.x*q.x);else{float r=length(q);float a=exp(-r*r*3.2)-.041;if(a<=0.)discard;a*=.72+.28*sin(q.x*5.+q.y*3.)*cos(q.y*4.-q.x*2.);gl_FragColor=c*a;}}"})),this.m.frustumCulled=!1,this.m.layers.set(2),this.m.renderOrder=26,e.add(this.m),this.lo=t,this.hi=-1}add(t,e,i,n,s,a,o,l,c,f,u,h){let d=this.i*12,p=this.a;p[d]=t,p[d+1]=e,p[d+2]=i,p[d+3]=h,p[d+4]=n,p[d+5]=s,p[d+6]=a,p[d+7]=o,p[d+8]=l,p[d+9]=c,p[d+10]=f,p[d+11]=u,this.lo=Math.min(this.lo,this.i),this.hi=Math.max(this.hi,this.i),++this.i>=this.n&&(this.i=0,this.lo=0,this.hi=this.n-1)}flush(){this.hi<0||(this.b.updateRanges.length>24&&(this.b.clearUpdateRanges(),this.lo=0,this.hi=this.n-1),this.b.addUpdateRange(this.lo*12,(this.hi-this.lo+1)*12),this.b.needsUpdate=!0,this.lo=this.n,this.hi=-1)}},Ax="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",$l=class{constructor(t,e){this.R=t,this.scene=e,this.q={scale:1,msaa:4,refl:.5,cube:128,faces:2,rain:2600,blur:12},this.cam2=new li,this.cam2.matrixAutoUpdate=!1,this.cam2.layers.set(0),this.cam2.layers.enable(3),this.cubes=[0,1].map(()=>new Pr(128,{type:Dd,generateMipmaps:!0,minFilter:ei})),this.cubeRT=this.cubes[0],this.nil=new Li(new Uint8Array(4),1,1),this.nil.needsUpdate=!0,this.cc=new Mr(.3,320,this.cubeRT),this.cc.coordinateSystem=t.coordinateSystem,this.cc.updateCoordinateSystem(),this.face=0,tt.env.value=this.cubes[1].texture;for(let o of this.cc.children)o.layers.set(0);this.fs=new It(new Ye(2,2),null),this.fs.frustumCulled=!1,this.oc=new Xn(-1,1,1,-1,0,1),this.os=new Wn,this.os.add(this.fs);let i=(o,l)=>new kt({vertexShader:Ax,fragmentShader:"precision highp float;varying vec2 u;"+o,uniforms:l,depthTest:!1,depthWrite:!1});this.mBlur=i(`uniform sampler2D t;uniform vec3 K;uniform vec2 asp;uniform float part;uniform int N;uniform vec3 co,cx,cy,cz;uniform vec4 sP[14];uniform vec3 sI[14];uniform vec3 sN[14];uniform float scK;
vec3 scat(float D){vec2 q=u*2.-1.;vec3 v=normalize(cz+cx*q.x+cy*q.y);D=min(D,220.);vec3 s=vec3(0.);for(int i=0;i<14;i++){vec3 w=sP[i].xyz-co;float t0=dot(w,v),h=sqrt(max(dot(w,w)-t0*t0,.0025));float tq=clamp(t0,0.,D);vec3 d=co+v*tq-sP[i].xyz;float cn=.10+.90*max(dot(d,sN[i])/(length(d)+.05),0.);s+=sI[i]*cn*(atan((D-t0)/h)-atan((min(8.,D)-t0)/h))/sqrt(h*h+.18)*exp(-abs(t0)*.012);}return s*scK;}
void main(){vec4 c=texture2D(t,u);c.rgb=min(max(c.rgb,vec3(0.)),vec3(220.));if(scK>0.)c.rgb+=scat(1./max(abs(c.a),.0004));vec2 v=((u-.5)*K.z-K.xy)*max(c.a,0.);float L=length(v*asp);v*=min(1.,.085/max(L,1e-5))*part;if(c.a<=.0001||L<.0012){gl_FragColor=c;return;}vec3 s=c.rgb;float w=1.;for(int i=0;i<24;i++){if(i>=N)break;float f=(float(i)+.5)/float(N)-.5;vec4 q=texture2D(t,u+v*f);float g=step(.0004,q.a);s+=min(q.rgb,vec3(30.))*g;w+=g;}gl_FragColor=vec4(s/w+(c.rgb-texture2D(t,u).rgb)*step(.0001,scK)*(1.-1./w),c.a);}`,{t:{value:null},co:{value:new G},cx:{value:new G},cy:{value:new G},cz:{value:new G},sP:{value:Array.from({length:14},()=>new ne)},sI:{value:Array.from({length:14},()=>new G)},sN:{value:Array.from({length:14},()=>new G(0,-1,0))},scK:{value:0},part:{value:1},K:{value:new G},asp:{value:new jt(1.77,1)},N:{value:12}}),this.mDown=i(`uniform sampler2D t;uniform vec2 px;uniform float first;vec3 g(vec2 o){return min(max(texture2D(t,u+o*px).rgb,vec3(0.)),vec3(60.));}vec3 k(vec3 a,vec3 b,vec3 c,vec3 d){if(first>.5){vec4 w=1./(1.+vec4(max(a.r,max(a.g,a.b)),max(b.r,max(b.g,b.b)),max(c.r,max(c.g,c.b)),max(d.r,max(d.g,d.b))));return(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w);}return(a+b+c+d)*.25;}
void main(){vec3 e=g(vec2(0.)),a=g(vec2(-2.,2.)),b=g(vec2(0.,2.)),c=g(vec2(2.,2.)),d=g(vec2(-2.,0.)),f=g(vec2(2.,0.)),h=g(vec2(-2.,-2.)),i=g(vec2(0.,-2.)),j=g(vec2(2.,-2.));vec3 s=k(g(vec2(-1.,1.)),g(vec2(1.,1.)),g(vec2(-1.,-1.)),g(vec2(1.,-1.)))*.5;s+=k(a,b,d,e)*.125+k(b,c,e,f)*.125+k(d,e,h,i)*.125+k(e,f,i,j)*.125;gl_FragColor=vec4(s,1.);}`,{t:{value:null},px:{value:new jt},first:{value:0}}),this.mUp=i("uniform sampler2D t,b;uniform vec2 px;uniform float r;void main(){vec3 s=texture2D(t,u).rgb*4.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){if(x==0&&y==0)continue;s+=texture2D(t,u+vec2(x,y)*px).rgb*(x==0||y==0?2.:1.);}gl_FragColor=vec4(texture2D(b,u).rgb+s/16.*r,1.);}",{t:{value:null},b:{value:null},px:{value:new jt},r:{value:.9}}),this.post={t:{value:null},bl:{value:null},ex:{value:.62},wb:{value:new G(.97,1,1.04)},vig:{value:.3},pain:{value:0},beat:{value:0},stealth:{value:0},asp:{value:1.77},fade:{value:0},boost:{value:0},white:{value:0},bars:{value:0},lens:{value:new ne(.5,.5,0,1)}};let n="uniform float ex;vec3 tone(vec3 c){c=max(c*ex*1.42,vec3(1e-6));c=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*c;c=clamp((log2(c)+12.47393)/16.5,0.,1.);vec3 a=c*c,b=a*a;c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232;c=max(c,vec3(0.));c=pow(c,vec3(1.50));float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.50),vec3(0.));c=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116)*c;return clamp(c,0.,1.);}";this.mOut=i(n+`uniform sampler2D t,bl;uniform float vig,pain,beat,stealth,asp,fade,boost,white,bars;uniform vec4 lens;uniform vec3 wb;void main(){vec2 p=u-.5,q=p*vec2(asp,1.);float r=length(q);vec2 v=u;float inL=0.;if(lens.z>0.){vec2 e=(u-lens.xy)*vec2(asp,1.);float R=length(e)/lens.z;if(R<1.){inL=1.;v=lens.xy+(u-lens.xy)/lens.w*(1.+.10*R*R*R*R);}}vec3 c=texture2D(t,v).rgb;if(inL>.5){vec2 d=1./vec2(textureSize(t,0));vec3 b=(texture2D(t,v+vec2(d.x,0.)).rgb+texture2D(t,v-vec2(d.x,0.)).rgb+texture2D(t,v+vec2(0.,d.y)).rgb+texture2D(t,v-vec2(0.,d.y)).rgb)*.25;c=max(c+(c-b)*.35,vec3(0.))*1.12;}if(pain>.01){vec2 o=q*.012*pain*(1.+beat)*smoothstep(.15,.6,r);for(int i=1;i<4;i++)c+=texture2D(t,v+o*float(i)*.5).rgb+texture2D(t,v-o*float(i)*.5).rgb;c/=7.;}
 c=c*.94+texture2D(bl,v).rgb*.030;c*=1.-vig*smoothstep(.35,1.05,r);if(stealth>.01){float g=dot(c,vec3(.25,.6,.15));c=mix(c,mix(vec3(g),c,.62)*vec3(.80,.98,1.16),stealth);c*=1.-.35*stealth*smoothstep(.45,1.,r);}
 if(pain>.01){float g=dot(c,vec3(.3,.5,.2));c=mix(c,vec3(g)*vec3(1.06,.96,.98),pain*.55);c*=1.-pain*(.72+.25*beat)*smoothstep(.62-.25*pain,1.02,r);c.r+=pain*.035*(.4+beat)*smoothstep(.55,1.05,r);}
 c=tone(c*wb);c=mix(c,vec3(1.),white);c*=1.-fade;if(abs(p.y)>.5-bars)c=vec3(0.);gl_FragColor=vec4(c,1.);}`,this.post);let s=gn(),a=34;this.dr=new Float32Array(a*4),this.dA=new ti(this.dr,4),this.dA.setUsage(si),s.setAttribute("d",this.dA),s.instanceCount=a,this.dn=a,this.dR=Ni(77),this.drops=new It(s,new kt({uniforms:{t:this.post.t,ex:this.post.ex,asp:this.post.asp,fade:this.post.fade},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"attribute vec4 d;uniform float asp;varying vec2 q;varying vec2 s;varying float a;void main(){q=vec2(position.x,position.y*2.-1.);vec2 v=d.xy/(length(d.xy)+1e-4);vec2 n=vec2(-v.y,v.x);vec2 o=(n*q.x+v*q.y*(1.+d.w*.0))*d.z;vec2 p=d.xy+o;s=p/vec2(asp,1.)*.5+.5;a=d.w;gl_Position=vec4(p/vec2(asp,1.),0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;varying vec2 s;varying float a;uniform sampler2D t;uniform float asp,fade;${n}void main(){float r=dot(q,q);if(r>1.)discard;float z=sqrt(1.-r);vec2 o=q*(1.-z*.55)*.10;vec3 c=textureLod(t,clamp(s-o/vec2(asp,1.)*1.6,.002,.998),0.).rgb;c=c*(.55+.55*z)+vec3(.012,.018,.026);gl_FragColor=vec4(tone(c)*(1.-fade),a*smoothstep(1.,.78,r));}`})),this.drops.frustumCulled=!1,this.drops.renderOrder=5,this.os.add(this.drops)}size(t,e){let i=this.q,n=Math.max(2,Math.round(t*i.scale)),s=Math.max(2,Math.round(e*i.scale));if(this.W===n&&this.H===s&&this.ms===i.msaa&&this.rs===i.refl)return;this.W=n,this.H=s,this.ms=i.msaa,this.rs=i.refl;for(let c of["hdr","hb","ha","rf",...this.bn||[]])this[c]&&this[c].dispose();let a={type:Dd,minFilter:Te,magFilter:Te};this.hdr=new Ke(n,s,{...a,samples:i.msaa,depthBuffer:!0}),this.hb=new Ke(n,s,{...a,depthBuffer:!1}),this.ha=new Ke(n,s,{...a,depthBuffer:!1}),this.rf=new Ke(Math.round(n*i.refl),Math.round(s*i.refl),{...a,generateMipmaps:!0,minFilter:ei,samples:i.refl>.6?4:i.refl>.4?2:0}),this.bn=[],this.bd=[],this.bu=[];let o=n>>1,l=s>>1;for(let c=0;c<6&&o>3&&l>3;c++)this["d"+c]=new Ke(o,l,{...a,depthBuffer:!1}),this["u"+c]=new Ke(o,l,{...a,depthBuffer:!1}),this.bd.push(this["d"+c]),this.bu.push(this["u"+c]),this.bn.push("d"+c,"u"+c),o>>=1,l>>=1}pass(t,e){this.fs.material=t,this.drops.visible=!1,this.R.setRenderTarget(e),this.R.render(this.os,this.oc)}mirror(t,e){let i=this.cam2,n=e.normal,s=new G().setFromMatrixPosition(t.matrixWorld),a=new G(0,0,-1).transformDirection(t.matrixWorld),o=new G(0,1,0).transformDirection(t.matrixWorld),l=e.distanceToPoint(s),c=s.clone().addScaledVector(n,-2*l),f=a.clone().reflect(n),u=o.clone().reflect(n),h=f.clone().negate(),d=new G().crossVectors(u,h).normalize(),p=new G().crossVectors(h,d);i.matrixWorld.makeBasis(d,p,h).setPosition(c),i.matrixWorldInverse.copy(i.matrixWorld).invert(),i.matrixWorldAutoUpdate=!1,i.projectionMatrix.copy(t.projectionMatrix);let m=e.clone().applyMatrix4(i.matrixWorldInverse),v=new ne(m.normal.x,m.normal.y,m.normal.z,m.constant+.03),g=i.projectionMatrix.elements,x=new ne((Math.sign(v.x)+g[8])/g[0],(Math.sign(v.y)+g[9])/g[5],-1,(1+g[10])/g[14]);return v.multiplyScalar(2/v.dot(x)),g[2]=v.x,g[6]=v.y,g[10]=v.z+1,g[14]=v.w,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),l>.02}lens(t,e,i){let n=this.dr,s=this.dR;for(let a=0;a<this.dn;a++){let o=a*4;if(n[o+3]<=.01||Math.abs(n[o])>2.4||Math.abs(n[o+1])>1.25){if(i>.2&&s()<t*1.6){let f=s()*6.28,u=.35+s()*1.2;n[o]=Math.cos(f)*u,n[o+1]=Math.sin(f)*u*.7,n[o+2]=.008+s()**3*.03,n[o+3]=.85}else n[o+3]=0;continue}let l=(e/70)**2*(.25+n[o+2]*26)*.9,c=Math.hypot(n[o],n[o+1])+.01;n[o]+=n[o]/c*l*t*c,n[o+1]+=(n[o+1]/c*l*c-.02)*t,n[o+3]-=t*(.1+e*.006)}this.dA.needsUpdate=!0}render(t,e){let i=this.R,n=e.world,s=this.scene;if(i.autoClear=!0,i.setClearColor(263948,1),n.rm&&(n.rm.mv.value=e.vel.length()*e.shutter,n.rm.bN.value=this.q.blur),n.refl.value=this.nil,this.fa=(this.fa||0)+this.q.faces,this.fa>=1){for(n.visible(e.s,40,170,0),tt.cubeP.value=1,this.cc.position.copy(e.env),this.cc.updateMatrixWorld(!0);this.fa>=1;this.fa--)i.setRenderTarget(this.cubeRT,this.face),i.render(s,this.cc.children[this.face]),++this.face>5&&(this.face=0,tt.env.value=this.cubeRT.texture,this.cubeRT=this.cubes[this.cubeRT===this.cubes[0]?1:0]);tt.cubeP.value=0}this.mirror(t,e.plane)&&(n.visible(e.s,20,this.q.refl>.4?330:230,45),i.setRenderTarget(this.rf),i.render(s,this.cam2)),n.refl.value=this.rf.texture,n.res.value.set(this.W,this.H);{let m=n.C.tunnel,v=e.s>m[0]+4&&e.s<m[1]-4,g=m[1]-e.s;n.visible(e.s,e.back||45,v?Math.min(980,g+320):470,e.full||95),n.dome&&(n.dome.visible=!(v&&g>900))}i.setRenderTarget(this.hdr),i.render(s,t),n.dome&&(n.dome.visible=!0);let a=this.mBlur.uniforms;a.t.value=this.hdr.texture;{let m=e.vel.clone().transformDirection(t.matrixWorldInverse).multiplyScalar(e.vel.length()*e.shutter),v=t.projectionMatrix.elements;a.K.value.set(m.x*v[0]*.5,m.y*v[5]*.5,-m.z)}a.asp.value.set(this.W/this.H,1);{let m=t.matrixWorld.elements,v=Math.tan(t.fov*Math.PI/360),g=v*t.aspect;a.co.value.setFromMatrixPosition(t.matrixWorld),a.cx.value.set(m[0]*g,m[1]*g,m[2]*g),a.cy.value.set(m[4]*v,m[5]*v,m[6]*v),a.cz.value.set(-m[8],-m[9],-m[10]),n.halos&&n.halos(a.co.value,a.cz.value,e.s,a.sP.value,a.sI.value,a.sN.value)}let o=this.q.blur;a.N.value=o,a.scK.value=e.scat??1,a.part.value=1/o,this.pass(this.mBlur,this.ha),a.scK.value=0,a.t.value=this.ha.texture,a.part.value=1,this.pass(this.mBlur,this.hb);let l=this.hb.texture,c=this.W,f=this.H,u=this.mDown.uniforms;this.bd.forEach((m,v)=>{u.t.value=l,u.px.value.set(1/c,1/f),u.first.value=v===0?1:0,this.pass(this.mDown,m),l=m.texture,c=m.width,f=m.height});let h=this.mUp.uniforms,d=this.bd.length,p=this.bd[d-1];for(let m=d-2;m>=0;m--)h.t.value=p.texture,h.b.value=this.bd[m].texture,h.px.value.set(1/p.width,1/p.height),h.r.value=1,this.pass(this.mUp,this.bu[m]),p=this.bu[m];this.post.t.value=this.hb.texture,this.post.bl.value=p.texture,this.post.asp.value=this.W/this.H,this.fs.material=this.mOut,this.drops.visible=!!e.lens,i.setRenderTarget(null),i.render(this.os,this.oc)}};var Pa=96,kd=Pa+72+10+40,Kl=300,kM=new G,fe=Math.random,an=(r=0,t=0,e=0)=>new G(r,t,e),Rx={A:[.03,.4,1],B:[.03,.4,1]},Zl=class{constructor(t){this.b=[];for(let a=0;a<Pa;a++)this.b.push({on:!1,p:an(),d:an(),v:an()});this.i=0,this.tr=[],this.fl=[];let e=gn(),i=this.a=new Float32Array(kd*12),n=this.buf=new Bi(i,12);n.setUsage(si);let s=(a,o)=>e.setAttribute(a,new ci(n,4,o));s("A",0),s("B",4),s("C",8),e.instanceCount=0,this.geo=e,this.m=new It(e,new kt({uniforms:{fogD:tt.fogD,fogC:tt.fogC,time:tt.time},transparent:!0,depthWrite:!1,side:se,blending:Ge,blendSrc:re,blendDst:re,blendSrcAlpha:Be,blendDstAlpha:re,vertexShader:`attribute vec4 A,B,C;varying vec2 q;varying vec4 c;varying vec3 e;void main(){float ty=A.w;q=vec2(position.x,position.y);c=C;float L=length(A.xyz-B.xyz),d;
    if(ty<2.5){vec3 p=mix(B.xyz,A.xyz,q.y),t=(A.xyz-B.xyz)/max(L,.001),v=cameraPosition-p;d=length(v);vec3 s=normalize(cross(t,v/d));float w=ty<1.5?max(.20,d*.0062):.010+.055*B.w+d*.0013;p+=s*q.x*w+(ty<1.5?t*(q.y-.5)*w*1.2:vec3(0.));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}
    else{vec4 v=viewMatrix*vec4(A.xyz,1.);d=-v.z;float h=B.y;vec2 k=vec2(q.x,q.y*2.-1.);q=k;v.xy+=mat2(cos(h),sin(h),-sin(h),cos(h))*k*max(B.x*(ty<3.5?clamp(d*.24,.22,1.):1.),d*.012);v.z+=min(.4,d*.1);gl_Position=projectionMatrix*v;}
    e=vec3(ty,d,ty<2.5?L:B.z);}`,fragmentShader:Si+`varying vec2 q;varying vec4 c;varying vec3 e;uniform float time;float hh(float n){return fract(sin(n*91.7)*4375.5);}float nn(float x){float i=floor(x),f=fract(x);return mix(hh(i),hh(i+1.),f*f*(3.-2.*f));}
   void main(){vec3 o;float x=abs(q.x);
    if(e.x<1.5){float y=q.y,tp=mix(.20,1.,pow(y,.75)),X=x/tp,u=(1.-y)*e.z;float cap=smoothstep(1.,.975,y),body=pow(y,1.7)*cap,br=.72+.28*nn(u*3.1+c.w*40.)*1.6;
     float wire=exp(-X*X*150.),core=exp(-X*X*34.),halo=exp(-X*X*5.)*smoothstep(1.,.6,X),head=exp(-u*u*.9)*cap;
     vec3 deep=vec3(.010,.10,1.);o=vec3(.80,.94,1.)*wire*body*(70.+90.*head)*br+mix(deep,c.rgb,y)*core*body*52.*br+mix(deep,c.rgb,.5)*halo*(body*8.+head*15.);}
    else if(e.x<2.5){float w=nn(q.y*e.z*.35+c.w*30.)*.65+nn(q.y*e.z*1.3-c.w*11.)*.35,X=q.x+(w-.5)*.7;o=c.rgb*exp(-X*X*11.)*smoothstep(1.,.7,x)*(.30+w)*smoothstep(0.,.03,q.y)*c.w;}
    else{float r=length(q),a=atan(q.y,q.x),s=c.w;if(r>1.)discard;float z=(1.-r)*(1.-r);
     if(e.x<3.5){float st=pow(abs(cos(a*2.+.3)),22.)+.55*pow(abs(cos(a*2.5+1.9+s*7.)),34.);float fl=nn(a*4.+s*50.);o=vec3(.86,.95,1.)*exp(-r*r*70.)*70.+vec3(.16,.48,1.)*(exp(-r*r*16.)*16.*(.5+fl)+st*z*exp(-r*3.2)*15.)+vec3(.02,.16,1.)*exp(-r*r*5.)*z*3.2;}
     else{float n=nn(a*9.+s*60.),st=pow(n,5.)*smoothstep(e.z*1.1+.05,e.z*.5,r)*smoothstep(e.z*.75-.25,e.z*.75,r+.05);float k=(1.-e.z)*(1.-e.z);o=vec3(.88,.96,1.)*exp(-r*r*90.)*60.*k*k+vec3(.10,.42,1.)*(exp(-r*r*14.)*9.*k+st*z*34.*k)+vec3(.02,.18,1.)*z*z*2.6*k;}}
    gl_FragColor=vec4(o*exp(-e.y*fogD*.4),0.);}`})),this.m.frustumCulled=!1,this.m.layers.set(2),this.m.renderOrder=23,t.add(this.m),this.reset()}reset(){this.on=!1;for(let t of this.b)t.on=!1;this.tr.length=this.fl.length=0,this.geo.instanceCount=0,this.cd=0,this.side=1,this.lock=null,this.n=0}update(t,e,i,n){let s=t.me,a=t.course,o=tt.time.value,l=t.parts,c=null;if(t.state==="race"&&!t.cut&&t.aim<.2){let p=t.targets(!0);if(t.cur.on&&!t.demo)c=t.sight(p,t.inp.lock?.1:.07,1,t.inp.lock?this.lock:null),this.ray=t.ray;else{this.ray=null;let v=9;for(let g of p){if(Math.abs(g.ax)>.48||g.ay<-.14||g.ay>.7||g.z>190)continue;let x=Math.hypot(g.ax,g.ay*.6)+g.z*.0012-(g.ref.k?.H?-.15:g.ref.sw===void 0?.5:0)-(this.lock&&this.same(g.ref,this.lock.ref)?.25:0);x<v&&(v=x,c=g)}}}this.lock=c;let f=e&&t.state==="race"&&!t.cut&&!t.painG&&t.aim<.2;if(f!==this.on&&t.audio.firing(f),this.on=f,this.cd-=n,f)for(;this.cd<=0;)this.cd+=1/22,this.shoot(t,c);else this.cd<0&&(this.cd=0);let u=this.a,h=0,d=(p,m,v,g,x,b,_,w)=>{if(h>=kd)return;let S=h++*12;u[S]=m.x,u[S+1]=m.y,u[S+2]=m.z,u[S+3]=p,u[S+4]=v,u[S+5]=g,u[S+6]=x,u[S+7]=b,u[S+8]=_[0],u[S+9]=_[1],u[S+10]=_[2],u[S+11]=w};for(let p=0;p<Pa;p++){let m=this.b[p];if(!m.on)continue;if(m.t+=i,m.ref){let x=this.where(t,m.ref);if(x){let b=x.sub(m.p),_=b.length();m.d.copy(b.divideScalar(_||1)),m.v.copy(m.d).multiplyScalar(Kl),m.left=_}else m.ref=null,m.left=Math.min(m.left,120)}m.ric&&(m.v.y-=14*i,m.v.multiplyScalar(Math.exp(-i*1.1)),m.d.copy(m.v).normalize());let v=m.ric?m.v.length():Kl;if(m.left-=v*i,m.p.addScaledVector(m.v,i),!m.ref&&!m.ric&&m.p.addScaledVector(m.car,i),m.left<=0||m.t>(m.ric?.55:1)){m.on=!1,m.left<=0&&!m.ric&&this.land(t,m);continue}let g=m.ric?Math.max(.6,5*(1-m.t/.55)):Math.min(21,2+m.t*Kl*.75);d(1,m.p,m.p.x-m.d.x*g,m.p.y-m.d.y*g,m.p.z-m.d.z*g,0,m.c,m.sd),m.tr&&!m.ric&&m.tr.b.copy(m.p).addScaledVector(m.d,-g*.5)}for(let p=this.tr.length-1;p>=0;p--){let m=this.tr[p];if(m.t+=i,m.t>.34){this.tr.splice(p,1);continue}let v=m.t/.34;m.a.y+=i*.3,m.a.addScaledVector(m.v,i*.9),d(2,m.b,m.a.x,m.a.y,m.a.z,v,[.1,.42,1],(1-v)*(1-v)*.95)}for(let p=this.fl.length-1;p>=0;p--){let m=this.fl[p];if(m.t+=i,m.t>m.T){this.fl.splice(p,1);continue}m.at&&m.p.copy(m.at).applyMatrix4(t.me.m.lean.matrixWorld);let v=m.t/m.T;d(m.k,m.p,m.r*(m.k===3?1:.55+.6*v),m.h,v,0,[1,1,1],m.sd)}this.geo.instanceCount=h,this.buf.needsUpdate=!0}same(t,e){return t===e||t.sw!==void 0&&t.sw===e.sw}where(t,e){if(e.k?.H)return e.on&&!e.dead?e.g.position.clone().add(an(0,e.k.H*.5,0)):null;if(e.sw!==void 0){let i=t.swarm;return i.gone[e.sw]||i.dead>=0||!i.on?null:an(i.a[e.sw*8],i.a[e.sw*8+1],i.a[e.sw*8+2])}if(!e.on)return null;if(e.c){let i=an();return e.c.getWorldPosition(i),i}return e.p.clone()}shoot(t,e){let i=t.me,n=t.lab?0:i.v,s=t.course,a=i.m.d.head,o=this.side*=-1,l=an(o*.24,a[1]-.16,-a[0]-.16).applyMatrix4(i.m.lean.matrixWorld),c=this.b[this.i];this.i=(this.i+1)%Pa,this.n++,c.on=!0,c.t=0,c.ric=0,c.sd=fe(),this.fl.length<40&&this.fl.push({k:3,at:an(o*.24,a[1]-.16,-a[0]-.3),p:an(),r:.42+fe()*.3,h:fe()*6.28,t:-1e-4,T:.034,sd:fe()}),this.tr.length>70&&this.tr.shift(),c.tr={a:l.clone(),b:l.clone(),v:i.fwd.clone().multiplyScalar(n),t:0},this.tr.push(c.tr),c.p.copy(l),c.c=Rx[i.id],c.car=i.fwd.clone().multiplyScalar(n),c.ref=e?e.ref:null,c.hit=null;let f;if(e)f=e.p.clone();else if(this.ray)f=this.ray.clone();else{let m=170;for(let g of t.cars)if(g.g.visible){let x=g.s-i.s;x>4&&x<m&&Math.abs(g.x-i.x)<g.k.W*.5+.3&&(m=x-g.k.L*.5,c.hit="car")}let v=s.at(Math.min(i.s+m,s.L-3),i.x+(fe()-.5)*(.4+m*.012),c.hit?.7+fe()*.5:fe()*1.6);f=an(v.x,v.y,v.z)}if(!e){let m=f.clone().sub(l).dot(i.fwd);m<22&&f.addScaledVector(i.fwd,22-m)}c.d.copy(f).sub(l),c.left=c.d.length(),c.d.divideScalar(c.left),e||c.d.add(an((fe()-.5)*.006,(fe()-.5)*.004,(fe()-.5)*.006)).normalize(),c.v.copy(c.d).multiplyScalar(Kl),t.audio.play("gun",{gain:.62,rate:.97+fe()*.06,pan:o*.22}),t.shake+=.046;let u=i.fwd,h=t.parts,d=tt.time.value;for(let m=0;m<5;m++)h.add(l.x,l.y,l.z,u.x*(n+fe()*46)+(fe()-.5)*7,(fe()-.4)*5,u.z*(n+fe()*46)+(fe()-.5)*7,.05+fe()*.09,1,.0016,1,fe()<.18?fe()*.28:.31+fe()*.6,d);let p=i.m.right;h.add(l.x,l.y-.05,l.z,u.x*n*.86+p.x*o*(2+fe()*2),1.4+fe()*1.6,u.z*n*.86+p.z*o*(2+fe()*2),.7+fe()*.5,5,.0055,1.4,.55+fe()*.15,d),(!t.blast||t.blast.gun)&&(t.blast={p:l,v:c.car.clone(),t:0,k:.1,gun:1,c:[.1,.42,1]})}land(t,e){let i=e.p,n=t.parts,s=tt.time.value,a=e.ref?26:16;if(this.fl.length>44&&this.fl.shift(),this.fl.push({k:4,p:i.clone(),r:e.ref?2.3:1.5,h:fe()*6.28,t:0,T:e.ref?.17:.12,sd:fe()}),(t.blast?.gun||!t.blast)&&(t.blast={p:i.clone(),v:an(),t:0,k:.13,gun:1,c:[.1,.42,1]}),fe()<(e.ref?.45:.3)){let o=this.b[this.i];o.on||(this.i=(this.i+1)%Pa,o.on=!0,o.ric=1,o.t=0,o.sd=fe(),o.p.copy(i),o.v.copy(e.d).multiplyScalar(55+fe()*70),o.v.x+=(fe()-.5)*60,o.v.y=14+fe()*34,o.v.z+=(fe()-.5)*30,o.v.addScaledVector(e.car,.5),o.d.copy(o.v).normalize(),o.car=e.car,o.c=e.c,o.ref=null,o.hit=null,o.left=400,o.tr=null)}for(let o=0;o<a;o++)n.add(i.x,i.y,i.z,e.car.x*.6+(fe()-.5)*22,fe()*(e.ref?14:9)-(e.ref?6:0),e.car.z*.6+(fe()-.5)*22,.12+fe()*.4,1,.002+fe()*.003,1.6,fe()<.5?fe()*.29:.31+fe()*.6,s);if(e.ref){let o=i.distanceTo(t.me.m.root.position),l=t.cam?i.clone().project(t.cam).x:0;t.audio.play("hitm",{gain:rt(26/(o+12),.18,.85),pan:rt(l*.7,-.8,.8)}),t.wound2(e.ref,i.clone())}}};var _s=(r=0,t=0,e=0)=>new G(r,t,e),Jl=Math.abs,Zt=Math.random,Cx=Math.sign,Px={asph:[0,.24],conc:[.26,.24],tile:[.51,.23],rub:[.76,.23]},Ix={wet:{water:1,smoke:.1,steam:.9,grit:320,g:"asph",spark:.25,hot:.8,mark:.45},dry:{water:.1,smoke:1,steam:0,grit:620,g:"asph",spark:1,hot:.8,mark:1},tile:{water:.06,smoke:.55,steam:0,grit:760,g:"tile",spark:.5,hot:.35,mark:.75},carpet:{water:0,smoke:.45,steam:0,grit:700,g:"conc",spark:0,hot:0,mark:.5},steel:{water:.6,smoke:.1,steam:.2,grit:0,g:"asph",spark:3,hot:.12,mark:.1}};function Lx(r,t){let e=t.q.zone,i=r.f(t.s);return e===4?"carpet":e===2?Jl(t.x)>i.hw?"tile":Math.min(t.s-r.tunnel[0],r.tunnel[1]-t.s)<45?"wet":"dry":t.s>r.under[0]+20&&t.s<r.under[1]-20?"dry":"wet"}var Dx=(r,t)=>t.q.zone===0?t.s<424?"conc":"steel":t.q.zone===3?(t.s/40|0)%3?"conc":"steel":t.q.zone===4?"steel":"conc",jl=class{constructor(t,e=1500){this.n=e,this.i=0;let i=new we,n=(o,l)=>{let c=new Kt(new Float32Array(e*4*l),l);return c.setUsage(si),i.setAttribute(o,c),c};this.p=n("position",3),this.d=n("d",4),this.k=n("k",2);let s=new Uint16Array(e*6);for(let o=0;o<e;o++)s.set([o*4,o*4+1,o*4+2,o*4+1,o*4+3,o*4+2],o*6);i.setIndex(new Kt(s,1));let a=new kt({side:se,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6,blending:Ge,blendSrc:Be,blendDst:qo,blendSrcAlpha:Be,blendDstAlpha:re,uniforms:{time:tt.time},vertexShader:"attribute vec4 d;attribute vec2 k;varying vec4 D;varying vec2 K;varying float Z;void main(){D=d;K=k;vec4 m=viewMatrix*vec4(position,1.);Z=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`precision highp float;uniform float time;varying vec4 D;varying vec2 K;varying float Z;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
void main(){float u=abs(D.x),t=time-D.w,w=K.y;if(t<0.||D.z<=0.)discard;float fv=fwidth(D.y),q=fract(D.y*7.5+u*1.7),gr=smoothstep(.62,.70,q)*smoothstep(1.,.92,q);gr=mix(gr,.27,smoothstep(.03,.09,fv));gr=max(gr,smoothstep(.05,.03,abs(u-.42)));
 float body=smoothstep(1.,.93,u),n=h(floor(vec2(D.x*22.,D.y*30.)));float live=mix(1.,exp(-t*.75),w);float s=D.z*live*smoothstep(150.,70.,Z);float dark=body*(1.-gr*.9)*(.78+.34*n)*mix(.86,.95,w);float ridge=(smoothstep(.80,.92,u)*smoothstep(1.,.95,u)*1.7+gr*body*1.25)*w;gl_FragColor=vec4(vec3(max(.06,1.-s*dark)+s*ridge),1.);}`});this.m=new It(i,a),this.m.frustumCulled=!1,this.m.layers.set(2),this.m.renderOrder=2,t.add(this.m),this.last={}}reset(){this.d.array.fill(0),this.d.needsUpdate=!0,this.last={}}lay(t,e,i,n,s,a){let o=this.last[t],l={l:e,r:i,v:0,str:n};if(!o){this.last[t]=l;return}let c=e.distanceTo(o.l);if(c<.22||(l.v=(o.v+c)%512,this.last[t]=l,c>7||l.v<o.v||n<=.01&&o.str<=.01))return;let f=this.i,u=this.p.array,h=this.d.array,d=this.k.array;[[o.l,-1,o.v,o.str],[o.r,1,o.v,o.str],[e,-1,l.v,n],[i,1,l.v,n]].forEach(([p,m,v,g],x)=>{let b=f*4+x;u[b*3]=p.x,u[b*3+1]=p.y,u[b*3+2]=p.z,h[b*4]=m,h[b*4+1]=v,h[b*4+2]=Math.max(g,.001),h[b*4+3]=a,d[b*2]=0,d[b*2+1]=s});for(let[p,m]of[[this.p,3],[this.d,4],[this.k,2]])p.updateRanges.length>16?p.clearUpdateRanges():p.addUpdateRange(f*4*m,4*m),p.needsUpdate=!0;this.i=(f+1)%this.n}};function Ia(r,t,e){let i=r.course,n=r.parts,s=tt.time.value,a=t.m,o=t.fwd,l=t.v;if(t.air||l<1){r.marks.last[t.id]=null;return}let c=Lx(i,t),f=Ix[c],u=t===r.me?1:.45,h=a.right,d=r.pq*u,p=t.slide=rt(Jl(t.driftA)*1.7+(t.brk||0)*Ue(l,4,16)*.75+(t.boosting&&l<46?.55*(1-l/46):0)+Ue(Jl(t.lean),.72,.95)*.35+(t.chat||0)*.45,0,1)*((t.hopY||0)>.008?.1:1),m=a.d.axles[1],v=a.tw*.46,g=t.s+m[0]*Math.cos(t.yaw),x=t.x+m[0]*Math.sin(t.yaw),b=R=>{let C=i.at(rt(g,0,i.L-2),x+R,.012+t.h,{});return _s(C.x,C.y,C.z)},_=c==="wet"?1:0;r.marks.lay(t.id,b(-v),b(v),_?.8+p*.2:p*f.mark,_,s);let w=i.at(rt(g,0,i.L-2),x,.03+t.h,{}),S=_s(0,1,0);c==="tile"&&S.copy(a.up);let E=R=>[w.x+h.x*(Zt()-.5)*R,w.y+.02,w.z+h.z*(Zt()-.5)*R],y=(R,C,k,I,N,B)=>{let O=Px[C];R=Math.min(R,60);for(let U=0;U<R;U++){let P=e*Zt(),D=B?[B.x,B.y+Zt()*.2,B.z]:E(k);D[0]-=o.x*l*P,D[1]-=o.y*l*P,D[2]-=o.z*l*P;let F=(Zt()-.5)*2,H=l*N*(.25+Zt()*.75);n.add(D[0],D[1],D[2],o.x*H+h.x*F*(2+l*.06)+S.x*I*Zt(),S.y*(.8+Zt()*I)+o.y*H,o.z*H+h.z*F*(2+l*.06)+S.z*I*Zt(),.45+Zt()*.6,5,7e-4+Zt()*Zt()*Zt()*(C==="tile"?.0034:.0026),1.2+Zt(),O[0]+Zt()*O[1],s-P)}},M=R=>Math.floor(R*e+Zt());if(p>.12){y(M(f.grit*p*d*Ue(l,5,30)),f.g,a.tw,3.6,.35),f.mark>.4&&c!=="wet"&&y(M(420*p*d),"rub",a.tw,2.2,.25);let R=.2/(d>0?d:1);t.sm=(t.sm||0)+Math.max(l*e/R,e*26)*Ue(l,1.5,12);let C=a.pr,k=[0,1,2].map(N=>(C[0].getComponent(N)+C[1].getComponent(N)+C[4].getComponent(N)+C[5].getComponent(N))*.3+.012),I=[C[2].x,C[2].y,C[2].z];for(;t.sm>1;){t.sm--;let N=e*Zt(),B=E(a.tw*.8);r.wake.add(_s(B[0]-o.x*l*N,B[1]+.06-o.y*l*N,B[2]-o.z*l*N),_s(o.x*l*(.42+Zt()*.22)+(Zt()-.5)*2.2,.5+Zt()*1.3,o.z*l*(.42+Zt()*.22)+(Zt()-.5)*2.2),(.42+Zt()*.5)*(1+p*.5),.7+Zt()*.8,{amb:k,top:I,heat:-(c==="wet"?.0075:.0045+.0085*f.smoke)*p/Math.max(d,.2),delay:-N})}f.spark&&p>.45&&l>18&&$s(r,t,M(280*f.spark*p*d),0,f.hot,.06)}let T=Jl(t.lean);if(T>.8&&l>22&&c!=="carpet"&&$s(r,t,M(1100*Ue(T,.8,.95)*d),Cx(t.lean),c==="tile"?.4:.65,.05,.34),t.q.zone===1){let R=Math.floor((t.s-18)/36);t.jn!==void 0&&R!==t.jn&&l>26&&($s(r,t,Math.floor((90+l*1.6)*d),0,.12,.04),t===r.me&&(r.shake+=.05,t.dv+=.1)),t.jn=R}else t.jn=void 0;if(t.scr>0){let R=Dx(i,t),C=t.sside||1;if(R==="steel")$s(r,t,M(1900*d),C,.1,.55,.42);else{$s(r,t,M(950*d),C,.85,.4,.42);let k=_s(C*.46,.45,(Zt()-.5)*.9).applyMatrix4(a.lean.matrixWorld);y(M(1e3*d),"conc",.2,4,.5,k);for(let I=0,N=M(150*d);I<N;I++){let B=e*Zt();n.add(k.x-o.x*l*B,k.y+(Zt()-.5)*.4,k.z-o.z*l*B,o.x*l*.45+(Zt()-.5)*3,Zt()*1.6,o.z*l*.45+(Zt()-.5)*3,.45+Zt()*.5,3,.14+Zt()*.22,2,Zt(),s-B)}}(!r.blast||r.blast.rub)&&(r.blast={p:_s(C*.5,.45,0).applyMatrix4(a.lean.matrixWorld),v:_s(o.x*l,0,o.z*l),t:.1,c:R==="steel"?[1,.86,.66]:[1,.52,.2],pw:R==="steel"?7:4,dec:9,rub:1})}}function $s(r,t,e,i,n,s,a=.12){if(e<=0)return;let o=r.parts,l=tt.time.value,c=t.m,f=t.fwd,u=Math.max(8,t.v),h=c.right,d=c.d.axles[1][0];for(let p=0;p<e;p++){let m=_s(i?i*a:(Zt()-.5)*c.tw*.8,s+Zt()*(s>.3?.35:.03),i?(Zt()-.4)*1.1:-d).applyMatrix4(i&&s<.3?c.root.matrixWorld:c.lean.matrixWorld),v=.3+Zt()*.6,g=(e>90&&!i?.05:.017)*Zt(),x=i?-i*Zt()*6.5:(Zt()-.5)*8;o.add(m.x-f.x*u*g,m.y-f.y*u*g,m.z-f.z*u*g,f.x*u*v+h.x*x+(Zt()-.5)*2.4,.4+Zt()*Zt()*5.6,f.z*u*v+h.z*x+(Zt()-.5)*2.4,.18+Zt()*Zt()*.85,1,.001+Zt()*Zt()*.0024,1.1+Zt()*.8,Zt()<n?Zt()*.29:.31+Zt()*.68,l-g)}}var Ql=`
float rh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float rb(vec2 p,vec2 c,vec2 h,float a){vec2 d=abs(p-c)-h;return smoothstep(a,-a,max(d.x,d.y));}
// p: metres from the lower left of the pane, sz: its size, v: view direction, z into the room, sd: one number per room, px: metres per pixel
vec3 room(vec2 p,vec2 sz,vec3 v,float sd,float px,float office){
 float k0=rh(vec2(sd,1.7)),k1=rh(vec2(sd,5.1)),k2=rh(vec2(sd,9.3)),k3=rh(vec2(sd,13.9)),k4=rh(vec2(sd,21.1));
 vec3 lc=office>.5?mix(vec3(.80,.95,1.),vec3(.98,1.,.94),k1):k1<.45?vec3(1.,.66,.36):k1<.75?vec3(1.,.82,.60):vec3(.86,.96,1.);float I=(office>.5?1.25:.60)+2.3*k0*k0;
 float Z=2.6+2.6*k2,vz=max(v.z,.10);vec3 d=vec3(v.xy,vz);vec2 A=vec2(-.35-.8*k3,-.80),B=sz+vec2(.35+.8*k4,office>.5?.35:.55);
 float tx=((d.x>0.?B.x:A.x)-p.x)/(abs(d.x)<1e-3?1e-3:d.x),ty=((d.y>0.?B.y:A.y)-p.y)/(abs(d.y)<1e-3?1e-3:d.y),tz=Z/d.z,t=min(min(tx,ty),tz);vec3 h=vec3(p,0.)+d*t;
 vec3 lp=vec3(mix(A.x,B.x,.5),B.y-.12,Z*.45);vec3 wl=mix(vec3(.62,.58,.52),vec3(.55,.60,.62),k3);vec3 a;float am;
 if(t==ty){if(d.y>0.){a=vec3(.70);am=.55;}else{a=mix(vec3(.20,.13,.08),vec3(.22,.24,.26),step(.5,k4));am=1.;}}else if(t==tx){a=wl*.92;am=.85;}else{a=wl;am=.9;
  // back wall: a door, a frame, a shelf
  float q=(h.x-A.x)/(B.x-A.x);a=mix(a,vec3(.16,.12,.09)*(.6+k0),rb(vec2(q,h.y),vec2(.2+.6*k2,.1),vec2(.13,1.05),.01+px*.4));a=mix(a,mix(vec3(.12,.14,.17),vec3(.42,.20,.12),k4),rb(vec2(q,h.y),vec2(.75-.5*k2,sz.y*.62),vec2(.10,.22),.008+px*.4)*step(.4,k3));}
 vec3 L=lp-h;float d2=dot(L,L);vec3 c=a*lc*I*(.16+1.25*am/(1.+d2*.62));
 // corners gather shade
 vec2 e=min(h.xy-A,B-h.xy);float cz=Z-h.z;c*=.55+.45*smoothstep(0.,.5,min(max(min(e.x,cz),min(e.y,cz)),max(e.x,e.y)));
 if(t==ty&&d.y>0.){vec2 u=abs(vec2(h.x-lp.x,h.z-lp.z));float on=office>.5?smoothstep(.10+px,.10-px,abs(fract(h.x/1.3)-.5)*1.3)*step(.4,fract(h.z/1.6)):smoothstep(.30+px,.30-px,length(u));c=mix(c,lc*I*(office>.5?5.5:7.),on);}
 // furniture and, now and then, somebody
 float zf=1.1+1.1*k4,sf=zf/d.z;if(sf<t){vec2 f=p+d.xy*sf;float m=0.;if(office>.5){float n=floor(f.x/1.5);vec2 g=vec2(fract(f.x/1.5)*1.5,f.y);m=max(rb(g,vec2(.75,-.35),vec2(.7,.42),.01+px),rb(g,vec2(.5+.4*rh(vec2(n,sd)),.28),vec2(.26,.17),.01+px));}
  else{m=max(rb(f,vec2(mix(A.x,B.x,k3),-.45),vec2(.55,.55+.5*k1),.01+px),rb(f,vec2(mix(B.x,A.x,k3*.8),-.2),vec2(.18+.2*k0,.5+.7*k2),.01+px));}
  float man=step(.80,k0);vec2 mp=f-vec2(mix(A.x,B.x,.25+.5*k2),.62);m=max(m,man*max(smoothstep(.115+px,.115-px,length(mp*vec2(1.,.86))),rb(mp,vec2(0.,-.62),vec2(.21,.45),.03+px)));c=mix(c,a*lc*I*.09+vec3(.004),m*.93);}
 // cloth close behind the glass
 vec2 cp=p+d.xy/d.z*.14;float x=cp.x/sz.x,near=smoothstep(.02,.004,px);if(office<.5){float ty2=k2;if(ty2<.62){float w0=ty2<.24?.5:.10+.34*k3,w1=ty2<.24?.5:.06+.30*k4;float cl=max(smoothstep(w0+.01,w0-.01,x),smoothstep(1.-w1-.01,1.-w1+.01,x));float fo=mix(.8,.58+.42*sin(cp.x*46.+3.*sin(cp.x*13.+sd*9.)),near);vec3 cc=mix(vec3(.95,.86,.70),mix(vec3(.80,.50,.30),vec3(.50,.62,.66),k4),k3);float lt=(.30+.42*exp(-pow((cp.y-sz.y*.62)/1.1,2.)))*fo;c=mix(c,cc*lc*I*lt,cl*(ty2<.24?.96:.90));if(ty2<.12)c*=.75;}
  else if(ty2<.80){float dn=.35+.65*k3,sl=mix(.62,smoothstep(.15,.45,fract(cp.y*19.)),smoothstep(.02,.006,px));float cl=smoothstep(sz.y*(1.-dn)-.01,sz.y*(1.-dn)+.01,cp.y);c=mix(c,mix(c*.25,lc*vec3(.95,.93,.88)*I*.46,sl),cl);}}
 return c;}
// the sash: outer frame and uprights. returns how much of the pane it covers
float sash(vec2 p,vec2 sz,float px){vec2 e=min(p,sz-p);float w=.045,n=max(1.,floor(sz.x/1.05+.5)),x=abs(fract(p.x/sz.x*n+.5)-.5)*sz.x/n;float m=n>1.5?smoothstep(.026+px,.026-px,x):0.;return clamp(max(m,smoothstep(w+px,w-px,min(e.x,e.y))),0.,1.);}
`;var Nx="attribute vec4 rb;attribute vec3 ca;attribute float eb;varying vec3 vW,vN,vO,vON,vC;varying vec2 vU;varying vec4 vR;varying float vA,vD,vE;void main(){vU=vec2(0.);vC=ca*ca*4.;vR=rb;vA=rb.w;vE=eb*eb*32.;vO=position;vON=normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vec4 m=viewMatrix*w;vD=length(m.xyz);gl_Position=projectionMatrix*m;}",kx="float gh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}uniform float grit;uniform mat4 oM;uniform float glow,rainK,rig,char_;varying vec3 vC;varying vec4 vR;varying float vE;void main(){vec3 V=normalize(cameraPosition-vW),g=normalize(vN);if(dot(g,V)<0.)g=normalize(g-V*dot(g,V)*1.02);float film;float nr=smoothstep(9.,3.,vD)*rainK;vec3 dw=nr>.01?mat3(oM)*drops(vO,vON,2.6,film)*nr:vec3(0.);float fw=length(fwidth(vN));Mt M;M.a=vC*(1.-.35*wet*rainK*(1.-vR.z)*(1.-vR.y));if(grit>.5&&vE<.02){vec2 gp=abs(vON.y)>.6?vO.xz:vec2(abs(vON.x)>.6?vO.z:vO.x,vO.y);float st=gn(vec2(gp.x*2.6,gp.y*.22))*.55+gn(vec2(gp.x*9.,gp.y*.6))*.45,bl=gn(gp*.55)*.6+gn(gp*3.7)*.4,fi=gn(gp*37.);float jn=smoothstep(.025,.0,abs(fract(gp.x/2.4)-.5)*2.4-.0)+smoothstep(.02,.0,abs(fract(gp.y/1.2)-.5)*1.2);M.a*=(.42+.75*bl)*(.82+.36*fi)*(1.-(grit>1.5?.20:.62)*smoothstep(.52,.78,st))*(1.-.45*min(jn,1.)*step(vR.y,.2));}float ch=char_>.001?smoothstep(1.,.35,1.-char_+.55*sin(vO.x*3.1+vO.y*4.7)*sin(vO.z*2.3+1.7)*sin(vO.y*9.+vO.z*5.)):0.;M.a=mix(M.a,vec3(.012,.011,.0105),ch);M.m=vR.y*(1.-ch);M.r=mix(mix(vR.x,vR.x*.7,wet*rainK*.5),.78,ch);M.c=max(vR.z*(1.-vR.y),wet*rainK*.5*(1.-vR.y))*(1.-.8*ch);M.cr=mix(.16,.07,vR.z);M.o=min(1.,vA*1.2);M.g=normalize(g+dw*.35);M.n=normalize(g+dw*.2);M.r=sqrt(sqrt(min(1.,M.r*M.r*M.r*M.r+min(.18,fw*fw*.5))));M.cr=sqrt(sqrt(min(1.,M.cr*M.cr*M.cr*M.cr+min(.12,fw*fw*.4))));vec3 o=shade(M,vW,V,1.)+vC*vE*glow*(1.-ch)*(cubeP>.5?.3:1.);if(!(o.x+o.y+o.z<4000.))o=vec3(0.);gl_FragColor=vec4(aerial(o,vD),rig*min(1.,1./max(vD,1.)));}",Ei=(r={})=>{let t=Array.from({length:6},()=>new G(.02,.022,.025));return vi(kx,{oM:{value:new Ee},glow:{value:1},rainK:{value:1},rig:{value:r.rig?-1:1},char_:{value:0},grit:{value:r.grit?1:0},...r.own?{pr:{value:t}}:{}},{vs:Nx,side:se})};function ki(r,t){let e=new It(r,t);return e.layers.set(3),e.onBeforeRender=(i,n,s,a,o)=>{o.uniforms?.oM&&(o.uniforms.oM.value.copy(e.matrixWorld),o.uniformsNeedUpdate=!0)},e}async function Fd(r){let t=await Ta(r.z),e={};for(let i of r.man.m){let n=new we,s=i.nv,a=new Uint16Array(t,i.p[0],i.p[1]),o=new Float32Array(s*3),l=new Int8Array(t,i.n[0],i.n[1]),c=new Int8Array(s*4);for(let f=0;f<s;f++){let u=i.lo[0]+a[f*3]/65535*i.sc[0],h=i.lo[1]+a[f*3+1]/65535*i.sc[1],d=i.lo[2]+a[f*3+2]/65535*i.sc[2];o[f*3]=u,o[f*3+1]=d,o[f*3+2]=-h,c[f*4]=l[f*3],c[f*4+1]=l[f*3+2],c[f*4+2]=-l[f*3+1]}n.setAttribute("position",new Kt(o,3)),n.setAttribute("normal",new Kt(c,4,!0)),n.setAttribute("ca",new Kt(new Uint8Array(t,i.c[0],i.c[1]),3,!0)),n.setAttribute("rb",new Kt(new Uint8Array(t,i.r[0],i.r[1]),4,!0)),n.setAttribute("eb",new Kt(new Uint8Array(t,i.e[0],i.e[1]),1,!0)),n.setIndex(new Kt(i.w?new Uint32Array(t,i.i[0],i.i[1]):new Uint16Array(t,i.i[0],i.i[1]),1)),n.computeBoundingSphere(),e[i.name]={geo:n,...i}}return e}function Ud(r,t){let e=[],i=[],n=[],s=[],a=[],o=[];for(let[c,f,u,h,d=0,p=0]of r){let m=new mi(f[0],f[2],f[1]);m.rotateY(p),m.translate(c[0],c[2],-c[1]);let v=e.length/3,g=m.attributes.position.array,x=m.attributes.normal.array;e.push(...g),i.push(...x);for(let b=0;b<g.length/3;b++)n.push(...u.map(_=>Math.sqrt(Math.min(1,_/4)))),s.push(h[0],h[1],h[2]??0,.95),a.push(Math.sqrt(Math.min(1,d/32)));for(let b of m.index.array)o.push(b+v)}let l=new we;return l.setAttribute("position",new pe(e,3)),l.setAttribute("normal",new pe(i,3)),l.setAttribute("ca",new pe(n,3)),l.setAttribute("rb",new pe(s,4)),l.setAttribute("eb",new pe(a,1)),l.setIndex(o),l.computeBoundingSphere(),ki(l,t)}function lf(r,t={}){let e=new kt({uniforms:{c:{value:r}},vertexShader:"varying float d;void main(){vec4 m=modelViewMatrix*vec4(position,1.);d=length(m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:"uniform vec3 c;varying float d;void main(){gl_FragColor=vec4(c,min(1.,1./max(d,1.)));}",...t});return e.color=r,e}var Fx="attribute vec4 ex;varying vec3 vW,vN,vO,vON;varying vec2 vU;varying float vA,vD,vR,vE;void main(){vU=uv;vA=1.;vR=ex.x;vE=ex.y;vO=position;vON=normal;vW=position;vN=normal;vec4 m=viewMatrix*vec4(position,1.);vD=length(m.xyz);gl_Position=projectionMatrix*m;}",Ux=`uniform sampler2D at;varying float vR,vE;void main(){vec3 V=normalize(cameraPosition-vW),g=normalize(vN);if(dot(g,V)<0.)discard;vec4 t=texture2D(at,vU);float film;vec3 dw=vD<9.?drops(vO,vON,2.2,film)*smoothstep(9.,3.,vD):vec3(0.);Mt M;M.a=t.rgb*.62;M.m=0.;M.r=.42;M.c=.25+wet*.3;M.cr=.14;M.o=1.;M.g=M.n=normalize(g+dw*.25);vec3 o=shade(M,vW,V,1.);
 for(int i=0;i<2;i++){vec3 l=hp[i]-vW;float d2=dot(l,l),d=sqrt(d2);l/=d;float c=dot(-l,hd[i]),k=hi[i]*smoothstep(.84,.99,c)*smoothstep(.0,.25,dot(l,g));o+=t.rgb*vR*k*vec3(.86,.94,1.)*(26.*pow(max(dot(l,V),0.),340.)+2.4*pow(max(dot(l,V),0.),40.))*240./(d2+160.);}
 o+=t.rgb*vE;gl_FragColor=vec4(aerial(o,vD),min(1.,1./max(vD,1.)));}`,zx="varying vec2 u;varying vec3 n,v;varying float d;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);v=normalize(cameraPosition-w.xyz);vec4 m=viewMatrix*w;d=length(m.xyz);gl_Position=projectionMatrix*m;}",Ox="uniform sampler2D t;uniform vec2 px;uniform vec3 fogC;uniform float fogD,flash;varying vec2 u;varying vec3 n,v;varying float d;void main(){float a=dot(n,v);if(a<=0.)discard;vec2 q=u*px,c=(floor(q)+.5)/px;vec3 k=texture2D(t,c).rgb;float r=length(fract(q)-.5),w=clamp(fwidth(q.x)*1.6,0.,1.);float dot_=mix(smoothstep(.42,.24,r)*2.3,.62,w);vec3 o=vec3(.004,.0045,.005)+k*k*dot_*13.*smoothstep(.0,.45,a);float f=1.-exp(-d*fogD);gl_FragColor=vec4(mix(o,fogC*(1.+flash*14.),f),min(1.,1./max(d,1.)));}",tc=class{constructor(t,e,i){this.C=t,this.A=e;let n=e.cells,s=[],a=[],o=[],l=[],c=[],f=(_,w,S,E)=>{let y=s.length/3,M=_[1].clone().sub(_[0]),T=_[3].clone().sub(_[0]),R=M.cross(T).normalize();for(let C=0;C<4;C++)s.push(_[C].x,_[C].y,_[C].z),a.push(R.x,R.y,R.z),o.push(w[C][0],w[C][1]),l.push(S,E,0,0);c.push(y,y+1,y+2,y,y+2,y+3)},u=(_,w,S)=>new G(_,w,S),h=(_,w=6)=>{let S=n[_],E=4096;return{u0:(S[0]+w)/E,u1:(S[0]+S[2]-w)/E,v0:1-(S[1]+S[3]-w)/E,v1:1-(S[1]+w)/E}},d=(_,w,S,E)=>{let y=t.f(_),M=w*(y.hw+S),T=Math.sin(y.bank);return u(y.x+Math.cos(y.th)*M,y.y+E-w*y.hw*T,y.z+Math.sin(y.th)*M)},p=h("chv",10);for(let _=1300;_<3500;_+=1.2){if(_>t.gap[0]-34&&_<t.gap[1]+20)continue;let w=t.f(_).k,S=t.f(_+1.2).k;if(Math.abs(w)<.002||Math.abs(S)<.002)continue;let E=w>0?-1:1,y=.3,M=.9,T=.247,R=.303,C=[d(_,E,T,y),d(_+1.2,E,T,y),d(_+1.2,E,R,M),d(_,E,R,M)],k=[[p.u0,p.v0],[p.u1,p.v0],[p.u1,p.v1],[p.u0,p.v1]];E>0?f([C[1],C[0],C[3],C[2]],[k[1],k[0],k[3],k[2]],.9,0):f(C,k,.9,0)}this.boards=[];let m=e.props.gantry.geo,v=Ei({own:1});v.uniforms.rainK.value=.6;let g=[[1476,"hwA",["\u3053\u306E\u5148 \u53F3\u30AB\u30FC\u30D6","\u901F\u5EA6\u843D\u3068\u305B"]],[1980,"hwB",["\u5922\u898B\u5742\u51FA\u53E3 \u6E0B\u6EDE","\u96E8  \u901F\u5EA6\u843D\u3068\u305B"]],[2412,"hwA",["\u3053\u306E\u5148 \u6A4B\u3052\u305F\u5D29\u843D","\u5168\u7DDA \u901A\u884C\u6B62"]],[3276,"hwB",["\u30C8\u30F3\u30CD\u30EB\u5185","\u7121\u706F\u706B\u8D70\u884C \u7981\u6B62"]]];this.gm=v;for(let[_,w,S]of g){let E=new de,y=t.f(_),M=ki(m,v);E.add(M),E.position.set(y.x,y.y,y.z),E.rotation.set(0,-y.th,-y.bank*.6,"YXZ"),i.add(E),E.updateMatrixWorld(!0),M.layers.enable(0);let T=(k,I,N)=>u(k,N,-I).applyMatrix4(E.matrixWorld),R=h(w,4);f([T(.41,-.531,6.11),T(5.69,-.531,6.11),T(5.69,-.531,8.19),T(.41,-.531,8.19)],[[R.u0,R.v0],[R.u1,R.v0],[R.u1,R.v1],[R.u0,R.v1]],1,.045);let C=this.matrix(S);C.position.set(-3.4,7,.632),E.add(C),this.boards.push({s:_,o:E})}let x=new we,b=(_,w,S)=>x.setAttribute(_,new Kt(new Float32Array(w),S));b("position",s,3),b("normal",a,3),b("uv",o,2),b("ex",l,4),x.setIndex(c),this.m=new It(x,vi(Ux,{at:{value:e.T.atlas}},{vs:Fx,side:se})),this.m.frustumCulled=!1,this.m.layers.enable(3),i.add(this.m)}matrix(t){let n=document.createElement("canvas");n.width=208,n.height=52;let s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,208,52),s.textAlign="center",s.textBaseline="middle",t.forEach((c,f)=>{s.fillStyle=f&&/禁|止|落/.test(c)?"#ff3418":"#ff9a22";let u=23;do s.font=`700 ${u}px JP,"Noto Sans JP","Yu Gothic",sans-serif`,u--;while(s.measureText(c).width>200);s.fillText(c,208/2,14+f*25)});let a=s.getImageData(0,0,208,52);for(let c=0;c<a.data.length;c+=4){let f=Math.max(a.data[c],1);if(a.data[c]>118){let h=255/f;for(let d=0;d<3;d++)a.data[c+d]=Math.min(255,a.data[c+d]*h)}else a.data[c]=a.data[c+1]=a.data[c+2]=0}s.putImageData(a,0,0);let o=new qn(n);o.colorSpace=Qe,o.magFilter=Xe,o.minFilter=ei;let l=new It(new Ye(5.16,1.29),new kt({uniforms:{t:{value:o},px:{value:new jt(208,52)},fogC:tt.fogC,fogD:tt.fogD,flash:tt.flash},vertexShader:zx,fragmentShader:Ox}));return l.layers.enable(3),l}near(t){let e=null,i=1e9;for(let n of this.boards){let s=Math.abs(n.s-t);s<i&&(i=s,e=n)}return e}};var ic=(r=0,t=0,e=0)=>new G(r,t,e),ec=[.93,.98,1.06],Ks=[.16,.175,.19],La=[.17,.175,.18],cf=[.045,.05,.055],di=class{constructor(t){this.C=t,this.P=[],this.N=[],this.K=[],this.R=[],this.E=[],this.I=[]}at(t){let e=this.C.f(t),i=Math.cos(e.th),n=Math.sin(e.th),s=Math.sin(e.bank);return(a,o,l)=>ic(e.x+i*o+n*a,e.y+l-o*s+a*e.g,e.z+n*o-i*a)}quad(t,e,i=[.6,0,0],n=0){let s=t[1].clone().sub(t[0]).cross(t[3].clone().sub(t[0])).normalize(),a=this.P.length/3;for(let o of t)this.P.push(o.x,o.y,o.z),this.N.push(s.x,s.y,s.z),this.K.push(...e.map(l=>Math.sqrt(Math.min(1,l/4)))),this.R.push(i[0],i[1],i[2],(i[3]??.95)*(this.lt?this.lt(o.x,o.y,-o.z):1)),this.E.push(Math.sqrt(Math.min(1,n/32)));this.I.push(a,a+1,a+2,a,a+2,a+3)}box(t,e,i,n,s,a,o,l,c,f){let u=(h,d,p)=>t(h?i:e,d?s:n,p?o:a);for(let h of[[[0,0,0],[0,1,0],[0,1,1],[0,0,1]],[[1,1,0],[1,0,0],[1,0,1],[1,1,1]],[[1,0,0],[0,0,0],[0,0,1],[1,0,1]],[[0,1,0],[1,1,0],[1,1,1],[0,1,1]],[[0,0,1],[0,1,1],[1,1,1],[1,0,1]],[[0,1,0],[0,0,0],[1,0,0],[1,1,0]]])this.quad(h.map(d=>u(...d)),l,c,f)}tube(t,e,i,n=[.42,.7,0],s=8){let a=this.P.length/3;for(let o=0;o<t.length;o++){let l=t[Math.min(o+1,t.length-1)].clone().sub(t[Math.max(0,o-1)]).normalize(),c=Math.abs(l.y)>.9?ic(1,0,0):ic(0,1,0),f=c.cross(l).normalize(),u=l.clone().cross(f);for(let h=0;h<s;h++){let d=h/s*6.2832,p=f.clone().multiplyScalar(Math.cos(d)).addScaledVector(u,Math.sin(d)),m=t[o].clone().addScaledVector(p,e[o]);if(this.P.push(m.x,m.y,m.z),this.N.push(p.x,p.y,p.z),this.K.push(...i.map(v=>Math.sqrt(v/4))),this.R.push(n[0],n[1],n[2],.95*(this.lt?this.lt(m.x,m.y,-m.z):1)),this.E.push(0),o&&h<s){let v=a+o*s+h,g=a+o*s+(h+1)%s;this.I.push(v-s,g-s,g,v-s,g,v)}}}}mesh(){let t=new we,e=(s,a,o)=>t.setAttribute(s,new pe(a,o));e("position",this.P,3),e("normal",this.N,3),e("ca",this.K,3),e("rb",this.R,4),e("eb",this.E,1),t.setIndex(this.I);let i=Ei({own:1,grit:1});i.uniforms.rainK.value=.5;let n=ki(t,i);return n.frustumCulled=!1,n.layers.enable(0),n}};function zd(r,t,e,i,n){let s={masts:[],ribs:[],roads:[],halls:[]},a=t.filter(u=>u.s>1262&&u.s<r.tunnel[0]-6).sort((u,h)=>u.s-h.s),o=(u,h,d)=>u>h&&u<d,l=s.ribZ=[[1660,1912],[2180,2380],[2790,3006],[3190,3370]];for(let[u,h]of l)for(let d=u;d<=h;d+=18)s.ribs.push(d);s.roads=[1575,2068,2462,2720,3092,3452],s.halls=[506,704,902];for(let u of[-1,1]){let h=a.filter(d=>{let p=r.f(d.s);return Math.sign((d.p.x-p.x)*Math.cos(p.th)+(d.p.z-p.z)*Math.sin(p.th))===u});for(let d=0;d+1<h.length;d++){let p=h[d+1].s-h[d].s;if(p<20||p>60)continue;let m=(h[d].s+h[d+1].s)/2;o(m,r.gap[0]-8,r.gap[1]+8)||l.some(v=>o(m,v[0]-8,v[1]+8))||s.roads.some(v=>Math.abs(v-m)<11)||s.masts.push({s:m,sd:u,I:h[d].I.map(v=>v*.62),r:h[d].r})}}let c=(u,h,d,p,m)=>{for(let v=Math.max(0,Math.floor(u-26));v<Math.min(n,u+27);v++){let g=r.f(Math.min(v,r.L-1)).hw;for(let x=0;x<i;x++){let b=(x/(i-1)*2-1)*g-h,_=v-u,w=b*b+_*_+d*d,S=d/Math.sqrt(w),E=S*S/(w*3.1416)*(m||1),y=(v*i+x)*3;for(let M=0;M<3;M++)e[y+M]+=p[M]*E}}};for(let u of s.masts){let h=r.f(u.s),d=u.sd*(h.hw+.3-2.3);u.x=d;let p=new di(r).at(u.s);t.push({s:u.s,p:p(0,d,9.55),n:ic(0,-1,0),I:u.I,r:u.r}),c(u.s,d,9.55,u.I)}let f=a[0]?.I||[300,310,330];for(let u of s.ribs)for(let h of[-4,0,4])c(u,h,7.2,f.map((d,p)=>d*.085*[.86,1,1.1][p]));for(let u of s.roads)for(let h of[-4,4])c(u,h,6.6,f.map(d=>d*.13));for(let u of s.halls)c(u,0,7.2,[f[0]*.1,f[1]*.11,f[2]*.12]);return s}var nc=class{constructor(t,e,i,n){this.C=t,this.O=n,this.L=[];let s=(o,l,c,f)=>{let u=o.mesh();e.probe(f,0,2.4,u.material.uniforms.pr.value),i.add(u),this.L.push({o:u,a:l,b:c})},a=[.45,.47,.49];for(let o=0;o<n.masts.length;o+=6){let l=n.masts.slice(o,o+6),c=new di(t);for(let f of l){let u=c.at(f.s),h=t.f(f.s).hw,d=f.sd*(h+.46),p=f.x;c.tube([u(0,d,.9),u(0,d,1.3),u(0,d,8.2)],[.13,.1,.07],a);let m=[];for(let v=0;v<=6;v++){let g=v/6;m.push(u(0,d+(p-d)*g,8.2+1.4*Math.sin(g*1.5708)))}c.tube(m,m.map((v,g)=>.068-.004*g),a),c.box(u,-.18,.18,p-.42,p+.42,9.57,9.68,[.5,.52,.54],[.4,.6,0]),c.box(u,-.14,.14,p-.36,p+.36,9.545,9.57,ec,[.5,0,0],26)}s(c,l[0].s,l[l.length-1].s,l[l.length>>1].s)}for(let[o,l]of n.ribZ){let c=new di(t),f=0;for(let u=o;u<=l;u+=18,f++){let h=c.at(u),d=t.f(u).hw,p=d+.95,m=[];m.push([-p,-1.2],[-p,4.6]);for(let b=1;b<12;b++){let _=b/12*Math.PI;m.push([-Math.cos(_)*p,4.6+Math.sin(_)*3.5])}m.push([p,4.6],[p,-1.2]);let v=m.map((b,_)=>{let w=m[Math.max(0,_-1)],S=m[Math.min(m.length-1,_+1)],E=S[0]-w[0],y=S[1]-w[1],M=Math.hypot(E,y);return[-y/M,E/M]}),g=(b,_,w,S,E,y,M,T=0,R=m.length-1)=>{for(let C=T;C<R;C++){let k=(I,N,B)=>h(N,m[I][0]+v[I][0]*B,m[I][1]+v[I][1]*B);c.quad([k(C,b,_),k(C+1,b,_),k(C+1,w,S),k(C,w,S)],E,y,M)}},x=[.5,.55,0];g(-.22,.18,-.22,-.18,Ks,x,0),g(.22,-.18,.22,.18,Ks,x,0),g(.22,.18,-.22,.18,Ks,x,0),g(-.22,-.18,.22,-.18,cf,x,0),g(-.05,-.195,.05,-.195,[.8,.96,1.06],[.5,0,0],15,1,m.length-2),g(-.225,-.1,-.225,-.14,[.8,.96,1.06],[.5,0,0],9,1,m.length-2)}for(let u of[-.62,0,.62]){let h=[];for(let d=o;d<=l;d+=9){let p=t.f(d).hw,m=p+.95,v=Math.acos(-u);h.push(c.at(d)(0,u*m,4.6+Math.sin(v)*3.5+.1))}c.tube(h,h.map(()=>.055),Ks,[.5,.6,0],6)}s(c,o,l,(o+l)/2)}for(let o of n.roads){let l=new di(t),c=l.at(o),f=(o%3-1)*.1,u=(p,m,v)=>c(p+m*f,m,v),h=t.f(o).hw,d=[.85,0,0];l.box(u,-3.1,3.1,-46,46,7.25,8.9,La,d);for(let p of[-1,1]){l.quad(p<0?[u(-3.1,-46,8.1),u(-3.1,46,8.1),u(-5.4,46,8.75),u(-5.4,-46,8.75)]:[u(3.1,46,8.1),u(3.1,-46,8.1),u(5.4,-46,8.75),u(5.4,46,8.75)],La,d),l.box(u,p*5.4-.16,p*5.4+.16,-46,46,8.7,10,La,d),l.box(u,p*5.4-.05,p*5.4+.05,-46,46,10.32,10.42,Ks,[.45,.7,0]);for(let m=-45;m<46;m+=3)l.box(u,p*5.4-.04,p*5.4+.04,m-.04,m+.04,10,10.36,Ks,[.45,.7,0]);for(let m=-44;m<46;m+=8)l.box(u,p*5.57-.02,p*5.57+.02,m-.1,m+.1,8.7,9.98,cf,d);for(let m of[-4,4])l.box(u,p*2.4-.12,p*2.4+.12,m-1.1,m+1.1,7.12,7.25,Ks,[.5,.4,0]),l.box(u,p*2.4-.08,p*2.4+.08,m-1,m+1,7.095,7.12,ec,[.5,0,0],20)}for(let p of[-1,1]){let m=p*(h+3.6);l.box(u,-1.1,1.1,m-.8,m+.8,-16,6.7,La,d),l.box(u,-2.6,2.6,m-1.1,m+1.1,6.35,7.1,La,d)}for(let p=0;p<7;p++){let v=-7+p*2;l.quad([u(-3.12,v,7.3),u(-3.12,v+1,7.3),u(-3.12,v+1.4,7.72),u(-3.12,v+.4,7.72)],[.95,.62,.03],[.6,0,.1],.1)}s(l,o-7,o+7,o)}for(let o of n.halls){let l=new di(t),c=l.at(o),f=t.f(o).hw+3.9,u=[.1,.11,.12],h=[.55,.3,.1];l.box(c,-1.7,1.7,-f,f,6.9,7.35,u,h),l.box(c,-1.8,1.8,-f,f,9.9,10.35,u,h);for(let d of[-1,1]){for(let p=-f;p<f-.1;p+=f/7){l.box(c,d*1.62-.07,d*1.62+.07,p-.05,p+.05,7.35,9.9,u,h);let m=Math.sin(p*7.3+o)>-.55;l.box(c,d*1.6-.015,d*1.6+.015,p+.07,p+f/7-.07,7.45,9.8,m?[.055,.072,.082]:[.02,.024,.03],[.12,0,.8],m?1.1+3.2*Math.abs(Math.sin(p*3.7+o*1.3+d)):0)}l.box(c,d*1.7-.03,d*1.7+.03,-f,f,7.02,7.1,[.1,.72,1],[.5,0,0],9)}l.box(c,-.1,.1,-f+1,f-1,9.7,9.78,ec,[.5,0,0],9),l.box(c,-.12,.12,-1.2,1.2,6.86,6.9,ec,[.5,0,0],10);for(let d of[-1,1])for(let p of[8.25,8.45])l.box(c,d*1.56-.02,d*1.56+.02,-f,f,p,p+.045,cf,[.4,.6,0]);s(l,o-3,o+3,o)}this.pass=[...n.roads.map(o=>[o,1]),...n.halls.map(o=>[o,.7]),...n.ribs.map(o=>[o,.22])].sort((o,l)=>o[0]-l[0])}update(t){for(let e of this.L)e.o.visible=e.b>t-140&&e.a<t+430}heard(t,e){let i=0;for(let[n,s]of this.pass)n>t&&n<=e&&(i=Math.max(i,s));return i}};var Bx=[[.8,1,.95],[.9,.1,.09],[1,.86,.84],[.12,.32,.95],[.9,.74,.48],[.1,.3,.75],[.12,.8,.78],[1,.7,.04],[.95,.12,.09],[.78,.9,1],[.9,.84,.68],[.55,.16,.8],[.12,.38,.72],[.9,.7,.34],[.16,.36,1],[1,.46,.08]],sc=class{constructor(t,e,i){let n=Ni(2042),s=[],a=[],o=[],l=[];for(let U=0;U<t.L;U+=6){let P=t.f(U);l.push([P.x,P.z,P.hw,U])}let c=(U,P,D,F)=>{for(let H of l)if(Math.hypot(H[0]-U,H[1]-P)<H[2]+D+(F!==void 0&&Math.abs(H[3]-F)<90?1.5:5))return!1;return!0},f=(U,P,D)=>s.some(F=>Math.hypot(F.x-U,F.z-P)<(F.r+D)*.86),u=U=>{let P=e.cells[U];return[P[0]/4096,1-(P[1]+P[3])/4096,P[2]/4096,P[3]/4096]},h=(U,P,D,F,H,Y,nt)=>{let et=t.f(U),K=Math.cos(et.th),V=Math.sin(et.th),W=P*(et.hw+D+H/2),J=et.x+K*W,ct=et.z+V*W,at=Math.hypot(F,H)/2;if(!c(J,ct,at,U)||f(J,ct,at))return null;let pt={x:J,z:ct,y:nt,w:H,h:Y,d:F,yaw:-et.th,r:at,s:U,sd:n(),st:n()*4|0,side:P,lat:D};s.push(pt);for(let At=0,wt=1+(n()*3|0);At<wt;At++){let Rt=(n()-.5)*.6*H,Ft=(n()-.5)*.6*F;s.push({x:J+K*Rt+V*Ft,z:ct+V*Rt-K*Ft,y:nt+Y,w:2+n()*4,h:1.5+n()*3.5,d:2+n()*4,yaw:-et.th,r:0,s:U,sd:n(),st:9,side:P})}if(Y>58)for(let At of[-1,1])o.push({x:J+K*At*H*.42,y:nt+Y+1.2,z:ct+V*At*H*.42,s:U});return pt},d=(U,P,D,F,H,Y,nt)=>{let et=t.f(U.s),K=Math.cos(et.th),V=Math.sin(et.th),W=-U.side*(U.w/2+.3),J=U.x+K*W+V*Y,ct=U.z+V*W-K*Y;a.push({x:J,z:ct,y:H,w:D,h:F,yaw:-et.th+(U.side>0?-Math.PI/2:Math.PI/2),c:u(P),em:nt,s:U.s})},p=(U,P,D,F,H,Y,nt)=>{let et=t.f(U.s),K=Math.cos(et.th),V=Math.sin(et.th),W=-U.side*(U.w/2+D/2+.4),J=U.x+K*W+V*Y,ct=U.z+V*W-K*Y;for(let at of[0,Math.PI])a.push({x:J,z:ct,y:H,w:D,h:F,yaw:-et.th+at,c:u(P),em:nt,s:U.s})},m=["b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","b10","b11","b12","b13","b14","b15"],v=["f0","f1","f2","f3","f4","f5","f6","f7"],g=U=>U[n()*U.length|0],x=(U,P,D,F,H,Y,nt,et)=>{for(let K of[-1,1])for(let V=U+n()*D;V<P;V+=D*(.7+n()*.6)){let W=D*(.62+n()*.3),J=11+n()*12,ct=Y+(nt-Y)*n()**1.6,at=h(V,K,F+n()*(H-F),W,J,ct,-.5);if(!at||!et)continue;let pt=ct-.5;if(pt>20&&n()<et)for(let At=0,wt=1+(n()*2|0);At<wt;At++){let Rt=5+n()*5,Ft=g(m),Wt=Math.max(16+n()*8,pt-6-Rt-n()*12),Ot=(n()<.5?-1:1)*(W/2-1),he=1.6+n()*1.6,Ce=Bx[+Ft.slice(1)];at.sg=[Ot*K+W/2,Wt+Rt/2,Rt/2,-K,Ce.map(Me=>Me*he*Rt*.05)],p(at,Ft,Rt*.25,Rt,Wt,Ot,he)}n()<et*.55&&d(at,g(v),Math.min(W*.8,14),Math.min(W*.8,14)/4,pt+2.2,0,1.8+n()*1.2)}};x(1235,3500,26,9,18,20,40,.75),x(1200,3560,30,34,58,26,78,.35),x(1100,3700,48,80,170,50,150,0),x(-60,1240,42,30,60,30,86,0),x(5250,7260,60,150,330,30,130,0),this.items=s;let b=new mi(1,1,1);b.translate(0,.5,0);let _=new Oi;_.index=b.index;for(let U of["position","normal","uv"])_.setAttribute(U,b.attributes[U]);let w=new Float32Array(s.length*4),S=new Float32Array(s.length*4),E=new Float32Array(s.length*2),y=new Float32Array(s.length*4),M=new Float32Array(s.length*3);s.forEach((U,P)=>{U.sg&&(y.set(U.sg.slice(0,4),P*4),M.set(U.sg[4],P*3))}),_.setAttribute("id",new ti(y,4)),_.setAttribute("ie",new ti(M,3)),s.forEach((U,P)=>{w.set([U.x,U.y,U.z,U.yaw],P*4),S.set([U.w,U.h,U.d,U.sd],P*4),E.set([U.st,U.s],P*2)}),_.setAttribute("ia",new ti(w,4)),_.setAttribute("ib",new ti(S,4)),_.setAttribute("ic",new ti(E,2)),_.instanceCount=s.length;let T=new kt({uniforms:{...tt,mA:{value:e.mA},mN:{value:e.mN}},vertexShader:`attribute vec4 ia,ib,id;attribute vec2 ic;attribute vec3 ie;varying vec3 vW,vV,vN,vG,vT;varying vec2 q;flat varying vec4 vI,vJ;flat varying vec3 vK;varying float vD;void main(){vec3 p=position*ib.xyz;float c=cos(ia.w),s=sin(ia.w);vec3 w=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)+ia.xyz;vN=normal;bool X=abs(normal.x)>.5;float sx=X?sign(normal.x):sign(normal.z);q=X?vec2(p.z*sx,p.y):abs(normal.y)>.5?p.xz:vec2(-p.x*sx,p.y);q.x+=(X?ib.z:ib.x)*.5;vI=vec4(X?ib.z:ib.x,ib.y,ib.w,ic.x);vJ=id;vJ.w=X&&abs(id.w-sx)<.5?1.:0.;vK=ie;vec3 d=w-cameraPosition;vec3 l=vec3(d.x*c-d.z*s,d.y,d.x*s+d.z*c);vV=X?vec3(l.z*sx,l.y,-l.x*sx):vec3(-l.x*sx,l.y,-l.z*sx);
   vG=vec3(normal.x*c+normal.z*s,normal.y,-normal.x*s+normal.z*c);vec3 t=X?vec3(0.,0.,sx):vec3(-sx,0.,0.);vT=vec3(t.x*c+t.z*s,0.,-t.x*s+t.z*c);vW=w;vec4 m=viewMatrix*vec4(w,1.);vD=length(m.xyz);gl_Position=projectionMatrix*m;}`,fragmentShader:`precision highp float;precision highp sampler2DArray;varying vec3 vW,vV,vN,vG,vT;varying vec2 q;flat varying vec4 vI,vJ;flat varying vec3 vK;varying float vD;uniform sampler2DArray mA,mN;uniform samplerCube env;uniform float time,cubeP,envK,wet;uniform vec4 kL[8],kD[8],blast;uniform vec3 kC[8],blastC;${Si}${Ql}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
void main(){float sd=vI.z,st=vI.w,up=step(.5,abs(vN.y));vec3 v=normalize(vV);float mpp=max(fwidth(q.x),fwidth(q.y));
 // the skin of the house: cast concrete, small tile, render
 float mk=h1(vec2(sd,3.));float ly=mk<.30?0.:mk<.52?6.:mk<.68?7.:mk<.86?13.:12.,sc=mk<.30?3.:mk<.52?2.4:mk<.68?1.8:mk<.86?2.6:4.;vec3 ti=mk<.30?vec3(.62,.63,.64):mk<.52?mix(vec3(.60,.46,.38),vec3(.48,.50,.53),step(.5,h1(vec2(sd,8.)))):mk<.68?vec3(.52,.50,.46):mk<.86?vec3(.55,.54,.50):vec3(.58,.60,.62);
 vec2 uv=q/sc;vec3 a=texture(mA,vec3(uv,ly)).rgb*mix(vec3(1.),texture(mA,vec3(uv*.13+sd,0.)).rgb*1.9,.55)*ti;vec3 mn=texture(mN,vec3(uv,ly)).rgb;vec2 nx=(mn.rg*2.-1.)*smoothstep(90.,20.,vD);float rough=mn.b;
 // weather: soot under the copings, long runs, a darker foot
 float run=ns(vec2(q.x*2.6+sd*31.,q.y*.10))*.55+ns(vec2(q.x*9.,q.y*.35))*.30+ns(q*1.1)*.15;a*=mix(1.,.42,smoothstep(.46,.80,run))*mix(1.,.62,smoothstep(3.5,0.,vI.y-q.y));
 vec3 B=up>.5?vec3(1.,0.,0.):vec3(0.,1.,0.),n=normalize(vG+vT*nx.x*.9+B*nx.y*.9);
 // light that reaches it: the street below, the lamps of the deck in pools, sky, the boards bolted to it, whatever explodes
 float pool=.45+.75*pow(.5+.5*cos(q.x*.262+sd*6.3),2.);vec3 E=vec3(.150,.118,.088)*exp(-max(vW.y,0.)/9.)+vec3(.105,.128,.138)*exp(-pow((vW.y-14.)/9.,2.))*pool*(.55+.45*clamp(1.+nx.y*2.,0.,2.))+vec3(.0070,.0088,.0110);
 if(vJ.w>.5){float dx=q.x-vJ.x,dy=max(abs(q.y-vJ.y)-vJ.z,0.),d2=dx*dx+dy*dy;E+=vK*(1.25/(1.+d2*.55)+.10/(1.+d2*.03));}
 for(int i=0;i<8;i++){vec3 l=kL[i].xyz-vW;float d2=dot(l,l),d=sqrt(d2);if(d>46.)continue;l/=d;E+=kC[i]*max(dot(-l,kD[i].xyz)+.12,0.)*max(dot(n,l),0.)/(d2+1.)*smoothstep(46.,30.,d)/3.14;}
 vec3 Bl=vec3(0.);if(blast.w>.01){vec3 l=blast.xyz-vW;float d2=dot(l,l);Bl=blastC*blast.w*90./(d2+9.)*max(dot(n,l)/sqrt(d2),0.)/3.14;E+=Bl;}
 vec3 R=reflect(normalize(vW-cameraPosition),vG),sky=textureLod(env,R,2.2).rgb*envK;vec3 o=a*E;if(up<.5&&cubeP<.5)o+=sky*(.012+.10*pow(1.-max(v.z,0.),4.))*wet*smoothstep(.75,.35,rough);
 if(st<8.5&&up<.5){vec2 cs=st<.5?vec2(3.2,3.4):st<1.5?vec2(1.9,3.2):st<2.5?vec2(6.4,3.7):vec2(2.7,3.1);float c0=max(1.,floor(vI.x/cs.x));cs.x=vI.x/c0;vec2 u=q/cs,i=floor(u),f=fract(u);vec2 lo=st<.5?vec2(.14,.26):st<1.5?vec2(.22,.18):st<2.5?vec2(.03,.30):vec2(.16,.24),hi=st<2.5&&st>1.5?vec2(.97,.84):vec2(1.-lo.x,.86);
  vec2 pc=f*cs,L=lo*cs,H=hi*cs,sz=H-L;vec2 aa=vec2(mpp*.7+.002);vec2 w2=smoothstep(L-aa,L+aa,pc)*smoothstep(H+aa,H-aa,pc);float w=w2.x*w2.y*step(1.,i.y);
  float fl=h1(vec2(i.y,sd*91.)),off=step(1.5,st)*step(st,2.5),pr=off>.5?.30:.21,on=step(1.-pr*(.45+fl*1.1),h1(i+sd*53.));if(off>.5)on=max(on,step(.90,fl));
  // relief of the wall itself: slab edges, joints, ledges that shade what is under them
  float sl=abs(pc.y-.10);o*=1.-.45*smoothstep(.09,.0,pc.y)*smoothstep(.2,.02,mpp);o*=1.+.35*smoothstep(.03+mpp,.03,abs(sl-.10));if(st<.5||st>2.5){float jx=min(pc.x,cs.x-pc.x);o*=1.-.40*smoothstep(.022+mpp,.010,jx)*smoothstep(.10,.02,mpp);}
  float un=smoothstep(1.5,0.,L.y-pc.y)*step(pc.y,L.y)*w2.x;o*=1.-.38*un*smoothstep(.35,.75,ns(vec2(q.x*7.+sd*9.,i.y*3.)));
  // projecting sill and lintel
  float si=step(L.x-.07,pc.x)*step(pc.x,H.x+.07)*step(1.,i.y);o=mix(o,a*1.5*E*1.25,si*smoothstep(.045+mpp,.045,abs(pc.y-L.y+.05))*smoothstep(.15,.03,mpp));o*=1.-.55*si*smoothstep(.16,.0,abs(pc.y-L.y+.17)-.03)*step(pc.y,L.y-.09);
  float D=.20,near=smoothstep(110.,80.,vD);vec2 pg=pc+v.xy/max(v.z,.10)*D*near;vec2 g=pg-L;float id=h1(i*1.7+sd*17.)*97.+fl;
  vec3 Lr=on>.5?room(clamp(g,vec2(0.),sz),sz,v,id,max(mpp,.002),off):vec3(0.);float jamb=1.-step(0.,g.x)*step(g.x,sz.x)*step(0.,g.y)*step(g.y,sz.y);
  float fc=pow(1.-max(v.z,0.),5.),F=.045+.955*fc;vec3 gl=Lr*(1.-F)*(1.-.10*ns(q*3.))+sky*F*1.1+a*E*.010;if(on<.5){float cu=step(.55,h1(i+sd*7.));gl+=cu*vec3(.5,.49,.46)*E*.10*(.6+.4*sin(g.x*40.)*smoothstep(.02,.006,mpp));}
  float sa=sash(g,sz,mpp*.6);gl=mix(gl,vec3(.055,.058,.060)*(E+dot(Lr,vec3(.33))*.25)+sky*.03,sa);
  vec3 jm=a*(E*.35+Lr*.55+on*vec3(.05,.045,.035));o=mix(o,mix(gl,jm,jamb),w);
  // light spilling on the sill and the reveal around a lit pane
  if(on>.5){vec2 dd=max(max(L-pc,pc-H),0.);o+=a*dot(Lr,vec3(.33))*vec3(1.,.9,.78)*.10*exp(-length(dd)*4.)*(1.-w);}
  // air units on brackets, pipes down the joints
  float hc=h1(i+31.*sd);if(st<1.5&&hc>.55&&i.y>0.){vec2 c=vec2(mix(L.x+.5,H.x-.5,h1(i+3.)),L.y-.42),d=abs(pc-c)-vec2(.40,.29);float bx=smoothstep(mpp,0.,max(d.x,d.y)),fan=length((pc-c)-vec2(-.10,0.));vec3 u3=vec3(.50,.51,.50)*E*(.85+.3*(pc.y-c.y)/.29);u3*=1.-.75*smoothstep(.235+mpp,.235,fan)*(.72+.28*sin(fan*150.)*smoothstep(.012,.004,mpp));o*=1.-.45*smoothstep(.25,0.,max(abs(pc.x-c.x)-.40,abs(pc.y-c.y+.12)-.34))*(1.-bx);o=mix(o,u3,bx*(1.-w));}
  if(st<1.5||st>2.5){float pp=abs(pc.x-.16);float pm=smoothstep(.05+mpp,.05-mpp*.5,pp)*step(.7,h1(vec2(i.x,sd*5.)))*smoothstep(.25,.05,mpp);o=mix(o,vec3(.30,.31,.31)*E*(.35+1.1*sqrt(max(0.,1.-pp*pp/.0025))),pm*(1.-w));}}
 if(!(o.x+o.y+o.z<4000.))o=vec3(0.);gl_FragColor=vec4(aerial(o,vD),min(1.,1./max(vD,1.)));}`});this.m=new It(_,T),this.m.frustumCulled=!1,this.m.layers.set(0),i.add(this.m);let R=new Ye(1,1),C=new Oi;C.index=R.index,C.setAttribute("position",R.attributes.position),C.setAttribute("uv",R.attributes.uv);let k=new Float32Array(a.length*4),I=new Float32Array(a.length*4),N=new Float32Array(a.length*4);a.forEach((U,P)=>{k.set([U.x,U.y,U.z,U.yaw],P*4),I.set([U.w,U.h,U.em,0],P*4),N.set(U.c,P*4)});for(let[U,P]of[["ia",k],["ib",I],["ic",N]])C.setAttribute(U,new ti(P,4));C.instanceCount=a.length,this.g=new It(C,new kt({uniforms:{...tt,atl:{value:e.T.atlas}},vertexShader:"attribute vec4 ia,ib,ic;varying vec2 u;varying float e,vD;void main(){float c=cos(ia.w),s=sin(ia.w);vec2 p=position.xy*ib.xy;vec3 w=vec3(p.x*c,p.y+ib.y*.5,-p.x*s)+ia.xyz;u=ic.xy+uv*ic.zw;e=ib.z;vec4 m=viewMatrix*vec4(w,1.);vD=length(m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`precision highp float;uniform sampler2D atl;varying vec2 u;varying float e,vD;${Si}void main(){gl_FragColor=vec4(aerial(texture2D(atl,u).rgb*e,vD),min(1.,1./max(vD,1.)));}`})),this.g.frustumCulled=!1,this.g.layers.set(0),i.add(this.g);let B=new Oi;B.index=b.index,B.setAttribute("position",b.attributes.position);let O=new Float32Array(o.length*4);o.forEach((U,P)=>O.set([U.x,U.y,U.z,n()],P*4)),B.setAttribute("ia",new ti(O,4)),B.instanceCount=o.length,this.k=new It(B,new kt({uniforms:{...tt},vertexShader:"attribute vec4 ia;uniform float time;varying float k,vD;void main(){k=.25+.75*smoothstep(.55,.9,sin(time*2.2+floor(ia.w*3.)*2.1));vec4 m=viewMatrix*vec4(position*1.1+ia.xyz,1.);vD=length(m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`precision highp float;varying float k,vD;${Si}void main(){gl_FragColor=vec4(aerial(vec3(9.,.25,.18)*k,vD*.6),1./max(vD,1.));}`})),this.k.frustumCulled=!1,this.k.layers.set(0),i.add(this.k)}visible(){}};var Ti=1.6,hf=2048,kr=16,Da=32,Hx="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Vx="precision highp float;precision highp sampler2DArray;varying vec2 u;";async function Od(r,t,e){let i=(b,_)=>Promise.all(Array.from({length:_},(w,S)=>t.img(`r/${b}${S}.webp`))),[n,s,a]=await Promise.all([i("h",3),i("c",3),i("m",5)]),o=(b,_)=>{let w=new hi(b);return w.flipY=!1,w.generateMipmaps=!1,w.minFilter=w.magFilter=_?Te:Xe,w.wrapS=w.wrapT=_?Vi:Ii,w.colorSpace=Gi,w.needsUpdate=!0,w},l=e?1024:hf,c=(b,_,w,S,E=!0)=>new ia(b,_,w,{type:_i,format:ii,depthBuffer:!1,generateMipmaps:E,minFilter:E?ei:Te,magFilter:Te,wrapS:Vi,wrapT:Vi,anisotropy:S}),f=new It(new Ye(2,2)),u=new Wn,h=new Xn(-1,1,1,-1,0,1);f.frustumCulled=!1,u.add(f);let d=r.getRenderTarget(),p=r.autoClear;r.autoClear=!1;let m=(b,_,w,S)=>{f.material=new kt({vertexShader:Hx,fragmentShader:Vx+w,uniforms:S,depthTest:!1,depthWrite:!1}),r.setRenderTarget(b,_),r.render(u,h),f.material.dispose()},v=c(l,l,3,8),g=c(l,16,3,4),x=c(e?512:1024,e?1024:2048,5,8);n.forEach((b,_)=>{let w=o(b,1),S=o(s[_],1);m(v,_,`uniform sampler2D h,c;void main(){vec2 e=vec2(${(1/l).toFixed(8)},0.);float x=texture2D(h,u+e).r-texture2D(h,u-e).r,y=texture2D(h,u+e.yx).r-texture2D(h,u-e.yx).r;gl_FragColor=vec4(vec2(x,y)*${(3/(2*Ti*1e3/l)/3).toFixed(6)}+.5,texture2D(h,u).r,texture2D(c,u).r);}`,{h:{value:w},c:{value:S}}),w.dispose(),S.dispose(),b.close?.(),s[_].close?.()});for(let b=0;b<3;b++)m(g,b,`uniform sampler2DArray t;void main(){vec4 a=vec4(0.),m=textureLod(t,vec3(.5,.5,${b}.),12.);float top=0.,mt=0.;for(int i=0;i<150;i++){vec4 q=textureLod(t,vec3(u.x,u.y+(float(i)+.5)/150.*.34,${b}.),0.);a+=q;vec2 s=q.rg*3.-1.5;top+=exp(-dot(s,s)*26.)*q.b;}a/=150.;top/=150.;for(int i=0;i<48;i++){vec4 q=textureLod(t,vec3(fract(float(i)*.61803),fract(float(i)*.7549),${b}.),0.);vec2 s=q.rg*3.-1.5;mt+=exp(-dot(s,s)*26.)*q.b;}mt/=48.;vec4 o=(a-m)*vec4(3.2,3.2,3.4,3.6)+.5;gl_FragColor=vec4(o.r,o.b,o.a,(top-mt)*4.2+.5);}`,{t:{value:v.texture}});return a.forEach((b,_)=>{let w=o(b,1);m(x,_,"uniform sampler2D t;void main(){vec2 q=clamp(u,vec2(.0006),vec2(.9994))*.5;gl_FragColor=vec4(texture2D(t,q+vec2(0.,.5)).r,texture2D(t,q+.5).r,texture2D(t,q).r,texture2D(t,q+vec2(.5,0.)).r);}",{t:{value:w}}),w.dispose(),b.close?.()}),r.setRenderTarget(d),r.autoClear=p,f.geometry.dispose(),{mic:v.texture,stk:g.texture,mac:x.texture}}var Gx=(r,t)=>r<424?[0]:r>=1262&&r<t.tunnel[1]?[-4.6,0,4.6]:[-3.3,3.3];function Wx(r,t,e){let i=e>=r.L+2?1:2,n=Math.ceil(r.L/i)+1,s=32,a=new Uint8Array(s*n*4),o=(c,f)=>t(c,f)*.55+t(c*2.13+7,f*2.13+7)*.28+t(c*4.4+3,f*4.4+3)*.17;for(let c=0;c<n;c++){let f=c*i,u=Gx(f,r);for(let h=0;h<s;h++){let d=(h/(s-1)*2-1)*kr/2,p=0;for(let v of u)for(let g of[-.78,.78])p+=Math.exp(-(((d-v-g)/.34)**2));p=Math.min(1,p);let m=(c*s+h)*4;a[m]=255*rt(o(d*.23,f*.11)+p*.07),a[m+1]=255*p,a[m+2]=255*rt(t(d*.31+40,f*.052+9)*.6+t(d*.9+4,f*.21+30)*.4),a[m+3]=255*rt(t(d*.5+80,f*.09+50)*.62+t(d*1.4+14,f*.4+20)*.38)}}let l=new Li(a,s,n);return l.magFilter=l.minFilter=Te,l.wrapS=l.wrapT=Ii,l.needsUpdate=!0,{t:l,n,st:i}}function qx(){let t=Ni(5151),e=new Uint8Array(256*256*4);for(let n=0;n<e.length;n++)e[n]=t()*256;let i=new Li(e,256,256);return i.wrapS=i.wrapT=Vi,i.magFilter=Te,i.minFilter=ei,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Bd({C:r,A:t,mats:e,rlm:i,rows:n,nx:s,REFL:a,PRE:o,nsv:l,max:c}){let f=new Float32Array(r.pots.length*4);r.pots.forEach((g,x)=>{g&&f.set([g.x,g.s,g.r,g.k],x*4)});let u=new Li(f,r.pots.length,1,ii,gi);u.needsUpdate=!0;let h=Wx(r,l,c),d=t.road,p={value:0},m={value:12},v=new kt({uniforms:{...tt,...e,rlm:{value:i},RN:{value:n},NX:{value:s},cr:{value:r.cross},ins:{value:new jt(...r.inside)},tun:{value:new jt(...r.tunnel)},und:{value:new jt(...r.under)},gap:{value:new jt(...r.gap)},fin:{value:r.finish},cell:{value:t.cell},mic:{value:d.mic},stk:{value:d.stk},mac:{value:d.mac},wlt:{value:h.t},wn:{value:new jt(h.n,h.st)},nzT:{value:qx()},mv:p,bN:m,potT:{value:u}},vertexShader:`varying vec2 vS;varying vec3 vW,vN;varying float vD,vHw,vTh;uniform highp sampler2D crs;void main(){vS=uv;vW=position;vN=normal;float t=clamp(uv.y/${Ze.toFixed(1)},0.,${r.N-2}.);vHw=texelFetch(crs,ivec2(int(t),1),0).z;vTh=texelFetch(crs,ivec2(int(t),0),0).w;vec4 m=viewMatrix*vec4(position,1.);vD=length(m.xyz);gl_Position=projectionMatrix*m;}`,fragmentShader:o+Si+Ca+a+`uniform sampler2DArray mA,mN,mic,stk,mac;uniform sampler2D rlm,atl,wlt,nzT;uniform highp sampler2D potT;uniform float RN,NX,wet,time,cubeP,fin,mv,bN;uniform float cr[4];uniform vec2 ins,tun,gap,und,wn;uniform vec4 cell;varying vec2 vS;varying vec3 vW,vN;varying float vD,vHw,vTh;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
// four independent smooth noises, c cells to the metre, filtered by the card
vec4 nz(vec2 p){vec2 q=p-.5,i=floor(q),f=q-i;f=f*f*(3.-2.*f);return textureGrad(nzT,(i+f+.5)/256.,dFdx(p)/256.,dFdy(p)/256.);}
float bx(float x,float c,float w){float f=fwidth(x)*.75+.002;return smoothstep(w+f,w-f,abs(x-c));}
float ln(float d,float w,float f){return clamp((w+f-d)/(2.*f),0.,1.)*min(1.,w/f);}
float lip(float x,float a,float b){return -.64+.41*sin(x*(1.7-a*.4)+.3+a*1.8)+.27*sin(x*(4.1-a*.4)+1.2-a*.8)+.13*sin(x*(9.7+a*1.6)+.5+a)+.06*sin(x*(23.-a*2.)+a*2.);}
vec2 rings(vec2 p,float t){vec2 n=vec2(0.);for(int k=0;k<3;k++){vec2 q=p*(5.+float(k)*2.3)+float(k)*17.3;vec2 i=floor(q);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=i+vec2(x,y);float h=h1(c);float T=t*(1.1+h)+h*13.;float f=fract(T);vec2 o=vec2(h1(c+floor(T)*.37),h1(c+floor(T)*.71+9.))+c-q;float d=length(o);float r=f*1.15;float a=(1.-f)*(1.-f)*smoothstep(.16,0.,abs(d-r));n+=normalize(o+1e-4)*a*sin((d-r)*34.);}}return n;}
// a rough face catches grazing light on the slopes that lean towards it
float rel(float mu,float v){return .5*(mu+sqrt(mu*mu+.637*v));}
struct Rd{vec3 a;vec3 n;vec3 w;float r;float rw;float pw;float v;float mir;};
void rl(Rd M,vec3 V,vec3 g,vec3 L,vec3 E,float sz,float d,inout vec3 di,inout vec3 sp){float ng=dot(g,L);if(ng<=-.02)return;E*=smoothstep(-.02,.03,ng);float ns=rel(dot(M.n,L),M.v*.5*(1.-ng*ng)),nw=max(dot(M.w,L),0.),w=clamp(sz/(2.*d),0.,.4);vec3 H=normalize(V+L);float vh=max(dot(V,H),0.),F=.02+.98*pow(max(1.-vh,0.),5.);
 di+=E*mix(ns,nw*.35+ns*.30,M.pw);float a=M.r*M.r,a1=min(1.,a+w),q=a/a1;sp+=E*(1.-M.pw)*.55*ns*PI*min(D_G(a1,max(dot(M.n,H),0.))*q*q*V_S(a1,max(ns,.02),max(dot(M.n,V),.04)),30.)*(F+.02);
 float b=M.rw*M.rw,b1=min(1.,b+w),q2=b/b1;sp+=E*M.pw*nw*PI*min(D_G(b1,max(dot(M.w,H),0.))*q2*q2*V_S(b1,max(nw,.02),max(dot(M.w,V),.04)),60.)*F;}
void main_();void main(){main_();gl_FragColor.rgb=min(max(gl_FragColor.rgb,vec3(0.)),vec3(220.));}
void main_(){float x=vS.x,s=vS.y,hw=vHw;if((s>gap.x-3.&&s<gap.x+3.&&s>gap.x+lip(x,0.,0.))||(s>gap.y-3.&&s<gap.y+3.&&s<gap.y-lip(x,1.,0.)))discard;
 vec3 V=normalize(cameraPosition-vW),g=normalize(vN);vec2 P=vec2(x,s);
 float tu=smoothstep(tun.x-1.,tun.x+1.,s)*smoothstep(tun.y+1.,tun.y-1.,s),of=step(ins.x,s)*step(s,ins.y),hy=step(1262.,s)*step(s,tun.x),al=step(s,424.),st=step(424.,s)*step(s,1262.),hb=step(tun.y,s)*(1.-of);
 vec3 X=vec3(cos(vTh),0.,sin(vTh)),Y=vec3(sin(vTh),0.,-cos(vTh));X=normalize(X-g*dot(X,g));Y=normalize(Y-g*dot(Y,g));
 vec2 dx=dFdx(P),dy=dFdy(P);float gx=max(length(vec2(dx.x,dy.x)),1e-5),gs=max(length(vec2(dx.y,dy.y)),1e-5),tap=mv/bN;
 vec4 T=texture2D(wlt,vec2((x/${kr}.+.5)*31./32.+.5/32.,(s/wn.y+.5)/wn.x));float rut=T.g,tone=T.b;
 float blk=floor(s/${Da}.),hf=h1(vec2(blk,3.7)),fl=hf<.5?-1.:1.,lay=al>.5?0.:st>.5?1.:hy>.5?(h1(vec2(blk,9.1))<.6?2.:3.):tu>.5?3.:(h1(vec2(blk,5.3))<.72?4.:1.);
 vec2 um=vec2(x*fl/${kr}.+.5,s/${Da}.),mx=vec2(dx.x*fl/${kr}.,dx.y/${Da}.),my=vec2(dy.x*fl/${kr}.,dy.y/${Da}.);vec4 M=textureGrad(mac,vec3(um,lay),mx,my);
 float so=(M.a-.5)*2.,E0=0.;vec3 lm=texture2D(rlm,vec2((x/hw*.5+.5)*(NX-1.)/NX+.5/NX,(s+.5)/RN)).rgb;
 if(cubeP>.5){float a0=.055*(1.+so*.8)*mix(1.,.55,step(.5,M.b))*(.8+.5*tone);gl_FragColor=vec4(aerial(vec3(1.,.985,.96)*a0*7.5*lm*.55,vD),min(1.,1./max(vD,1.)));return;}
 vec4 n1=nz(P*vec2(3.1,3.1)),n2=nz(P*vec2(23.,23.)+31.);
 // ---- cracks, sealing, relaid panels: distance fields with their own slopes
 vec2 gc=vec2(0.),gt=gc,gp=gc;float nearK=smoothstep(60.,30.,vD);if(nearK>0.){const float e=.014;vec4 a=textureGrad(mac,vec3(um+vec2(e/${kr}.,0.),lay),mx,my)-M,b=textureGrad(mac,vec3(um+vec2(0.,e/${Da}.),lay),mx,my)-M;a*=fl;gc=vec2(a.r,b.r)*.1/e;gt=vec2(a.g,b.g)*.1/e;gp=vec2(a.b,b.b)*.1/e;}
 float sc=M.r*.1-.02+(n2.r-.5)*.0075,cw=.0035+.0045*n1.g,fc=.0016+.5*(abs(gc.x)*gx+abs(gc.y)*(gs+tap))+.5*(1.-nearK)*(gx+gs*.3);float ck=ln(max(sc,0.),cw,fc)*(1.-of);
 float sT=(.5-M.g)*.1+.020+(n2.g-.5)*.022,fT=.003+.6*(abs(gt.x)*gx+abs(gt.y)*(gs+tap)),ta=smoothstep(fT,-fT,sT)*(1.-of);float sP=(.5-M.b)*.1+(n2.b-.5)*.008,fP=.003+.6*(abs(gp.x)*gx+abs(gp.y)*(gs+tap)),pa=smoothstep(fP,-fP,sP)*(1.-of);
 // paving joints run the whole length between the lanes, opened by frost and half of them sealed
 {float jx=(hy+tu>.5?hw*.31+.16:al>.5?1.9:.21),j0=(nz(vec2(s*.11,7.)).r-.5)*.22+(nz(vec2(s*.9,3.)).g-.5)*.05,dj=hy+tu>.5?abs(abs(x)-jx-j0):abs(x-jx-j0),k=smoothstep(.34,.52,nz(vec2(s*.06,19.)).b)*(1.-of);ck=max(ck,ln(max(dj+(n2.r-.5)*.006,0.),cw,.0015+gx*.6)*k);float se=smoothstep(.50,.56,nz(vec2(s*.05,29.)).a)*k;ta=max(ta,smoothstep(gx+.004,-gx-.004,dj-.017-(n1.b-.5)*.018)*se);}
 ck*=1.-ta*.85;
 // ---- the stones. two courses laid over each other so the tile never shows; smeared copies take over when the road outruns the shutter
 float rv=smoothstep(.50,.78,T.a*.85+rut*.10+(al+hb)*.12+smoothstep(.075,.0,sc)*.30+(n1.a-.5)*.35-pa*.22-tu*.12);
 vec2 ua=P/${Ti},ub=mat2(.7986,.6018,-.6018,.7986)*P/${(Ti*1.13).toFixed(3)}+.37;float L0=pa>.5?1.:0.;vec4 a0=textureGrad(mic,vec3(ua,L0),dx/${Ti},dy/${Ti}),b0=textureGrad(mic,vec3(ub,L0>.5?1.:2.),mat2(.7986,.6018,-.6018,.7986)*dx/${(Ti*1.13).toFixed(3)},mat2(.7986,.6018,-.6018,.7986)*dy/${(Ti*1.13).toFixed(3)});
 float wr=clamp((rv*1.35-.18+(b0.b-a0.b)*.55)*3.2,0.,1.);vec2 sa=a0.rg*3.-1.5,sb=(b0.rg*3.-1.5)*mat2(.7986,.6018,-.6018,.7986);vec2 sl=mix(sa,sb,wr);float h=mix(a0.b,b0.b,wr),lu=mix(a0.a,b0.a,wr),V0=mix(L0>.5?.043:.137,L0>.5?.043:.162,wr);lu=pow(lu,2.2)*.5;
 float fp=log2(sqrt(gx*gs)/${(Ti/hf).toFixed(7)}+1.),lost=smoothstep(.6,3.6,fp),sk=.8*smoothstep(1.6,6.,tap/gs)*smoothstep(3.6,1.6,log2(gx/${(Ti/hf).toFixed(7)}+1.));
 if(sk>.01){vec4 k=textureGrad(stk,vec3(x/${Ti},s/${Ti},L0),vec2(dx.x,0.)/${Ti},vec2(dy.x,0.)/${Ti}),k2=textureGrad(stk,vec3(x/${Ti}*.37+.21,s/${Ti}*.5,wr>.5?2.:L0),vec2(dx.x,0.)/${Ti}*.37,vec2(dy.x,0.)/${Ti}*.37);vec4 z=(k+k2-1.)*.55;sl=mix(sl,vec2(z.r*1.3,0.),sk);float hm=L0>.5?.43:mix(.49,.38,wr);h=mix(h,hm+z.g*.40,sk);lu=mix(lu,(L0>.5?.045:.099)*(1.+z.b*1.7),sk);lost=mix(lost,.8,sk);}
 float hs=mix(.16,.05,lost);
 // ---- what is laid over them
 float a1=1.;vec3 a=lu*mix(vec3(.93,.98,1.05),vec3(1.05,1.,.93),smoothstep(.05,.16,lu));a*=1.+rut*.16*(1.-pa);a*=(.80+.24*tone)*(.93+.14*n1.r)*mix(1.,.72,hy);float r=mix(.82,.70,rut);vec2 big=vec2(0.);
 // no two metres alike: where the mortar still closes the surface it is dark and smooth, where it has gone the stones stand out
 float w1_=nz(P*vec2(.52,.13)+90.).r,w2_=nz(P*vec2(1.5,.37)+70.).g,w3_=nz(P*vec2(4.6,1.7)+13.).b,w4_=nz(P*vec2(13.,8.)+41.).a,ex=smoothstep(.30,.72,w1_*.42+w2_*.28+w3_*.20+w4_*.10+(T.a-.5)*.40-rut*.15),kc=mix(.10,1.,ex*ex)*(1.-.62*sk);
 float lcx=hy+tu>.5?abs(mod(x+2.3,4.6)-2.3):al>.5?abs(x):abs(abs(x)-3.3),oil=exp(-lcx*lcx*4.2)*smoothstep(.25,.75,w2_*.6+w1_*.4)*(1.-of),rub=smoothstep(.60,.82,nz(vec2(x*6.3+5.,s*.037)).r*.75+w3_*.25)*smoothstep(.15,.7,rut)*(1.-of);
 // crushed stone standing in black bitumen: pale, grey and dark chips, each its own shade, thinning into an even salt-and-pepper with distance
 {vec4 s1=nz(P*vec2(92.,92.)+3.),s2=nz(P*vec2(54.,54.)+57.),s3=nz(P*vec2(128.,128.)+21.);float kf=1.-.40*pa,m1=smoothstep(.50,.66,s1.r),m2=smoothstep(.60,.72,s2.r),m3=smoothstep(.52,.70,s3.r);vec3 bit=vec3(.021,.0215,.0225)*(.75+.5*n2.b);vec3 c1=mix(vec3(.060,.062,.065),vec3(.205,.205,.20),s1.g*s1.g*1.5),c2=mix(vec3(.066,.067,.069),vec3(.235,.23,.22),s2.g*s2.g*1.4),c3=vec3(.095,.097,.10)*(.5+s3.g);vec3 mx=mix(bit,a*.52+.008,.42);mx=mix(mx,vec3(.050,.051,.053)*(.7+.6*w3_),.30*(1.-ex));mx=mix(mx,c3,m3*.40*kc);mx=mix(mx,c1,m1*.66*kf*kc);mx=mix(mx,c2,m2*.62*kf*kc);
  a=mix(a,mx,(1.-of)*mix(.88,.70,tu));float st1=max(m1,m2*.9);h=mix(h,h*.62+st1*.42*mix(.35,1.,ex),(1.-lost)*.8);sl*=mix(.45,1.,ex);sl+=((s1.ba-.5)*m1*1.3+(s2.ba-.5)*m2*.9+(n2.rg-.5)*.5)*kc*smoothstep(26.,8.,vD);
  a*=mix(.70,1.14,ex)*(1.-.34*oil)*(1.-.36*rub)*(.86+.28*w3_);r=mix(r,r-.20,(1.-ex)*.8);r-=.10*oil+.08*rub;}
 float edge=smoothstep(hw-1.5,hw-.25,abs(x));a=mix(a,vec3(.040,.037,.032)*(.7+.6*n1.g),edge*smoothstep(.35,.75,n1.g*.5+tone*.6)*.75*(1.-of));
 float dk=clamp(-so,0.,1.),lt=clamp(so,0.,1.);a*=1.-dk*.42;a+=lt*vec3(.014,.0135,.012);r=mix(r,.48,smoothstep(.12,.5,dk)*(1.-pa*.6));
 {float w1=smoothstep(.016,.0,abs(sP));big+=gp*w1*.22*(1.-ta);float w2=smoothstep(.014,.0,abs(sT));big+=gt*w2*.30;float w3=smoothstep(.013,.002,sc)*(1.-ta);big+=-gc*w3*.55;}big*=nearK;
 a=mix(a,vec3(.016,.0165,.017)*(.7+.7*n2.a),ta);r=mix(r,.36,ta);sl*=1.-ta*.86;h=mix(h,.56+(n1.r-.5)*.3,ta);a*=1.-ck*.86;r=mix(r,.95,ck);h-=ck*.55;
 // ---- paint: thick when new, now chipped off the high stones, cracked and greyed by tyres
 float wear=smoothstep(.30,.62,nz(P*vec2(1.7,.45)).r*.42+n1.b*.26+n2.a*.20+.16-rut*.20),chip=smoothstep(.98,.60,h+(n2.b-.5)*.22+(1.-wear)*.42),lnp=0.;vec3 pc=vec3(.50,.50,.475)*(.66+.34*n1.r)*(.82+.30*tone);
 if(of<.5){float d1=step(fract(s/20.),.4),jt=(n2.r-.5)*.012;float xx=x+jt;lnp=max(bx(xx,hw-.52,.072),bx(xx,-hw+.52,.072));if(hy>.5)lnp=max(lnp,max(bx(xx,hw*.31,.072),bx(xx,-hw*.31,.072))*d1);else if(tu>.5)lnp=max(lnp,max(bx(xx,hw*.31,.072),bx(xx,-hw*.31,.072)));else if(st>.5)lnp=max(lnp,bx(xx,0.,.072)*step(fract(s/10.),.5));else if(hb>.5)lnp=max(lnp,bx(xx,0.,.072)*d1);
  for(int i=0;i<4;i++){float q=s-cr[i];if(abs(q)<4.){float z=bx(q,0.,1.9)*smoothstep(.02,-.02,abs(fract(x/.9)-.5)-.25)*step(abs(x),hw-.6);lnp=max(lnp*step(2.4,abs(q)),z);lnp=max(lnp,bx(q,-3.2,.15)*step(x,hw-.6));}}
  float fq=s-fin;if(abs(fq)<1.2){float c=step(.5,fract(floor((x+20.)/.6)*.5+floor((fq+1.2)/.6)*.5));lnp=max(lnp,c*step(abs(x),hw-.3));}}
 float pn=lnp*mix(chip,.30+.55*wear,max(lost,sk))*(1.-ck*.9)*(1.-ta)*(1.-pa*.92*step(.12,fract(blk*.37)));a=mix(a,pc*(1.-dk*.6),pn);sl*=1.-pn*.62;h=mix(h,h*.5+.36,pn);r=mix(r,.52,pn);
 // ---- ironwork and concrete at the sides
 float mt=0.,mh=0.;if(al+st>.5){float gw=.36,gu=smoothstep(-.004-gx*.6,.004+gx*.6,abs(x)-hw+gw);if(gu>.01){vec2 cu=vec2(abs(x)-hw,s)/3.;vec3 c1=textureGrad(mA,vec3(cu,0.),dx/3.,dy/3.).rgb,c2=textureGrad(mN,vec3(cu,0.),dx/3.,dy/3.).rgb;float jl=ln(abs(fract(s/.6)-.5)*.6-.0,0.,1.);jl=ln(abs(fract(s/.6+.5)-.5)*.6,.005,.002+gs*.5+tap*.5);a=mix(a,c1*.72*(.6+.5*tone)*(1.-.75*jl),gu);sl=mix(sl,(c2.xy*2.-1.)*.5,gu);h=mix(h,.42+.25*c2.b,gu);r=mix(r,.78,gu);pn*=1.-gu;ck*=1.-gu;ta*=1.-gu;big*=1.-gu;
    float gq=fract(s/24.+.31)*24.-12.;if(abs(gq)<.30){float ba=smoothstep(.30,.22,abs(fract((gq+.3)/.055)-.5))*step(abs(gq),.28);a=mix(a,mix(vec3(.004),vec3(.055,.052,.050),ba),gu);mt=gu*ba;h=mix(h,ba*.7,gu);r=mix(r,.42,gu);}}}
 float jt=hy*step(abs(fract(s/36.)*36.-18.),.75);if(jt>.5){float q=fract(s/36.)*36.-18.,f=gs*.6+tap*.5+.002,pl=clamp((.12+f-abs(q))/(2.*f),0.,1.),pt=step(.5,fract(x/.24+step(0.,q)*.0)),te=abs(q-(abs(fract(x/.24)-.5)*4.-1.)*.045),op=ln(te,.010,f*.6+.002);a=mix(a,vec3(.050,.050,.050)*(.6+.8*n1.g),pl);a=mix(a,vec3(.11,.055,.03)*.6,pl*smoothstep(.55,.8,n1.r*.6+n2.g*.4)*.7);a*=1.-op*.95;mt=max(mt,pl*(1.-op));r=mix(r,.40,pl);sl=mix(sl,(n2.rg-.5)*.12,pl);h=mix(h,.62-op,pl);pn*=1.-pl;ta*=1.-pl;float ap=smoothstep(.42,.38,abs(q))*(1.-pl);a=mix(a,a*.55,ap);}
 if(al+st>.5){vec2 mc=vec2((h1(vec2(floor(s/23.),3.))-.5)*hw*1.1,floor(s/23.)*23.+11.),q=(P-mc)/.32;float d=length(q);if(d<1.9){float f=(gx+gs+tap)*2.;float ring=smoothstep(1.62+f,1.55-f,d+(n1.r-.5)*.12);a=mix(a,vec3(.026)*(.7+.6*n2.r),ring);h=mix(h,.5+(h-.5)*.5,ring);sl*=1.-ring*.5;pn*=1.-ring;float iro=smoothstep(1.+f,1.-f,d);if(iro>0.){vec4 m=textureGrad(atl,cell.xy+(clamp(q,-1.,1.)*.485+.5)*cell.zw,dx/.32*.485*cell.zw,dy/.32*.485*cell.zw);vec3 ir=m.rgb*vec3(.40,.375,.35)*(.72+.42*n2.r)*(.80+.40*nz(P*vec2(61.,57.)).g);ir=mix(ir,vec3(.075,.040,.022)*(.6+.8*n2.g),smoothstep(.50,.74,n1.r*.6+n2.b*.4)*.55*(1.-m.g*.5));a=mix(a,ir,iro);r=mix(r,.93,iro);mh=iro;h=mix(h,.35+m.g*.8,iro);sl=mix(sl,vec2(dFdx(m.g),dFdy(m.g))*1.2,iro);}float cl=ln(abs(d-1.03)*.32,.007,f*.16+.0015);a*=1.-cl*.9;h-=cl*.5;}}
 if(of>.5){ // a slab poured last month: open, dusty concrete with day joints, trowel swirls, form stains, lorry mud and sawdust. nothing on it is polished
  vec3 c1=textureGrad(mA,vec3(P/3.1,1.),dx/3.1,dy/3.1).rgb,c2=textureGrad(mA,vec3(P.yx/1.37+.31,1.),dy.yx/1.37,dx.yx/1.37).rgb,b1=textureGrad(mA,vec3(P/4.3,2.),dx/4.3,dy/4.3).rgb;vec3 k1=textureGrad(mN,vec3(P/3.1,1.),dx/3.1,dy/3.1).rgb,k2=textureGrad(mN,vec3(P/1.1,2.),dx/1.1,dy/1.1).rgb;
  float bay=h1(vec2(floor(s/5.),floor((x+8.)/4.))),lo=nz(P*vec2(.21,.17)+5.).r*.6+nz(P*.83).g*.4;{vec3 cc=mix(c1,c2,.5);float cl=dot(cc,vec3(.3,.59,.11));cl=.140*pow(max(cl,.02)/.30,.45);a=vec3(cl)*vec3(.985,1.,1.005)*(.93+.10*bay)*(.88+.24*lo)*(.90+.20*n2.g)*(.94+.12*n1.r);}r=.93;h=.62+(n2.b-.5)*.40+(k1.b-.5)*.2;sl=(k1.rg*2.-1.)*-.55+(k2.rg*2.-1.)*-.45+(n2.rg-.5)*.9;big=vec2(0.);mt=0.;pn=0.;V0=.10;
  float pit=smoothstep(.70,.82,nz(P*vec2(5.3,5.9)).r)*nearK;a*=1.-pit*.22;h-=pit*.3;
  float jy=abs(fract(s/5.)-.5)*5.,jx=abs(fract((x+8.)/4.)-.5)*4.,jl=max(smoothstep(2.488-gs*.6-tap*.4,2.494+gs*.6+tap*.4,jy),smoothstep(1.988-gx*.6-tap*.4,1.994+gx*.6+tap*.4,jx));a*=1.-jl*.72;h-=jl*.5;
  float cw=abs(nz(P*vec2(.27,.23)+11.).r-.5),cr2=smoothstep(.006+gx*.12,.001,cw)*smoothstep(.45,.6,nz(P*.11).g)*nearK;a*=1.-cr2*.65;
  // lorry mud: a trodden film over most of the lane, thick where the wheels ran, with the tread still printed in it
  float e1=nz(P*vec2(1.7,.8)).r*.5+nz(P*vec2(5.1,3.7)).g*.3+n1.r*.2,film=smoothstep(.36,.74,nz(vec2(x*.31,s*.055)+3.).g*.62+e1*.42);
  float trk=0.,trd=0.;for(int i=0;i<3;i++){float fi=float(i),c=(fi-1.)*2.9+1.5*sin(s*.043+fi*2.1)+.5*sin(s*.11+fi*4.),q=abs(abs(x-c)-.92),b=smoothstep(.27+.05*(e1-.5),.17,q)*smoothstep(.30,.50,nz(vec2(s*.05+fi*9.,fi)).r+.22);trk=max(trk,b);trd=max(trd,b*smoothstep(.10,.03,abs(fract(s/.17+q*2.2*(mod(fi,2.)*2.-1.))-.5)-.17));}
  vec3 mc=b1*vec3(.50,.40,.295)*(.55+.75*n2.a);float lum=dot(mc,vec3(.33));mc=mix(vec3(.088,.070,.052),mc,.35)*(.75+.5*e1);
  a=mix(a,mix(a*vec3(.62,.555,.47),mc,.42),film*.92);a=mix(a,mc*(.80+.5*trd),trk*.93);h=mix(h,.60+.34*trd+(n2.a-.5)*.4,trk);sl=mix(sl,(n2.rg-.5)*1.7,max(trk,film*.35));
  // clods dropped off the tyres, grit, grey slurry that ran out under the forms, rust from bars left lying
  float cl2=smoothstep(.655,.70,nz(P*vec2(7.3,6.1)+31.).r)*smoothstep(.30,.62,film+trk);a=mix(a,mc*.72,cl2*.9);h+=cl2*.35;
  float sp=nz(P*vec2(.61,.37)+17.).r*.65+nz(P*3.1+5.).r*.35,sl2=smoothstep(.635,.665,sp);a=mix(a,vec3(.150,.148,.142)*(.72+.5*n2.b),sl2*.50*(1.-trk)*(1.-film*.6));a*=1.-.18*smoothstep(.022,.0,abs(sp-.637))*nearK;
  float ru=smoothstep(.66,.80,nz(vec2(x*.9,s*.23)+41.).g)*smoothstep(.3,.7,n1.g);a=mix(a,vec3(.155,.062,.026)*(.6+.8*n2.r),ru*.42);
  // sawdust in drifts, chips and offcuts underfoot
  float sd=smoothstep(.46,.72,nz(P*vec2(.38,.21)+57.).b*.62+nz(P*vec2(4.7,3.3)).r*.38+.10*smoothstep(4.,6.6,abs(x)));a=mix(a,vec3(.240,.170,.095)*(.55+.8*n2.g),sd*(.34+.34*n2.a)*(1.-trk*.7));
  for(int k=0;k<2;k++){float cs=k==0?.115:.31;vec2 q=P/cs+float(k)*13.7,id=floor(q);vec4 rr=vec4(h1(id),h1(id+17.),h1(id+31.),h1(id+47.));if(rr.x<(k==0?.16+.40*sd:.07+.10*sd)){vec2 f=(fract(q)-.5-(rr.yz-.5)*.45)*cs;float an=rr.w*6.28;f=mat2(cos(an),-sin(an),sin(an),cos(an))*f;vec2 hs2=cs*vec2(.13+.20*rr.y,.030+.055*rr.z);float d=max(abs(f.x)-hs2.x,abs(f.y)-hs2.y),fw2=(gx+gs*.6+tap*.3)*.7+.0006,m=smoothstep(fw2,-fw2,d);a*=1.-.45*smoothstep(.012,.0,abs(d))*(1.-m)*nearK;a=mix(a,mix(vec3(.40,.285,.165),vec3(.23,.155,.085),rr.w)*(.7+.5*n2.r),m*min(1.,hs2.y*2.6/(gs+gx+.0005)));h=mix(h,1.05,m);}}
  r=mix(r,.96,max(sd,cl2)*.7);r=mix(r,.80,trk*.6);}
 // ---- potholes: the mat has gone, the broken-stone base shows, the rim is snapped and the web of cracks around it is the next piece to go
 float hole=0.,pool=0.;{vec4 po=texelFetch(potT,ivec2(clamp(int(s/12.),0,textureSize(potT,0).x-1),0),0);if(po.z>0.){vec2 q=P-po.xy;q.y/=1.45;float d=length(q);if(d<po.z*2.4+.3){float an=atan(q.y,q.x),rr=po.z*(1.+.20*sin(an*2.+po.w)+.13*sin(an*5.+po.w*2.3)+.07*sin(an*11.+po.w*5.1)),e=d-rr+(n2.r-.5)*.045+(n1.r-.5)*.08,f=.004+(gx+gs*.7+tap*.4)*.6;hole=smoothstep(f,-f,e);float dp=smoothstep(0.,-.17,e);vec2 dr=q/max(d,.01);
   float web=ln(abs(nz(P*7.+po.w).r-.5)*.16,.004,.004+gx)*smoothstep(.40,.03,e)*(1.-hole);a*=1.-web*.80;h-=web*.45;float sag=smoothstep(.42,.0,e)*(1.-hole);big+=dr*.10*sag;h-=sag*.12;a*=1.-.38*smoothstep(.16,.0,e)*(1.-hole);
   float rim=smoothstep(.030+f,.0,abs(e+.012));vec4 gv=nz(P*vec2(31.,31.)+7.);vec3 bs=vec3(.082,.074,.064)*(.12+2.4*gv.r*gv.g);a=mix(a,bs*(1.-.62*dp),hole);a=mix(a,vec3(.13,.128,.122)*(.5+gv.b),rim*.30*nearK);sl=mix(sl,(gv.rg-.5)*1.5,hole*(1.-sk));big+=dr*1.5*smoothstep(-.10,-.02,e)*smoothstep(f,-f,e);r=mix(r,.92,hole);h=mix(h,.40-dp*.62+gv.a*.22,hole);lost*=1.-hole*.4;pool=dp*hole;pn*=1.-hole;ta*=1.-hole;}}}
 // ---- water: every surface is damp, but it only stands below a level, so stones, seams and wheel paths break it up
 float cov=smoothstep(und.x-2.,und.x+10.,s)*smoothstep(und.y+2.,und.y-10.,s),q1=min(s-tun.x,tun.y-s),carry=tu*exp(-max(q1,0.)*.011)*(.35+.65*rut);float dmp=wet*(1.-of*.62)*mix(1.,.20+.8*carry,tu)*(1.-cov*.34);
 float kerb=(al+st)*smoothstep(hw-.75,hw-.06,abs(x)),lv=mix(.14,.32,tone)+(n1.g-.5)*.16+(n1.r-.5)*.12+smoothstep(.54,.70,T.r)*.74+rut*.05+kerb*.34+smoothstep(.02,.0,sc)*.10-pa*.05-ta*.02;lv+=((w1_-.5)*.34+(w2_-.5)*.26+(w3_-.5)*.14)*(1.-tu)-.02;lv=mix(lv,max(lv,.52),pool);lv=mix(lv,-.4+carry*.72,tu);lv=lv-cov*.22-(1.-wet)*1.2-mt*.1;lv=mix(lv,-.22+(lv-.3)*.30+.86*smoothstep(.60,.80,nz(P*vec2(.21,.06)+9.).r*.8+nz(P*vec2(1.3,.7)).g*.2),of);
 float dep=lv-h-(n2.b-.5)*.05,wd=max(hs,.03+.10*sk),pw=smoothstep(-wd,wd,dep)*step(.01,wet);float deep=smoothstep(.10,.42,lv-.62);
 a*=mix(1.,mix(.40,.66,max(pn,mt)),dmp);a=mix(a,vec3(dot(a,vec3(.3,.59,.11)))*vec3(1.05,1.,.92),.5);a*=mix(1.,.45+1.1*nz(P*vec2(52.,52.)).r,.40*kc*(1.-pn*.7));a*=(.88+.24*nz(P*vec2(9.,7.)).b)*mix(.60,.82,max(pn,mt));a*=1.-pw*.30;float rs=mix(r,max(.46,r*.74),dmp*.8);
 float vr=V0*lost*(1.-pn*.6)*(1.-ta*.9)+.004;vr*=mix(1.,.55,dmp);rs=clamp(sqrt(sqrt(rs*rs*rs*rs+1.6*vr)),.05,1.);rs=mix(rs,.94,mh);pw*=1.-mh*.94;
 vec2 wv=(nz(P*vec2(1.3,.8)+11.).rg-.5)*.012+(nz(P*4.2+5.).ba-.5)*.014*(1.-deep*.6);if(pw>.05&&vD<20.&&wet>.3&&tu<.5)wv+=rings(P,time)*.085*smoothstep(20.,4.,vD)*(1.-sk*.8);
 float rw=mix(.13,.055,deep)+.05*lost;vec3 n=normalize(g-X*(sl.x+big.x)-Y*(sl.y+big.y)),nw=normalize(g-X*(wv.x+big.x*.12)-Y*(wv.y+big.y*.12));
 {float f2=length(fwidth(nw));rw=sqrt(sqrt(rw*rw*rw*rw+min(.05,f2*f2*.3)));}
 // ---- light
 vec3 E=lm;float ao=1.;vec3 Ld=vec3(0.);float Lw=1e-4;
 if(vD<70.){for(int i=0;i<4;i++){if(i>=kN)break;vec3 l=kL[i].xyz-vW;float d2=dot(l,l),d=sqrt(d2);l/=d;float cn=max(dot(-l,kD[i].xyz),0.)*max(dot(g,l),0.);if(cn<=0.)continue;float sh=vD<60.?shd(i,vW,g):1.,I=dot(kC[i],vec3(.3,.55,.15))*cn/(d2+.25);Ld+=l*I*sh;Lw+=I;if(sh<1.)E-=kC[i]*cn/(d2+.25)/PI*(1.-sh);}E=max(E,vec3(0.));ao=occ(vW,g);E*=ao;}
 // relief under the nearest lamps, sky light for the rest
 float dir=clamp(length(Ld)/Lw,0.,1.)*smoothstep(46.,18.,vD);vec3 Ln=normalize(Ld+g*1e-3);float vl=vr/.55;float bn=mix(1.,clamp(rel(dot(n,Ln),vl*.5)/max(dot(g,Ln),.22),.25,2.2),dir*.8);float cav=mix(mix(.52,1.,smoothstep(.10,.55,h)),1.,max(max(lost,pw),sk));vec3 o=a*7.5*E*bn*cav*mix(1.,.62,pw);
 Rd K;K.a=a;K.n=n;K.w=nw;K.r=rs;K.rw=rw;K.pw=pw;K.v=vr/.55;K.mir=0.;vec3 di=vec3(0.),sp=vec3(0.),sq=vec3(0.);
 if(vD<52.){for(int i=0;i<4;i++){if(i>=kN)break;vec3 l=kL[i].xyz-vW;float d2=dot(l,l),d=sqrt(d2);l/=d;float cn=max(dot(-l,kD[i].xyz),0.);if(cn<=0.||d>40.)continue;vec3 dd=vec3(0.);rl(K,V,g,l,kC[i]*cn/(d2+.25)*smoothstep(40.,26.,d),kL[i].w,d,dd,sq);}sq*=smoothstep(52.,34.,vD)*min(1.,dot(E,vec3(.4))*9.);}
 for(int i=0;i<2;i++){vec3 v=hp[i]-vW;float d2=dot(v,v),d=sqrt(d2);v/=d;float c=dot(-v,hd[i]),k=hi[i]*(smoothstep(.86,.985,c)+.06*smoothstep(.2,.9,c));if(k<=.001)continue;vec3 e=hc*k*620./(d2+HB)*hsh(i,vW,g);rl(K,V,g,v,e,.22,d,di,sp);di+=e*pn*pow(max(dot(V,v),0.),24.)*1.6;}
 for(int i=0;i<2;i++){if(tl[i].w<=.001)continue;vec3 v=tl[i].xyz-vW;float d2=dot(v,v),d=sqrt(d2);rl(K,V,g,v/d,vec3(1.,.035,.045)*tl[i].w/(d2+.05),.2,d,di,sp);}
 if(blast.w>.01){vec3 v=blast.xyz-vW;float d2=dot(v,v),d=sqrt(d2);rl(K,V,g,v/d,blastC*blast.w*90./(d2+9.)*(shB>.5?shd(5,vW,g):1.),3.,d,di,sp);}
 o+=(di*a*7.5*.22+(sp*.6+sq*.5)*(1.-mh*.72))/PI;
 // ---- the street mirrored: sharp in the pools, a broad smear off damp stone
 vec3 dn=nw-g;vec2 off=vec2(dot(dn,normalize(cross(V,g))),-dot(dn,V-g*dot(V,g)))*vec2(.16,.30)*smoothstep(140.,6.,vD);float nv=max(dot(nw,V),.02),Fw=.02+.98*pow(max(1.-nv,0.),5.);vec2 ab=envAB(rs,max(dot(n,V),.04));float od=.45+.55*ao;
 vec3 r1=planar(off,rw),r2=planar(vec2(0.),min(rs,.62));o+=r1*Fw*pw*od*mix(.55,1.,deep)+r2*(mix(.04,.55,mt)*ab.x+ab.y)*(1.-pw)*od*mix(.20,.34,dmp)*mix(1.,3.,mt)*(1.-of*.6)*(1.-mh*.85);
 if(vD<40.)o*=tyre(vW,g);
 gl_FragColor=vec4(aerial(o,vD),min(1.,1./max(vD,1.)));}`});return v.userData={mv:p,bN:m},v}var ff=`attribute vec4 w4;uniform vec4 bar;uniform vec3 neck;uniform mat3 hR;uniform vec3 sway;uniform float time,wind;
void body(inout vec3 p,inout vec3 n){float s=sin(bar.x*w4.x),c=cos(bar.x*w4.x);vec2 q=p.xz-bar.yz;p.xz=vec2(q.x*c+q.y*s,-q.x*s+q.y*c)+bar.yz;p+=sway*w4.z;vec3 h=p-neck;p=mix(p,neck+hR*h,w4.y);n=normalize(mix(n,hR*n,w4.y));
 float f=w4.w*wind;if(f>.001){vec3 k=p*vec3(31.,23.,27.);p+=n*f*(.0065*sin(k.x+k.y+time*47.)+.0045*sin(k.z*1.7-k.y+time*71.));}}`,Xx=ff+"varying vec3 vW,vN,vO,vON,vR0;varying vec2 vU;varying float vA,vD,vHd;void main(){vec3 p=position,n=normal;vHd=w4.y;body(p,n);vU=uv;vA=1.;vO=position;vON=normal;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);vec4 m=viewMatrix*w;vD=length(m.xyz);gl_Position=projectionMatrix*m;}",Yx=`uniform float dk,cut;uniform sampler2D mC,mN,mO;uniform mat4 oM;uniform mat3 hR;varying float vHd;void main(){vec3 V=normalize(cameraPosition-vW),g=normalize(vN);vec3 q=texture2D(mO,vU).rgb;if(cut>0.&&(vO.y<cut||abs(vO.x)<.11))discard;vec3 a=texture2D(mC,vU).rgb;vec3 t=texture2D(mN,vU).rgb*2.-1.;t=vec3(t.x,t.z,-t.y);t=mix(t,hR*t,vHd);vec3 n=normalize(mat3(oM)*t);if(dot(n,V)<0.)n=normalize(n-V*dot(n,V)*1.03);if(dot(g,V)<0.)g=normalize(g-V*dot(g,V)*1.03);gN=g;
 float film;vec3 dw=vD<7.?mat3(oM)*drops(vO,vON,4.2,film)*smoothstep(7.,2.5,vD):vec3(0.);float sk=step(q.b,.24)*step(.16,q.b);Mt M;M.a=a;M.m=0.;float fw=length(fwidth(n));M.r=clamp(mix(q.g,q.g*.72,wet*.6),.12,1.);float cl=1.-step(.13,q.b);M.c=max(q.b*step(.3,q.b),wet*mix(.22,.045,cl));M.cr=mix(mix(.24,.10,q.b),.46,cl);M.o=min(1.,q.r*1.35);M.n=normalize(n+dw*.25);M.g=normalize(mix(n,g,.35)+dw*.30);M.r=sqrt(sqrt(min(1.,M.r*M.r*M.r*M.r+min(.16,fw*fw*.4))));M.cr=sqrt(sqrt(min(1.,M.cr*M.cr*M.cr*M.cr+min(.10,fw*fw*.3))));
 vec3 o=shade(M,vW,V,1.);o+=sk*a*vec3(.20,.035,.016)*(probe(-n)+probe(n))*M.o;o*=dk;gl_FragColor=vec4(aerial(o,vD),-min(1.,1./max(vD,1.)));}`,$x=ff+"attribute vec4 rb;attribute vec3 ca;attribute float eb;varying vec3 vW,vN,vO,vON,vC;varying vec2 vU;varying vec4 vR;varying float vA,vD,vE;void main(){vec3 p=position,n=normal;body(p,n);vU=vec2(0.);vC=ca*ca*4.;vR=rb;vA=rb.w;vE=eb*eb*32.;vO=position;vON=normal;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);vec4 m=viewMatrix*w;vD=length(m.xyz);gl_Position=projectionMatrix*m;}",Kx="uniform float dk;uniform mat4 oM;varying vec3 vC;varying vec4 vR;varying float vE;void main(){vec3 V=normalize(cameraPosition-vW),g=normalize(vN);if(dot(g,V)<0.)g=normalize(g-V*dot(g,V)*1.02);float film;vec3 dw=vD<7.?mat3(oM)*drops(vO,vON,4.2,film)*smoothstep(7.,2.5,vD):vec3(0.);float fw=length(fwidth(vN));Mt M;M.a=vC*(1.-.25*wet*(1.-vR.z));M.m=vR.y;M.r=vR.x;M.c=max(vR.z*(1.-vR.y),wet*.3);M.cr=mix(.20,.10,vR.z);M.o=min(1.,vA*1.3);M.g=normalize(g+dw*.35);M.n=normalize(g+dw*.2);M.r=sqrt(sqrt(min(1.,M.r*M.r*M.r*M.r+min(.18,fw*fw*.5))));vec3 o=shade(M,vW,V,1.);o*=dk;gl_FragColor=vec4(aerial(o,vD),-min(1.,1./max(vD,1.)));}",Zx=ff+"attribute vec3 tg;attribute vec2 ka;varying vec3 vW,vN,vO,vON,vT;varying vec2 vU;varying float vA,vD,vK;void main(){vec3 p=position,n=normal,t=tg;body(p,n);float k=min(ka.x*2.,1.);float br=step(1.5,ka.x*2.);float f=wind*k*k*(1.-br*.7);p+=(vec3(.0,.004,.012)+vec3(sin(time*39.+p.x*90.+p.y*40.),sin(time*31.+p.z*80.),sin(time*52.+p.x*60.))*.0045)*f;t=normalize(mix(t,hR*t,w4.y));vK=ka.x*2.;vA=ka.y;vU=uv;vO=position;vON=normal;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);vT=normalize(mat3(modelMatrix)*t);vec4 m=viewMatrix*w;vD=length(m.xyz);gl_Position=projectionMatrix*m;}",Jx=`uniform float dk;uniform sampler2D mH;varying vec3 vT;varying float vK;
void hl(vec3 T,vec3 N,vec3 V,vec3 L,vec3 E,float sh,inout vec3 o){vec3 H=normalize(L+V);vec3 T1=normalize(T+N*(.06+sh*.10)),T2=normalize(T+N*(-.10+sh*.12));float a=sqrt(max(0.,1.-pow(dot(T1,H),2.))),b=sqrt(max(0.,1.-pow(dot(T2,H),2.)));float nl=dot(N,L);float k=smoothstep(-.35,.45,nl);o+=E/PI*(vec3(.018,.0165,.017)*k+(vec3(.55)*pow(a,190.)+vec3(.13,.115,.12)*pow(b,34.))*k*(.5+.5*sh));}
void main(){vec4 h=texture2D(mH,vK>1.5?vec2(vU.x*.125+.0,vU.y):vU);if(vK<1.5&&h.a<.36)discard;vec3 V=normalize(cameraPosition-vW),N=normalize(vN),T=normalize(vT);if(dot(N,V)<0.)N=normalize(N-V*dot(N,V)*1.1);float sh=h.g*2.-1.;float ao=min(1.,vA*1.5);vec3 o=vec3(0.);
 for(int i=0;i<8;i++){if(i>=kN)break;vec3 l=kL[i].xyz-vW;float d2=dot(l,l),d=sqrt(d2);l/=d;float cn=kD[i].w>-1.?max(dot(-l,kD[i].xyz),0.):1.;float s=i<4?shd(i,vW,N):1.;hl(T,N,V,l,kC[i]*cn*s/(d2+.25)*ao,h.r,o);}
 for(int i=0;i<2;i++){vec3 v=hp[i]-vW;float d2=dot(v,v),d=sqrt(d2);v/=d;float c=dot(-v,hd[i]),k=hi[i]*(smoothstep(.86,.985,c)+.06*smoothstep(.2,.9,c));if(k>.001)hl(T,N,V,v,hc*k*620./(d2+HB)*hsh(i,vW,N)*ao,h.r,o);}
 if(blast.w>.01){vec3 v=blast.xyz-vW;float d2=dot(v,v);hl(T,N,V,normalize(v),blastC*blast.w*90./(d2+9.)*ao,h.r,o);}
 o*=.45+.75*h.r;vec3 R=reflect(-V,normalize(N+T*sh*.3));o+=(probe(N)*vec3(.022,.020,.021)+envS(R,.30)*.045*(.4+.8*h.r))*ao*(.5+.5*wet*1.3);o*=dk;gl_FragColor=vec4(aerial(o,vD),-min(1.,1./max(vD,1.)));}`;async function Hd(r){let t=await Ta(r.z),e=r.man,i={};for(let n of["b","s","h"]){let s=e[n],a=s.n,o=new Uint16Array(t,s.p[0],s.p[1]),l=new Int8Array(t,s.q[0],s.q[1]),c=new Float32Array(a*3),f=new Int8Array(a*4);for(let d=0;d<a;d++){let p=s.lo[0]+o[d*3]/65535*s.sc[0],m=s.lo[1]+o[d*3+1]/65535*s.sc[1],v=s.lo[2]+o[d*3+2]/65535*s.sc[2];c[d*3]=p,c[d*3+1]=v,c[d*3+2]=-m,f[d*4]=l[d*3],f[d*4+1]=l[d*3+2],f[d*4+2]=-l[d*3+1]}let u=new we,h=(d,p,m,v)=>u.setAttribute(d,new Kt(p,m,v));if(h("position",c,3),h("normal",f,4,!0),h("w4",new Uint8Array(t,s.w[0],s.w[1]),4,!0),s.u&&h("uv",new Uint16Array(t,s.u[0],s.u[1]),2,!0),s.uv&&h("uv",new Float32Array(t,s.uv[0],s.uv[1]),2),s.c&&(h("ca",new Uint8Array(t,s.c[0],s.c[1]),3,!0),h("rb",new Uint8Array(t,s.r[0],s.r[1]),4,!0),h("eb",new Uint8Array(t,s.e[0],s.e[1]),1,!0)),s.t){let d=new Int8Array(t,s.t[0],s.t[1]),p=new Int8Array(a*4);for(let m=0;m<a;m++)p[m*4]=d[m*3],p[m*4+1]=d[m*3+2],p[m*4+2]=-d[m*3+1];h("tg",p,4,!0),h("ka",new Uint8Array(t,s.k[0],s.k[1]),2,!0)}u.setIndex(new Kt(new Uint32Array(t,s.i[0],s.i[1]),1)),u.computeBoundingSphere(),i[n]=u}return{G:i,man:e}}var rc=class{constructor(t,e,i,n){let s=c=>new G(c[0],c[2],-c[1]),a=n.pivot;this.u={bar:{value:new ne(0,a.x,a.z,0)},neck:{value:s(t.man.neck)},hR:{value:new ie},sway:{value:new G},wind:{value:0},time:tt.time,dk:{value:.22},cut:{value:0},pr:{value:n.pr}};let o=()=>({...this.u,oM:{value:new Ee}}),l={side:se};this.m={b:vi(Yx,{...o(),mC:{value:e[i+"c"]},mN:{value:e[i+"n"]},mO:{value:e[i+"o"]}},{vs:Xx,...l}),s:vi(Kx,o(),{vs:$x,...l}),h:vi(Jx,{...o(),mH:{value:e.hair}},{vs:Zx,...l})},this.g={},this.head=t.man.bn[0][2]*3,this.cutY=i==="RA"?.9:.625;for(let c of["b","s","h"]){let f=new It(t.G[c],this.m[c]);f.layers.set(3),f.frustumCulled=!1,f.onBeforeRender=(u,h,d,p,m)=>{m.uniforms?.oM&&(m.uniforms.oM.value.copy(f.matrixWorld),m.uniformsNeedUpdate=!0)},c!=="h"&&f.layers.enable(4),n.susp.add(f),this.g[c]=f,c!=="h"&&(n.dz=n.dz||[]).push(ql(f))}this.E=new Tn,this.M=new Ee,this.yaw=0,this.nod=0}pose(t,e,i,n,s,a){this.u.bar.value.x=t,this.E.set(i,e,n,"YXZ"),this.u.hR.value.setFromMatrix4(this.M.makeRotationFromEuler(this.E)),this.u.wind.value=s,this.u.sway.value.set(a,0,0)}pov(t){this.u.dk.value=t?.8:.22,this.u.cut.value=t?this.cutY:0,this.g.h.visible=!t,this.g.s.visible=!t,this.g.b.geometry.setDrawRange(t?this.head:0,1/0)}};var uf=`uniform sampler2D mC,mN,mO;uniform vec3 tint;uniform vec4 sL[3];uniform vec3 sC[3];
vec3 own(Mt M,vec3 V){vec3 di=vec3(0.),sp=vec3(0.);for(int i=0;i<3;i++){if(sL[i].w<=0.)continue;vec3 v=(sL[i].xyz-vO);float d2=dot(v,v),d=sqrt(d2);vec3 L=normalize(mat3(oM)*v);lamp(M,V,L,sC[i]*sL[i].w/(d2+.012)*M.o,.10,d,di,sp);}return di/PI*M.a*(1.-M.m)*M.o+sp/PI*M.o;}`,df=Pd+`uniform mat4 oM;uniform float pc;
// what the rider's eye would hit from inside is cut away, the way the film's cockpit shots are framed
void cutP(vec3 p){if(pc>.1&&abs(p.x)<.136&&p.y>1.236&&p.y<1.346&&p.z<-.395&&p.z>-.492)discard;if(pc>.5&&((p.z<-.47&&p.y>.74+(-.47-p.z)*.10)||(p.y>1.385&&p.z<.40)||(p.z<-.30&&p.y>1.02&&abs(p.x)<.46&&pc<1.5)))discard;}
`,Vd=r=>df+uf+`void main(){cutP(vO);vec3 V=normalize(cameraPosition-vW),g=normalize(vN);if(dot(g,V)<0.)g=normalize(g-V*dot(g,V)*1.02);vec3 c=texture2D(mC,vU).rgb*tint;vec3 q=texture2D(mO,vU).rgb;vec3 nm=texture2D(mN,vU).xyz*2.-1.;
 float fw=length(fwidth(vN));vec3 n=bump(g,vW,vU,nm,1.);Mt M;M.a=c;M.m=q.b;M.r=clamp(q.g,.05,1.);M.o=min(1.,vA*1.25)*mix(1.,q.r,.8);M.g=g;
 float film;vec3 dr=stream(vO,vON,${r?"2.6":"3.4"},film);float open=smoothstep(.42,.80,vA)*smoothstep(9.,3.,vD);vec3 dw=mat3(oM)*dr*open;{float fl=film*open*air.y;M.a*=1.-.34*fl*(1.-M.m*.5);M.r=mix(M.r,.10,fl*.7);}
 ${r?"M.c=(1.-M.m)*smoothstep(.85,.45,q.g)*.95;M.cr=.085;M.g=normalize(g+(n-g)*.8+dw*.30);M.n=normalize(n+dw*.10);M.r=mix(M.r,M.r*.72,wet*.6);":"float we=wet*smoothstep(.45,.85,vA);M.c=we*.35*(1.-M.m*.6);M.cr=.16;M.n=normalize(n+dw*.22);M.r=clamp(mix(M.r,M.r*.62,we*.6),.06,1.);"}
 M.r=sqrt(sqrt(min(1.,M.r*M.r*M.r*M.r+min(.18,fw*fw*.55))));M.cr=sqrt(sqrt(min(1.,M.cr*M.cr*M.cr*M.cr+min(.10,fw*fw*.4))));
 // the shell shades itself: sky above, black road below; the lacquer carries the street in it
 float hm=smoothstep(-.75,.80,M.n.y);M.o*=mix(.30,1.,hm*hm*.6+hm*.4);${r?"M.a*=vec3(.94,.95,.97);":""}
 vec3 o=shade(M,vW,V,1.)+own(M,V);${r?"{float nv=max(dot(M.g,V),.02);o+=M.c*envS(reflect(-V,M.g),.006)*(.035+.22*pow(max(1.-nv,0.),4.))*(.35+.65*hm);}":""}gl_FragColor=vec4(aerial(o,vD),-min(1.,1./max(vD,1.)));}`,jx=df+uf+`uniform float spin;void main(){vec3 V=normalize(cameraPosition-vW),g=normalize(vN);vec3 t=texture2D(mN,vU).xyz;float cav=t.b;vec3 nm;nm.xy=t.xy*2.-1.;nm.z=sqrt(max(.05,1.-dot(nm.xy,nm.xy)));float r=texture2D(mO,vU*vec2(3.,1.)).r;
 float run=smoothstep(.15,.5,abs(vU.y-.5));float blur=clamp(spin,0.,1.)*(1.-run*.3);nm=normalize(mix(nm,vec3(0.,0.,1.),blur*.72));cav=mix(cav,.86,blur*.8);vec3 n=bump(g,vW,vU,nm,1.);Mt M;M.a=vec3(.0125,.0128,.0135)*mix(.35,1.,cav)*mix(1.6,1.,run);M.m=0.;M.o=min(1.,vA*1.2)*mix(.35,1.,cav);M.g=g;float film;vec3 dw=mat3(oM)*drops(vO,vON,3.1,film)*(1.-blur)*smoothstep(7.,2.5,vD);M.n=normalize(n+dw*.16);M.r=mix(clamp(r*.92,.2,1.),clamp(r*.52,.14,1.),wet);M.c=wet*.75*mix(.4,1.,cav);M.cr=mix(.16,.24,blur);M.g=normalize(mix(g,n,.45)+dw*.20);
 vec3 o=shade(M,vW,V,1.)+own(M,V);gl_FragColor=vec4(aerial(o,vD),-min(1.,1./max(vD,1.)));}`,Qx=df+uf+"uniform vec3 gc,ge;uniform float ga;void main(){cutP(vO);vec3 V=normalize(cameraPosition-vW),g=normalize(vN);if(dot(g,V)<0.)g=-g;float film;vec3 dw=mat3(oM)*stream(vO,vON,2.6,film)*smoothstep(8.,2.5,vD);vec3 n=normalize(g+dw*.7);float nv=max(dot(n,V),.02);float F=.04+.96*pow(max(1.-nv,0.),5.);Mt M;M.a=gc;M.m=0.;M.r=.07;M.c=0.;M.cr=.1;M.o=1.;M.n=n;M.g=n;vec3 di=vec3(0.),sp=vec3(0.);vec3 s=shade(M,vW,V,1.)+ge*(.35+.65*nv);float a=clamp(ga+(1.-ga)*F*1.2+film*.10,0.,1.);gl_FragColor=vec4(aerial(s,vD),a);}",ty="uniform float pc;uniform vec3 ec;uniform float on;void main(){if(pc>.5&&vO.z<-.47&&vO.y>.5)discard;float f=abs(dot(normalize(vN),normalize(cameraPosition-vW)));gl_FragColor=vec4(aerial(ec*on*(.35+.65*f)*(cubeP>.5?.12:1.)+vec3(.004),vD*.35),-min(1.,1./max(vD,1.)));}",ey=async r=>{let t=r.z,e=new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip")));return{man:r.man,b:await e.arrayBuffer()}},iy="uniform float pc;varying vec3 vO;void cutP(vec3 p){if(pc>.1&&abs(p.x)<.136&&p.y>1.236&&p.y<1.346&&p.z<-.395&&p.z>-.492)discard;if(pc>.5&&((p.z<-.47&&p.y>.74+(-.47-p.z)*.10)||(p.y>1.385&&p.z<.40)||(p.z<-.30&&p.y>1.02&&abs(p.x)<.46&&pc<1.5)))discard;}void main(){cutP(vO);gl_FragColor=vec4(0.);}";async function Wd(r){return ny(await ey(r))}function ny({man:r,b:t}){let e={};for(let n of r.place){let s=r.parts[n.p],a=n.n+s.c;(e[a]=e[a]||[]).push(n)}let i=[];for(let n in e){let s=0,a=[0,0,0];for(let p of e[n]){let m=r.parts[p.p];s+=m.n,m.i.forEach((v,g)=>a[g]+=v[1])}let o=new Float32Array(s*3),l=new Int8Array(s*4),c=new Uint16Array(s*2),f=new Uint8Array(s),u=new Uint32Array(a[0]+a[1]+a[2]),h=[0,a[0],a[0]+a[1]],d=0;for(let p of e[n]){let m=r.parts[p.p],v=new Uint16Array(t,m.p[0],m.p[1]),g=new Int8Array(t,m.q[0],m.q[1]),x=new Uint16Array(t,m.u[0],m.u[1]),b=p.m,_=b&&b[0]*(b[5]*b[10]-b[6]*b[9])-b[1]*(b[4]*b[10]-b[6]*b[8])+b[2]*(b[4]*b[9]-b[5]*b[8])<0;for(let w=0;w<m.n;w++){let S=m.lo[0]+v[w*3]/65535*m.sc[0],E=m.lo[1]+v[w*3+1]/65535*m.sc[1],y=m.lo[2]+v[w*3+2]/65535*m.sc[2],M=g[w*2]/127,T=g[w*2+1]/127,R=1-Math.abs(M)-Math.abs(T);if(R<0){let I=(1-Math.abs(T))*(M>=0?1:-1),N=(1-Math.abs(M))*(T>=0?1:-1);M=I,T=N}let C=1/Math.hypot(M,T,R);if(M*=C,T*=C,R*=C,b){let I=b[0]*S+b[1]*E+b[2]*y+b[3],N=b[4]*S+b[5]*E+b[6]*y+b[7],B=b[8]*S+b[9]*E+b[10]*y+b[11];S=I,E=N,y=B;let O=b[0]*M+b[1]*T+b[2]*R,U=b[4]*M+b[5]*T+b[6]*R,P=b[8]*M+b[9]*T+b[10]*R;C=1/Math.hypot(O,U,P),M=O*C,T=U*C,R=P*C}let k=d+w;o[k*3]=S,o[k*3+1]=y,o[k*3+2]=-E,l[k*4]=M*127,l[k*4+1]=R*127,l[k*4+2]=-T*127,c[k*2]=x[w*2],c[k*2+1]=x[w*2+1]}f.set(new Uint8Array(t,p.a[0],p.a[1]),d),m.i.forEach((w,S)=>{let E=m.w?new Uint32Array(t,w[0],w[1]):new Uint16Array(t,w[0],w[1]),y=h[S];if(_)for(let M=0;M<w[1];M+=3)u[y++]=E[M]+d,u[y++]=E[M+2]+d,u[y++]=E[M+1]+d;else for(let M=0;M<w[1];M++)u[y++]=E[M]+d;h[S]=y}),d+=m.n}i.push({node:n[0],cls:n.slice(1),P:o,N:l,T:c,A:f,I:u,r:[[0,a[0]],[a[0],a[1]],[a[0]+a[1],a[2]]]})}return{man:r,g:i}}var Gd={ew:[20,24,30],ek:[26,20,13],er:[62,11,9.5],ea:[14,6.2,1.1],ed:[.25,1.3,1.8],em:[.02,.02,.02]},Fr=class{constructor(t,e,i){this.n=t;let n=t==="A"?"S":"E",s=e.bike[n],a=e.T,o=t==="A";this.k=n,this.root=new de,this.lean=new de,this.susp=new de,this.root.add(this.lean),this.lean.add(this.susp),this.root.rotation.order="YXZ",i.add(this.root);let l=()=>({value:new Ee});this.pc={value:0},this.air={value:new G},this.pr=Array.from({length:6},()=>new G(.02,.022,.025)),this.sl={sL:{value:[0,0,0].map(()=>new ne)},sC:{value:[new G(.72,.86,1),new G(.8,.91,1),new G(1,.03,.05)]}};let c=(p,m={})=>({mC:{value:a[n+p+"c"]},mN:{value:a[n+p+"n"]},mO:{value:a[n+p+"o"]},tint:{value:o?new G(.98,.975,.95):new G(.985,.965,.875)},oM:l(),pc:{value:0},air:this.air,...this.sl,pr:{value:this.pr},...m}),f=s.man.wheels,u=this.M={P:vi(Vd(1),c("P"),{side:se}),M:vi(Vd(0),c("M",{tint:{value:new G(1,1,1)}}),{side:se})};u.T=vi(jx,{...c("M"),mN:{value:a.tyre_n},mO:{value:a.tyre_r},spin:{value:0}});let h=(p,m)=>vi(Qx,{...c("P"),gc:{value:new G(...p)},ga:{value:m},ge:{value:new G}},{transparent:!0,depthWrite:!1,side:se,blend:{blending:Ge,blendSrc:Yn,blendDst:rn,blendSrcAlpha:Be,blendDstAlpha:re}});Object.assign(u,{gb:h([.01,.012,.014],.52),gc:h([.012,.014,.016],.1),gs:h([.004,.005,.006],.72),ga:h([.35,.13,.01],.45),gr:h([.2,.004,.006],.42),gm:h([.5,.52,.54],.6)});for(let p in Gd)u[p]=vi(ty,{pc:this.pc,ec:{value:new G(...Gd[p])},on:{value:1}},{side:se});this.w={};for(let p of["F","R"]){let m=new de,v=new de,g=f[p].c;m.position.set(0,g[2],-g[1]),this.lean.add(m),m.add(v),this.w[p]={hub:m,mesh:v,y:g[2],z:-g[1],R:f[p].R}}this.pivot=o?{x:0,z:-.45}:{x:0,z:-.33},this.bars=new de,this.susp.add(this.bars),this.ms=[];for(let p of s.g){let m=new we,v=p.node==="F"||p.node==="R"?this.w[p.node]:null;if(v)for(let x=0;x<p.P.length;x+=3)p.P[x+1]-=v.y,p.P[x+2]-=v.z;m.setAttribute("position",new Kt(p.P,3)),m.setAttribute("normal",new Kt(p.N,4,!0)),m.setAttribute("uv",new Kt(p.T,2,!0)),m.setAttribute("ao",new Kt(p.A,1,!0)),m.setIndex(new Kt(p.I,1)),m.computeBoundingSphere();let g=new It(m,u[p.cls]);if(g.layers.set(3),g.onBeforeRender=(x,b,_,w,S)=>{S.uniforms?.oM&&(S.uniforms.oM.value.copy(g.matrixWorld),S.uniforms.pc&&(S.uniforms.pc.value=v||!o?0:p.node==="H"?.25:this.pc.value||.25),S.uniformsNeedUpdate=!0)},p.cls==="ed"&&(g.userData.off=1),p.cls[0]==="g"&&(g.renderOrder=3),(v?v.mesh:p.node==="H"?this.bars:this.susp).add(g),this.ms.push({o:g,g:m,r:p.r,c:p.cls}),"PMT".includes(p.cls)&&(this.dz=this.dz||[]).push(ql(g,iy,()=>v||!o?0:p.node==="H"?.25:this.pc.value||.25)),"PMT".includes(p.cls)){let x=new we;x.setAttribute("position",m.attributes.position),x.setIndex(m.index),x.setDrawRange(...p.r[2]),x.boundingSphere=m.boundingSphere;let b=new It(x,u.M);b.layers.set(4),b.userData.cast=1,g.parent.add(b)}}this.R=f.R.R,this.tw=f.R.w*2,this.L=-1,this.outline(),this.lod(1),this.d={R:this.R,tw:this.tw,axles:[[f.F.c[1],f.F.c[2]],[f.R.c[1],f.R.c[2]]],head:o?[1.62,1.1]:[1.12,.98],tail:o?[-1.135,1.287]:[-.967,.95]},this.hub=!o;let d=o?"RA":"RB";e.rider?.[d]&&(this.rider=new rc(e.rider[d],a,d,this));{let p=new Ye(2,2),m=this.halo=new It(p,new kt({transparent:!0,depthWrite:!1,side:se,blending:Ge,blendSrc:re,blendDst:re,blendSrcAlpha:Be,blendDstAlpha:re,uniforms:{k:{value:1},w:{value:o?.125:.182}},vertexShader:"varying vec2 q;varying float f;varying float W;uniform float w;void main(){q=position.xy;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);vec3 n=normalize(normalMatrix*vec3(0.,0.,1.));f=smoothstep(.05,.75,dot(n,normalize(-c.xyz)));float d=-c.z;f*=smoothstep(.6,2.,d);vec3 a3=(modelViewMatrix*vec4(1.,0.,0.,0.)).xyz;a3.xy-=c.xy/c.z*a3.z;vec2 ax=normalize(a3.xy+1e-5);float sk=1.-min(.5,.35/d);W=w*length(a3.xy)*sk;vec2 p=q*vec2(1.25,.62)*(1.+d*.010);c.xyz*=1.-min(.5,.35/d);c.xy+=ax*p.x+vec2(-ax.y,ax.x)*p.y;gl_Position=projectionMatrix*c;}",fragmentShader:"precision highp float;varying vec2 q;varying float f;varying float W;uniform float k;void main(){float w=W;vec2 p=q*vec2(1.25,.62);float dx=max(abs(p.x)-w,0.),r=length(vec2(dx,p.y)),e=smoothstep(1.,.55,max(abs(q.x),abs(q.y)));vec3 c=vec3(1.,.028,.040)*(.050/(r*r*9.+.050)*.70+exp(-r*5.5)*.13)+vec3(1.,.16,.14)*exp(-r*r*900.)*2.2+vec3(1.,.05,.07)*exp(-p.y*p.y*5200.)*exp(-dx*3.4)*.9;gl_FragColor=vec4(c*e*f*k,0.);}"}));m.position.set(0,this.d.tail[1],-this.d.tail[0]+.006),m.frustumCulled=!1,m.layers.set(2),m.renderOrder=22,this.susp.add(m)}this.lamps(1,0)}outline(){let t=new Map,e=this.w.R;e.mesh.traverse(i=>{let n=i.isMesh&&i.geometry.attributes.position;if(n)for(let s=0;s<n.count;s++){let a=Math.hypot(n.getY(s),n.getZ(s));if(a>e.R*.9){let o=Math.round(n.getX(s)*50)/50;t.set(o,Math.max(a,t.get(o)||0))}}}),this.prof=[...t].sort((i,n)=>i[0]-n[0])}lod(t){if(t!==this.L){this.L=t;for(let e of this.ms){let i=e.r[t];e.o.visible=i[1]>0&&!e.o.userData.off,e.g.setDrawRange(i[0],i[1])}}}hit(){this.wound=1}heal(){this.wound=0}lamps(t,e=0){this.on=t,this.halo&&(this.halo.material.uniforms.k.value=t*(.72+e*1.3));let i=this.M,n=this.sl.sL.value,s=this.d;i.ew.uniforms.on.value=t,i.ek.uniforms.on.value=t,i.er.uniforms.on.value=t*(1.05+e*1.6),i.gr.uniforms.ge.value.set(12,1.5,1.4).multiplyScalar(t*(.8+e*1.5)),i.ea.uniforms.on.value=t,n[0].set(0,this.w.F.y,this.w.F.z,this.hub?t*1.5:0),n[1].set(0,s.head[1]-.02,-s.head[0]-.02,t*.55),n[2].set(0,s.tail[1]+.02,-s.tail[0]+.07,t*(.06+e*.12))}pov(t){for(let e of this.dz)e.visible=!t;this.pc.value=t&&this.n==="A"?1:0,this.rider&&this.rider.pov(t),this.M.gb.uniforms.ga.value=t?.1:.52}pose(t,e,i,n,s,a,o,l=0,c=0,f=null){let u=Math.sin(t.th),h=Math.cos(t.th),d=Math.sin(t.slope),p=Math.cos(t.slope),m=(H,Y,nt)=>new G(H,Y,nt),v=(H,Y,nt,et)=>H.clone().multiplyScalar(Y).addScaledVector(nt,et),g=m(u*p,d,-h*p),x=m(h,0,u),b=m().crossVectors(x,g).normalize(),_=Math.cos(t.roll),w=Math.sin(t.roll),S=v(b,_,x,w),E=v(x,_,b,-w),y=v(g,Math.cos(e),E,Math.sin(e)),M=v(E,Math.cos(e),g,-Math.sin(e)),T=Math.cos(i),R=Math.sin(i),C=new Ee,k,I,N,B=f&&!f.air?0:n;this.susp.rotation.x=f&&!f.air?n*.45:0,this.root.position.set(t.x,t.y,t.z);let O=()=>{k=v(y,Math.cos(B),S,Math.sin(B));let H=v(S,Math.cos(B),y,-Math.sin(B));I=v(H,T,M,R),N=v(M,T,H,-R),this.root.quaternion.setFromRotationMatrix(C.makeBasis(N,I,k.clone().negate()))};if(O(),f){let{C:H,at:Y,hop:nt,h:et,air:K}=f,V=this._o||(this._o={}),W=m(),J=m(),ct=this.w.F.z,at=this.w.R.z;for(let pt=0;pt<3;pt++){let At={},wt=0;for(let Wt of["F","R"]){let Ot=this.w[Wt],he=W.copy(N).multiplyScalar(0).addScaledVector(I,Ot.y-l*.5).addScaledVector(k,-Ot.z).add(this.root.position).clone();H.off(he,Y-Ot.z,V);let Ce=m(V.x,V.y,V.z),Me=Ce.clone().addScaledVector(N,-Ce.dot(N)).normalize().negate(),Re=1e9,q=he;for(let[je,ye]of this.prof)J.copy(he).addScaledVector(N,je).addScaledVector(Me,ye),H.off(J,V.s,V),V.d<Re&&(Re=V.d,q=J.clone());At[Wt]=(K?et:H.lift(V.s,V.lx)+nt)-.005-Re,wt+=q.clone().sub(this.root.position).dot(E)*.5+k.dot(E)*Ot.z*.5}let Rt=(At.R-At.F)/(at-ct),Ft=K?Math.max(At.F,At.R):At.F-Rt*ct;K||(B+=rt(-Rt,-.12,.12)),this.root.position.addScaledVector(S,Ft),pt===0&&this.root.position.addScaledVector(E,-rt(wt,-.2,.2)),O()}}this.susp.position.y=-s*.45;for(let H of["F","R"])this.w[H].hub.position.y=this.w[H].y-l*.5,this.w[H].mesh.rotation.x=-a;let U=-rt(o*.32,-.16,.16),P=Math.cos(U),D=Math.sin(U),F=this.pivot.z;if(this.bars.rotation.y=U,this.bars.position.set(-F*D,0,F-F*P),this.rider){let H=Math.min(1,Math.abs(c)/40);this.hy=(this.hy||0)+(-i*.42-o*.5-(this.hy||0))*.08,this.rider.pose(U,rt(this.hy,-.42,.42),rt(-n*.6-s*.8,-.16,.16),i*.22,H,i*-.012)}this.M.T.uniforms.spin.value=Math.min(1,Math.abs(c)/22),this.fwd=k,this.up=I,this.right=N}};function pf(r){return["taxi","truck","tanker"].map(t=>{let e=r.props[t];return{name:t,L:e.L,W:e.W,H:e.H,geo:e.geo,tail:e.tail,head:e.head,make:()=>{let i=Ei({own:1}),n=ki(e.geo,i);return n.userData.m=i,n}}})}var qd=(r=0,t=0,e=0)=>new G(r,t,e);var sy="vec3 dec(vec3 v){return (exp2(v*12.)-1.)/64.;}",ry=`uniform highp sampler2D crs;const float CN=$N.;void road(float s,out vec3 c,out float th,out vec4 d){float t=clamp(s/${Ze.toFixed(1)},0.,CN-1.001);int i=int(t);float u=t-float(i);vec4 m=mix(texelFetch(crs,ivec2(i,0),0),texelFetch(crs,ivec2(i+1,0),0),u);c=m.xyz;th=m.w;d=mix(texelFetch(crs,ivec2(i,1),0),texelFetch(crs,ivec2(i+1,1),0),u);}`,Yd="float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}",lc=`uniform sampler2D refl;uniform vec2 res;uniform float reflK;
vec3 planar(vec2 off,float rough){vec2 uv=gl_FragCoord.xy/res;uv.x=1.-uv.x;uv+=off;float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float st=rough*rough*1.5+.0015;vec3 c=vec3(0.);float w=0.;float lod=clamp(log2(1.+rough*rough*110.),0.,5.5);
 for(int i=0;i<13;i++){float t=(float(i)+ph-6.5)/6.5,g=exp(-t*t*2.6);vec2 q=uv+vec2((fract(ph*7.13+float(i)*.618)-.5)*rough*rough*.03,t*st);c+=textureLod(refl,vec2(clamp(q.x,.001,.999),clamp(q.y,.002,.998)),lod).rgb*g;w+=g;}return c/w*reflK;}`,ay=Yd+"vec2 rings(vec2 p,float t){vec2 n=vec2(0.);for(int k=0;k<3;k++){vec2 q=p*(5.+float(k)*2.3)+float(k)*17.3;vec2 i=floor(q);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=i+vec2(x,y);float h=h1(c);float T=t*(1.1+h)+h*13.;float f=fract(T);vec2 o=vec2(h1(c+floor(T)*.37),h1(c+floor(T)*.71+9.))+c-q;float d=length(o);float r=f*1.15;float a=(1.-f)*(1.-f)*smoothstep(.16,0.,abs(d-r));n+=normalize(o+1e-4)*a*sin((d-r)*34.);}}return n;}",oy=r=>`attribute vec4 inst;attribute vec2 luv;attribute float mt;attribute vec3 tn;attribute float em;uniform float SL;varying vec3 vW,vN,vB,vA3;varying vec2 vU,vL;flat varying float vM;varying vec3 vT;varying float vE,vD,vH;varying vec2 vS;varying float vK;
${ry.replace("$N",r)}
void main(){vec3 p=position;float sd=inst.y;float s=inst.x+(sd>0.?p.y:SL-p.y);vec3 c;float th;vec4 d;road(s,c,th,d);float ct=cos(th),st=sin(th);vec3 R=vec3(ct,0.,st),F=vec3(st,0.,-ct),Up=vec3(0.,1.,0.);float hw=d.z,lat=sd*(hw+p.x),sb=sin(d.y),cb=cos(d.y);vec3 w;vec3 n=normal;vec3 r2=R,u2=Up;if(inst.z>.5){r2=R*cb-Up*sb;u2=Up*cb+R*sb;w=c+r2*lat+u2*p.z;}else w=c+R*lat+Up*(p.z-sd*hw*sb);
 vN=normalize(r2*(sd*n.x)+F*(sd*n.y)+u2*n.z);vW=w;vU=uv;vL=vec2(luv.x,1.-luv.y);vM=mt;vT=tn*(255./40.);vE=exp2(em*(255./32.))-1.;vA3=r2*sd;vB=F*sd;vS=vec2(s,lat);vH=p.z;vK=p.x;vec4 m=viewMatrix*vec4(w,1.);vD=length(m.xyz);gl_Position=projectionMatrix*m;}`,ly=`uniform sampler2DArray mA,mN,lmA,lmD;uniform sampler2D atl;uniform float lay,sL;varying vec3 vW,vN,vB,vA3;varying vec2 vU,vL;flat varying float vM;varying vec3 vT;varying float vE,vD,vH;varying vec2 vS;varying float vK;uniform float cubeP,wet,time;
${sy}${lc}${ay}
${Ql}
void main(){vec3 V=normalize(cameraPosition-vW),g=normalize(vN);if(!gl_FrontFacing)g=g;vec3 a=vec3(.02),nm=vec3(0.,0.,1.),em=vec3(0.);float r=.6,me=0.,glass=0.,ink=0.;
 vec4 at=texture2D(atl,vU);vec4 mc=texture(mA,vec3(vU,min(vM,24.)));vec3 mn=texture(mN,vec3(vU,min(vM,24.))).rgb;
 if(vM<63.5){a=mc.rgb*vT;nm.xy=mn.rg*2.-1.;r=mn.b;if(vM>18.5&&vM<19.5){me=.85;r=clamp(r*.8+.1,.2,.7);}if(vM>7.5&&vM<8.5)nm.xy*=.4;}
 else if(vM<64.5){em=vT*vE;a=vec3(.0);if(cubeP>.5)em=min(em,vec3(60.));}
 else if(vM<66.5){if(vM>65.5){if(at.a<.35)discard;r=.75;}else r=.28;a=at.rgb*vT;em=at.rgb*vT*vE;if(vE>.05)a*=.25;
  // a lit pane on the street front opens into a room
  if(vM<65.5&&vE>.05&&vU.y>.0625&&vU.y<.125&&vU.x<.75&&cubeP<.5){vec3 pa=dFdx(vW),pb=dFdy(vW);vec2 uc=dFdx(vU),ud=dFdy(vU);vec3 q1=cross(pb,g),r1=cross(g,pa);float dt=dot(pa,q1);if(abs(dt)>1e-12){vec3 gu=(q1*uc.x+r1*ud.x)/dt*16.,gv=(q1*uc.y+r1*ud.y)/dt*16.;vec2 sz=clamp(1./vec2(max(length(gu),1e-3),max(length(gv),1e-3)),vec2(.4),vec2(6.));vec2 l=vec2(fract(vU.x*16.),(vU.y-.0625)*16.);float px=length(pa)+length(pb);px*=.5;vec3 vv=vec3(dot(-V,normalize(gu)),dot(-V,normalize(gv)),max(dot(V,g),.05));float sr=floor(vE*180.+.5)+floor(vU.x*16.)*3.1;vec3 rm=room(l*sz,sz,vv,sr,max(px,.002),0.);float F=.045+.955*pow(max(1.-vv.z,0.),5.);em=mix(rm*(1.-F)*(.75+.35*vE),vec3(.012),sash(l*sz,sz,px*.6));r=.08;a=vec3(.01);}}}
 else{a=vec3(.012,.014,.016)*vT;r=.07;glass=1.;}
 // the footway is laid by hand: grey setts, a yellow band of raised dots for the blind, a pale granite kerb
 if(vS.x<1262.&&vK<3.6){float s=vS.x,x=vK,f=max(fwidth(x),1e-4),fs=max(fwidth(s),1e-4);
  if(vM>14.5&&vM<15.5&&g.y>.5){float row=floor(x/.10),o=mod(row,2.)*.5,cs=s/.20+o,id=h1(vec2(floor(cs),row)),jx=abs(fract(x/.10)-.5)*.10,js=abs(fract(cs)-.5)*.20,jo=max(smoothstep(.044-f*.5,.050+f*.5,jx),smoothstep(.094-fs*.5,.100+fs*.5,js))*smoothstep(.12,.03,max(f,fs));float b=mix(.31,.225,step(.72,id))*(.86+.28*h1(vec2(row,floor(cs)+9.)))*(.72+.5*ns(vec2(s,x)*1.3));a=vec3(.97,1.,1.03)*mix(b,.29*(.72+.5*ns(vec2(s,x)*1.3)),smoothstep(.05,.2,max(f,fs)))*(1.-jo*.72);r=.62;nm.xy*=.5;
   float tw=smoothstep(.15+f*.5,.15-f*.5,abs(x-.80));if(tw>.0){vec2 q=(fract(vec2(s,x-.65)/.06)-.5)*.06;float dd=length(q),dt=smoothstep(.014,.009,dd)*smoothstep(.03,.008,max(f,fs));float sl=smoothstep(.004+fs*.5,.0,abs(fract(s/.30)-.5)*.30-.146);a=mix(a,vec3(.60,.41,.030)*(.66+.5*ns(vec2(s,x)*2.7+4.))*(1.+dt*.35),tw);nm.xy=mix(nm.xy,q.yx*60.*step(dd,.016)*smoothstep(.02,.006,max(f,fs)),tw);r=mix(r,.5,tw);}}
  else if(vM<.5&&x<.19&&vH<.19&&vH>-.04){float j=smoothstep(.006+fs*.5,.002,abs(fract(s/.60)-.5)*.60-.292+.0);j=1.-smoothstep(.0,.006+fs*.5,.30-abs(fract(s/.60)-.5)*.60);a=vec3(.47,.48,.49)*(.62+.55*ns(vec2(s*2.3,vH*9.+x*9.)))*(1.-j*.7)*mix(.55,1.,smoothstep(-.02,.07,vH));r=.6;}}
 if(vM<63.5&&g.y<.5){vec2 q=vec2(vS.x*sign(vS.y)+vM*7.,vH);float gr=ns(vec2(q.x*5.,q.y*.28))*.5+ns(vec2(q.x*13.,q.y*.9))*.28+ns(q*3.1)*.22,ft=smoothstep(.55,.0,vH)*.5;
  if((vM>2.5&&vM<5.5)||(vM>9.5&&vM<11.5)){float rs=smoothstep(.60,.80,gr+ft*.55+(vM<3.5?.10*ns(vec2(floor(q.x/4.7),2.)):0.));if(rs>.003){vec3 ru=texture(mA,vec3(vU*1.3,20.)).rgb;a=mix(a,ru*.62,rs*.85);r=mix(r,.82,rs);nm.xy=mix(nm.xy,nm.xy*.8+(texture(mN,vec3(vU*1.3,20.)).rg*2.-1.)*.5,rs);}}
  a*=1.-.62*smoothstep(.50,.78,gr+ft)*(vM>18.5&&vM<19.5?.35:1.);}
 nm.z=sqrt(max(.02,1.-dot(nm.xy,nm.xy)));vec3 n=vM<63.5?bump2(g,vW,vU,nm):g;
 vec3 E=dec(texture(lmA,vec3(vL,lay)).rgb);float ko=1.;if(cubeP<.5&&vD<45.){ko=occ(vW,g);ko*=mix(ko,1.,.35);E*=ko;}vec3 q=texture(lmD,vec3(vL,lay)).rgb*2.-1.;vec3 D=vA3*q.x+vB*q.y+vec3(0.,1.,0.)*q.z;float dl=length(D);vec3 dh=D/max(dl,1e-3);dl=min(dl,1.);
 float up=smoothstep(.5,.9,g.y),lo=up*smoothstep(.45,.2,vH);
 // water: soaked ground, runs on walls, dry under eaves
 float wn=ns(vW.xz*.7+vW.y*vec2(.31,.17)),wv=wet*(1.-up)*(.25+.55*smoothstep(.35,.75,ns(vec2(dot(vW.xz,vec2(.71,.70))*1.7,vW.y*.35))));float pud=lo*smoothstep(.46,.60,ns(vW.xz*.55)*.65+ns(vW.xz*1.9)*.35);
 a*=mix(1.,.50,max(lo,wv*.7)*wet);r=mix(r,mix(max(.22,r*.55),.045,pud),lo*wet);r=mix(r,r*.62,wv);if(pud>.01&&cubeP<.5){vec2 rg=vD<18.?rings(vS,time)*smoothstep(18.,5.,vD):vec2(0.);n=normalize(mix(n,normalize(vec3(rg.x*.08,1.,rg.y*.08)),pud*wet));}
 float fw=length(fwidth(n));r=clamp(sqrt(sqrt(r*r*r*r+min(.2,fw*fw*.4))),.045,1.);
 float nv=max(dot(n,V),.03),f1=clamp(1.+dl*(dot(n,dh)-dot(g,dh))*1.5,.12,2.6);vec3 f0=mix(vec3(mix(.04,.05,glass)),a,me);vec3 o=a*(1.-me)*E*f1;
 {vec3 H=normalize(V+dh);float al=clamp(r*r+(1.-dl)*.55+.03,.02,1.),nl=max(dot(n,dh),0.);o+=min(D_G(al,max(dot(n,H),0.))*V_S(al,max(nl,.05),nv),6.)*F_S(f0,max(dot(V,H),0.))*nl*E*PI*dl;}
 if(cubeP<.5){vec3 di=vec3(0.),sp=vec3(0.);Mt M;M.a=a;M.r=r;M.m=me;M.c=0.;M.cr=.1;M.o=1.;M.n=n;M.g=g;
  for(int i=0;i<4;i++){if(i>=kN)break;vec3 l=kL[i].xyz-vW;float d2=dot(l,l),d=sqrt(d2);l/=d;float cn=max(dot(-l,kD[i].xyz),0.);if(cn<=0.||d>34.)continue;lamp(M,V,l,kC[i]*cn/(d2+.25)*smoothstep(34.,22.,d),kL[i].w,d,di,sp);}o+=sp/PI*min(1.,dot(E,vec3(.4))*9.);di=vec3(0.);sp=vec3(0.);
  for(int i=0;i<2;i++){vec3 v=hp[i]-vW;float d2=dot(v,v),d=sqrt(d2);v/=d;float c=dot(-v,hd[i]),k=hi[i]*(smoothstep(.86,.985,c)+.06*smoothstep(.2,.9,c));if(k<=.001)continue;lamp(M,V,v,hc*k*620./(d2+HB),.22,d,di,sp);}di*=ko;sp*=ko;
  if(blast.w>.01){vec3 v=blast.xyz-vW;float d2=dot(v,v),d=sqrt(d2);lamp(M,V,v/d,blastC*blast.w*90./(d2+9.),3.,d,di,sp);}o+=(di*a*(1.-me)+sp)/PI;
  vec2 ab=envAB(r,nv);vec3 ev;if(lo>.5&&vD<160.)ev=planar(vec2(0.),max(r,.05));else ev=envS(reflect(-V,n),r*r)*mix(clamp(dot(E,vec3(.33))*2.2+.10,0.,1.),1.,glass*.7);o+=ev*(f0*ab.x+ab.y*(1.-.4*up));}
 else o+=a*E*.2;
 if(cubeP<.5&&vD<40.)o*=tyre(vW,g);
 o+=em;if(!(o.x+o.y+o.z<4000.))o=vec3(0.);gl_FragColor=vec4(aerial(o,vD),min(1.,1./max(vD,1.)));}`,cy="vec3 bump2(vec3 N,vec3 p,vec2 uv,vec3 m){vec3 a=dFdx(p),b=dFdy(p);vec2 c=dFdx(uv),d=dFdy(uv);vec3 q=cross(b,N),r=cross(N,a);vec3 T=q*c.x+r*d.x,B=q*c.y+r*d.y;float s=max(dot(T,T),dot(B,B));if(s<1e-20)return N;s=inversesqrt(s);return normalize(T*s*m.x+B*s*m.y+N*m.z);}",Xd=`precision highp float;precision highp sampler2DArray;precision highp samplerCube;
`,ac=(()=>{let r=e=>e-Math.floor(e),t=(e,i)=>{let n=r(e*123.34),s=r(i*456.21),a=n*(n+45.32)+s*(s+45.32);return n+=a,s+=a,r(n*s)};return(e,i)=>{let n=Math.floor(e),s=Math.floor(i),a=e-n,o=i-s;return a=a*a*(3-2*a),o=o*o*(3-2*o),ae(ae(t(n,s),t(n+1,s),a),ae(t(n,s+1),t(n+1,s+1),a),o)}})();function $d(r,t,e){if(e===2)return .25;if(e===4)return .12;let i=r*.23,n=t*.11,s=ac(i,n)*.55+ac(i*2.13+7,n*2.13+7)*.28+ac(i*4.4+3,n*4.4+3)*.17,a=Math.exp(-(((Math.abs(Math.abs(r)-2.55)-.8)*2.2)**2))*.1;return Ue(s+a,.5,.6)}var oc=class{constructor(t,e,i,n){Object.assign(this,{C:t,A:e,scene:i,R:n}),this.refl={value:null},this.res={value:new jt(1,1)},this.reflK={value:1},this.lights=[],this.wrecks=[]}async build(){let t=this.C,e=this.A,i=this.R,n=t.N,s=new Float32Array(n*8);for(let o=0;o<n;o++)s.set([t.x[o],t.y[o],t.z[o],t.th[o]],o*4),s.set([t.g[o],t.bank[o],t.hw[o],t.zone[o]],(n+o)*4);let a=this.crs=new Li(s,n,2,ii,gi);a.needsUpdate=!0,this.plan(),this.bakeTables(),this.strips(),this.roadMesh(),this.sky(),this.city=new sc(t,e,this.scene),this.signs=new tc(t,e,this.scene),this.over=new nc(t,this,this.scene,this.ov)}plan(){let t=this.C,e=this.P=[],i=(s,a,o,l=0)=>e.push({n:s,s0:a,side:o,roll:l}),n=0;for(let s=-20;s<419;s+=20,n++)i("aL"+n%3,s,1),i("aR"+(n*2+1)%3,s,-1);n=0;for(let s=420;s<995;s+=24,n++)i("n"+[0,2,1,3,2,0,3,1][n%8],s,1),i("n"+[1,3,0,2,3,1,0,2][(n+3)%8],s,-1);n=0;for(let s=996;s<1259;s+=24,n++)i("u"+n%2,s,1),i("u"+n%2,s,-1);n=0;for(let s=1260;s<3528;s+=36,n++){let a=t.f(s+18).k,o=Math.abs(a)>.0012,l=n%9>5?"hc":"ha";s+36>t.gap[0]&&s<t.gap[1]||(i(o?a<0?"ha":"hb":l,s,1),i(o?a>0?"ha":"hb":l,s,-1))}n=0,i("hg0",t.gap[0]-30,1),i("hg1",t.gap[0]-30,-1),i("hg2",t.gap[1],1),i("hg3",t.gap[1],-1);for(let s=t.tunnel[0];s<t.tunnel[1]-12;s+=24,n++){let a=s>4130&&s<4810?"to":"tw";i(a+n%2,s,1,1),i(a+(n+1)%2,s,-1,1)}n=0;for(let s=t.tunnel[1]+4;s<t.L-32;s+=30,n++)if(!(s+30>t.inside[0]-1&&s<t.inside[1]+1)){if(s<=t.finish&&s+30>t.finish){i("pg0",s,1),i("pg1",s,-1),this.gateS=s;continue}i("p"+[0,1,3,0,2,1][n%6],s,1),i("p"+[2,3,0,1,0,2][n%6],s,-1)}n=0;for(let s=t.inside[0];s<t.inside[1]-6;s+=25,n++)i("o"+n%2,s,1),i("o"+(n+1)%2,s,-1)}bakeTables(){let t=this.C,e=this.A.strips,i=25,n=this.rows=Math.ceil(t.L)+2,s=new Float32Array(i*n*3),a=this.np=Math.ceil(t.L/2)+2,o=this.Pb=new Float32Array(a*3*2*6*3),l=p=>{let m=p&32768?-1:1,v=p>>10&31,g=p&1023;return v===0?m*g*5960464477539063e-23:v===31?0:m*2**(v-15)*(1+g/1024)};this.key=[];let c={},f=p=>c[p]||(c[p]=(()=>{let{man:m,b:v}=e[p],g=new Uint16Array(v,m.rd[0],m.rd[1]),x=new Uint16Array(v,m.pb[0],m.pb[1]),b=_=>{let w=new Float32Array(_.length);for(let S=0;S<_.length;S++)w[S]=l(_[S]);return w};return{m,r:b(g),p:b(x)}})());for(let p of this.P){let{m,r:v,p:g}=f(p.n),x=m.road.ny,b=m.L;for(let w=0;w<x;w++){let S=m.road.y0+w*m.road.dy,E=p.side>0?p.s0+S:p.s0+b-S,y=Math.round(E);if(!(y<0||y>=n||Math.abs(E-y)>.01))for(let M=0;M<i;M++){let T=(y*i+(p.side>0?M:i-1-M))*3,R=(w*i+M)*3;s[T]+=v[R],s[T+1]+=v[R+1],s[T+2]+=v[R+2]}}let _=m.probe.ny;for(let w=0;w<_;w++){let S=m.probe.y0+w*m.probe.dy,E=(p.side>0?p.s0+S:p.s0+b-S)/2,y=Math.floor(E),M=E-y;for(let[T,R]of[[y,1-M],[y+1,M]])if(!(T<0||T>=a||R<.01))for(let C=0;C<3;C++)for(let k=0;k<2;k++)for(let I=0;I<6;I++){let N=p.side>0?I:[1,0,3,2,4,5][I],B=p.side>0?C:2-C,O=(((T*3+B)*2+k)*6+N)*3,U=(((w*3+C)*2+k)*6+I)*3;for(let P=0;P<3;P++)o[O+P]+=g[U+P]*R}}for(let w of m.key){let S=p.side>0?p.s0+w.c[1]:p.s0+b-w.c[1],E=t.f(S),y=p.side*(E.hw+w.c[0]),M=Math.sin(E.bank),T=Math.cos(E.bank),R=[Math.cos(E.th),0,Math.sin(E.th)],C=[Math.sin(E.th),0,-Math.cos(E.th)],k,I;p.roll?(k=y*T+w.c[2]*M,I=-y*M+w.c[2]*T):(k=y,I=w.c[2]-p.side*E.hw*M),this.key.push({s:S,p:qd(E.x+R[0]*k,E.y+I,E.z+R[2]*k),n:qd(R[0]*p.side*w.n[0]+C[0]*p.side*w.n[1],w.n[2],R[2]*p.side*w.n[0]+C[2]*p.side*w.n[1]).normalize(),I:w.I,r:w.r})}}{let p=s.slice(),m=i*3;for(let v=0;v<n;v++){let g=v>t.tunnel[1]+6&&!(v>t.inside[0]-8&&v<t.inside[1]+8),x=g?8:1.6,b=Math.ceil(x*2.4),_=[],w=0;for(let E=-b;E<=b;E++){let y=v+E;if(y<0||y>=n||y>t.tunnel[1]+6!=v>t.tunnel[1]+6||(y>t.inside[0]&&y<t.inside[1])!=(v>t.inside[0]&&v<t.inside[1]))continue;let M=Math.exp(-E*E/(2*x*x));_.push([y,M]),w+=M}let S=v>t.tunnel[0]&&v<t.tunnel[1]?0:g?.01:.003;for(let E=0;E<m;E++){let y=0;for(let[M,T]of _)y+=p[M*m+E]*T;s[v*m+E]=y/w+S*(E%3===0?.8:E%3===1?1:1.15)}}}this.ov=zd(t,this.key,s,i,n),this.key.sort((p,m)=>p.s-m.s),this.L=s,this.nx=i;let u=new Uint16Array(i*n*4),h=sa.toHalfFloat;for(let p=0;p<i*n;p++)u[p*4]=h(s[p*3]),u[p*4+1]=h(s[p*3+1]),u[p*4+2]=h(s[p*3+2]),u[p*4+3]=h(1);let d=this.rlm=new Li(u,i,n,ii,Mi);d.magFilter=d.minFilter=Te,d.needsUpdate=!0}probe(t,e,i,n){let s=this.C,a=s.f(t),o=this.np,l=this.Pb,c=rt(t/2,0,o-1.01),f=c|0,u=c-f,h=rt(e/a.hw/.75+1,0,1.999),d=h|0,p=h-d,m=rt((i-.75)/1.65,0,1),v=(E,y,M,T,R)=>l[(((E*3+y)*2+M)*6+T)*3+R],g=(E,y)=>{let M=(T,R)=>ae(v(T,R,0,E,y),v(T,R,1,E,y),m);return ae(ae(M(f,d),M(f,d+1),p),ae(M(f+1,d),M(f+1,d+1),p),u)},x=[];for(let E=0;E<6;E++)x.push([g(E,0),g(E,1),g(E,2)]);let b=Math.cos(a.th),_=Math.sin(a.th),w=(E,y)=>{let M=[E*E,y*y],T=E>0?x[0]:x[1],R=y>0?x[2]:x[3];return[0,1,2].map(C=>T[C]*M[0]+R[C]*M[1])},S=(E,y)=>E.set(y[0],y[1],y[2]);return S(n[0],w(b,_)),S(n[1],w(-b,-_)),S(n[2],x[4]),S(n[3],x[5]),S(n[4],w(_,-b)),S(n[5],w(-_,b)),n}light(t,e,i,n,s=0){this.probe(t,e,i,n);let a=Ue(s,24,46);if(a<=0)return n;let o=this.C.at(t,e,i,this._q||(this._q={})),l=this.key,c=0,f=l.length;for(;c<f;){let u=c+f>>1;l[u].s<t-26?c=u+1:f=u}for(let u=c;u<l.length&&l[u].s<t+26;u++){let h=l[u],d=h.p.x-o.x,p=h.p.y-o.y,m=h.p.z-o.z,v=d*d+p*p+m*m+.5,g=Math.sqrt(v),x=Math.max(0,-(d*h.n.x+p*h.n.y+m*h.n.z)/g)*a/(v*3.1416),b=[d/g,-d/g,p/g,-p/g,m/g,-m/g];for(let _=0;_<6;_++)if(b[_]>0){let w=x*b[_];n[_].x+=h.I[0]*w,n[_].y+=h.I[1]*w,n[_].z+=h.I[2]*w}}return n}lit(t,e=0){let i=rt(Math.round(t),0,this.rows-1),n=rt(Math.round((e/this.C.f(t).hw+1)*.5*(this.nx-1)),0,this.nx-1),s=(i*this.nx+n)*3;return[this.L[s],this.L[s+1],this.L[s+2]]}mats(){let t=this.A;return{mA:{value:t.mA},mN:{value:t.mN},lmA:{value:t.lmA},lmD:{value:t.lmD},atl:{value:t.T.atlas},crs:{value:this.crs},refl:this.refl,res:this.res,reflK:this.reflK}}strips(){let t=this.A.strips,e=this.scene,i=this.C.N;this.st=[];let n=oy(i),s=Xd+Si+Ca+cy+ly;for(let a of new Set(this.P.map(o=>o.n))){let{man:o,b:l}=t[a],c=Lr.indexOf(a),f=o.nv,u=new Uint16Array(l,o.p[0],o.p[1]),h=new Float32Array(f*3);for(let _=0;_<f;_++)for(let w=0;w<3;w++)h[_*3+w]=o.lo[w]+u[_*3+w]/65535*o.sc[w];let d=new Int8Array(l,o.q[0],o.q[1]),p=new Int8Array(f*4);for(let _=0;_<f;_++)p[_*4]=d[_*3],p[_*4+1]=d[_*3+1],p[_*4+2]=d[_*3+2];let m={position:new Kt(h,3),normal:new Kt(p,4,!0),uv:new Kt(new Float32Array(l,o.u[0],o.u[1]),2),luv:new Kt(new Uint16Array(l,o.l[0],o.l[1]),2,!0),mt:new Kt(new Uint8Array(l,o.m[0],o.m[1]),1),tn:new Kt(new Uint8Array(l,o.t[0],o.t[1]),3,!0),em:new Kt(new Uint8Array(l,o.e[0],o.e[1]),1,!0)},v=new Kt(o.w?new Uint32Array(l,o.i[0],o.i[1]):new Uint16Array(l,o.i[0],o.i[1]),1),g=this.P.filter(_=>_.n===a).sort((_,w)=>_.s0-w.s0),x=new kt({vertexShader:n,fragmentShader:s,uniforms:{...tt,...this.mats(),lay:{value:c},SL:{value:o.L}}}),b=_=>{let w=new Oi;for(let y in m)w.setAttribute(y,m[y]);w.setIndex(v),w.setDrawRange(0,_*3);let S=new ti(new Float32Array(Math.max(1,g.length)*4),4);S.setUsage(si),w.setAttribute("inst",S),w.instanceCount=0;let E=new It(w,x);return E.frustumCulled=!1,E.layers.set(0),e.add(E),{o:E,g:w,I:S}};this.st.push({n:a,L:g,len:o.L,near:b(o.nt),far:b(o.nfar)})}}roadMesh(){let t=this.C,e=this.scene,i=18,n=60,s=this.roadMat();this.chunks=[];for(let a=0;a<t.L-1;a+=n){let o=Math.min(t.L-1,a+n),l=[],c=[],f=[],u=[],h=0,d=a<t.gap[1]+2&&o>t.gap[0]-24||t.kick.some(g=>g[0]<o&&g[1]>a)?.5:2,p=Math.round((o-a)/d);for(let g=0;g<=p;g++){let x=Math.min(o,a+g*d),b=t.f(x);for(let _=0;_<=i;_++){let w=(_/i*2-1)*b.hw,S=t.lift(x,w),E=t.at(x,w,0);l.push(E.x,E.y+S,E.z),c.push(w,x);let y=Math.atan(b.g+t.liftG(x,w));if(f.push(-Math.sin(y)*Math.sin(b.th)+Math.sin(b.bank)*Math.cos(b.th),Math.cos(y),Math.sin(y)*Math.cos(b.th)+Math.sin(b.bank)*Math.sin(b.th)),_<i&&g<p){let M=x+d*.5;if(t.hasRoad(M)){let T=h;u.push(T,T+1,T+i+2,T,T+i+2,T+i+1)}}h++}}let m=new we;m.setAttribute("position",new pe(l,3)),m.setAttribute("normal",new pe(f,3)),m.setAttribute("uv",new pe(c,2)),m.setIndex(u);let v=new It(m,s);v.layers.set(0),v.frustumCulled=!1,v.userData.s=a,e.add(v),this.chunks.push(v)}}roadMat(){let t=Bd({C:this.C,A:this.A,mats:this.mats(),rlm:this.rlm,rows:this.rows,nx:this.nx,REFL:lc,PRE:Xd,nsv:ac,max:this.R.capabilities.maxTextureSize});return this.rm=t.userData,t}sky(){let t=new fa(1900,32,20),e=new kt({side:bi,depthWrite:!1,uniforms:{flash:tt.flash,time:tt.time},vertexShader:"varying vec3 d;void main(){d=normalize(position);vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`precision highp float;varying vec3 d;uniform float flash,time;${Yd}void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec2 q=v.xz/(h+.16);float c=ns(q*1.3+time*.004)*.5+ns(q*2.9-time*.006)*.3+ns(q*6.1)*.2;vec3 lo=vec3(.0105,.0118,.0130),hi=vec3(.0016,.0021,.0032);vec3 o=mix(lo,hi,smoothstep(0.,.55,h))*(.55+.9*c)*(.45+.55*smoothstep(-.02,.10,v.y));o+=vec3(.55,.66,.85)*flash*(.15+c*.8)*smoothstep(.0,.4,h);gl_FragColor=vec4(o,.0004);}`});this.dome=new It(t,e),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,this.dome.layers.set(0),this.dome.onBeforeRender=(i,n,s)=>{},this.scene.add(this.dome)}visible(t,e=60,i=430,n=95){this.over.update(t);for(let s of this.chunks){let a=s.userData.s-t;s.visible=a>-e-60&&a<i}for(let s of this.st){let a=0,o=0,l=s.near.I.array,c=s.far.I.array;for(let f of s.L){let u=f.s0-t,h=u+s.len;if(h<-e||u>i)continue;h>-e&&u<n?(l[a++]=f.s0,l[a++]=f.side,l[a++]=f.roll,l[a++]=0):(c[o++]=f.s0,c[o++]=f.side,c[o++]=f.roll,c[o++]=0)}s.near.g.instanceCount=a/4,s.far.g.instanceCount=o/4,s.near.o.visible=a>0,s.far.o.visible=o>0,s.near.I.needsUpdate=s.far.I.needsUpdate=!0}this.city&&this.city.visible(t,e,i)}lamps(t,e,i,n){let s=this.key,a=0,o=s.length;for(;a<o;){let h=a+o>>1;s[h].s<e-60?a=h+1:o=h}let l=[];for(let h=a;h<s.length&&s[h].s<e+75;h++){let d=s[h],p=d.p.distanceToSquared(t);l.push([(d.I[0]*.3+d.I[1]*.55+d.I[2]*.15)/(p+3)*(n&&(d.p.x-t.x)*n.x+(d.p.z-t.z)*n.z>-2?1.25:1),d])}l.sort((h,d)=>d[0]-h[0]);let c=l.slice(0,mn).map(h=>h[1]),f=this.slots||(this.slots=Array.from({length:mn},()=>({l:null,k:0})));for(let h of f)h.out=!h.l||!c.includes(h.l),h.k=rt(h.k+(h.out?-1:1)*(i||1)*7,0,1),h.out&&h.k<=0&&(h.l=null);let u=c.slice(0,4);for(let h of c){if(f.some(m=>m.l===h))continue;let d=u.includes(h),p=f.find((m,v)=>!m.l&&v<4===d)||f.find(m=>!m.l);p&&(p.l=h,p.k=i?0:1)}return f.forEach((h,d)=>{h.l?(tt.kL.value[d].set(h.l.p.x,h.l.p.y,h.l.p.z,h.l.r*2),tt.kC.value[d].set(...h.l.I).multiplyScalar(h.k),tt.kD.value[d].set(h.l.n.x,h.l.n.y,h.l.n.z,0)):tt.kC.value[d].set(0,0,0)}),tt.kN.value=mn,f}halos(t,e,i,n,s,a){let o=this.key,l=0,c=o.length;for(;l<c;){let d=l+c>>1;o[d].s<i-70?l=d+1:c=d}let f=[];for(let d=l;d<o.length&&o[d].s<i+190;d++){let p=o[d],m=p.p.x-t.x,v=p.p.y-t.y,g=p.p.z-t.z;if(m*e.x+v*e.y+g*e.z<-6)continue;let b=m*m+v*v+g*g;f.push([(p.I[0]+p.I[1]+p.I[2])/(b+60),p])}f.sort((d,p)=>p[0]-d[0]);let u=this.C.zoneAt(i),h=u===2?22e-5:u===4?5e-4:8e-4;for(let d=0;d<14;d++){let p=f[d];if(!p){s[d].set(0,0,0);continue}let m=p[1],v=d>10?(14-d)/4:1;n[d].set(m.p.x,m.p.y,m.p.z,0),s[d].set(m.I[0]*.74,m.I[1]*1,m.I[2]*1.02).multiplyScalar(h*v),a[d].copy(m.n)}}rubbleSet(){let t=Ei({own:1}),e=[];t.uniforms.rainK.value=.5;for(let i=0;i<12;i++){let n=new de,s=ki(this.A.props["chunk"+i%3].geo,t),a=.35+i*37%11/11*1.15;s.scale.setScalar(a),n.add(s),n.visible=!1,n.userData.m=t,this.scene.add(n),e.push(n)}return this.rubM=t,e}};function Kd(r){let t=Ei();t.uniforms.rainK.value=.4;let e=ki(r.props.rifle.geo,t),i=new de;return i.add(e),i}function cc(r){let t=new de,e=Ei({own:1}),i=ki(r.props.drone.geo,e);t.add(i),t.userData.m=e;let n=new kt({transparent:!0,depthWrite:!1,side:se,uniforms:{t:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t;void main(){float r=length(u);if(r>1.)discard;float a=atan(u.y,u.x);float b=.5+.5*cos(a*2.-t);float k=smoothstep(.10,.16,r)*smoothstep(1.,.95,r);gl_FragColor=vec4(vec3(.018,.020,.022)*(1.+2.*b),k*(.20+.30*b*b));}"}),s=new Ye(.58,.58);s.rotateX(-Math.PI/2),t.userData.rot=[];for(let o of[-1,1])for(let l of[-1,1]){let c=new It(s,n);c.position.set(o*.44,.088,-l*.4),c.layers.set(3),c.renderOrder=2,t.add(c),t.userData.rot.push(c)}t.userData.rm=n;let a=new It(new Ye(1,1),new kt({transparent:!0,depthWrite:!1,blending:Ge,blendSrc:re,blendDst:re,blendSrcAlpha:Be,blendDstAlpha:re,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*(1.1+.012*length(p.xyz));p.z+=.25;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;void main(){float r=length(u);float a=exp(-r*r*18.)*1.6+exp(-r*5.)*.22;a*=smoothstep(1.,.7,r);gl_FragColor=vec4(vec3(1.,.07,.05)*a*2.2,0.);}"}));return a.position.set(0,-.115,-.36),a.layers.set(2),a.renderOrder=25,t.add(a),t.scale.setScalar(1.35),t}function Zd(){let t=new ha(4.6,26,28,1,!0);t.translate(0,-26/2,0),t.rotateX(Math.PI/2);let e=new kt({uniforms:{k:{value:1}},transparent:!0,depthWrite:!1,side:se,blending:Ge,blendSrc:re,blendDst:re,blendSrcAlpha:Be,blendDstAlpha:re,vertexShader:"varying float z;varying vec3 n,v;void main(){z=-position.z/26.;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float k;varying float z;varying vec3 n,v;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),3.6);gl_FragColor=vec4(vec3(.62,.80,1.)*f*k*.030*pow(max(0.,1.-z),2.)/(z*3.+.10),0.);}"}),i=new It(t,e);return i.layers.set(2),i.renderOrder=22,i}var mf=32,gf=8,hy=9,on=(r=0,t=0,e=0)=>new G(r,t,e),Tt=Math.random;var Jd=new G(0,0,-1),Zs=.55,jd=3;function fy(){let r=[],t=[],e=[],i=[],n=[],s=[],o=(m,v,g,x)=>(r.push(...m),t.push(...v),e.push(...g),i.push(...x),n.push(0),r.length/3-1),l=[.4,.415,.43],c=[.13,.14,.15],f=[.62,.3,.08],u=[[0,-.66,c,.1,0],[.016,-.652,c,.1,0],[.03,-.632,c,.12,0],[.03,-.632,l,.34,.1],[.044,-.58,l,.34,.1],[.052,-.52,l,.34,.1],[.055,-.45,l,.34,.1],[.055,-.3,l,.34,.1],[.055,-.3,f,.4,0],[.055,-.275,f,.4,0],[.055,-.275,l,.34,.1],[.055,.28,l,.34,.1],[.055,.28,c,.45,.4],[.055,.32,c,.45,.4],[.055,.32,l,.34,.1],[.055,.58,l,.34,.1],[.05,.62,c,.4,.8],[.038,.66,c,.4,.8],[.026,.6,[.05,.05,.05],.9,0],[0,.58,[.05,.05,.05],.9,0]];for(let m=0;m<u.length;m++){let[v,g,x,b,_]=u[m],w=u[Math.max(0,m-1)],S=u[Math.min(u.length-1,m+1)],E=S[1]-w[1],y=S[0]-w[0],M=Math.hypot(E,y)||1;for(let T=0;T<=20;T++){let R=T/20*6.28318,C=Math.cos(R),k=Math.sin(R);o([C*v,k*v,g],[C*E/M,k*E/M,-y/M],x,[b,_,.25,1])}if(m)for(let T=0;T<20;T++){let R=(m-1)*21+T,C=m*21+T;s.push(R,R+1,C,R+1,C+1,C)}}let h=(m,v,g,x,b,_)=>{let w=Math.cos(m),S=Math.sin(m),E=[-S,w,0];for(let y of[1,-1]){let M=E.map(B=>B*y),T=y*.003,R=(B,O)=>o([w*B-S*T,S*B+w*T,O],M,c,[.38,.7,0,1]),C=R(.05,v),k=R(.05,g),I=R(_,b),N=R(_,x);s.push(C,k,I,C,I,N)}};for(let m=0;m<4;m++){let v=(m+.5)*1.5708;h(v,.36,.62,.5,.63,.155),h(v,-.46,-.38,-.42,-.375,.105)}let d=new we,p=(m,v,g)=>d.setAttribute(m,new pe(v,g));return p("position",r,3),p("normal",t,3),p("ca",e,3),p("rb",i,4),p("eb",n,1),d.setIndex(s),d}var hc=class{constructor(t){this.a=[],this.w=[];let e=fy();for(let o=0;o<mf;o++){let l=Ei({own:1}),c=ki(e,l);c.visible=!1,c.frustumCulled=!1,c.scale.setScalar(.115),t.add(c),this.w.push(c)}let i=gn(),n=this.K=mf*110,s=this.f=new Float32Array(n*12),a=this.buf=new Bi(s,12);a.setUsage(si);for(let[o,l]of[["A",0],["B",4],["C",8]])i.setAttribute(o,new ci(a,4,l));i.instanceCount=0,this.geo=i,this.gh=[],this.dr=on(),this.m=new It(i,new kt({uniforms:{fogD:tt.fogD,fogC:tt.fogC,time:tt.time},transparent:!0,depthWrite:!1,side:se,blending:Ge,blendSrc:re,blendDst:re,blendSrcAlpha:Be,blendDstAlpha:re,vertexShader:"attribute vec4 A,B,C;varying vec2 q;varying vec4 c;varying float ty,d;void main(){ty=A.w;c=C;q=vec2(position.x,position.y);if(ty>2.5)c.z+=(1.-q.y)*length(B.xyz-A.xyz);if(ty<.5||ty>1.5){vec3 p=mix(A.xyz,B.xyz,q.y),t=normalize(B.xyz-A.xyz),v=cameraPosition-p;d=length(v);p+=normalize(cross(t,v/d))*q.x*max(B.w,d*.0022);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}else{vec4 v=viewMatrix*vec4(A.xyz,1.);d=-v.z;q.y=q.y*2.-1.;v.xy+=q*max(B.w,d*.016);v.z+=.2;gl_Position=projectionMatrix*v;}}",fragmentShader:Si+`varying vec2 q;varying vec4 c;varying float ty,d;uniform float time;float hh(float n){return fract(sin(n*91.7)*4375.5);}float nn(float x){float i=floor(x),f=fract(x);return mix(hh(i),hh(i+1.),f*f*(3.-2.*f));}
   void main(){vec3 o;if(ty>1.5){float k=mix(c.x,c.y,q.y),x=q.x*q.x;float u=c.z+c.w*37.,lump=nn(u*.9)*.55+nn(u*2.7)*.30+nn(u*7.1)*.15,off=(nn(u*1.7+9.)-.5)*.55,xs=(q.x-off)/(.42+.58*lump);o=ty>2.5?vec3(.66,.72,.78)*exp(-xs*xs*2.6)*(1.-x)*k*(.45+1.1*lump)*smoothstep(1.2,7.,d):(vec3(1.,.40,.09)*exp(-x*5.)*2.6+vec3(1.,.80,.50)*exp(-x*40.)*5.)*k*(1.-x);}else if(ty<.5){float y=q.y,u=time*26.+c.w*40.,w=mix(.34,.95,sqrt(y))*(1.-.35*y),x=abs(q.x+(nn(y*7.-u)-.5)*.5*y)/w,e=exp(-x*x*3.2)*smoothstep(1.,.75,abs(q.x));float dia=.65+.6*pow(abs(cos(y*26.)),6.)*exp(-y*5.),fl=.7+.6*nn(y*5.-u*1.3);float h=e*pow(1.-y,1.7);o=(vec3(1.,.93,.80)*pow(h,3.)*52.*dia+vec3(1.,.42,.10)*h*15.*fl+vec3(.9,.13,.02)*e*(1.-y)*3.)*c.x;}
    else{float r=length(q);if(r>1.)discard;float z=(1.-r)*(1.-r);o=(vec3(1.,.90,.72)*exp(-r*r*120.)*34.+vec3(1.,.46,.14)*(exp(-r*r*22.)*5.+z*z*.9))*c.x*(.85+.3*nn(time*40.+c.w*9.));}
    gl_FragColor=vec4(o*exp(-d*fogD*.4),0.);}`})),this.m.frustumCulled=!1,this.m.layers.set(2),this.m.renderOrder=23,t.add(this.m),this.side=1}reset(){this.gh=[];for(let t of this.a)t.o.visible=!1,t.o.userData.k=0;this.a.length=0,this.geo.instanceCount=0}has(t){return this.a.some(e=>e.ref&&(e.ref===t||t.sw!==void 0&&e.ref.sw===t.sw))}launch(t,e,i,n){if(this.a.length>mf-gf)return!1;let s=t.me,a=t.lab?0:s.v,o=s.fwd.clone().multiplyScalar(a),l=t.lab?9:t.course.zoneAt(rt(s.s,1,t.course.L-2)),c=n?n.ref:null,f=[c];if(c){let p=t.targets(!0).filter(m=>m.ref!==c&&!(m.ref.sw!==void 0&&m.ref.sw===c.sw)&&Math.hypot(m.ax-n.ax,(m.ay-n.ay)*1.4)<.17&&Math.abs(m.z-n.z)<48).sort((m,v)=>Math.abs(m.z-n.z)-Math.abs(v.z-n.z));for(let m of p.slice(0,c.sw!==void 0?7:3))f.push(m.ref)}let u=f.length>4?[0,1,2,3,4,5,6,7]:[0,1,0,2,1,0,3,0],h=Tt()*6.283,d=l===2?1.9:l===4?2.3:t.lab?2.8:Math.min(6.4,2.6+i.distanceTo(s.m.root.position)*.045);for(let p=0;p<gf;p++){let m=this.w.find(_=>!_.visible&&!_.userData.k),v=p&1?1:-1,g=f[u[p]%f.length],x=g?.k?.H;m.userData.k=1;let b=(p+.5)/gf*Math.PI*1.16-.08*Math.PI+(Tt()-.5)*.3;this.a.push({o:m,i:p,p:on(),q:on(),d:s.fwd.clone(),car:o,v:0,t:-p*.042-Tt()*.012,T:0,e:i.clone(),ev:on(),ref:g,rv:g,sd:Tt(),s:s.s,roll:Tt()*6,sm:0,lit:0,stuck:0,side:v,th:v>0?Math.min(b,Math.PI-b):Math.max(b,Math.PI-b),w:d*(.62+.55*Tt()),wd:(Tt()<.5?-1:1)*(.5+Tt()*1.5),fl:Tt()*6.28,fa:.1+Tt()*.22,pk:.3+Tt()*.22,sl:.86+Tt()*.32,off:x?on((Tt()-.5)*g.k.W*.8,(Tt()-.4)*g.k.H*.6,(Tt()-.5)*g.k.L*.6):g?on((Tt()-.5)*.5,(Tt()-.5)*.4,(Tt()-.5)*.5):on((Tt()-.5)*7,Tt()*1.5,(Tt()-.5)*9),h:[],am:null,scope:t.aim>.3,dir:e.clone(),kn:this.wander(d*(.8+.5*Tt()),v>0?Math.min(b,Math.PI-b):Math.max(b,Math.PI-b)),co:Tt()<.34?[.45+Tt()*.75,(Tt()<.5?-1:1)*(11+Tt()*8),.18+Tt()*.25]:null})}return this.side*=-1,!0}wander(t,e){let i=6+Math.floor(Tt()*3),n=[[0,0,0],[.1+Tt()*.05,Math.cos(e)*t*.75,Math.max(.05,Math.sin(e))*t*.75]],s=e,a=n[1][0],o=(.9-a)/(i-2);for(let l=2;l<i&&(a+=o*(.72+Tt()*.56),!(a>.9));l++){s+=(Tt()<.5?-1:1)*(1.7+Tt()*1.5);let c=1-.55*Math.max(0,(a-.35)/.55),f=t*(.35+.75*Tt())*c;n.push([a,Math.cos(s)*f,Math.max(-.16*t,Math.sin(s)*f*.85+t*.18*c)])}return n.push([1,0,0]),n}at(t,e){let i=0;for(;i<t.length-2&&e>t[i+1][0];)i++;let n=t[Math.max(0,i-1)],s=t[i],a=t[i+1],o=t[Math.min(t.length-1,i+2)],l=a[0]-s[0],c=rt((e-s[0])/l),f=c*c,u=f*c,h=d=>{let p=(a[d]-n[d])/Math.max(.05,a[0]-n[0])*l,m=(o[d]-s[d])/Math.max(.05,o[0]-s[0])*l;return(2*u-3*f+1)*s[d]+(u-2*f+c)*p+(3*f-2*u)*a[d]+(u-f)*m};return[h(1),h(2)]}mark(t,e){return e.k?.H?e.on?e.g.position.clone().add(on(0,e.k.H*.5,0)):null:t.guns.where(t,e)}place(t){t.o.position.copy(t.p),t.o.quaternion.setFromUnitVectors(Jd,t.d).multiply(new nn().setFromAxisAngle(Jd,t.roll)),t.o.updateMatrixWorld(!0)}thread(t,e,i){let n=t.h,s=n.length-1,a=Math.min(this.lb?70:46,s),o=this.lb,l=(o?1.25:1.9)+(t.gt||0),c=v=>o?.028+.1*Math.pow(v,.75):.045+.3*Math.pow(v,.75),f=t.am?rt(((t.am.amb[0]+t.am.amb[1]+t.am.amb[2])/.189)**.8,.8,2.4):1,u=(v,g)=>i*(o?.42:.62)*f*Math.max(0,1-v/l)**1.1*Math.min(1,g*4)*Math.min(1,.35+v*5),h=v=>{let g=n[v],x=t.t-g.t;if(g.l===void 0){g.l=0;for(let b=s-1;b>=0;b--)(n[b].l===void 0||b===v)&&(n[b].l=(n[b+1].l||0)+n[b].p.distanceTo(n[b+1].p))}return[g.p.clone().addScaledVector(t.car,.28*Math.min(x,.5)).add(this.dr.set(Math.sin(g.l*.31+t.sd*9)*.16*x,.22*x,Math.cos(g.l*.27+t.sd*5)*.16*x)),x,g.l]},[d,p,m]=h(0);for(let v=1;v<=a;v++){let[g,x,b]=h(Math.round(v*s/a));Math.abs(m-b)<40&&e(d,3,g,c((p+x)*.5),u(p,1-(v-1)/a),t.sd,u(x,1-v/a),b),d=g,p=x,m=b}}update(t,e){this.lb=!!t.lab;let i=this.f,n=t.course,s=t.wake,a=tt.time.value,o=t.parts,l=0,c=null,f=(u,h,d,p,m,v,g=0,x=0)=>{if(l>=this.K)return;let b=l++*12;i[b]=u.x,i[b+1]=u.y,i[b+2]=u.z,i[b+3]=h,i[b+4]=d.x,i[b+5]=d.y,i[b+6]=d.z,i[b+7]=p,i[b+8]=m,i[b+9]=g,i[b+10]=x,i[b+11]=v};for(let u=this.a.length-1;u>=0;u--){let h=this.a[u];if(e>0){if(h.t+=e,h.t<0)continue;if(h.stuck){h.stuck-=e;let E=h.rv&&this.mark(t,h.rv);if(E&&h.p.copy(E).add(h.at),Tt()<.7&&o.add(h.p.x-h.d.x*.3,h.p.y-h.d.y*.3,h.p.z-h.d.z*.3,-h.d.x*Tt()*9+(Tt()-.5)*7,Tt()*6,-h.d.z*Tt()*9+(Tt()-.5)*7,.08+Tt()*.2,1,.0014,2,Tt()*.29,a),this.place(h),h.stuck<=0){this.a.splice(u,1),h.o.visible=!1,h.o.userData.k=0,h.h.length>2&&this.gh.push(h);let y=h.ref,M=y&&t.guns.where(t,y);M&&y.k?.H?(y.hits=(y.hits||0)+1,y.hits>=3||!this.a.some(T=>T.ref===y)?(y.hits=0,t.burst(h)):t.pop(h)):M||!y&&h.i===0?t.burst(h):t.pop(h);continue}f(h.p.clone().addScaledVector(h.d,-.3),1,h.p,.26,.3+.9*(.5+.5*Math.sin((1-h.stuck/h.fuse)**2*42)),h.sd);continue}let d=t.me;if(!h.lit){h.lit=1,h.o.visible=!0,h.q.set(h.side*(.36+.05*(h.i>>1)),.98-.05*(h.i>>1),-.15).applyMatrix4(d.m.lean.matrixWorld),h.p.copy(h.q),h.rt=d.m.right.clone(),h.T=rt(.62+h.e.distanceTo(h.q)/112,.85,1.9)*h.sl,h.s=d.s;let E=h.rt;for(let y=0;y<16;y++)o.add(h.p.x,h.p.y,h.p.z,h.car.x*.95+E.x*h.side*Tt()*9-d.fwd.x*Tt()*8,Tt()*7-1,h.car.z*.95+E.z*h.side*Tt()*9-d.fwd.z*Tt()*8,.1+Tt()*.28,1,.0014+Tt()*.0016,2.2,Tt()*.29,a);h.i%3===0&&(t.blast={p:h.p.clone().addScaledVector(E,h.side*.5),v:h.car.clone(),t:0,k:.42,c:[1,.55,.2]}),h.i&&t.audio.play("launch",{gain:.42,rate:1.18+Tt()*.45,pan:h.side*.4}),t.shake+=.05}h.q.addScaledVector(h.car,e);let p=h.rv&&this.mark(t,h.rv);p?(h.has&&h.ev.copy(p).sub(h.lw).divideScalar(e),h.lw=p,h.has=1,h.e.copy(p)):h.e.addScaledVector(h.ev,e);let m=rt(h.t/h.T),v=m*(.2+.8*m*m*(1.6-.6*m)),g=h.e.clone().add(h.off),x=h.p.clone(),b=this.at(h.kn,m),_=Math.min(1,m*6)*Math.min(1,(1-m)*5);if(h.co&&m>h.co[2]){let E=Math.min(1,(m-h.co[2])*8)*_,y=h.t*h.co[1]+h.fl;b[0]+=Math.cos(y)*h.co[0]*E,b[1]+=Math.sin(y)*h.co[0]*E}if(b[0]+=Math.sin(h.t*17+h.fl)*h.fa*_,b[1]+=Math.cos(h.t*15+h.fl)*h.fa*_,h.p.lerpVectors(h.q,g,v).addScaledVector(h.rt,b[0]),h.p.y+=b[1],t.lab)h.p.y=Math.max(h.p.y,.3);else{h.s=rt(h.s+h.p.distanceTo(x),0,n.L-3);for(let E=0;E<2;E++){let y=n.at(h.s,0,0);h.s=rt(h.s+(h.p.x-y.x)*Math.sin(y.th)-(h.p.z-y.z)*Math.cos(y.th),0,n.L-3)}if(n.hasRoad(h.s)){let E=n.at(h.s,0,0).y+.45*Math.min(1,(1-m)*6)+.12;h.p.y<E&&(h.p.y=E)}}let w=h.p.clone().sub(x).addScaledVector(h.car,-e*.72*(1-m)),S=w.length();for(S>1e-4&&h.d.lerp(w.divideScalar(S),1-Math.exp(-e*26)).normalize(),h.v=h.p.distanceTo(x)/e,h.roll+=e*9,h.h.unshift({p:h.p.clone().addScaledVector(h.d,-.07),t:h.t});h.h.length>1&&h.t-h.h[h.h.length-1].t>1.9;)h.h.pop();{if(!h.am||(h.ap=(h.ap||0)-e)<0){h.ap=.15;let y=[];for(let M=0;M<6;M++)y.push(on());t.world.probe(rt(h.s,1,n.L-3),0,2.4,y),h.am={amb:[0,1,2].map(M=>(y[0].getComponent(M)+y[1].getComponent(M)+y[4].getComponent(M)+y[5].getComponent(M))*.36+.012),top:[y[2].x*1.3,y[2].y*1.3,y[2].z*1.3]}}h.sm+=h.p.distanceTo(x)/1.5;let E=0;for(;h.sm>=1&&E++<9;){h.sm--;let y=x.clone().lerp(h.p,Tt()).addScaledVector(h.d,-.7);s.add(y,on((Tt()-.5)*.8,.25+Tt()*.4,(Tt()-.5)*.8).addScaledVector(h.car,.3*(1-m)),.08+Tt()*.08,1+Tt()*.7,{amb:h.am.amb,top:h.am.top,heat:-.24})}for(let y=0;y<3;y++)o.add(h.p.x-h.d.x*.5,h.p.y-h.d.y*.5,h.p.z-h.d.z*.5,h.car.x*.6*(1-m)-h.d.x*Tt()*20+(Tt()-.5)*6,(Tt()-.5)*6,h.car.z*.6*(1-m)-h.d.z*Tt()*20+(Tt()-.5)*6,.08+Tt()*.18,1,.0012,2,Tt()*.29,a)}if(m>=1){let E=h.p.distanceTo(d.m.root.position),y=h.rv&&this.mark(t,h.rv);h.p.copy(g).addScaledVector(h.d,-.14),h.at=y?h.p.clone().sub(y):on(),h.fuse=h.stuck=(E<26?.05:.13)+Tt()*.12,t.audio.play("stick",{gain:rt(60/(E+22),.45,1.1)*(h.i?.62:1),rate:.95+Tt()*.35,pan:rt(h.p.clone().project(t.cam).x*.6,-.7,.7)});for(let M=0;M<26;M++)o.add(h.p.x,h.p.y,h.p.z,h.ev.x*.5-h.d.x*Tt()*24+(Tt()-.5)*18,Tt()*12-2,h.ev.z*.5-h.d.z*Tt()*24+(Tt()-.5)*18,.1+Tt()*.3,1,.0018+Tt()*.002,1.8,Tt()*.29,a);this.place(h);continue}this.place(h),!t.lab&&(h.i+(t.fr=(t.fr||0)+1))%3===0&&t.world.light(rt(h.s,0,n.L-2),0,1.6,h.o.material.uniforms.pr.value,h.p.distanceTo(t.cp))}if(h.lit&&h.t>=0&&!h.stuck){let d=.75+.25*Tt(),p=h.p.clone().addScaledVector(h.d,-.07),m=p.clone().addScaledVector(h.d,-(.34+.5*rt(h.v/200))*(.85+.3*Tt()));f(p,0,m,.03,d,h.sd),f(p,1,m,.26,d*.7,h.sd),c=c||h;let v=.97-.35*rt(h.t/h.T),g=S=>{let E=h.h[S];return E.p.clone().addScaledVector(h.car,(h.t-E.t)*v)},x=0;for(;x<h.h.length-1&&h.t-h.h[x].t<.16;)x++;let b=Math.min(hy,x),_=b?x/b:0,w=p;for(let S=1;S<=b;S++){let E=g(Math.round(S*_)),y=1-(S-1)/b,M=1-S/b;f(w,2,E,.022+.03*(1-y),y*y*.7,h.sd,M*M*.7),w=E}}h.lit&&h.h.length>2&&this.thread(h,f,1)}for(let u=this.gh.length-1;u>=0;u--){let h=this.gh[u];if(e>0&&(h.t+=e,h.gt=(h.gt||0)+e),h.gt>1.5){this.gh.splice(u,1);continue}this.thread(h,f,1-h.gt/1.5)}c&&(!t.blast||t.blast.gun||t.blast.ms)&&(t.blast={p:c.p.clone().addScaledVector(c.d,-1.2),v:on(),t:0,k:.42,ms:1,c:[1,.5,.18]}),this.geo.instanceCount=l,this.buf.needsUpdate=!0}};var Ms=1152,vf=960,Dn='"Arc","Archivo",sans-serif',Qd='KR,"Apple SD Gothic Neo","Noto Sans KR",sans-serif',uy="#ff4326";var xf="#8fd0ff",dy="#3f8fcb",py="#16364f",tp="#ff9a2b",yf="#f4fbff",fc=class r{twin(){let t=Object.create(r.prototype);return t.m=this.m.clone(),t.m.traverse(e=>{e.layers.set(3);let i=this.m.children[0];e.isMesh&&e.geometry===i.geometry&&(e.onBeforeRender=i.onBeforeRender&&((n,s,a,o,l)=>{l.uniforms?.oM&&(l.uniforms.oM.value.copy(e.matrixWorld),l.uniformsNeedUpdate=!0)}))}),t.host=null,t}constructor(t){let e=this.c=document.createElement("canvas");e.width=Ms,e.height=vf,this.g=e.getContext("2d");let i=this.t=new qn(e);i.colorSpace=Qe,i.anisotropy=8,i.generateMipmaps=!0,i.minFilter=ei;let n=new It(new Ye(.1835,.1565),new kt({uniforms:{t:{value:i}},vertexShader:"varying vec2 u;varying vec3 n,v;varying float d;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=length(p.xyz);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform sampler2D t;varying vec2 u;varying vec3 n,v;varying float d;void main(){if(dot(n,v)<0.)discard;vec3 c=texture2D(t,u).rgb;float a=max(dot(normalize(n),normalize(v)),0.);float f=pow(max(1.-a,0.),5.);gl_FragColor=vec4(c*c*.9*(.55+.45*a)+c*.95*(.55+.45*a)+vec3(.004,.006,.008)+f*.05,-min(1.,1./max(d,1.)));}"}));n.position.z=-.0088,this.m=new de;let s=Ei({rig:1});s.uniforms.rainK.value=.35,this.m.add(ki(t.dash.geo,s),n),this.m.traverse(a=>a.layers.set(3)),this.k=0,this.host=null}mount(t){if(this.host!==t&&(this.host=t,this.m.removeFromParent(),t)){let e=t.n==="A";t.bars.add(this.m),e?(this.m.position.set(0,1.268,-.418),this.m.rotation.set(-.4,0,0),this.m.scale.setScalar(.82)):(this.m.position.set(0,.876,-.135),this.m.rotation.set(-.34,0,0),this.m.scale.setScalar(.74))}}path(){if(this.pt)return this.pt;let t=[[838,672],[352,672],[300,650],[196,520],[176,440],[184,356],[232,262],[318,196],[368,182],[868,182]],e=[],i=0;for(let n=1;n<t.length;n++){let s=t[n-1],a=t[n],o=Math.hypot(a[0]-s[0],a[1]-s[1]),l=Math.ceil(o/3);for(let c=0;c<l;c++){let f=c/l;e.push([s[0]+(a[0]-s[0])*f,s[1]+(a[1]-s[1])*f,i+o*f])}i+=o}for(let n=0;n<14;n++)for(let s=1;s<e.length-1;s++)e[s][0]=(e[s-1][0]+2*e[s][0]+e[s+1][0])/4,e[s][1]=(e[s-1][1]+2*e[s][1]+e[s+1][1])/4;return this.pt=e,e}run(t,e,i,n,s=0){let a=this.path(),o=this.g,l=a.length;o.strokeStyle=n,o.lineWidth=i,o.lineCap="butt",o.lineJoin="round",o.beginPath();for(let c=Math.floor(t*(l-1));c<=Math.min(l-1,Math.ceil(e*(l-1)));c++){let f=a[c],u=a[Math.min(l-1,c+2)],h=a[Math.max(0,c-2)],d=u[0]-h[0],p=u[1]-h[1],m=Math.hypot(d,p)||1;o.lineTo(f[0]+p/m*s,f[1]-d/m*s)}o.stroke()}pill(t,e,i,n,s,a=n/2){let o=this.g;o.fillStyle=s,o.beginPath(),o.roundRect(t,e,i,n,a),o.fill()}tx(t,e,i,n,s,a="left",o=Dn,l=800,c=0){let f=this.g;f.save(),f.translate(e,i),c&&f.transform(1,0,-c,1,0,0),f.font=`${l} ${n}px ${o}`,f.textAlign=a,f.fillStyle=s,f.fillText(t,0,0),f.restore()}draw(t,e){if(this.k-=e,this.k>0)return;this.k=1/30;let i=this.g,n=t.me,s=n.id==="A",a=s?86.7:93,o=Math.min(1,n.v/a),l=Math.max(0,Math.min(1,.18+o*.55+(t.acc||0)*.02+(n.boosting?.35:0))),c=Math.max(0,n.bat)/100,f=n.heat??1,u=i.createLinearGradient(0,0,0,vf);u.addColorStop(0,"#9c2414"),u.addColorStop(.12,"#6a160d"),u.addColorStop(.5,"#3c0c09"),u.addColorStop(.84,"#4a0f0a"),u.addColorStop(1,"#260706"),i.fillStyle=u,i.fillRect(0,0,Ms,vf),i.fillStyle="#04101b",i.beginPath(),i.moveTo(330,150),i.lineTo(880,150),i.quadraticCurveTo(1010,300,1030,640),i.lineTo(1e3,704),i.lineTo(320,704),i.lineTo(160,520),i.lineTo(140,400),i.lineTo(200,250),i.closePath(),i.fill(),this.pill(262,22,846,62,"#7a1c10",14);let h=36;for(let M=0;M<h;M++){let T=M/h<l;i.fillStyle=T?M>h*.8?"#ffd9b0":"#ff5c36":"#4a120b",i.fillRect(276+M*22.8,32,17,42)}this.pill(38,26,150,56,"#ff5c36",12),this.tx(s?"N360":"A270",113,69,42,"#210503","center",Dn,900),this.pill(432,100,238,42,"#dfeaf2",10),this.tx("OUTPUT "+Math.round(l*(s?360:270))+" kW",551,132,28,"#1b0705","center",Dn,850),this.run(0,1,58,py),this.run(0,1,4,"#28587c",31);let d=48;for(let M=0;M<d&&!(M/d>=o);M++)this.run((M+.1)/d,(M+.9)/d,50,M>d*.86?"#ffe3d8":M>d*.7?"#bfe5ff":xf);let p=this.path(),m=p.length;for(let M=0;M<=9;M++){let T=p[Math.round(M/9*(m-1))],R=p[Math.min(m-1,Math.round(M/9*(m-1))+3)],C=p[Math.max(0,Math.round(M/9*(m-1))-3)],k=R[0]-C[0],I=R[1]-C[1],N=Math.hypot(k,I)||1,B=-I/N,O=k/N,U=T[0]+B*-52,P=T[1]+O*-52;U<330&&this.pill(U-15,P-15,30,30,M/9<=o?"#cfeaff":dy,8)}let v=String(Math.round(n.v*3.6));this.tx(v,640,562,v.length>2?318:348,yf,"right",Dn,900,.16),this.tx("km/h",300,626,46,xf,"left",Dn,750),this.tx(n.boosting?"BOOST":t.acc<-3?"REGEN":"DRIVE",470,626,40,n.boosting?tp:"#5fb2ea","left",Dn,800);let g=(t.rv.s-n.s)/Math.max(20,n.v);this.tx((t.rank||1)+"\uC704",1004,330,96,t.rank===1?yf:xf,"right",Qd,800),this.tx((g>0?"\u2212":"+")+Math.abs(g).toFixed(2),1014,404,58,"#9fd8ff","right",Dn,750),this.pill(716,428,300,5,"#2b5d82",2),this.pill(716,452,306,112,"#3a1c05",14);let x=10;for(let M=0;M<x;M++)i.fillStyle=M/x<c?c<.2?"#ff3b26":tp:"#5a2c08",i.fillRect(730+M*28,466,22,84);this.tx(Math.round(n.bat)+"%",870,528,66,c>.5?"#1d0c02":"#ffe2bd","center",Dn,900),i.lineCap="butt",i.lineWidth=44;let b=(M,T,R)=>{i.strokeStyle=R,i.beginPath();for(let C=0;C<=30;C++){let k=M+(T-M)*C/30,I=918+168*Math.sin(k*1.45),N=120+560*k;i.lineTo(I,N)}i.stroke()};b(0,1,"#5a120b"),b(1-Math.max(.02,Math.min(1,f)),1,uy);let _=t.t||0,w=Math.floor(_/60),S=(_%60).toFixed(2).padStart(5,"0");this.pill(640,590,392,112,"#f3faff",22),this.tx(`${w}:${S}`,836,672,82,"#07131d","center",Dn,900),i.fillStyle="#c4261a",i.fillRect(0,752,Ms,66);let E=Math.max(0,Math.min(1,(n.s-t.course.start)/(t.course.finish-t.course.start))),y=Math.max(0,Math.min(1,(t.rv.s-t.course.start)/(t.course.finish-t.course.start)));i.fillStyle="#6e130d",i.fillRect(40,778,Ms-80,14),i.fillStyle="#ffb9a4",i.fillRect(40,778,(Ms-80)*E,14),this.pill(40+(Ms-80)*y-11,760,22,50,"#3b0a07",6),this.pill(40+(Ms-80)*E-14,756,28,58,yf,7);for(let M=0;M<12;M++)this.pill(40+M*22,852,15,64,M<(t.mslOn?t.msl*4:12*(1-(t.reload||0)/.55))?"#ff7a3c":"#4a120b",10);this.tx("\uBBF8\uC0AC\uC77C",318,900,42,"#ff9d7e","left",Qd,700),this.tx("MIDNIGHT ARC",Ms-40,902,46,"#ff7a5c","right",Dn,850),this.t.needsUpdate=!0}};var bf=8,my=6,gy=48,vy=`attribute vec4 A,B,C;attribute vec3 D,E;uniform float time;uniform vec3 hp[2],hd[2];uniform float hi[2];uniform vec4 tl[2],blast,kL[8],kD[8];uniform vec3 blastC,kC[8];uniform int kN;varying vec2 q;varying vec4 k;varying vec3 amb,top,key;varying float vD;
float hg(float c,float g){float g2=g*g;return(1.-g2)/pow(max(1.+g2-2.*g*c,.02),1.5);}
void main(){float T=time-A.w,t=T/B.w;float ms=step(C.w,-.001);q=vec2(0.);k=vec4(0.);amb=top=key=vec3(0.);vD=1.;if(t<0.||t>=1.){gl_Position=vec4(0.,0.,-9.,1.);return;}
 vec3 p=A.xyz+B.xyz*(1.-exp(-1.3*T))/1.3;float s=C.x*mix(.82+.18*sqrt(t),.45+1.35*sqrt(t),ms);vec4 v=viewMatrix*vec4(p,1.);float d=length(v.xyz);vec3 c=-v.xyz/d,u=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),r=normalize(cross(u,c)),u2=cross(c,r);u=normalize(mix(u,u2,.65));
 float a=(fract(C.y*7.31)-.5)*mix(.35,5.,ms);vec2 o=vec2(position.x,position.y*2.-mix(.24,.80,ms));o=vec2(o.x*cos(a)-(o.y-.3)*sin(a),o.x*sin(a)+(o.y-.3)*cos(a)+.3)*s;float push=min(s*.45,d*.4);v.xyz=v.xyz*(1.-push/d)+(r*o.x+u*o.y)*(1.-push/d);vD=d;
 q=vec2(position.x*.5+.5,position.y);k=vec4(t*${(gy-1).toFixed(1)},smoothstep(1.,.80,t)*smoothstep(.6,2.4,-v.z),C.z,C.w);if(ms>.5){k.x=20.+fract(C.y*5.7)*8.+t*15.;k.y=smoothstep(0.,.10,t)*(1.-t)*(1.-t*.6)*smoothstep(.5,2.6,d);}if(C.y<.5)k.x=-k.x-1.;amb=D;top=E;for(int i=0;i<2;i++){vec3 w=p+vec3(0.,s*.6,0.)-hp[i];float z=length(w);key+=vec3(.80,.91,1.)*smoothstep(.80,.985,dot(w/z,hd[i]))*hi[i]*90./(20.+z*z)*mix(1.,.25+hg(dot(w/z,normalize(cameraPosition-p)),.55),ms);}
 if(ms>.5){vec3 vd=normalize(cameraPosition-p);for(int i=0;i<8;i++){if(i>=kN)break;vec3 l=p-kL[i].xyz;float d2=dot(l,l);l/=sqrt(d2);float cn=kD[i].w>-1.?smoothstep(kD[i].w,kD[i].w+.35,dot(l,kD[i].xyz)):1.;top+=kC[i]*cn/(d2+1.)*.30*(.35+hg(dot(l,vd),.62));}for(int i=0;i<2;i++){vec3 w=p-tl[i].xyz;key+=vec3(1.,.035,.05)*tl[i].w*2.2/(1.+dot(w,w)*1.6);}vec3 w=p-blast.xyz;key+=blastC*blast.w*9./(90.+dot(w,w))*(.3+hg(dot(normalize(w),vd),.5));}
 gl_Position=projectionMatrix*v;}`,xy=Si+`uniform sampler2D a0,b0,f0;varying vec2 q;varying vec4 k;varying vec3 amb,top,key;varying float vD;
vec2 at(vec2 u,float n){u=clamp(u,.006,.994);return vec2((mod(n,${bf}.)+u.x)/${bf}.,1.-(floor(n/${bf}.)+1.-u.y)/${my}.);}
void main(){float mir=step(k.x,-.5),fr=mir>.5?-k.x-1.:k.x;vec2 u=q;if(mir>.5)u.x=1.-u.x;float n=floor(fr),f=fr-n;vec2 m=(texture2D(f0,at(u,n)).rg*255.-128.)/127.*.10;m.y=-m.y;vec2 u0=u-m*f,u1=u+m*(1.-f);
 vec4 a=mix(texture2D(a0,at(u0,n)),texture2D(a0,at(u1,n+1.)),f);if(a.a<.004)discard;vec4 b=mix(texture2D(b0,at(u0,n)),texture2D(b0,at(u1,n+1.)),f);a.rgb*=a.rgb;b.rgb*=b.rgb;if(k.w<0.){vec4 a2=textureLod(a0,at(u,n),3.2),b2=textureLod(b0,at(u,n),3.2);vec2 r=q*2.-1.;float al=smoothstep(.0,.95,mix(a2.a,a.a,.35))*smoothstep(1.,.25,length(r))*k.y*(-k.w);vec3 E=amb*1.7+top*(.45+.55*a2.g*a2.g)*1.4+key*(.5+.6*b2.g*b2.g);vec3 c=E*.62*al;float g=1.-exp(-vD*fogD);gl_FragColor=vec4(mix(c,fogC*al,g),al*.55);return;}if(mir>.5){float x=a.r;a.r=b.r;b.r=x;}
 float h=a.b*k.w,hb=textureLod(a0,at(u,n),4.5).b;hb*=hb*k.w;float front=b.g,rl=(a.r+b.r)*.5;
 vec3 E=amb*(a.r+b.r+front+b.b)*.62+top*a.g*1.5+key*(front*1.6+.15);vec3 c=E*vec3(.150,.146,.142);
 float dt=.10+1.5*front*front+.55*a.g*a.g+.5*rl*rl;vec3 hot,glow;if(k.z<.5){float x=h*(.45+1.1*dt);float e=pow(x,1.7)*26.;hot=e*mix(vec3(1.,.13,.012),mix(vec3(1.,.34,.065),vec3(1.,.62,.27),smoothstep(.55,1.15,x)),smoothstep(.04,.50,x));glow=vec3(1.,.34,.07);}else{float x=h*(.45+1.1*dt);float e=pow(x,1.5)*30.;hot=e*mix(vec3(.04,.16,1.),vec3(.46,.76,1.),smoothstep(.05,.8,x));glow=vec3(.16,.42,1.);}
 c+=glow*hb*hb*(1.2+5.*rl)*1.6+hot;float al=a.a*k.y*mix(.10,1.,smoothstep(7.,24.,vD));c*=al;float g=1.-exp(-vD*fogD);c=mix(c,fogC*(1.+flash*14.)*al,g);gl_FragColor=vec4(c,al);}`,Na=class{constructor(t,e,i=192,n=!1){this.N=i;let s=gn();this.a=new Float32Array(i*18);for(let c=0;c<i;c++)this.a[c*18+3]=-99;let a=this.b=new Bi(this.a,18);a.setUsage(si);let o=(c,f,u)=>s.setAttribute(c,new ci(a,f,u));o("A",4,0),o("B",4,4),o("C",4,8),o("D",3,12),o("E",3,15),s.instanceCount=i,this.i=0;let l=new kt({uniforms:{time:tt.time,hp:tt.hp,hd:tt.hd,hi:tt.hi,tl:tt.tl,kL:tt.kL,kD:tt.kD,kC:tt.kC,kN:tt.kN,blast:tt.blast,blastC:tt.blastC,fogC:tt.fogC,fogD:tt.fogD,flash:tt.flash,a0:{value:t.boomA},b0:{value:t.boomB},f0:{value:t.boomF}},vertexShader:vy,fragmentShader:xy,transparent:!0,depthWrite:!1,side:se,blending:Ge,blendSrc:re,blendDst:rn,blendSrcAlpha:Be,blendDstAlpha:re});this.m=new It(s,l),this.m.frustumCulled=!1,this.m.layers.set(3),this.m.renderOrder=n?21:22,e.add(this.m),n||this.shards(e)}add(t,e,i,n,s={}){let a=this.i*18,o=this.a,l=s.amb||[.03,.032,.035],c=s.top||l;o.set([t.x,t.y,t.z,tt.time.value+(s.delay||0),e.x,e.y,e.z,n,i,s.seed??Math.random(),s.blue?1:0,s.heat??1,...l,...c],a),this.b.needsUpdate=!0,this.i=(this.i+1)%this.N}shards(t){let e=this.M=160,i=new Oi,n=[],s=[],a=(d=>()=>(d=d*16807%2147483647)/2147483647)(31),o=[];for(let d=0;d<7;d++){let p=d/7*6.283,m=.55+.45*a();o.push([Math.cos(p)*m,(a()-.5)*.5,Math.sin(p)*m])}let l=(d,p,m)=>{let v=[p[0]-d[0],p[1]-d[1],p[2]-d[2]],g=[m[0]-d[0],m[1]-d[1],m[2]-d[2]],x=[v[1]*g[2]-v[2]*g[1],v[2]*g[0]-v[0]*g[2],v[0]*g[1]-v[1]*g[0]],b=Math.hypot(...x)||1;for(let _ of[d,p,m])n.push(..._),s.push(x[0]/b,x[1]/b,x[2]/b)},c=[.16,.62,-.1],f=[-.12,-.1,.16];for(let d=0;d<7;d++){let p=o[d],m=o[(d+1)%7];l(c,m,p),l(f,p,m)}i.setAttribute("position",new Kt(new Float32Array(n),3)),i.setAttribute("normal",new Kt(new Float32Array(s),3)),this.sa=new Float32Array(e*12);for(let d=0;d<e;d++)this.sa[d*12+3]=-99;let u=this.sb=new Bi(this.sa,12);u.setUsage(si),i.setAttribute("A",new ci(u,4,0)),i.setAttribute("B",new ci(u,4,4)),i.setAttribute("C",new ci(u,4,8)),i.instanceCount=e,this.si=0;let h=new kt({uniforms:{time:tt.time,blast:tt.blast,blastC:tt.blastC,pr:tt.pr,fogC:tt.fogC,fogD:tt.fogD,flash:tt.flash},side:se,vertexShader:`attribute vec4 A,B,C;uniform float time;varying vec3 n,w;varying float e,d,ed;mat3 ro(vec3 a,float t){float c=cos(t),s=sin(t),k=1.-c;return mat3(c+a.x*a.x*k,a.x*a.y*k+a.z*s,a.x*a.z*k-a.y*s,a.x*a.y*k-a.z*s,c+a.y*a.y*k,a.y*a.z*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,c+a.z*a.z*k);}
void main(){float t=time-A.w;n=w=vec3(0.);e=d=ed=0.;if(t<0.||t>B.w){gl_Position=vec4(0.,0.,-9.,1.);return;}float k=.35;vec3 p=A.xyz+B.xyz*(1.-exp(-k*t))/k;p.y-=4.905*t*t;float gy=C.w,h=p.y-gy;float sp=1.;if(h<.04){float o=.04-h;p.y=gy+.04+max(0.,sin(min(o*1.6,3.1416))*.16*exp(-o*.8));sp=.0;}
 float s=fract(A.w*37.+C.x*911.+B.x*3.7);vec3 a=normalize(vec3(sin(s*40.),cos(s*71.),sin(s*113.)+.01));float an=(6.+s*22.)*min(t,1.2)*(s>.5?1.:-1.);mat3 R=ro(a,an);w=p+R*(position*C.xyz);n=normalize(R*(normal/max(C.xyz,vec3(.01))));ed=length(position.xz);e=exp(-t*(1.1+s*1.6))*smoothstep(.1,.5,s);vec4 v=viewMatrix*vec4(w,1.);d=length(v.xyz);gl_Position=projectionMatrix*v;}`,fragmentShader:Si+"uniform vec4 blast;uniform vec3 blastC,pr[6];varying vec3 n,w;varying float e,d,ed;void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 s=N*N,l=s.x*(N.x>0.?pr[0]:pr[1])+s.y*(N.y>0.?pr[2]:pr[3])+s.z*(N.z>0.?pr[4]:pr[5]);vec3 v=blast.xyz-w;float q=dot(v,v);l+=blastC*blast.w*max(dot(N,v/sqrt(q)),0.)*12./(q+20.);vec3 c=l*vec3(.045,.045,.048)+vec3(1.,.20,.025)*e*(.25+22.*smoothstep(.72,1.02,ed));gl_FragColor=vec4(aerial(c,d),min(1.,1./max(d,1.)));}"});this.sm=new It(i,h),this.sm.frustumCulled=!1,this.sm.layers.set(3),t.add(this.sm)}shard(t,e,i,n,s,a=0){let o=this.si*12;this.sa.set([t.x,t.y,t.z,tt.time.value+a,e.x,e.y,e.z,n,i[0],i[1],i[2],s],o),this.sb.needsUpdate=!0,this.si=(this.si+1)%this.M}},uc=class{constructor(t){let e=gn(),i=(c=>()=>(c=c*16807%2147483647)/2147483647)(77),n=this.n=37,s=this.off=[],a=0;for(let c=0;c<7&&a<n;c++){let f=7-c*.9;for(let u=0;u<=f&&a<n;u++,a++)s.push([(u-f/2)*7.4+(i()-.5)*2.4,14-c*4.6+(i()-.5)*1.7,(i()-.5)*18,i()])}this.n=s.length,this.a=new Float32Array(this.n*8);let o=this.b=new Bi(this.a,8);o.setUsage(si),e.setAttribute("A",new ci(o,4,0)),e.setAttribute("B",new ci(o,4,4)),e.instanceCount=this.n,this.k=0,this.gone=new Float32Array(this.n),this.dead=-1,this.c=new G,this.on=!1;let l=new kt({uniforms:{time:tt.time,fogC:tt.fogC,fogD:tt.fogD,flash:tt.flash,k:{value:0}},transparent:!0,depthWrite:!1,blending:Ge,blendSrc:re,blendDst:rn,blendSrcAlpha:Be,blendDstAlpha:re,vertexShader:"attribute vec4 A,B;uniform float time;varying vec2 q;varying vec4 c;varying float d;void main(){q=vec2(position.x,position.y*2.-1.);c=B;vec4 v=viewMatrix*vec4(A.xyz,1.);d=length(v.xyz);float s=mix(3.4,6.4,step(.001,B.y));v.xy+=q*s;q*=s/2.35;gl_Position=projectionMatrix*v;if(B.x<=0.)gl_Position=vec4(0.,0.,-9.,1.);}",fragmentShader:Si+`uniform float time,k;varying vec2 q;varying vec4 c;varying float d;void main(){float t=c.y,a=c.w,cs=cos(a),sn=sin(a);vec2 p=vec2(q.x*cs-q.y*sn,q.x*sn+q.y*cs);float w=fwidth(p.x)+.02,arm=smoothstep(w+.030,.030,abs(abs(p.y)-.10-abs(p.x)*.16))*step(abs(p.x),.62)+smoothstep(w+.05,.05,length(p*vec2(.8,1.))-.13);vec2 h=vec2(abs(p.x)-.58,p.y);arm+=.55*smoothstep(w+.02,.02,abs(h.y-.03))*step(abs(h.x),.34);float body=clamp(arm,0.,1.)*(1.-smoothstep(0.,.25,t))*c.x;float r=length(q);
 vec2 ey=vec2(abs(p.x)-.075,p.y+.02),rt=vec2(abs(p.x)-.58,(p.y-.055)*3.4);float rr=length(rt);vec3 red=vec3(1.,.028,.022)*(16.*exp(-dot(ey,ey)*1500.)+1.6*smoothstep(.055,.0,abs(rr-.27))*(.6+.4*sin(time*31.+c.z*50.))+.42*exp(-r*6.5))*step(t,.0001);float b=t>0.?exp(-t*3.2)*smoothstep(0.,.05,t):0.;vec3 blue=(vec3(.75,.90,1.)*26.*exp(-r*r*(3.2+t*5.))+vec3(.10,.34,1.)*9.*exp(-r*1.5))*b;vec3 o=(red*c.x+blue);float g=exp(-d*fogD*.35);gl_FragColor=vec4(o*g+fogC*.4*body*(1.-g),body*g);if(max(body,max(o.r,o.b))<.002)discard;}`});this.m=new It(e,l),this.m.frustumCulled=!1,this.m.layers.set(3),this.m.renderOrder=21,this.m.visible=!1,t.add(this.m)}update(t,e,i,n){if(!this.on&&this.k<=0){this.m.visible=!1;return}this.k=Math.max(0,Math.min(1,this.k+(this.on?t*.7:-t*1.5))),this.m.visible=!0,this.c.lengthSq()<1&&this.c.copy(e),this.c.lerp(e,1-Math.exp(-t*2.2));let s=tt.time.value,a=this.a,o=0;for(let l=0;l<this.n;l++){let c=this.off[l],f=l*8,u=s*.6+c[3]*20,h=(C,k)=>{let I=Math.sin(C*127.1+k*311.7+l*74.7)*43758.5453;return I-Math.floor(I)},d=s/(1+c[3]*.9)+c[3]*9,p=Math.floor(d),m=d-p,v=Math.min(1,m*1.9),g=v*v*(3-2*v),x=(C,k)=>((h(p-1,C)+(h(p,C)-h(p-1,C))*g)*2-1)*k,b=s/4.6+c[3]*7,_=Math.floor(b),w=b-_,S=h(_,5)<.3?Math.sin(Math.PI*w)**2:0,E=(c[0]+x(1,6.5)+Math.sin(u)*1.4)*(1-S*.78)+S*(h(_,6)*2-1)*5,y=(c[1]+x(2,3.4)+Math.sin(u*1.37)*.9)*(1-S)+S*(-19+h(_,7)*5),M=(c[2]+x(3,9))*(1-S*.5)-S*(18+h(_,8)*22);a[f]=this.c.x+n.x*E+i.x*M,a[f+1]=this.c.y+y,a[f+2]=this.c.z+n.z*E+i.z*M,a[f+3]=0;let T=0,R=this.k;this.dead>=0?(T=s-this.dead-c[3]*.55-Math.hypot(c[0],c[1])*.012,T<0?T=0:T=Math.max(T,.001),T>1.5?R=0:o++):this.gone[l]&&(T=Math.max(s-this.gone[l],.001),T>1.5&&(R=0),T>9&&(this.gone[l]=0,T=0)),a[f+4]=R,a[f+5]=T,a[f+6]=c[3],a[f+7]=Math.max(-.7,Math.min(.7,(h(p-1,1)-h(p,1))*1.5*Math.sin(Math.PI*v)))+Math.sin(u*.9)*.12}this.b.needsUpdate=!0,this.dead>=0&&!o&&(this.dead=-1,this.on=!1,this.k=0)}burst(){this.dead<0&&this.k>.05&&(this.dead=tt.time.value)}shoot(t){this.gone[t]||(this.gone[t]=tt.time.value||.001)}reset(){this.gone.fill(0),this.on=!1,this.k=0,this.dead=-1,this.c.set(0,0,0),this.m.visible=!1}};var ws=9.9,Js=4.4,wf=6.6,Ua=Js+wf,ka=8.5,ep=r=>Ua-Math.abs(r)*wf/ws,vt=(r=0,t=0,e=0)=>new G(r,t,e),{sin:Je,cos:Zi,abs:Fa,min:dc,max:Ur,PI:ri}=Math,Hi=(r,t=0,e=1)=>r<t?t:r>e?e:r,$n=1e3,yy=8.6;var xi=182,Nn=-15,_f=[[30,1.1],[58,.9],[90,.8],[140,.95],[163,.5]];var ip=[.2,.215,.23],by=[.03,.034,.038];var pc=(r,t,e,i)=>{let n=r._t;n||(n=r._t=new qn(r),n.colorSpace=Qe,n.anisotropy=4);let s=new It(new Ye(t,e),new kt({transparent:!i,depthWrite:!!i,...i?{}:{blending:Ge,blendSrc:Yn,blendDst:rn,blendSrcAlpha:Be,blendDstAlpha:re,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},uniforms:{t:{value:n},k:{value:i||.3}},vertexShader:"varying vec2 u;varying float d;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);d=length(m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform sampler2D t;uniform float k;varying vec2 u;varying float d;void main(){vec4 c=texture2D(t,u);gl_FragColor=vec4(c.rgb*k,${i?"-min(1.,1./max(d,1.))":"c.a*.8"});}`}));return s.layers.set(0),s.userData.t=n,s},Mf=(r,t,e,i,n,s={})=>{let a=document.createElement("canvas");a.width=t,a.height=e;let o=a.getContext("2d");return o.fillStyle=n,o.font=`${s.w||900} ${i}px Arc,KR,sans-serif`,o.textAlign=s.a||"center",o.textBaseline="middle",o.fillText(r,s.a==="left"?i*.1:t/2,e/2+i*.04),a},mc=class{constructor(t){this.G=t;let e=t.scene;this.g=new de,this.g.position.set(0,0,-$n),e.add(this.g),this.g.visible=!1,this.course(),this.world(),this.room(),this.make()}flick(){let t=this.t||0,e=Je(t*13.7)*Je(t*7.3+1)*Je(t*3.1);return this.fk=t*.31%1<.22?e>.05?1:.06:1}glow(t,e,i=1.5){let n=.075;for(let[s,a]of _f){let o=(t-s)/5.2,l=e/6.5;n+=a*Math.exp(-o*o-l*l)*(i>6.6?.12:1)}return n+=.3*Hi((t-120)/60)**2*(i<7?1:.4),dc(1,n)}course(){let t=this.C=Object.create(this.G.course);Object.assign(t,{f:i=>({x:0,y:0,z:-i,th:0,k:0,g:0,bank:0,hw:3.2,zone:2}),at:(i,n=0,s=0,a={})=>Object.assign(a,{x:n,y:s,z:-i,th:0,slope:0,roll:0,zone:2,hw:3.2,k:0,sa:0}),lift:()=>0,liftG:()=>0,hasRoad:()=>!0,zoneAt:()=>2,pots:[],kick:[],L:1e6,start:$n,finish:9e5,tunnel:[-1e5,9e5],inside:[-3e5,-2e5],under:[-3e5,-2e5],gap:[-3e5,-3e5]})}world(){let t=this.G.world,e=this.W=Object.create(t),i=[],n=(l,c,f,u,h,d,p,m={})=>i.push(Object.assign({s:$n+l,p:vt(c,f,-$n-l),n:vt(u[1]-c,u[2]-f,-(u[0]-l)).normalize(),I:h,r:d,I0:h,cone:p},m));n(-.5,-.5,6.7,[.1,0,0],[330,372,352],.3,.66,{key:1}),n(8.6,5.9,5.2,[-.4,.1,.6],[26,330,215],.16,.8),n(8.2,-6.2,4.8,[-.2,0,.7],[22,270,180],.2,.78),n(-5.4,4.2,2.6,[-.6,0,.6],[70,3,4.4],.25,.72),n(14.4,-7.2,5.2,[9,-2,0],[13,.7,.5],.1,0,{beacon:1});let s=t.lamps,a=t.halos,o=this;Object.assign(e,{C:this.C,key:i,slots:null,over:null,dome:null,visible(){},lit:()=>[.016,.052,.04],lamps(...l){let c=o.t||0,f=o.flick();for(let h of i)h.I=h.beacon?h.I0.map(d=>d*Math.pow(Ur(0,Je(c*2.1)),3)):h.I0;let u=s.apply(this,l);return u.forEach((h,d)=>{h.l&&(tt.kD.value[d].w=h.l.cone)}),u},halos(l,c,f,u,h,d){a.call(this,l,c,f,u,h,d);for(let p of h)p.multiplyScalar(1.3)},probe(l,c,f,u){let h=l===-1?4.6:l===-2?f:.2;u[0].set(.052*h,.057*h,.062*h),u[1].set(.052*h,.057*h,.062*h),u[2].set(.105*h,.113*h,.123*h),u[3].set(.046*h,.049*h,.053*h),u[4].set(.06*h,.066*h,.072*h),u[5].set(.05*h,.055*h,.06*h);let d=[[.55,1.45,1.12],[.55,1.45,1.12],[.6,1.3,1.05],[.5,1.05,.85],[.55,1.5,1.15],[1.25,.62,.62]];for(let p=0;p<6;p++)u[p].x*=d[p][0],u[p].y*=d[p][1],u[p].z*=d[p][2];return u}})}room(){let t=this.g,e=(P,D,F)=>vt(D,F,-P),i=new di({}),n=(...P)=>i.box(e,...P),s=this.ani=[];i.lt=(P,D,F)=>F>15?this.glow(F,P*.55,D):.16+.1*Hi(D<1?1:.6);let a=[.06,.068,.066],o=[.034,.039,.038],l=[.013,.015,.015],c=[.17,.185,.18],f=[.022,.026,.025],u=[.52,.23,.1],h=[.02,.85,.5],d=[.8,.24,.03],p=[.38,.05,.35],m=[.34,.75,0],v=[.95,0,0],g=[.5,0,0];this.pal={ALU:c,INK:l,PAN:a};let x=(P,D=0)=>{let F=P.mesh();return F.material.uniforms.rig.value=1,F.material.uniforms.rainK.value=0,F.material.uniforms.grit.value=D,this.W.probe(0,0,0,F.material.uniforms.pr.value),F},b=(P,D,F,H,Y,nt=m,et=20,K=H)=>{P.tube([D,F],[H,K],Y,nt,et);let V=F.clone().sub(D).normalize(),W=(Fa(V.y)>.9?vt(1,0,0):vt(0,1,0)).cross(V).normalize(),J=V.clone().cross(W);for(let[ct,at,pt]of[[D,H,-1],[F,K,1]])for(let At=0;At<et;At++){let wt=Wt=>ct.clone().addScaledVector(W,Zi(Wt)*at).addScaledVector(J,Je(Wt)*at),Rt=At/et*2*ri,Ft=(At+1)/et*2*ri;P.quad(pt>0?[ct,wt(Rt),wt(Ft),wt(Ft)]:[ct,wt(Ft),wt(Rt),wt(Rt)],Y,nt)}},_=(P,D,F,H,Y,nt,et=m,K=28)=>{let V=[];for(let W=0;W<=K;W++){let J=W/K*2*ri;V.push(F==="x"?vt(D.x,D.y+Je(J)*H,D.z+Zi(J)*H):F==="z"?vt(D.x+Zi(J)*H,D.y+Je(J)*H,D.z):vt(D.x+Zi(J)*H,D.y,D.z+Je(J)*H))}P.tube(V,V.map(()=>Y),nt,et,8)},w=(P,D,F,H,Y,nt=i)=>{let et=P[1].clone().sub(P[0]),K=P[3].clone().sub(P[0]);nt.quad(et.cross(K).dot(D)<0?[P[1],P[0],P[3],P[2]]:P,F,H,Y)};this.face=w;let S=15,E=(P,D)=>{let F=Je(P*127.1+D*311.7)*43758.5453;return F-Math.floor(F)};this.FC=[];for(let P of[-1,1])for(let D of[1,0]){let F=D?[P*ka,0]:[P*ws,Js],H=D?[P*ws,Js]:[0,Ua],Y=Math.hypot(H[0]-F[0],H[1]-F[1]),nt=vt(-(H[1]-F[1])*P/Y,(H[0]-F[0])*P/Y,0);D||nt.set(-P*wf/Y,-ws/Y,0);let et=(J,ct,at=0)=>vt(F[0]+(H[0]-F[0])*ct/Y+nt.x*at,F[1]+(H[1]-F[1])*ct/Y+nt.y*at,-J);this.FC.push({at:et,len:Y,n:nt,lo:D,sd:P}),w([et(Nn,0,-.16),et(xi,0,-.16),et(xi,Y,-.16),et(Nn,Y,-.16)],nt,l,v);let K=D?1:2,V=Y/K,W=8;for(let J=-13-W;J<xi;J+=W)for(let ct=0;ct<K;ct++){let at=Hi(J+.03,Nn,xi),pt=Hi(J+W-.03,Nn,xi);if(pt-at<.2)continue;let At=ct*V+.03,wt=(ct+1)*V-.03,Rt=E(Math.round(J/W)+(D?31:0),ct+P*5),Ft=.05,Wt=Rt<.5?[.118,.13,.127]:[.132,.145,.141],Ot=.035;w([et(at+Ot,At+Ot,Ft),et(pt-Ot,At+Ot,Ft),et(pt-Ot,wt-Ot,Ft),et(at+Ot,wt-Ot,Ft)],nt,Wt,[.4+.05*Rt,.1,.45]);for(let[he,Ce,Me]of[[[at,At],[pt,At],1],[[pt,At],[pt,wt],2],[[pt,wt],[at,wt],3],[[at,wt],[at,At],4]]){let Re=([ye,z])=>[ye===at?at+Ot:pt-Ot,z===At?At+Ot:wt-Ot],q=Re(he),je=Re(Ce);w([et(q[0],q[1],Ft),et(je[0],je[1],Ft),et(Ce[0],Ce[1],-.02),et(he[0],he[1],-.02)],nt,[.19,.205,.2],[.34,.3,.3])}}}for(let P of[-1,1])i.tube([vt(P*(ws-.1),Js,-Nn),vt(P*(ws-.1),Js,-xi)],[.15,.15],c,m,6),n(Nn,xi,P*(ka+.02)-.16,P*(ka+.02)+.1,0,.16,l,p);i.tube([vt(0,Ua-.22,-Nn),vt(0,Ua-.22,-xi)],[.26,.26],l,p,6);let y=this.G.riders.A.m.d.axles;n(-3.4,3.4,-1.75,-.87,-.02,.022,[.17,.18,.19],[.33,.8,0]),n(-3.4,3.4,.87,1.75,-.02,.022,[.17,.18,.19],[.33,.8,0]);for(let P of[-1,1]){for(let D of[1.05,1.31,1.57])n(-3.4,3.4,P*D-.016,P*D+.016,.0221,.0225,l,v);n(-3.4,3.4,P*1.75-.02,P*1.75+.02,0,.03,c,m),n(-3.4,3.4,P*1.8-.008,P*1.8+.008,.004,.012,h,g,5);for(let D=-3.1;D<3.2;D+=.62)b(i,e(D,P*1.18,.02),e(D,P*1.18,.045),.026,c,m,8);for(let D of[y[0][0],y[1][0]])n(D-.22,D+.22,P*.98,P*1.38,.022,.2,o,p),n(D-.14,D+.14,P*1.04,P*1.32,.2,.24,l,v),b(i,e(D,P*1.18,.24),e(D,P*1.18,.36),.06,c,m,14),n(D-.225,D-.215,P*1.1,P*1.26,.1,.13,[.1,1,.45],g,5),i.tube([e(D-.2,P*1.34,.12),e(D-.5,P*1.55,.05),e(D-1,P*1.95,.03),e(D-1.4,P*2.9,.02)],[.016,.016,.016,.016],l,[.5,0,.2],6)}for(let P of[-1,1])n(S+1,xi-3,P*3.1-.055,P*3.1+.055,0,.05,c,m),n(S+1,xi-3,P*3.1-.012,P*3.1+.012,.05,.052,l,v),n(S+1,xi-3,P*3.32-.008,P*3.32+.008,.002,.012,h,g,4);for(let[P,D]of[[xi,1],[Nn,-1]])w([vt(-13,-.1,-P),vt(13,-.1,-P),vt(13,13,-P),vt(-13,13,-P)],vt(0,0,D),o,p);let M=x(i,1);this.W.probe(-1,0,0,M.material.uniforms.pr.value),M.material.uniforms.glow.value=.62,M.frustumCulled=!1,t.add(M),this.shell=M,this.mood(t,x,P=>P,e,b);let T=new Ye(yy*2,xi-Nn);T.rotateX(-ri/2),T.translate(0,0,-(xi+Nn)/2);let R=this.G.world;this.rol={value:new ne(0,0,0,0)},this.scan={value:0},this.fan={value:0},this.pool={value:_f.map(P=>new jt(P[0],P[1]))};let C=new It(T,vi(lc.replace("uniform sampler2D refl;","uniform vec4 rol;uniform float scan,fan,run;uniform vec3 hot;uniform vec2 pool[5];uniform sampler2D refl;")+`float gh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}
float ln(float d,float w){float f=fwidth(d)*.7+.0008;return smoothstep(w+f,w-f,abs(d));}
void main(){vec2 p=vec2(vO.x,-vO.z);for(int i=0;i<2;i++){float a=i==0?rol.x:rol.y;if(abs(p.x)<.86&&abs(p.y-a)<.30)discard;}vec3 V=normalize(cameraPosition-vW);float n1=gn(p*.8),n2=gn(p*5.3),n3=gn(p*61.),sc=gn(vec2(p.x*23.,p.y*.7));
 float bay=smoothstep(15.02,14.98,p.y),bed=step(abs(p.x),1.75)*step(abs(p.y),3.4);vec3 a;float r,jo=0.;
 vec2 t=p/.6,ti=floor(t),tf=(fract(t)-.5)*.6;float id=gh(ti+3.);float e=.3-max(abs(tf.x),abs(tf.y));jo=smoothstep(.006,.001,e);
 vec3 at=vec3(.060,.065,.071)*(.86+.22*id)*(.92+.16*n3);float vent=step(.90,gh(ti+17.))*step(2.4,abs(p.x));vec2 hp2=fract(tf/.045)-.5;float hole=vent*smoothstep(.34,.26,length(hp2))*step(.04,e);at*=1.-.88*hole;at*=1.-.75*jo;
 vec3 ar=vec3(.040,.043,.047)*(.85+.3*n1)*(.9+.2*n3);ar+=vec3(.018)*smoothstep(.74,.9,sc);
 a=mix(ar,at,bay);r=mix(mix(.13,.24,n1*.5+n2*.5),mix(.26,.38,id)*(1.+.4*n3),bay);a=mix(a,vec3(.12,.126,.132)*(.9+.2*gn(vec2(p.x*90.,p.y*2.))),bed);r=mix(r,.30,bed);jo*=1.-bed;
 // painted reference marks: thin, white, exact
 float mk=0.;if(p.y>15.){float m1=ln((fract(p.y+.5)-.5),.008)*step(2.70,abs(p.x))*step(abs(p.x),2.90),m5=ln((fract(p.y/5.+.5)-.5)*5.,.012)*step(2.30,abs(p.x))*step(abs(p.x),2.90),m25=ln((fract(p.y/25.+.5)-.5)*25.,.025)*step(abs(p.x),2.90);mk=max(max(m1,m5),max(m25,ln(abs(p.x)-2.90,.010)));mk=max(mk,ln(p.x,.007)*step(.35,fract(p.y/2.)));}
 else{mk=max(ln(abs(p.x)-2.35,.010)*step(abs(p.y),4.05),ln(abs(p.y)-4.05,.010)*step(abs(p.x),2.36));vec2 q=abs(p)-vec2(2.35,4.05);mk=max(mk,max(ln(q.x,.004)*step(abs(q.y),.22),ln(q.y,.004)*step(abs(q.x),.22)));mk=max(mk,ln(length(q)-.12,.004));mk=max(mk,ln(p.x,.004)*step(4.05,abs(p.y)));}
 a=mix(a,vec3(.46,.48,.50)*(.8+.3*n2),mk*.85);r=mix(r,.42,mk);
 vec3 E=vec3(0.),Eo=E;for(int i=0;i<8;i++){if(i>=kN)break;vec3 l=kL[i].xyz-vW;float d2=dot(l,l),d=sqrt(d2);l/=d;float cc=dot(-l,kD[i].xyz),cn=smoothstep(kD[i].w,kD[i].w+.35,cc)*max(l.y,0.)/(d2+.25);vec3 e=kC[i]*cn/PI;Eo+=e;E+=e*(i<4?shd(i,vW,vec3(0.,1.,0.)):1.);}
 float wetp=smoothstep(.46,.66,gn(p*.42+3.)*.7+n2*.3);a*=1.-.45*wetp;r=mix(r,.055,wetp*.9);
 vec3 L=E+vec3(.0045,.017,.0125);for(int i=0;i<5;i++){vec2 u=vec2(p.x/3.9,(p.y-pool[i].x)/4.4);L+=vec3(.26,.62,.48)*pool[i].y*.80*exp(-pow(dot(u,u),1.7));}
 {float rb=fract((p.y+13.)/16.+.5)*16.-8.;float id8=floor((p.y+13.)/16.+.5);float ph=fract((id8*16.+run)/48.);float pl=.34+.35*exp(-ph*ph*40.)+.35*exp(-(1.-ph)*(1.-ph)*40.);float sx=8.3-abs(p.x);L+=vec3(.02,.95,.60)*pl*(1.1/(1.+rb*rb*1.3+sx*sx*.35)+.16/(1.+rb*rb*.8));float q=length(vec2(p.x/3.0,(p.y-1.)/5.0));L+=vec3(.78,1.,.92)*(exp(-pow(q,5.))*.62+.10*exp(-q*1.1));L+=hot*.5/(1.+dot(p-vec2(0.,30.),p-vec2(0.,30.))*.002);}
 L+=vec3(.42,.012,.018)*exp(-dot(p-vec2(4.6,-4.4),p-vec2(4.6,-4.4))*.035)*1.7;
 {float fd=max(0.,p.y-96.)/86.;float an=atan(p.x,max(.1,190.-p.y)*.16)*3.+fan*.6;L+=vec3(.02,.60,.39)*fd*fd*(.35+.65*smoothstep(-.4,.5,sin(an*2.)))*exp(-p.x*p.x*.05)*.8;}
 L*=mix(.18,1.,clamp(occ(vW,vec3(0.,1.,0.)),0.,1.));
 float ry=fract((p.y+13.)/16.)*16.-8.,rv=abs(p.x)/4.6+abs(ry)/8.,rl=0.,rp=fract((p.y+13.+run)/48.);
 vec3 o=a*L+vec3(.02,.85,.52)*rl*(.55+3.*exp(-rp*rp*60.)+3.*exp(-(1.-rp)*(1.-rp)*60.));o+=vec3(.02,.45,.85)*(exp(-abs(p.y-scan)*26.)*1.1+exp(-abs(p.y-scan)*3.)*.06)*step(abs(p.x),2.1);
 for(int i=0;i<2;i++){vec3 v=hp[i]-vW;float d2=dot(v,v),d=sqrt(d2);v/=d;float c=dot(-v,hd[i]);o+=a*hc*hi[i]*smoothstep(.86,.985,c)*300./(d2+HB)*max(v.y,0.)/PI*hsh(i,vW,vec3(0.,1.,0.));vec3 tv=tl[i].xyz-vW;float td=dot(tv,tv);o+=a*vec3(1.,.035,.045)*tl[i].w*max(tv.y,0.)/sqrt(td)/(td+.2)*1.1;}if(blast.w>.01){vec3 v=blast.xyz-vW;float d2=dot(v,v);o+=a*blastC*blast.w*90./(d2+9.)*max(v.y,0.)/sqrt(d2)/PI;}
 float nv=max(V.y,.03);float F=.045+.955*pow(max(1.-nv,0.),5.);vec2 off=(vec2(n2,gn(p*5.3+9.))-.5)*.008*smoothstep(60.,5.,vD)+(id-.5)*.006*bay;o+=planar(off,r)*F*mix(1.25,.55,r*2.)*(1.-.7*jo)*(1.-hole);gl_FragColor=vec4(o,-min(1.,1./max(vD,1.)));}`,{refl:R.refl,res:R.res,reflK:R.reflK,rol:this.rol,scan:this.scan,fan:this.fan,pool:this.pool,run:this.run,hot:this.hot}));C.layers.set(0),C.frustumCulled=!1,C.geometry.setAttribute("ao",new Kt(new Float32Array(4).fill(1),1)),t.add(C),this.floor=C,this.roll=[0,1].map(()=>{let P=new di({}),D=.26,F=48;for(let K=0;K<F;K++){let V=K/F*2*ri,W=(K+1)/F*2*ri,J=K%4?1:1.02,ct=(at,pt,At)=>vt(pt,Je(at)*At,Zi(at)*At);P.quad([ct(V,-.84,D*J),ct(V,.84,D*J),ct(W,.84,D*J),ct(W,-.84,D*J)],K%4?[.13,.137,.144]:[.4,.41,.42],[.3,.85,0]);for(let at of[-1,1])P.quad(at<0?[ct(V,-.84,D*1.03),ct(V,-.76,D*1.03),ct(W,-.76,D*1.03),ct(W,-.84,D*1.03)]:[ct(V,.76,D*1.03),ct(V,.84,D*1.03),ct(W,.84,D*1.03),ct(W,.76,D*1.03)],K%8<4?[.6,.61,.62]:l,p)}let H=x(P);H.position.y=-.27,t.add(H);let Y=new di({}),nt=(K,V,W)=>vt(V,W,-K);Y.box(nt,-.32,.32,-.9,.9,-.62,-.6,l,v);for(let K of[-1,1])Y.box(nt,K*.32-.02,K*.32+.02,-.9,.9,-.6,.004,c,m),Y.box(nt,-.32,.32,K*.88-.02,K*.88+.02,-.6,.004,c,m),Y.box(nt,K*.297-.003,K*.297+.003,-.84,.84,-.05,-.04,h,g,6);let et=x(Y);return t.add(et),{o:H,pit:et}}),this.scan.value=-99;let k=P=>{let D=new di({});P(D);let F=x(D);return F.material.uniforms.grit.value=0,F},I=(P,D,F)=>b(P,vt(-F,0,0),vt(F,0,0),D,l,p,22),N=[.44,.455,.47];for(let P of[-1,1])for(let D of[1.9]){let F=new de;F.position.set(P*3.15,0,-D),t.add(F),F.add(k(K=>{K.box(e,-.36,.36,-.36,.36,0,.05,c,m),b(K,vt(0,.05,0),vt(0,.46,0),.25,N,p,28,.21),_(K,vt(0,.47,0),"y",.212,.012,h,g),K.box(e,-.1,.1,-.42,-.22,.05,.3,l,p)}));let H=new de;H.position.y=.46,F.add(H),H.add(k(K=>{b(K,vt(0,0,0),vt(0,.2,0),.2,N,p,28),K.box(e,-.16,.16,-.17,-.09,.12,.46,N,p),K.box(e,-.16,.16,.09,.17,.12,.46,N,p),I(K,.13,.2)})),H.children[0].position.y=0;let Y=new de;Y.position.y=.34,H.add(Y),Y.add(k(K=>{I(K,.15,.1),b(K,vt(0,.05,0),vt(0,1.02,0),.105,N,p,22,.085),K.box(e,.07,.1,-.03,.03,.2,.85,l,p),K.tube([vt(.1,.1,.06),vt(.13,.5,.12),vt(.1,.98,.06)],[.018,.018,.018],l,[.5,0,.2],7),I(K,.14,.09)}));let nt=new de;nt.position.y=1.05,Y.add(nt),nt.add(k(K=>{I(K,.125,.125),b(K,vt(0,.03,0),vt(0,.86,0),.085,N,p,22,.06),_(K,vt(0,.6,0),"y",.073,.008,d,p)}));let et=new de;et.position.y=.88,nt.add(et),et.add(k(K=>{I(K,.075,.08),b(K,vt(0,.02,0),vt(0,.16,0),.05,l,p,16),K.box(e,-.09,.09,-.13,.13,.16,.27,l,p),K.box(e,-.092,-.09,-.1,.1,.19,.2,h,g,10);for(let V of[-.075,0,.075])b(K,vt(V,.27,0),vt(V,.31,0),.03,c,m,14),b(K,vt(V,.31,0),vt(V,.312,0),.024,[.01,.03,.08],[.04,0,1],14)})),s.push(K=>{let V=K*.5+(P>0?1.7:0);H.rotation.y=P*(ri/2)+.25*Je(V*.8),Y.rotation.x=.42+.13*Je(V),nt.rotation.x=1.38+.18*Je(V*1.3+1),et.rotation.x=.55+.2*Je(V*1.7+2)})}for(let P of[25,50,75,100,150]){let D=pc(Mf(P+" m",512,200,150,"#e6eef3",{w:760}),2,.78);D.rotation.x=-ri/2,D.position.set(-1.72,.006,-P+.65),t.add(D)}let B=(P,D,F,H,Y,nt,et,K=.5,V="left")=>{let W=pc(Mf(P,2048,160,D,"#ffffff",{a:V,w:700}),F*12.8,F);W.rotation.y=et,W.position.set(H,Y,-nt),W.material.uniforms.k.value=K,t.add(W)},O=(P,D,F,H,Y,nt,et,K=1.6)=>{let V=pc(P,D,F,K);return V.rotation.y=et,V.position.set(H,Y,-nt),t.add(V),V},U=(P,D)=>{let F=document.createElement("canvas");return F.width=P,F.height=D,F};this.scr=U(1024,300),this.sc=O(this.scr,5.8,1.7,0,5.62,S-.42,0,1.7),this.scT=0,this.con=U(512,294),this.bp=U(1024,512),this.blue(),this.dyn=[],this.sc.visible=!1,this.shots=[]}mood(t,e,i,n,s){let a=(y,M,T,R,C,k)=>this.face(y,M,T,R,C,k);this.run={value:0},this.hot={value:new G};let o=[.5,0,0],l=[.42,.7,0],c=[.5,.1,.2],f=[.022,.025,.029],u=this.ani,h=this,d=(y,M,T,R,C,k={})=>{let I=y.distanceTo(M),N=new ds(T,R,I,k.seg||56,10,!0);N.translate(0,-I/2,0);let B=new It(N,new kt({transparent:!0,depthWrite:!1,side:se,blending:Ge,blendSrc:re,blendDst:re,blendSrcAlpha:Be,blendDstAlpha:re,uniforms:{time:tt.time,c:{value:new G(...C)},k:{value:1},fan:{value:0},bl:{value:k.blades||0},fall:{value:k.fall||1.5}},vertexShader:"varying vec3 n,v,o;varying float h;void main(){h=uv.y;o=position;vec4 w=modelMatrix*vec4(position,1.);n=normalize(mat3(modelMatrix)*normal);v=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"varying vec3 n,v,o;varying float h;uniform float time,k,fan,bl,fall;uniform vec3 c;float gh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}void main(){float d=length(v),e=abs(dot(normalize(n),v/d));e=e*e*(3.-2.*e);float s=gn(vec2(o.x*.9+o.z*.7,o.y*.55+time*.10))*.6+gn(vec2(o.z*2.1-o.x,o.y*1.3-time*.16))*.4;float b=1.;if(bl>0.)b=mix(.12,1.,smoothstep(-.3,.4,sin((atan(o.z,o.x)+fan)*bl)));float a=e*pow(h,fall)*(.45+.9*s)*b*k*smoothstep(.3,2.2,d);gl_FragColor=vec4(c*a,0.);}"}));return B.position.copy(y),B.quaternion.setFromUnitVectors(vt(0,-1,0),M.clone().sub(y).normalize()),B.layers.set(2),B.frustumCulled=!1,B.renderOrder=22,t.add(B),B.material.uniforms},p=new di({}),m=(...y)=>p.box(n,...y),v=(y,M,T,R,C=26)=>{let k=M.clone().sub(y).normalize();s(p,y.clone().addScaledVector(k,-R),y,T*.8,f,c,22,T),s(p,y.clone().addScaledVector(k,-.03),y.clone().addScaledVector(k,-.02),T*.86,[.62,1.05,.88],o,22);for(let I=0;I<22;I++){let N=I/22*2*ri,B=(I+1)/22*2*ri,O=(Fa(k.y)>.9?vt(1,0,0):vt(0,1,0)).cross(k).normalize(),U=k.clone().cross(O),P=(D,F,H)=>y.clone().addScaledVector(k,H).addScaledVector(O,Zi(D)*F).addScaledVector(U,Je(D)*F);p.quad([P(N,0,.004),P(B,T*.84,.004),P(N,T*.84,.004),P(N,0,.004)].slice(0,3).concat([P(N,T*.84,.004)]),[.62,1.05,.88],o,C),p.quad([P(N,T,0),P(B,T,0),P(B,T*1.25,.22),P(N,T*1.25,.22)],f,c)}p.tube([y.clone().addScaledVector(k,-R*.5),vt(y.x,ep(y.x),y.z)],[.03,.03],f,c,6)},g=n(-.5,-.5,6.7),x=n(.1,0,0);v(g,x,.2,.55,30),d(g,n(.15,.02,-.1),.2,2.55,[.036,.062,.05],{fall:1.15});let b=n(8.6,5.9,5.2),_=n(-.4,.1,.6);v(b,_,.17,.5,30),d(b,_,.17,1.9,[.005,.062,.04],{fall:1.3});let w=n(8.2,-6.2,4.8),S=n(-.2,0,.7);v(w,S,.14,.4,16),d(w,S,.14,1.7,[.004,.046,.03],{fall:1.3});{let M=vt(0,4,-xi+.25),T=new di({});for(let N=0;N<40;N++){let B=N/40*2*ri,O=(N+1)/40*2*ri,U=(P,D)=>vt(Zi(P)*D,Je(P)*D,0);T.quad([U(0,0),U(B,3.1),U(O,3.1),U(O,3.1)],[.05,.92,.6],o,7)}let R=e(T);R.position.copy(M),t.add(R);for(let N=0;N<48;N++){let B=N/48*2*ri,O=(N+1)/48*2*ri,U=(P,D,F)=>vt(M.x+Zi(P)*D,M.y+Je(P)*D,M.z+F);p.quad([U(B,3.1,0),U(B,3.1,.9),U(O,3.1,.9),U(O,3.1,0)],[.16,.17,.18],l),p.quad([U(B,3.1,.9),U(B,3.1+.35,.9),U(O,3.1+.35,.9),U(O,3.1,.9)],[.16,.17,.18],l)}for(let N of[0,ri/2])p.tube([vt(M.x-Zi(N)*3.1,M.y-Je(N)*3.1,M.z+.8),vt(M.x+Zi(N)*3.1,M.y+Je(N)*3.1,M.z+.8)],[.06,.06],f,c,6);let C=new di({});for(let N=0;N<6;N++){let B=N/6*2*ri,O=(U,P,D)=>vt(Zi(B+U)*P,Je(B+U)*P,D);C.quad([O(-.16,.5,.1),O(.24,.5,-.1),O(.3,3.1-.12,-.14),O(-.2,3.1-.12,.14)],f,c)}s(C,vt(0,0,-.2),vt(0,0,.3),.62,f,c,26);let k=e(C);k.position.copy(M).add(vt(0,0,.45)),t.add(k);let I=d(M.clone().add(vt(0,0,.95)),vt(0,2.6,-xi+72),3.1*.96,5.4,[.006,.066,.043],{blades:6,fall:1.7});u.push(N=>{k.rotation.z=-N*.38,I.fan.value=N*.38})}{let y=new di({});s(y,n(14.55,-7.2,5.1),n(14.55,-7.2,5.32),.09,[1,.05,.03],o,16);for(let T of[0])y.E.fill(Math.sqrt(26/32));let M=e(y);t.add(M),u.push(T=>M.material.uniforms.glow.value=.04+Math.pow(Ur(0,Je(T*2.1)),3))}{let y=[],M=[],T=[],R=[],C=(O,U,P,D,F,H)=>{let Y=y.length/3;for(let[nt,et,K]of[[O,-1,D],[O,1,D],[U,1,F],[U,-1,F]])y.push(nt.x+P.x*et,nt.y+P.y*et,nt.z+P.z*et),M.push(K),T.push(H);R.push(Y,Y+1,Y+2,Y,Y+2,Y+3)},k=vt(0,0,1),I=(O,U,P,D,F,H,Y=!0)=>{let nt=(K,V)=>vt(K*U,P+(V-P)*U,-O),et=[[-ka,0],[-ws,Js],[0,Ua],[ws,Js],[ka,0]].map(([K,V])=>{let W=vt(K,V,0),J=Math.hypot(K,V-4)||1;return vt(K-K/J*D,Math.max(V-(V-4)/J*D,(V>0,0)),0)}).map(K=>nt(K.x,K.y));for(let K=0;K<4;K++){let V=et[K+1].clone().sub(et[K]).normalize(),W=vt(-V.y,V.x,0);C(et[K],et[K+1],W.clone().multiplyScalar(F),O,O,H),C(et[K],et[K+1],k.clone().multiplyScalar(F),O,O,H),Y&&p.tube([et[K].clone().addScaledVector(W,.1).add(vt(0,0,-.05)),et[K+1].clone().addScaledVector(W,.1).add(vt(0,0,-.05))],[.14,.14],f,c,5)}};for(let O=0;O<24;O++){let U=-13+O*8;if(U>xi-3)break;O%2||I(U,1,4,.22,.028,.85)}I(xi-1.5,.9,4,.4,.05,1,!1);let N=new we;N.setAttribute("position",new pe(y,3)),N.setAttribute("d",new pe(M,1)),N.setAttribute("b",new pe(T,1)),N.setIndex(R);let B=new It(N,new kt({side:se,uniforms:{run:this.run,hot:this.hot},vertexShader:"attribute float d,b;uniform float run;varying float k,z,d1;void main(){d1=d;k=b;vec4 v=modelViewMatrix*vec4(position,1.);z=-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:"uniform vec3 hot;uniform float run;varying float k,z,d1;void main(){float p=fract((d1+run)/48.);float g=k*(.75+1.5*exp(-p*p*40.)+1.5*exp(-(1.-p)*(1.-p)*40.));vec3 c=mix(vec3(.02,.80,.50),vec3(.62,1.05,.90),smoothstep(1.,7.,g))*g*exp(-z*.006)+hot*2.5*k;gl_FragColor=vec4(c,-min(1.,1./max(z,1.)));}"}));B.frustumCulled=!1,B.layers.set(0),t.add(B)}{let y=new di({}),M=(R,C,k,I,N,B)=>{a([vt(k,N,-R),vt(I,N,-R),vt(I,N,-C),vt(k,N,-C)],vt(0,-1,0),[.86,1.05,.98],o,B,y),p.box(n,R-.03,C+.03,k-.03,I+.03,N+.004,N+.1,f,c);for(let O of[R+(C-R)*.2,C-(C-R)*.2]){let U=(k+I)/2;p.tube([n(O,U,N+.1),n(O,U,ep(U)-.1)],[.012,.012],f,c,4)}};for(let R of[-1,1])M(-3.2,5.2,R*1.75-.08,R*1.75+.08,6.1,19);for(let[R,C]of _f)M(R-.08,R+.08,-2.2,2.2,6.9,12*C);let T=e(y);t.add(T),d(n(1,0,6.1),n(1,0,0),2.3,2.8,[.012,.02,.017],{fall:.9,seg:4})}let E=e(p);this.W.probe(-2,0,.5,E.material.uniforms.pr.value),E.frustumCulled=!1,t.add(E),u.push(y=>{this.fan.value=y*.38})}blue(){let t=this.bp,e=t.getContext("2d"),i=this.G,n=i.me||i.riders.A,s=n.m.d,a=n.id==="A",o=s.axles,l=Math.round(Fa(o[0][0]-o[1][0])*1e3),c=a?250:285,f=x=>512+x*c,u=x=>400-x*c,h="#63efb9";e.fillStyle="#03130e",e.fillRect(0,0,1024,512),e.strokeStyle="#0b3327",e.lineWidth=1;for(let x=0;x<=32;x++)e.beginPath(),e.moveTo(x*32,0),e.lineTo(x*32,512),e.stroke(),x<=16&&(e.beginPath(),e.moveTo(0,x*32),e.lineTo(1024,x*32),e.stroke());e.strokeStyle=h,e.lineWidth=2.5;let d=f(o[0][0]),p=f(o[1][0]),m=s.R*c,v=u(o[0][1]);for(let x of[d,p]){for(let b of[1,.9,.62,.14])e.beginPath(),e.arc(x,v,m*b,0,7),e.stroke();e.setLineDash([10,6]),e.beginPath(),e.moveTo(x-m*1.2,v),e.lineTo(x+m*1.2,v),e.moveTo(x,v-m*1.2),e.lineTo(x,u(0)+44),e.stroke(),e.setLineDash([])}e.beginPath(),e.moveTo(p+m*.2,v-m*1.05),e.bezierCurveTo(p+m*.8,v-m*2.5,d-m*.8,v-m*2.6,d-m*.1,v-m*1.08),e.lineTo(d-m*1.15,v+m*.35),e.lineTo(p+m*1.15,v+m*.35),e.closePath(),e.stroke(),e.beginPath(),e.ellipse((d+p)/2,v-m*.62,m*.92,m*.78,0,0,7),e.stroke(),e.beginPath(),e.moveTo(40,u(0)),e.lineTo(984,u(0)),e.stroke(),e.fillStyle="#d8f3ff",e.font="700 26px Arc,KR,sans-serif",e.textAlign="center";let g=u(0)+44;e.beginPath(),e.moveTo(p,g),e.lineTo(d,g);for(let[x,b]of[[p,1],[d,-1]])e.moveTo(x+b*12,g-6),e.lineTo(x,g),e.lineTo(x+b*12,g+6);e.stroke(),e.fillRect(0,0,0,0),e.fillText(l.toLocaleString("en")+" mm",(d+p)/2,g+30),e.textAlign="left",e.font="800 34px Arc,KR,sans-serif",e.fillText(a?"SOMNUS":"EMBER",30,48),e.font="600 22px Arc,KR,sans-serif",e.fillStyle=h,e.fillText("\uCE21\uBA74\uB3C4  \xD8"+Math.round(s.R*2e3)+" mm",30,80),t._t&&(t._t.needsUpdate=!0)}make(){let t=this.G,e=this.T=[],i=(a,o)=>{let l=new di({}),c=40,f=(h,d,p,m,v,g)=>{for(let x=0;x<c;x++){let b=x/c*2*ri,_=(x+1)/c*2*ri,w=(S,E)=>vt(Zi(S)*E,Je(S)*E+a,g);l.quad([w(b,h),w(b,d),w(_,d),w(_,h)],p,m,v)}};f(0,a*.24,[1,.09,.05],[.5,0,0],15,.03),f(a*.24,a*.5,[.03,.03,.034],[.5,0,.2],0,.03),f(a*.5,a*.6,[.8,1.02,.95],[.5,0,0],7,.03),f(a*.6,a*.9,[.03,.03,.034],[.5,0,.2],0,.03),f(a*.9,a,[.7,1.05,.92],[.5,0,0],13,.03);for(let h=0;h<c;h++){let d=h/c*2*ri,p=(h+1)/c*2*ri,m=(v,g)=>vt(Zi(v)*a,Je(v)*a+a,g);l.quad([m(d,.03),m(d,-.03),m(p,-.03),m(p,.03)],ip,[.4,.6,0])}let u=l.mesh();return u.material.uniforms.rig.value=1,u.material.uniforms.rainK.value=0,u.material.uniforms.grit.value=0,this.W.probe(0,0,0,u.material.uniforms.pr.value),u},n=a=>{let o=new di({}),l=(f,u,h)=>vt(u,h,-f);o.box(l,-.05,.05,-.05,.05,0,a,ip,[.4,.6,0]),o.box(l,-.35,.35,-.35,.35,0,.05,by,[.5,.3,0]);let c=o.mesh();return c.material.uniforms.rig.value=1,this.W.probe(0,0,0,c.material.uniforms.pr.value),c},s=(a,o,l,c,f,u=0)=>{let h=new de,d=new de,p=i(c);d.add(p),d.position.y=l,h.add(d,n(l)),h.position.set(o,0,-a),this.g.add(h);for(let m of[p,h.children[1]])this.W.probe(-2,0,.25+2.6*this.glow(a,o),m.material.uniforms.pr.value),m.material.uniforms.glow.value=.75;e.push({lab:1,on:!0,kind:f,g:h,a:d,r:c,h:l,x:o,d:a,amp:u,hp:0,fall:0,fv:0,t:0,p:vt(),ph:e.length*1.7,need:f==="far"?1:3})};for(let[a,o,l,c]of[[26,-2.7,.9,.72],[26,2.7,.9,.72],[36,-1.5,1.7,.8],[36,1.5,1.7,.8],[48,0,1,.95]])s(a,o,l,c,"plate");for(let[a,o,l]of[[58,1.1,3.4],[70,2.9,3.6]])s(a,0,o,.95,"rail",l);for(let[a,o,l]of[[140,-2.2,1.2],[140,0,2],[140,2.2,1.2],[160,-1.1,3],[160,1.1,3]])s(a,o,l,.7,"far");for(let a=0;a<5;a++){let o=cc(t.A);this.g.add(o),t.sh.cast(o);let l=o.userData.m;l.uniforms.rig.value=1,l.uniforms.rainK.value=0,this.W.probe(0,0,0,l.uniforms.pr.value),e.push({lab:1,on:!0,kind:"drone",g:o,p:vt(),v:vt(),o:vt(0,3.5,-60),to:vt(),t:0,hp:0,need:4,ph:a*2.1,back:0})}}get live(){return this.on}enter(t){let e=this.G;if(!this.on){this.on=!0,this.keep=[e.course,e.world],e.course=this.C,e.world=this.W;let a=new Set([this.g,e.parts.m,e.guns.m,e.mis.m,...e.mis.w,e.booms.m,e.booms.sm,e.wake.m,...e.line.map(o=>o.m),e.riders.A.m.root,e.riders.B.m.root]);this.hid=e.scene.children.filter(o=>!a.has(o)&&!o.isCamera).map(o=>[o,o.visible]);for(let[o]of this.hid)o.visible=!1;this.g.visible=!0}e.start(t,!1),e.lab=this,e.seen=!0,e.state="race",e.gridT=9,e.fade=1;let i=e.me,n=e.rv;i.s=$n,i.x=0,i.v=0,i.bat=100,n.v=0,n.s=$n-9,n.x=5,n.stealth=!0,n.lamp=0;let s=i.m.d.axles;if(this.rol.value.set(s[0][0],s[1][0],0,0),this.roll.forEach((a,o)=>{a.o.position.z=-s[o][0],a.pit.position.z=-s[o][0]}),n.m.rider)for(let a in n.m.rider.g){let o=n.m.rider.g[a];o?.isObject3D&&((this.rh=this.rh||[]).push([o,o.visible]),o.visible=!1)}this.C.at(n.s,n.x,0,n.q),n.m.pose(n.q,.55,0,0,0,0,.25,0),n.m.lamps?.(0,0),e.fogD0=e.fogD0??tt.fogD.value,tt.fogD.value=.0036,this.fc=this.fc||tt.fogC.value.clone(),tt.fogC.value.setRGB(8e-4,.0052,.0036),e.fx.post.vig.value=.62;for(let a of this.T)a.on=!0,a.hp=a.fall=a.fv=a.back=0;this.step=0,this.done=!1,this.rush=null,delete document.body.dataset.rush,this.q={},this.dist=0,this.snap=0,this.t=0,this.shots.length=0,this.next(0),document.body.dataset.lab="1"}leave(){let t=this.G;if(this.on){this.on=!1,t.lab=null,[t.course,t.world]=this.keep;for(let[e,i]of this.hid)e.visible=i;for(let[e,i]of this.rh||[])e.visible=i;this.rh=null,this.g.visible=!1,tt.fogD.value=t.fogD0,tt.fogC.value.copy(this.fc),t.fx.post.vig.value=.3,t.fx.post.lens.value.z=0,delete document.body.dataset.lab,delete document.body.dataset.rush,this.rush=null,t.pops=[],t.world.slots=null,t.world.dome&&(t.world.dome.visible=!0)}}wheels(t){let e=this.G,i=e.me,n=i.fwd.clone().multiplyScalar(i.v),s=e.parts,a=e.wake,o=s.add,l=a.add,c=e.marks.lay;s.add=function(f,u,h,d,p,m,...v){o.call(s,f,u,h,d-n.x,p,m-n.z,...v)},a.add=function(f,u,...h){l.call(a,f,u.clone().sub(n),...h)},e.marks.lay=()=>{};try{e.spray(i,t),Ia(e,i,t)}finally{delete s.add,delete a.add,delete e.marks.lay}}targets(t){for(let e of this.T)e.on&&t(e.p,e)}hit(t,e){if(!t.on)return;t.kind!=="drone"&&e&&(this.shots.push([Hi((e.x-t.p.x)/t.r+(Math.random()-.5)*.5,-1,1),Hi((e.y-t.p.y)/t.r+(Math.random()-.5)*.5,-1,1)]),this.shots.length>14&&this.shots.shift());let i=this.G;t.on=!1,t.hp=0;let n=this.rush;t.back=i.t2+(n?.55+Math.random()*.7:t.kind==="drone"?2.6:2.2),this.hot.value.set(.9,.35,.12),this.points(t),t.kind==="drone"?(t.g.visible=!1,i.boom(t.p.clone(),vt(),"drone"),i.audio.play("boom",{gain:.8,far:t.p.distanceTo(i.me.m.root.position)}),i.score("\uB4DC\uB860 \uACA9\uCD94",0),this.n("drone")):(t.fv=-9,i.boom(t.p.clone(),vt(),"drone"),i.audio.play("hitm",{gain:.9}),i.audio.play("impact",{gain:.55,rate:1.3}),i.score(t.kind==="far"?"\uC6D0\uAC70\uB9AC \uBA85\uC911":"\uD45C\uC801 \uBA85\uC911",0),this.n(t.kind==="far"?"far":"plate")),this.bySc&&this.n("snipe")}points(t){let e=this.G,i=e.t2,n=t.p.distanceTo(e.me.m.root.position),s=this.rush;this.cb=i-(this.cT??-9)<1.8?dc(9,(this.cb||1)+1):1,this.cT=i;let a=Math.round((60+n*1.4+(t.kind==="drone"?120:t.kind==="rail"?60:0))*(1+(this.cb-1)*.25)/10)*10;(e.pops=e.pops||[]).push({p:t.p.clone(),v:a,c:this.cb,t:0,x:(this.px=-(this.px||1))*(2+Math.random()*5)}),e.pops.length>8&&e.pops.shift(),s&&s.t<s.T&&(s.s+=a,s.k++,s.m=Ur(s.m,this.cb))}goRush(){if(this.rush&&this.rush.t<this.rush.T)return;let t=this.G;t.painG&&t.endPain(!1),this.step=this.L.length,this.done=!0,this.rush={t:-2.2,T:45,s:0,k:0,m:1};for(let i of this.T)i.on=!0,i.back=0,i.hp=0,i.g&&(i.g.visible=!0);this.cb=0,this.cT=-9;let e=this.ui;e.r.className="",document.body.dataset.rush="1",t.audio.play("bolt",{gain:1})}endRush(){let t=this.rush,e=this.G,i=0;try{i=+localStorage.getItem("midnightarc.lab.best")||0,t.s>i&&localStorage.setItem("midnightarc.lab.best",t.s)}catch{}t.best=Ur(i,t.s),t.nu=t.s>i,t.g=t.s>=4e4?"S":t.s>=25e3?"A":t.s>=12e3?"B":"C",t.end=1,delete document.body.dataset.rush,this.next(this.L.length);let n=this.ui;n.n.textContent=t.nu?"\uCD5C\uACE0 \uAE30\uB85D \uAC31\uC2E0":"\uCD5C\uACE0 \uAE30\uB85D "+t.best.toLocaleString("en"),n.t.textContent=t.g+"  "+t.s.toLocaleString("en"),n.s.textContent=`${t.k}\uAC1C \uACA9\uD30C, \uCD5C\uB300 \uC5F0\uC18D ${t.m}`,e.audio.play("impact",{gain:.9})}n(t,e=1){this.q[t]=(this.q[t]||0)+e}get L(){let t=e=>this.key(e);return[{t:"\uAC00\uC18D",k:[t("gas")],s:"\uC790\uB3D9 \uAC00\uC18D\uC774 \uCF1C\uC838 \uC788\uC2B5\uB2C8\uB2E4. 200 km/h\uAE4C\uC9C0 \uC62C\uB824 \uBCF4\uC138\uC694",f:e=>e.v*3.6/200},{t:"\uAC10\uC18D",k:[t("brake")],s:"\uB20C\uB7EC\uC11C 80 km/h \uC544\uB798\uB85C \uC904\uC774\uC138\uC694",f:e=>e.v<22?1:Hi((60-e.v)/38)*.95},{t:"\uC870\uD5A5",k:[t("left"),t("right")],s:"\uC88C\uC6B0\uB85C \uBC88\uAC08\uC544 \uAE30\uC6B8\uC774\uC138\uC694",f:()=>(dc(1,(this.q.l||0)/.7)+dc(1,(this.q.r||0)/.7))/2},{t:"\uBD80\uC2A4\uD2B8",k:[t("boost")],s:"\uD55C \uBC88 \uB204\uB974\uBA74 \uCF1C\uC9C0\uACE0, \uB2E4\uC2DC \uB204\uB974\uBA74 \uAEBC\uC9D1\uB2C8\uB2E4. \uAC8C\uC774\uC9C0\uAC00 \uB2E4 \uCC28\uC57C \uB610 \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4",f:()=>(this.q.boost||0)/2.2},{t:"\uC2A4\uD154\uC2A4",k:[t("stealth")],s:"\uD55C \uBC88 \uB204\uB974\uBA74 \uB4F1\uD654\uB97C \uB044\uACE0, \uB2E4\uC2DC \uB204\uB974\uBA74 \uCF2D\uB2C8\uB2E4",f:()=>((this.q.st||0)>.6?.5:0)+((this.q.st||0)>.6&&!this.G.me.stealth?.5:0)},{t:"\uC2DC\uC810",k:[t("cam")],s:"\uC138 \uAC00\uC9C0 \uC2DC\uC810\uC744 \uD55C \uBC14\uD034 \uB3CC\uB824 \uBCF4\uC138\uC694. \uC22B\uC790 1~3\uB3C4 \uB429\uB2C8\uB2E4",f:()=>(this.q.cam||0)/3},{t:"\uC870\uC900",k:[t("lock")],s:"\uCEE4\uC11C\uB97C \uD45C\uC801\uC5D0 \uB450\uACE0 \uB204\uB974\uACE0 \uC788\uC73C\uBA74 \uC2A4\uCF54\uD504\uAC00 \uBD99\uC2B5\uB2C8\uB2E4",f:()=>(this.q.lock||0)/1},{t:"\uC5F0\uC0AC",k:[t("lock"),t("fire")],s:"\uC870\uC900\uD55C \uCC44 \uD568\uAED8 \uB20C\uB7EC \uD45C\uC801\uD310 4\uAC1C\uB97C \uB118\uC5B4\uB728\uB9AC\uC138\uC694",f:()=>((this.q.plate||0)+(this.q.drone||0))/4},{t:"\uC6C0\uC9C1\uC774\uB294 \uD45C\uC801",k:[t("fire")],s:"\uB0A0\uC544\uB2E4\uB2C8\uB294 \uB4DC\uB860 3\uAE30\uB97C \uB5A8\uC5B4\uB728\uB9AC\uC138\uC694",f:()=>(this.q.drone||0)/3},{t:"\uC800\uACA9",k:[t("aim"),t("fire")],s:"\uC2A4\uCF54\uD504\uB97C \uC5F4\uACE0 \uBBF8\uC0AC\uC77C\uB85C \uD45C\uC801 2\uAC1C\uB97C \uB9DE\uD788\uC138\uC694",f:()=>(this.q.snipe||0)/2},{t:"\uD1B5\uC99D \uACAC\uB514\uAE30",k:[t("boost")],s:"\uCD1D\uC5D0 \uB9DE\uC73C\uBA74 \uC190\uC774 \uB5A8\uB9BD\uB2C8\uB2E4. \uC6D0\uC774 \uACB9\uCE60 \uB54C \uBC15\uC790\uC5D0 \uB9DE\uCDB0 \uB204\uB974\uC138\uC694",on:()=>{this.G.beginPain(4,.7),this.q.pain=1},f:()=>this.q.pain&&!this.G.painG?1:0+(this.G.painG?this.G.painG.hit/4*.95:0)}]}key(t){return this.ctl?this.ctl.key(t):t}next(t){this.step=t;let e=this.L;this.q={},this.ok=0;let i=this.ui||(this.ui={r:document.querySelector("#lab"),n:document.querySelector("#labN"),t:document.querySelector("#labT"),s:document.querySelector("#labS"),k:document.querySelector("#labK"),f:document.querySelector("#labF"),d:document.querySelector("#labD")});if(t>=e.length){this.done=!0,i.r.className="on done",i.n.textContent="\uC2DC\uD5D8 \uC644\uB8CC",i.t.textContent="\uC900\uBE44\uB410\uC2B5\uB2C8\uB2E4",i.s.textContent="45\uCD08 \uAE30\uB85D\uC804\uC73C\uB85C \uC2E4\uB825\uC744 \uD655\uC778\uD558\uAC70\uB098 \uBC14\uB85C \uCD9C\uBC1C\uD558\uC138\uC694",i.k.innerHTML="<span><kbd>T</kbd>\uAE30\uB85D\uC804</span><span><kbd>Enter</kbd>\uCD9C\uBC1C</span>",i.d.innerHTML="";try{localStorage.setItem("midnightarc.lab","1")}catch{}return}let n=e[t];i.r.className="",i.r.offsetWidth,i.r.className="on",i.n.textContent=`\uC2DC\uD5D8 ${t+1} / ${e.length}`,i.t.textContent=n.t,i.s.textContent=n.s,i.k.innerHTML=n.k.map(np).join("<u></u>"),i.d.innerHTML=e.map((s,a)=>`<i class="${a<t?"y":a===t?"c":""}"></i>`).join(""),i.f.style.transform="scaleX(0)",n.on&&n.on()}skip(){this.done||(this.G.painG&&this.G.endPain(!1),this.next(this.step+1))}update(t,e){let i=this.G,n=i.me,s=this.q,a=i.t2;this.t+=t,n.s=$n,Fa(n.x)>.42&&(n.x=Hi(n.x,-.42,.42),n.vx*=.2),n.bat=Ur(n.bat,35),n.heat=Ur(n.heat,.35),this.dist+=n.v*t,this.run.value=(this.dist*.55+this.t*3)%4800,this.hot.value.multiplyScalar(Math.exp(-e*7));{let o=this.rush;o&&!o.end&&(o.t+=e,o.t>=o.T&&this.endRush())}for(let o of this.ani)o(this.t);for(let o of this.roll)o.o.rotation.x=this.dist/.26%(2*ri);n.turn<-.35&&(s.l=(s.l||0)+e),n.turn>.35&&(s.r=(s.r||0)+e),n.boosting&&(s.boost=(s.boost||0)+e),n.drift&&(s.drift=(s.drift||0)+e),n.stealth&&(s.st=(s.st||0)+e),this.cm!==i.camMode&&(this.cm=i.camMode,s.cam=(s.cam||0)+1),i.guns.lock&&i.inp.lock&&(s.lock=(s.lock||0)+e);for(let o of this.T)if(o.t+=t,!o.on&&o.back&&a>o.back&&!(this.rush&&this.rush.t<0)&&(o.on=!0,o.back=0,o.kind==="drone"&&(o.g.visible=!0,o.o.set((Math.random()-.5)*5,5.4,-90-Math.random()*30))),o.kind==="drone"){o.nx=(o.nx||0)-t,o.nx<=0&&(o.nx=.5+Math.random()*1.3,o.to.set((Math.random()-.5)*11,1.4+Math.random()*4.4,-(26+Math.random()*50)));let l=o.to.clone().sub(o.o).multiplyScalar(2.4).addScaledVector(o.v,-2.1);l.length()>34&&l.setLength(34),o.v.addScaledVector(l,t),o.o.addScaledVector(o.v,t),o.g.position.copy(o.o),o.g.rotation.set(Hi(o.v.z*.03,-.5,.5),0,Hi(-o.v.x*.05,-.6,.6));for(let c of o.g.userData.rot||[])c.rotation.y+=t*40;o.g.userData.rm&&(o.g.userData.rm.uniforms.t.value+=t),o.p.copy(o.o),o.p.z-=$n,this.W.probe(-2,0,.3+2.4*this.glow(-o.o.z,o.o.x),o.g.userData.m.uniforms.pr.value)}else{o.amp&&(o.g.position.x=o.x+Je(o.t*(o.d>80?.9:.65)+o.ph)*o.amp);let l=o.on?0:-1.45;o.fv+=((l-o.fall)*(o.on?26:60)-o.fv*(o.on?6:9))*t,o.fall+=o.fv*t,o.a.rotation.x=o.fall,o.p.set(o.g.position.x,o.h+o.r,-o.d-$n)}if(!this.done){let o=this.L[this.step],l=Hi(o.f(n));this.ui.f.style.transform=`scaleX(${l.toFixed(3)})`,l>=1&&(this.ok+=e,this.ok-e<=0&&(this.ui.r.classList.add("ok"),i.audio.play("bolt",{gain:.9})),this.ok>.75&&this.next(this.step+1))}}screen(t){let e=this.G,i=e.me,n=this.scr,s=n.getContext("2d"),a=this.L,o=a[this.step],l=(c,f=800)=>s.font=`${f} ${c}px Arc,KR,sans-serif`;if(t===0||t===2){s.fillStyle="#020c09",s.fillRect(0,0,1024,300),s.strokeStyle="#0c3327",s.lineWidth=2;for(let c of[430,716])s.beginPath(),s.moveTo(c,24),s.lineTo(c,276),s.stroke();s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="#5cf0b8",l(34),s.fillText(this.done?"\uC790\uC720 \uC5F0\uC2B5":`\uC2DC\uD5D8 ${this.step+1} / ${a.length}`,34,62),s.fillStyle="#eef5fa",l(this.done||o.t.length<5?92:60,880),s.fillText(this.done?"\uC0AC\uACA9 \uAC1C\uC2DC":o.t,30,168),s.fillStyle="#8fa6b5",l(28,600),s.fillText("\uCD9C\uB825 "+Math.round((i.boosting?1:.62)*(i.id==="A"?248:320)*Hi(i.acc/14,.05,1))+" kW",34,226),s.fillText("\uD6A1\uAC00\uC18D "+Fa(i.v*i.v*0+i.turn*i.v*.024).toFixed(2)+" g",34,264),s.textAlign="right",s.fillStyle="#eef5fa",l(128,900),s.fillText(String(Math.round(i.v*3.6)),690,158),l(30,600),s.fillStyle="#8fa6b5",s.fillText("km/h",690,204),s.fillText("\uB864\uB7EC "+Math.round(i.v/.26*9.55).toLocaleString("en")+" rpm",690,264),s.strokeStyle="#2a8264";for(let c of[108,74,40,12])s.beginPath(),s.arc(870,150,c,0,7),s.stroke();s.beginPath(),s.moveTo(752,150),s.lineTo(988,150),s.moveTo(870,32),s.lineTo(870,268),s.stroke(),this.shots.forEach((c,f)=>{s.fillStyle=f===this.shots.length-1?"#ff5a3c":"#eef5fa",s.beginPath(),s.arc(870+c[0]*108,150-c[1]*108,6,0,7),s.fill()}),this.sc.userData.t.needsUpdate=!0}if(t===1){let c=this.con,f=c.getContext("2d"),u=this.h=this.h||[],h=this.h2=this.h2||[];u.push(i.v/95),h.push(Hi(.5+i.lean*.45)),u.length>60&&(u.shift(),h.shift()),f.fillStyle="#020c09",f.fillRect(0,0,512,294),f.strokeStyle="#0c3428",f.lineWidth=1.5;for(let d=0;d<7;d++)f.beginPath(),f.moveTo(0,30+d*40),f.lineTo(512,30+d*40),f.stroke();for(let d=0;d<9;d++)f.beginPath(),f.moveTo(d*64,0),f.lineTo(d*64,294),f.stroke();for(let d=0;d<40;d++){let p=Math.exp(-(((d-6-i.v*.25)/3)**2))*.8+Math.exp(-(((d-12-i.v*.35)/2)**2))*.4+Math.random()*.08;f.fillStyle="#0f6148",f.fillRect(6+d*12.6,288-p*90*Hi(i.v/30),9,p*90*Hi(i.v/30))}f.lineWidth=4;for(let[d,p]of[[u,"#5cf0b8"],[h,"#ffb35c"]])f.strokeStyle=p,f.beginPath(),d.forEach((m,v)=>f.lineTo(v*8.6,270-m*220)),f.stroke();c._t.needsUpdate=!0}if(t===3&&(this.rk=(this.rk||0)+1)%2){let c=this.rack,f=c.getContext("2d");f.fillStyle="#020406",f.fillRect(0,0,256,512);for(let u=0;u<16;u++){let h=6+u*32;f.fillStyle="#0b1116",f.fillRect(4,h,248,27),f.fillStyle="#05090c";for(let d=0;d<18;d++)f.fillRect(14+d*8,h+5,4,17);for(let d=0;d<7;d++){let p=Math.random();f.fillStyle=p<.62?"#36d98a":p<.86?"#29e0a0":p<.9?"#ff8a2a":"#0a1a1f",f.fillRect(172+d*11,h+8,5,4),f.fillStyle=Math.random()<.5?"#176a4c":"#0a1a1f",f.fillRect(172+d*11,h+16,5,3)}}c._t.needsUpdate=!0}}};var{sin:sp,cos:rp,abs:Ne,min:yi,max:Ji,sqrt:Ss,hypot:Es,exp:ap,sign:Sf,floor:Ts,round:op}=Math,Kn=(r,t=0,e=1)=>r<t?t:r>e?e:r,_y=9.81,My=470,kn=9e3,zr=1600,za=class{constructor(t,e){this.gr=t,this.R=e;let i=n=>new Float32Array(kn*n);Object.assign(this,{p:i(3),q:i(4),v:i(3),w:i(3),h:i(3),M:i(9),im:i(1),ii:i(3),kd:i(1),sl:i(1),cool:i(1),tex:i(4),end:i(2),st:new Uint8Array(kn),gp:new Uint8Array(kn),kind:new Uint8Array(kn),gen:new Uint8Array(kn),org:new Int16Array(kn),ex:i(3)}),this.ja=new Int32Array(zr),this.jb=new Int32Array(zr),this.jl=new Float32Array(zr*6),this.jm=new Float32Array(zr),this.jo=new Uint8Array(zr),this.ord=new Int32Array(kn),this.n=0,this.nj=0,this.live=0,this.build()}put(t,e,i,n,s,a,o,l,c=0){let f=this.n++,u=Es(...n),h=n.map(b=>b/u),d=h[0]*s[0]+h[1]*s[1]+h[2]*s[2],p=s.map((b,_)=>b-h[_]*d),m=Es(...p);p=p.map(b=>b/m);let v=[h[1]*p[2]-h[2]*p[1],h[2]*p[0]-h[0]*p[2],h[0]*p[1]-h[1]*p[0]];this.p.set(i,f*3);let g=h[0]+p[1]+v[2],x;if(g>0){let b=Ss(g+1)*2;x=[(p[2]-v[1])/b,(v[0]-h[2])/b,(h[1]-p[0])/b,b/4]}else if(h[0]>p[1]&&h[0]>v[2]){let b=Ss(1+h[0]-p[1]-v[2])*2;x=[b/4,(p[0]+h[1])/b,(v[0]+h[2])/b,(p[2]-v[1])/b]}else if(p[1]>v[2]){let b=Ss(1+p[1]-h[0]-v[2])*2;x=[(p[0]+h[1])/b,b/4,(v[1]+p[2])/b,(v[0]-h[2])/b]}else{let b=Ss(1+v[2]-h[0]-p[1])*2;x=[(v[0]+h[2])/b,(v[1]+p[2])/b,b/4,(h[1]-p[0])/b]}return this.q.set(x,f*4),this.h.set([a/2,l/2,o/2],f*3),this.kind[f]=t,this.gp[f]=e,this.org[f]=f,this.tex.set([this.R()*7,this.R()*7,c,.72+this.R()*.5],f*4),this.end[f*2]=this.end[f*2+1]=0,this.gen[f]=0,this.st[f]=1,this.v.fill(0,f*3,f*3+3),this.w.fill(0,f*3,f*3+3),this.sl[f]=0,this.cool[f]=0,this.mass(f),this.mat(f),f}mass(t){let e=this.h,i=e[t*3],n=e[t*3+1],s=e[t*3+2],a=Ji(.03,8*i*n*s*My);this.im[t]=1/a,this.ii[t*3]=3/(a*(n*n+s*s)),this.ii[t*3+1]=3/(a*(i*i+s*s)),this.ii[t*3+2]=3/(a*(i*i+n*n)),this.kd[t]=.7*(4*i*s*.55+4*i*n*.45+1.2*n*s)/a}mat(t){let e=this.q,i=t*4,n=e[i],s=e[i+1],a=e[i+2],o=e[i+3],l=this.M,c=t*9;l[c]=1-2*(s*s+a*a),l[c+1]=2*(n*s+a*o),l[c+2]=2*(n*a-s*o),l[c+3]=2*(n*s-a*o),l[c+4]=1-2*(n*n+a*a),l[c+5]=2*(s*a+n*o),l[c+6]=2*(n*a+s*o),l[c+7]=2*(s*a-n*o),l[c+8]=1-2*(n*n+s*s);let f=this.h,u=this.ex,h=t*3;for(let d=0;d<3;d++)u[h+d]=Ne(l[c+d])*f[h]+Ne(l[c+3+d])*f[h+1]+Ne(l[c+6+d])*f[h+2]}nail(t,e,i,n=26){let s=this.nj++;this.ja[s]=t,this.jb[s]=e,this.jm[s]=n,this.jo[s]=1,this.jl.set(this.loc(t,i),s*6),this.jl.set(e<0?i:this.loc(e,i),s*6+3)}loc(t,e){let i=this.p,n=this.M,s=t*9,a=e[0]-i[t*3],o=e[1]-i[t*3+1],l=e[2]-i[t*3+2];return[n[s]*a+n[s+1]*o+n[s+2]*l,n[s+3]*a+n[s+4]*o+n[s+5]*l,n[s+6]*a+n[s+7]*o+n[s+8]*l]}build(){this.n=0,this.nj=0;let t=this.R,e=[0,1,0],i=[1,0,0],n=[0,0,1],s=E=>(t()-.5)*E,a=0;this.groups=[];let o=(E,y,M,T=.09)=>{let R=this.put(1,a,[E,M/2+.004,y],e,n,M,T,T,0);return this.nail(R,-1,[E,.02,y],T>.1?70:44),{i:R,x:E,z:y}},l=(E,y,M,T,R,C,k,I=0,N=0,B=0)=>{let O=this.put(I,a,[y+s(.05),M+s(.02),T],[1,s(.012),0],n,R,C,k,N);for(let U of E)Ne(U.x-y)<R/2-.02&&this.nail(O,U.i,[U.x,M,(T+U.z)/2],24);return O},c=(E,y,M)=>{let T=this.put(0,a,[E.x+.09,y/2,E.z+M/2],[0,y,-M],i,Es(y,M),.09,.03);return this.nail(T,E.i,[E.x+.06,y-.06,E.z+.03],24),this.nail(T,-1,[E.x+.09,.03,E.z+M],30),T},f=E=>{let y=[];for(let M=0;M<9;M++)y.push(o(-6.4+M*1.6,E,2.45));for(let M of[.32,.86,1.4,1.94,2.36])for(let T=0;T<4;T++)l(y,-4.8+T*3.2,M,E+.062,3.19,.18+s(.03),.03);for(let M of[1,3,5,7])c(y[M],1.9,-1.1)},u=E=>{let y=[];for(let M=0;M<8;M++)y.push(o(-6.3+M*1.8,E,2));for(let M of[.45,1.55])for(let T=0;T<4;T++)l(y,-5.4+T*3.6,M,E+.075,3.59,.09,.055);for(let M=0;M<14;M++){let T=-6.05+M*.931,R=this.put(2,a,[T,.94+s(.03),E+.112],e,n,1.82,.91,.012,1);for(let C of[.45,1.55]){let k=this.n,I=-1,N=9;for(let B=y[7].i+1;B<k;B++){if(this.kind[B]===2||Ne(this.p[B*3+1]-C)>.1)continue;let O=Ne(this.p[B*3]-T);O<N&&(N=O,I=B)}I>=0&&this.nail(R,I,[T+s(.5),C,E+.1],18)}}},h=E=>{for(let y=0;y<2;y++){let M=y?2.25:-2.25,T=E+(y?.5:-.5);for(let R=0;R<5;R++)for(let C=0;C<4;C++)this.put(0,a,[M+s(.35),.1+.03*R+.018*R+0,T-.36+C*.24+s(.012)],[1,0,s(.02)],e,4.6+s(.8),.21,.03)}},d=E=>{let y=[];for(let M of[-6.2,-2.15,2.15,6.2])y.push(o(M,E,3.5,.12));for(let M=0;M<4;M++){let T=M%2?3.2:-3.2,R=M<2?E-.1:E+.1,C=this.put(3,a,[T,3.42,R],i,n,6.38,.235,.055);for(let k of y)Ne(k.x-T)<3.3&&this.nail(C,k.i,[k.x,3.42,(R+E)/2],46)}for(let M=0;M<9;M++){let T=-6+M*1.5,R=this.put(1,a,[T,3.6,E+s(.1)],n,e,2,.045,.09);this.nail(R,y[0].i+4+(T>0?1:0),[T,3.545,E-.1],22),this.nail(R,y[0].i+6+(T>0?1:0),[T,3.545,E+.1],22)}for(let M of[.42,.92,1.42])for(let T=0;T<4;T++)l(y,[-4.9,-1.6,1.7,5][T],M,E+.08,3.3,.2,.03);for(let M of[0,3])for(let T of[-1.25,1.25])c(y[M],2.6,T)},p=E=>{for(let y=0;y<4;y++){let M=-5.1+y*3.4,T=this.put(1,a,[M,.86,E],n,e,1.1,.09,.09);for(let R of[-1,1])for(let C of[-1,1]){let k=this.put(1,a,[M+R*.2,.42,E+C*.4],[R*.3,-.84,0],n,.9,.06,.045);this.nail(k,T,[M+R*.05,.82,E+C*.4],30)}}for(let y=0;y<8;y++){let M=this.put(0,a,[(y%2?3.1:-3.1)+s(.5),.924+.036*Ts(y/4)*0+0,E-.36+Ts(y/2)*.24],[1,0,s(.01)],e,6,.225,.036);for(let T=0;T<4;T++){let R=-5.1+T*3.4;Ne(R-this.p[M*3])<2.95&&this.nail(M,[0,1,2,3].map(C=>this.t0+C*5)[T],[R,.905,E-.36+Ts(y/2)*.24],16)}}},m=E=>{for(let y of[-5.1+s(.4),-1.75+s(.4),1.55+s(.4),5+s(.4)])for(let M=0;M<8+Ts(t()*3);M++)for(let T=0;T<3;T++){let R=(T-1)*.52+s(.03),C=.047+M*.0905;this.put(1,a,M%2?[y+R,C,E+s(.05)]:[y+s(.05),C,E+R],M%2?[s(.02),0,1]:[1,0,s(.02)],e,1.5+s(.12),.09,.09)}},v=E=>{for(let y=0;y<10;y++)for(let M=0;M<2;M++)for(let T=0;T<3;T++)this.put(1,a,[-4.5+T*4.5+(y%2?.5:-.3)+s(.2),.047+y*.0915,E+(M-.5)*.12],[1,s(.004),s(.008)],e,4.25+s(.3),.095,.088)},g=E=>{for(let y=0;y<8;y++){let M=6.2-y*.55;for(let T=0;T<10-y*.65;T++){let R=(t()-.5)*(y%2?1.1:2.4),C=t()<.45;this.put(C?1:0,a,[s(M*2-1),.05+y*.105+t()*.03,E+s(1.9-y*.16)],[rp(R),s(.1),sp(R)],[s(.3),1,s(.3)],1.3+t()*2.3,C?.09:.2,C?.07:.032)}}},x=E=>{for(let y of[-1,1])for(let M=0;M<9;M++)for(let T=0;T<3;T++)this.put(0,a,[y*(4.55+s(.1)),.1+M*.047,E-.26+T*.26+s(.012)],[1,0,s(.015)],e,3.9+s(.5),.225,.036);b(E,20)},b=(E,y)=>{for(let M=0;M<y;M++){let T=(t()-.5)*2.6,R=t(),C=R<.6?0:1;this.put(C,a,[s(7.6),.035+.03*Ts(M/5)+t()*.02,E+s(3.4)],[rp(T),s(.03),sp(T)],e,.9+t()*2.4,C?.09:.18,C?.06:.028)}},_=E=>{for(let y of[-1,1])for(let M=0;M<14;M++)this.put(2,a,[y*(1.35+M*.062)+(y<0?-1.6:1.5),.92,E+s(.12)],[0,0,1],[1,.1*y,0],1.82,1.82*.5+.89,.012,1);b(E+1.8,16)},w=new Map([[u,"wsheet"],[_,"wsheet"],[f,"wpost"],[d,"wpost"],[p,"wpost"],[m,"wcrib"],[v,"wcrib"],[g,"wheap"],[x,"wheap"],[h,"wheap"]]),S=new Set([m,x,_,h,v,g]);[u,m,g,f,v,g,m,u,g,v,d,m,g,f,m,v,u,g,m,x,f,g,v,p,m,g,u,v,d,m,g,f,m,u].forEach((E,y)=>{a=y,this.t0=this.n;let M=-(9+y*4.12);this.groups.push({z:M,a:this.n,hit:0,kind:w.get(E),loose:S.has(E),hard:!S.has(E)||E===v}),E(M),this.groups[y].b=this.n}),this.n0=this.n,this.live=0,this.pairs=new Set;for(let E=0;E<this.nj;E++)this.jb[E]>=0&&this.pairs.add(yi(this.ja[E],this.jb[E])*4096+Ji(this.ja[E],this.jb[E]));this.acc=0,this.broke=0,this.want=[],this.jolt=[],this.max=0,this.ev=[],this.dirty=1,this.s0=this.snap?this.s0:null}wake(t){this.st[t]===1&&(this.st[t]=2,this.live++,this.sl[t]=0)}push(t,e,i,n,s,a,o){let l=this.v,c=this.w,f=this.im[t],u=this.M,h=t*9,d=t*3,p=this.ii;l[d]+=s*f,l[d+1]+=a*f,l[d+2]+=o*f;let m=i*o-n*a,v=n*s-e*o,g=e*a-i*s,x=(u[h]*m+u[h+1]*v+u[h+2]*g)*p[d],b=(u[h+3]*m+u[h+4]*v+u[h+5]*g)*p[d+1],_=(u[h+6]*m+u[h+7]*v+u[h+8]*g)*p[d+2];c[d]+=u[h]*x+u[h+3]*b+u[h+6]*_,c[d+1]+=u[h+1]*x+u[h+4]*b+u[h+7]*_,c[d+2]+=u[h+2]*x+u[h+5]*b+u[h+8]*_}inv(t,e,i,n,s,a,o){let l=this.M,c=t*9,f=t*3,u=this.ii,h=i*o-n*a,d=n*s-e*o,p=e*a-i*s,m=l[c]*h+l[c+1]*d+l[c+2]*p,v=l[c+3]*h+l[c+4]*d+l[c+5]*p,g=l[c+6]*h+l[c+7]*d+l[c+8]*p;return this.im[t]+m*m*u[f]+v*v*u[f+1]+g*g*u[f+2]}snapAt(t,e,i,n,s,a=0){let o=this.R,l=this.h,c=t*3,f=l[c],u=l[c+2],h=this.kind[t],d=this.M,p=t*9,m=kn-this.n,v=1-.62*Ne(e)/f,g=[1,.62,1.05,.42][h],x=Kn(s/82,.1,1.15)**1.15*v*g*(.72+o()*.62),b=a?2+Ts(o()*o()*3.2):Kn(2+op(8.4*x*yi(1,.35+f/1.5)),2,10);if(this.tired&&b>4&&(b=4),b=yi(b,Ji(2,Ts(f*2/.11)),m+1),f<.12||b<2)return 0;let _=u>.3,w=_?Ji(2,op(b*.6)):b,S=[],E=Kn(e+(o()-.5)*.24,-f+.05,f-.05);S.push(E);for(let O=0;S.length<w-1&&O<60;O++){let U=e+(o()<.5?-1:1)*(.07+o()**1.7*f*1.05);Ne(U)>f-.05||S.some(P=>Ne(P-U)<.075)||S.push(U)}S.sort((O,U)=>O-U);let y=[],M=[-f,...S,f];for(let O=0;O<M.length-1;O++)y.push([M[O],M[O+1],-u,u]);if(_){for(let O=y.length-1;O>=0&&y.length<b;O--)if(o()<.75){let U=y[O],P=(o()-.5)*u*1.1;y.splice(O,1,[U[0],U[1],-u,P],[U[0],U[1],P,u])}}let T=[this.p[c],this.p[c+1],this.p[c+2]],R=[this.v[c],this.v[c+1],this.v[c+2]],C=[this.w[c],this.w[c+1],this.w[c+2]],k=this.end[t*2],I=this.end[t*2+1],N=this.tex.slice(t*4,t*4+4),B=[];y.forEach((O,U)=>{let P=U?this.n++:t,D=(O[0]+O[1])/2,F=(O[2]+O[3])/2,H=P*3,Y=d[p]*D+d[p+6]*F,nt=d[p+1]*D+d[p+7]*F,et=d[p+2]*D+d[p+8]*F;B.push(P),U&&(this.q.copyWithin(P*4,t*4,t*4+4),this.kind[P]=h,this.gp[P]=this.gp[t],this.org[P]=this.org[t],this.gen[P]=this.gen[t]+1,this.st[P]=2,this.live++),this.p[H]=T[0]+Y,this.p[H+1]=T[1]+nt,this.p[H+2]=T[2]+et,this.h[H]=(O[1]-O[0])/2,this.h[H+1]=l[c+1],this.h[H+2]=(O[3]-O[2])/2,this.tex.set([N[0]+D,N[1]+F,N[2],N[3]],P*4),this.end[P*2]=O[0]<=-f+1e-4?k:.05+o()*o()*.2,this.end[P*2+1]=O[1]>=f-1e-4?I:.05+o()*o()*.2,this.sl[P]=0,this.cool[P]=.1,this.v[H]=R[0]+C[1]*et-C[2]*nt,this.v[H+1]=R[1]+C[2]*Y-C[0]*et,this.v[H+2]=R[2]+C[0]*nt-C[1]*Y,this.w.set(C,H),this.mass(P),this.mat(P)}),this.gen[t]++,y.forEach((O,U)=>{let P=B[U],D=(O[1]-O[0])/2,F=(O[0]+O[1])/2,H=Ji(0,Ne(F-e)-D),Y=1/this.im[P],nt=Sf(this.p[P*3]-n||o()-.5),et=nt*(.1+o()*.26),K=.03+o()*.3-(this.p[P*3+1]>1.3?0:.02),V=a?[o()-.5,o()*.6,o()-.5]:[et,K,-1],W=Kn(e-F,-D,D),J=Kn(this.R()*2-1)*.5*this.h[P*3+1],ct=[d[p]*W+d[p+3]*J,d[p+1]*W+d[p+4]*J,d[p+2]*W+d[p+5]*J],at=H<.02?.34+o()*.46:.3*ap(-H/.55)*(.4+o()),pt=yi(Y*s*at,H<.02?1e4:9+95*this.h[P*3+1]*20*o());for(let Ft=0;Ft<3;Ft++)ct[Ft]*=H<.02?.35:1;this.push(P,...ct,V[0]*pt,V[1]*pt,V[2]*pt);let At=this.w,wt=P*3,Rt=Es(At[wt],At[wt+1],At[wt+2]);if(Rt>70)for(let Ft=0;Ft<3;Ft++)At[wt+Ft]*=70/Rt});for(let O=0;O<this.nj;O++)if(this.jo[O]){for(let[U,P]of[[this.ja,0],[this.jb,3]])if(U[O]===t){let D=this.jl[O*6+P],F=this.jl[O*6+P+2],H=y.findIndex(Y=>D>=Y[0]-1e-4&&D<=Y[1]+1e-4&&F>=Y[2]-1e-4&&F<=Y[3]+1e-4);H<0&&(H=0),U[O]=B[H],this.jl[O*6+P]-=(y[H][0]+y[H][1])/2,this.jl[O*6+P+2]-=(y[H][2]+y[H][3])/2,Ne(D-e)<.45&&(this.jo[O]=0)}}return this.gen[t]===1&&this.broke++,this.max=Ji(this.max,y.length),(this.hist||(this.hist=new Uint16Array(11)))[y.length]++,y.length}ram(t,e){let i=this.p,n=this.M,s=this.h,a=-t.d-1.25,o=Ji(-t.d0-1.25,a)+.9,l=t.y+.06,c=t.y+1.42,f=.42,u=0,h=0,d=0,p=0,m=this.n;for(let v=0;v<m;v++){if(!this.st[v]||this.cool[v]>0)continue;let g=v*3,x=this.ex;if(i[g+2]-x[g+2]>o||i[g+2]+x[g+2]<a||Ne(i[g]-t.x)>f+x[g]||i[g+1]-x[g+1]>c||i[g+1]+x[g+1]<l)continue;let b=v*9,_=s[g],w=Ji(s[g+1],s[g+2]>.2?0:s[g+2]),S=-_,E=_,y=[[t.x-f-w,t.x+f+w],[l-w,c+w],[a-w,o+w]];s[g+2]>.2&&(y[0][0]-=s[g+2]*Ne(n[b+6]),y[0][1]+=s[g+2]*Ne(n[b+6]));for(let C=0;C<3&&S<E;C++){let k=n[b+C],I=i[g+C];if(Ne(k)<1e-5){(I<y[C][0]||I>y[C][1])&&(S=1,E=0);continue}let N=(y[C][0]-I)/k,B=(y[C][1]-I)/k;N>B&&([N,B]=[B,N]),S=Ji(S,N),E=yi(E,B)}if(S>=E)continue;let M=t.v+this.v[g+2];if(M<4)continue;let T=(S+E)/2;this.wake(v),u++,h+=i[g]+n[b]*T,d+=i[g+1]+n[b+1]*T,p+=i[g+2]+n[b+2]*T;let R=this.groups[this.gp[v]];if(!R.hit){if(R.hit=1,R.loose)for(let C=R.a;C<R.b;C++)Ne(i[C*3]-t.x)<2.1+x[g]*0&&this.wake(C);else{for(let C=R.a;C<R.b;C++)this.wake(C);this.jolt.push([R,t.x,t.v])}this.ev.push({g:this.gp[v],kind:R.kind,loose:R.loose,hard:R.hard,z:R.z,x:t.x,v:t.v,me:t.me})}if(this.gen[v]<2&&_>.16&&M>14)this.snapAt(v,T,t.v,t.x,M);else{let C=1/this.im[v],k=Sf(i[g]-t.x||.1);this.push(v,n[b]*T*.4,n[b+1]*T*.4,n[b+2]*T*.4,k*C*(3+this.R()*7),C*(1+this.R()*5),-C*M*(.35+this.R()*.4)),this.cool[v]=.12}}for(;this.jolt.length;){let[v,g,x]=this.jolt.pop();for(let b=v.a;b<v.b;b++){let _=b*3,w=Ji(0,Ne(i[_]-g)-.4),S=ap(-w/2.4),E=1/this.im[b],y=(this.R()-.5)*s[_]*1.5;this.gen[b]||this.cool[b]>0||(this.push(b,n[b*9]*y*.5,n[b*9+1]*y*.5,n[b*9+2]*y*.5,Sf(i[_]-g)*E*x*.03*S*this.R(),E*x*.035*S*this.R(),-E*x*.15*S*(.3+this.R())),s[_]>.4&&this.R()<.85*S*yi(1,x/60)&&this.snapAt(b,(this.R()-.5)*s[_]*1.3,0,g,5+this.R()*5,1))}}u&&t.hit&&t.hit(u,h/u,d/u,p/u)}step(t,e){let{p:i,q:n,v:s,w:a,h:o,M:l,st:c,sl:f,ex:u,im:h}=this,d=this.n;this.back=1e9;for(let g of e)g.me&&(this.back=-g.d+34);for(let g of e)g.d>-3&&g.d<165&&this.ram(g,t);if(!this.live)return;this.dirty=1;let p=this.n;for(let g=0;g<p;g++){if(c[g]!==2)continue;let x=g*3;this.cool[g]-=t,s[x+1]-=_y*t;let b=Es(s[x],s[x+1],s[x+2]),_=1/(1+this.kd[g]*b*t);s[x]*=_,s[x+1]*=_,s[x+2]*=_;let w=Es(a[x],a[x+1],a[x+2]),S=1/(1+t*(.25+w*.012));a[x]*=S,a[x+1]*=S,a[x+2]*=S}this.want.length=0,this.touch(t);for(let[g,x,b]of this.want)this.cool[g]>-.1||(this.wake(g),this.snapAt(g,x,0,this.p[g*3],yi(7,b*.3),1));this.nails(t);let m=0,v=[0,0,0,0];for(let g=0;g<p;g++){if(c[g]!==2)continue;let x=g*3;{let B=this.gr(i[x],i[x+2]),O=0;if(i[x+1]-u[x+1]<B+.004){let D=g*9,F=o[x],H=o[x+1],Y=o[x+2];for(let nt=0;nt<(s[x+1]<-1?2:1);nt++)for(let et=0;et<8;et++){let K=et&1?F:-F,V=et&2?H:-H,W=et&4?Y:-Y,J=l[D+1]*K+l[D+4]*V+l[D+7]*W,ct=B-(i[x+1]+J);if(ct<-.003)continue;O=1;let at=l[D]*K+l[D+3]*V+l[D+6]*W,pt=l[D+2]*K+l[D+5]*V+l[D+8]*W,At=s[x+1]+a[x+2]*at-a[x]*pt,wt=At<-1.6?.26:0,Rt=-At*(1+wt)+yi(1.6,Ji(0,ct-.004)*.22/t);if(Rt<=0)continue;let Ft=Rt/this.inv(g,at,J,pt,0,1,0);this.push(g,at,J,pt,0,Ft,0);let Wt=s[x]+a[x+1]*pt-a[x+2]*J,Ot=s[x+2]+a[x]*J-a[x+1]*at,he=Es(Wt,Ot);if(he>1e-4){let Ce=Wt/he,Me=Ot/he,Re=yi(.52*Ft,he/this.inv(g,at,J,pt,Ce,0,Me));this.push(g,at,J,pt,-Ce*Re,0,-Me*Re)}}}if(i[x+2]>this.back&&(i[x+1]<.7||i[x+2]>this.back+25)){c[g]=1,s[x]=s[x+1]=s[x+2]=a[x]=a[x+1]=a[x+2]=0;continue}Ne(i[x])+0>8.35&&i[x+2]>-152&&i[x]*s[x]>0&&(s[x]*=-.28,s[x+2]*=.7,a[x+1]*=.6);let P=Es(a[x],a[x+1],a[x+2]);if(P>75){let D=75/P;a[x]*=D,a[x+1]*=D,a[x+2]*=D}if((O||f[g]<0)&&s[x]*s[x]+s[x+1]*s[x+1]+s[x+2]*s[x+2]<.09&&P<1.1){f[g]=Ne(f[g])+t;let D=1-yi(.5,t*7);if(a[x]*=D,a[x+1]*=D,a[x+2]*=D,s[x]*=D,s[x+2]*=D,f[g]>.26){c[g]=1,s[x]=s[x+1]=s[x+2]=a[x]=a[x+1]=a[x+2]=0;continue}}else f[g]=0}i[x]+=s[x]*t,i[x+1]+=s[x+1]*t,i[x+2]+=s[x+2]*t;let b=g*4,_=a[x]*t*.5,w=a[x+1]*t*.5,S=a[x+2]*t*.5,E=n[b],y=n[b+1],M=n[b+2],T=n[b+3],R=E+_*T+w*M-S*y,C=y+w*T+S*E-_*M,k=M+S*T+_*y-w*E,I=T-_*E-w*y-S*M,N=1/Ss(R*R+C*C+k*k+I*I);n[b]=R*N,n[b+1]=C*N,n[b+2]=k*N,n[b+3]=I*N,this.mat(g),m++}this.live=m}touch(t){let{p:e,v:i,w:n,ex:s,st:a,H:o=this.h,M:l,ord:c,im:f}=this,u=this.n;if(this.on!==u){for(let v=this.on>u||!this.on?0:this.on;v<u;v++)c[v]=v;this.on=u}let h=this.K||(this.K=new Float32Array(kn)),d=this.T||(this.T=new Float32Array(kn));for(let v=0;v<u;v++)h[v]=e[v*3+2]-s[v*3+2];for(let v=1;v<u;v++){let g=c[v],x=h[g],b=v-1;for(;b>=0&&h[c[b]]>x;)c[b+1]=c[b],b--;c[b+1]=g}let p=1e9;for(let v=u-1;v>=0;v--){let g=c[v];a[g]===2&&(p=h[g]),d[v]=p}let m=0;for(let v=0;v<u;v++){let g=c[v],x=g*3,b=e[x+2]+s[x+2],_=a[g]===2;if(!(!_&&d[v]>b))for(let w=v+1;w<u;w++){let S=c[w],E=S*3;if(h[S]>b)break;if(!_&&a[S]!==2||Ne(e[x]-e[E])>s[x]+s[E]||Ne(e[x+1]-e[E+1])>s[x+1]+s[E+1]||this.org[g]===this.org[S]&&this.cool[g]>-.12)continue;let y=yi(this.org[g],this.org[S]),M=Ji(this.org[g],this.org[S]);if(!(this.pairs.has(y*4096+M)&&this.gp[g]===this.gp[S]&&this.joined(g,S))&&(this.rub(g,S,t),++m>14e3))return}}}joined(t,e){for(let i=0;i<this.nj;i++)if(this.jo[i]&&(this.ja[i]===t&&this.jb[i]===e||this.ja[i]===e&&this.jb[i]===t))return!0;return!1}rub(t,e,i){let{p:n,v:s,w:a,M:o,h:l,st:c}=this,f=t*3,u=e*3,h=t*9,d=e*9,p=l[f],m=l[u],v=o[h],g=o[h+1],x=o[h+2],b=o[d],_=o[d+1],w=o[d+2],S=n[f]-n[u],E=n[f+1]-n[u+1],y=n[f+2]-n[u+2],M=v*b+g*_+x*w,T=v*S+g*E+x*y,R=b*S+_*E+w*y,C=1-M*M,k=C>1e-4?Kn((M*R-T)/C,-p,p):Kn(-T,-p,p),I=Kn(M*k+R,-m,m);k=Kn(M*I-T,-p,p);let N=v*k,B=g*k,O=x*k,U=b*I,P=_*I,D=w*I,F=S+N-U,H=E+B-P,Y=y+O-D,nt=Ss(F*F+H*H+Y*Y);nt<1e-4?(F=0,H=1,Y=0):(F/=nt,H/=nt,Y/=nt);let et=yi(.12,Ne(o[h+3]*F+o[h+4]*H+o[h+5]*Y)*l[f+1]+Ne(o[h+6]*F+o[h+7]*H+o[h+8]*Y)*l[f+2]),K=yi(.12,Ne(o[d+3]*F+o[d+4]*H+o[d+5]*Y)*l[u+1]+Ne(o[d+6]*F+o[d+7]*H+o[d+8]*Y)*l[u+2]),V=et+K-nt;if(V<0)return;let W=c[t]===2,J=c[e]===2,ct=0,at=0,pt=0;W&&(ct=s[f]+a[f+1]*O-a[f+2]*B,at=s[f+1]+a[f+2]*N-a[f]*O,pt=s[f+2]+a[f]*B-a[f+1]*N),J&&(ct-=s[u]+a[u+1]*D-a[u+2]*P,at-=s[u+1]+a[u+2]*U-a[u]*D,pt-=s[u+2]+a[u]*P-a[u+1]*U);let At=ct*F+at*H+pt*Y,wt=-At*(At<-2?1.18:1)+yi(1.2,Ji(0,V-.004)*.16/i);if(wt<=0)return;let Rt=wt/((W?this.inv(t,N,B,O,F,H,Y):0)+(J?this.inv(e,U,P,D,F,H,Y):0));if(At<-9&&this.want.length<10){let Ot=-At*yi(1/this.im[t],1/this.im[e]);p>.38&&this.gen[t]<2&&Ot>10*l[f+1]/.03*(1+4*(l[f+2]>.3?0:l[f+2]))&&!(this.cool[t]>-.1)&&this.want.push([t,k,-At]),m>.38&&this.gen[e]<2&&Ot>10*l[u+1]/.03*(1+4*(l[u+2]>.3?0:l[u+2]))&&!(this.cool[e]>-.1)&&this.want.push([e,I,-At])}At<-1.1&&(!W&&Rt*this.im[t]>.25&&this.wake(t),!J&&Rt*this.im[e]>.25&&this.wake(e)),W&&(this.push(t,N,B,O,F*Rt,H*Rt,Y*Rt),H>.3&&(this.sl[t]=-Ne(this.sl[t])-1e-6)),J&&(this.push(e,U,P,D,-F*Rt,-H*Rt,-Y*Rt),H<-.3&&(this.sl[e]=-Ne(this.sl[e])-1e-6)),ct=at=pt=0,W&&(ct=s[f]+a[f+1]*O-a[f+2]*B,at=s[f+1]+a[f+2]*N-a[f]*O,pt=s[f+2]+a[f]*B-a[f+1]*N),J&&(ct-=s[u]+a[u+1]*D-a[u+2]*P,at-=s[u+1]+a[u+2]*U-a[u]*D,pt-=s[u+2]+a[u]*P-a[u+1]*U);let Ft=ct*F+at*H+pt*Y;ct-=Ft*F,at-=Ft*H,pt-=Ft*Y;let Wt=Ss(ct*ct+at*at+pt*pt);if(Wt>.001){ct/=Wt,at/=Wt,pt/=Wt;let Ot=yi(.42*Rt,Wt/((W?this.inv(t,N,B,O,ct,at,pt):0)+(J?this.inv(e,U,P,D,ct,at,pt):0)));W&&this.push(t,N,B,O,-ct*Ot,-at*Ot,-pt*Ot),J&&this.push(e,U,P,D,ct*Ot,at*Ot,pt*Ot)}}nails(t){let{ja:e,jb:i,jl:n,jo:s,jm:a,p:o,v:l,w:c,M:f,st:u}=this,h=this.js||(this.js=new Float32Array(zr));h.fill(0,0,this.nj);for(let d=0;d<3;d++)for(let p=0;p<this.nj;p++){if(!s[p])continue;let m=e[p],v=i[p],g=u[m]===2,x=v>=0&&u[v]===2;if(!g&&!x)continue;v>=0&&(g||this.wake(m),x||this.wake(v));let b=m*9,_=m*3,w=p*6,S=n[w],E=n[w+1],y=n[w+2],M=f[b]*S+f[b+3]*E+f[b+6]*y,T=f[b+1]*S+f[b+4]*E+f[b+7]*y,R=f[b+2]*S+f[b+5]*E+f[b+8]*y,C=0,k=0,I=0,N=n[w+3],B=n[w+4],O=n[w+5],U=v*3;if(v>=0){let J=v*9,ct=N,at=B,pt=O;C=f[J]*ct+f[J+3]*at+f[J+6]*pt,k=f[J+1]*ct+f[J+4]*at+f[J+7]*pt,I=f[J+2]*ct+f[J+5]*at+f[J+8]*pt,N=o[U]+C,B=o[U+1]+k,O=o[U+2]+I}let P=o[_]+M-N,D=o[_+1]+T-B,F=o[_+2]+R-O;if(P*P+D*D+F*F>.012){s[p]=0;continue}let H=.18/t,Y=l[_]+c[_+1]*R-c[_+2]*T+P*H,nt=l[_+1]+c[_+2]*M-c[_]*R+D*H,et=l[_+2]+c[_]*T-c[_+1]*M+F*H;v>=0&&(Y-=l[U]+c[U+1]*I-c[U+2]*k,nt-=l[U+1]+c[U+2]*C-c[U]*I,et-=l[U+2]+c[U]*k-c[U+1]*C);let K=Ss(Y*Y+nt*nt+et*et);if(K<1e-5)continue;Y/=K,nt/=K,et/=K;let V=K/(this.inv(m,M,T,R,Y,nt,et)+(v>=0?this.inv(v,C,k,I,Y,nt,et):0));if(h[p]+=V,h[p]>a[p]*t*120){s[p]=0;let J=.5;this.push(m,M,T,R,-Y*V*J,-nt*V*J,-et*V*J),v>=0&&this.push(v,C,k,I,Y*V*J,nt*V*J,et*V*J);continue}this.push(m,M,T,R,-Y*V,-nt*V,-et*V),v>=0&&this.push(v,C,k,I,Y*V,nt*V,et*V);let W=yi(.35,t*22);if(v>=0)for(let J=0;J<3;J++){let ct=(c[_+J]-c[U+J])*W*.5;c[_+J]-=ct,c[U+J]+=ct}else for(let J=0;J<3;J++)c[_+J]*=1-W*.6}}update(t,e){let i=performance.now();this.run(t,e),this.ms=(this.ms||0)*.9+(performance.now()-i)*.1,this.tired=this.ms>5.5}run(t,e){this.acc=yi(this.acc+t,.05);let i=1/120,n=0,s=Ts(this.acc/i);if(s)for(;n<s;n++){let a=n/s,o=(n+1)/s;this.step(i,e.map(l=>({...l,d0:l.d0+(l.d-l.d0)*a,d:l.d0+(l.d-l.d0)*o}))),this.acc-=i}}};function wy(){let r=[],t=[],e=Ni(17),i=(o,l,c)=>{for(let f of[o,l,c])r.push(f[0],f[1],f[2]),t.push(f[3]||0)},n=(o,l,c,f)=>{i(o,l,c),i(o,c,f)},s=.5;n([-s,s,-s],[-s,s,s],[s,s,s],[s,s,-s]),n([-s,-s,s],[-s,-s,-s],[s,-s,-s],[s,-s,s]),n([-s,-s,s],[s,-s,s],[s,s,s],[-s,s,s]),n([s,-s,-s],[-s,-s,-s],[-s,s,-s],[s,s,-s]);for(let o of[-1,1]){let l=-s,c=9;for(let f=0;f<c;f++){let u=f===c-1?s:-s+(f+1+(e()-.5)*.7)/c,h=o*s,d=[h,(e()-.5)*.8,(l+u)/2+(e()-.5)*.1,o*(.12+e()*e()*1)],p=[h,-s,l],m=[h,s,l],v=[h,s,u],g=[h,-s,u];for(let[x,b]of[[p,m],[m,v],[v,g],[g,p]])i(x,b,d);l=u}}let a=new we;return a.setAttribute("position",new pe(r,3)),a.setAttribute("normal",new pe(new Float32Array(r.length),3)),a.setAttribute("jag",new pe(t,1)),a}var lp="attribute float jag;attribute vec4 tx;attribute vec4 en;varying vec3 vW,vN,vO,vON;varying vec2 vU;varying float vA,vD,vJ;varying vec4 vT;flat varying float vK;void main(){vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vec3 p=position;float h=fract(sin(dot(vec2(en.w,position.z*7.+position.y*3.),vec2(12.99,78.2)))*43758.5);float am=jag<0.?en.x:en.y;p.x+=jag*am*(.35+1.1*h)/sc.x;vJ=abs(jag)>0.?am:0.;vO=p*sc;vT=tx;vK=en.z;vU=vec2(0.);vA=1.;vON=vec3(0.);vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);vW=w.xyz;vN=vec3(0.);vec4 m=viewMatrix*w;vD=length(m.xyz);gl_Position=projectionMatrix*m;}".replace("attribute float jag;","invariant gl_Position;attribute float jag;"),Sy=`uniform sampler2DArray mA,mN;varying float vJ;varying vec4 vT;flat varying float vK;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 V=normalize(cameraPosition-vW),dx=dFdx(vW),dy=dFdy(vW),g=normalize(cross(dx,dy));if(dot(g,V)<0.)g=-g;vec3 l=abs(normalize(cross(dFdx(vO),dFdy(vO))+vec3(1e-9)));
 bool end=l.x>.72||vJ>.012&&l.x>.10;vec2 u=l.y>l.z?vec2(vO.x+vT.x,vO.z+vT.y):vec2(vO.x+vT.x,vO.y+vT.y+.37);bool sheet=vT.z>.5;float sc=sheet?1.9:1.15;vec3 k=texture(mA,vec3(u/sc,24.)).rgb,q=texture(mN,vec3(u/sc,24.)).rgb;float gr=ns(vec2(u.x*2.1,u.y*46.)),lg=ns(u*vec2(1.3,7.));
 Mt M;M.a=k*mix(vec3(1.10,1.02,.88),vec3(.92,.90,.86),vK)*vT.w*(.72+.42*gr)*(.80+.34*lg);
 // knots, sawn faces, cut stains
 {vec2 c=vec2(floor(u.x*1.15),floor(u.y*5.));vec2 o=vec2(h1(c+3.),h1(c+9.));vec2 d=(vec2(fract(u.x*1.15),fract(u.y*5.))-(.25+.5*o))*vec2(.87,.2)*vec2(.62,1.);float kn=smoothstep(.0135,.006,length(d))*step(.80,h1(c));if(!sheet)M.a*=mix(vec3(1.),vec3(.38,.26,.18),kn);}
 M.r=clamp(q.b*.9+.12,.5,.95);vec3 n=g;
 if(sheet&&!end){float face=smoothstep(.2,.6,vK);M.a=mix(M.a,vec3(.50,.27,.085)*(.68+.42*lg)*(.85+.25*gr),face);M.r=mix(M.r,.34,face);}
 if(sheet&&!end&&l.y<=l.z)M.a*=.6;
 if(end){float ply=sheet?step(.5,fract(vO.y*420.)):0.;float fb=ns(vec2(vO.z*260.,vO.y*260.)+vO.x*9.);if(vJ>.012){M.a=vec3(.52,.37,.205)*(.45+.95*fb)*(.62+.38*vT.w);M.r=.9;}else{float rg=.5+.5*sin(length(vec2(vO.z+vT.y*.1,vO.y+.05))*620.);M.a=vec3(.30,.215,.13)*(.65+.35*rg)*(.6+.6*fb);M.r=.88;}M.a*=1.-.35*ply;}
 else{vec3 t=normalize(dx*dFdy(u.y)-dy*dFdx(u.y)+vec3(1e-7)),b=cross(g,t);n=normalize(g+(t*(q.r*2.-1.)+b*(q.g*2.-1.))*.16*smoothstep(26.,8.,vD)*smoothstep(.06,.42,abs(dot(g,V))));}
 float up=smoothstep(.2,.9,g.y);M.a*=1.-wet*(.30+.12*up)*(end&&vJ>.012?.35:1.);M.r=max(.66,mix(M.r,M.r*.74,wet*up));M.m=0.;M.c=wet*(end?0.:.08+.20*up);M.cr=.34;M.o=1.;M.g=g;M.n=n;vec3 o=shade(M,vW,V,1.);o*=min(1.,1.7/max(dot(o,vec3(.3,.59,.11)),1e-3));if(!(o.x+o.y+o.z<4000.))o=vec3(0.);gl_FragColor=vec4(aerial(o,vD),min(1.,1./max(vD,1.)));}`,gc=class{constructor(t){this.G=t;let e=t.course,i=t.world,n=this.s0=e.inside[0],s=e.at(n);this.g=new de,this.g.position.set(s.x,s.y,s.z),this.g.rotation.y=-s.th,t.scene.add(this.g);let a=360,o=this.X=new Float32Array(a),l=this.Y=new Float32Array(a),c=Math.cos(s.th),f=Math.sin(s.th);for(let x=0;x<a;x++){let b=e.at(n-20+x);o[x]=(b.x-s.x)*c+(b.z-s.z)*f,l[x]=b.y-s.y}let u=(x,b)=>{let _=rt(20-b,0,a-1.01),w=_|0,S=_-w;return l[w]+(l[w+1]-l[w])*S};{let x=new za(()=>0,Ni(5));for(let b=0,_=0;b<100;b++)x.update(1/60,[{x:0,y:0,d0:_,d:_+1.4,v:84,me:1,hit(){}},{x:3,y:0,d0:_-6,d:_-4.6,v:84,hit(){}}]),_+=1.4}this.S=new za(u,Ni(77));let h=this.N=9e3,d=wy(),p=this.T=new ti(new Float32Array(h*4),4),m=this.E=new ti(new Float32Array(h*4),4);d.setAttribute("tx",p),d.setAttribute("en",m);let v=i.mats(),g=Array.from({length:6},()=>new G(.02,.02,.02));this.mt=vi(Sy,{mA:v.mA,mN:v.mN,pr:{value:g}},{vs:lp,side:se}),this.m=new Gs(d,this.mt,h),this.m.instanceMatrix.setUsage(si),p.setUsage(si),m.setUsage(si),this.m.frustumCulled=!1,this.m.layers.set(3),this.g.add(this.m);{let x=new Gs(new mi(1,1,1),new Rn,h);x.instanceMatrix=this.m.instanceMatrix,x.frustumCulled=!1,x.layers.set(4),this.g.add(x),this.sh=x}{let x=this.z=new Gs(d,new kt({vertexShader:lp,fragmentShader:"void main(){gl_FragColor=vec4(0.);}",side:se,colorWrite:!1}),h);x.instanceMatrix=this.m.instanceMatrix,x.frustumCulled=!1,x.renderOrder=-20,x.layers.set(3),this.g.add(x),this.mt.depthFunc=cs}this.splints(t.scene),this.fill(),this.slow=0}reset(){this.S.R=Ni(77),this.S.build(),this.S.hist=null,this.d=null,this.warm=4,this.slow=0,this.stop=0,this.fill(),this.said=0}fill(){let t=this.S,e=this.m.instanceMatrix.array,i=this.T.array,n=this.E.array,s=t.n;for(let a=0;a<s;a++){let o=a*9,l=a*3,c=a*16,f=t.h[l]*2,u=t.h[l+1]*2,h=t.h[l+2]*2,d=t.M;e[c]=d[o]*f,e[c+1]=d[o+1]*f,e[c+2]=d[o+2]*f,e[c+4]=d[o+3]*u,e[c+5]=d[o+4]*u,e[c+6]=d[o+5]*u,e[c+8]=d[o+6]*h,e[c+9]=d[o+7]*h,e[c+10]=d[o+8]*h,e[c+12]=t.p[l],e[c+13]=t.p[l+1],e[c+14]=t.p[l+2],e[c+15]=1}i.set(t.tex.subarray(0,s*4));for(let a=0;a<s;a++)n[a*4]=t.end[a*2],n[a*4+1]=t.end[a*2+1],n[a*4+2]=t.org[a]*.618%1,n[a*4+3]=a*.7548%1;for(let a of[this.m.instanceMatrix,this.T,this.E])a.clearUpdateRanges(),a.addUpdateRange(0,s*a.itemSize),a.needsUpdate=!0;this.m.count=s,this.sh.count=this.z.count=s,t.dirty=0}update(t){let e=this.G,i=e.me,n=e.rv,s=i.s>this.s0-420&&i.s<this.s0+620;if(this.m.visible=this.sh.visible=this.z.visible=(s||this.warm>0)&&!e.lab,this.warm>0&&this.warm--,this.sp.visible=this.m.visible,e.lab)return;let a=[i,n],o=a.map(c=>c.s-this.s0),l=this.d||o;if(this.d=o,!(t<=0)){if(s||a.some((c,f)=>o[f]>-30&&o[f]<260)){!this.said&&o[a.indexOf(i)]>4&&o[0]<150&&(this.said=1,this.slow=.8);let c=a.map((f,u)=>({x:f.x,y:f.h,d0:o[u]-l[u]>9||o[u]<l[u]?o[u]:l[u],d:o[u],v:f.v,me:f===i,hit:(h,d,p,m)=>this.chips(f,h,d,p,m)}));this.S.ev.length=0,this.S.update(t,c);for(let f of this.S.ev)this.blow(f)}this.S.dirty&&s&&this.fill(),s&&e.world.light(rt(i.s+12,this.s0+4,this.s0+146),i.x*.5,1.1,this.mt.uniforms.pr.value,0);for(let c of this.mt.uniforms.pr.value){let f=Math.max(c.x,c.y,c.z);f>.6&&c.multiplyScalar(.6/f)}}}splints(t){let e=this.SM=4096,i=new Oi,n=new mi(1,1,1).toNonIndexed(),s=n.attributes.position.array.slice();for(let c=0;c<s.length;c+=3)s[c]>0&&(s[c+1]*=.25,s[c+2]*=.35);i.setAttribute("position",new Kt(s,3));let a=this.sa=new Float32Array(e*12);for(let c=0;c<e;c++)a[c*12+3]=-99;let o=this.sb=new Bi(a,12);o.setUsage(si),["A","B","C"].forEach((c,f)=>i.setAttribute(c,new ci(o,4,f*4))),i.instanceCount=e,this.si=0;let l=new kt({side:se,uniforms:{time:tt.time,pr:this.mt.uniforms.pr,hp:tt.hp,hd:tt.hd,hi:tt.hi,tl:tt.tl,kL:tt.kL,kC:tt.kC,kN:tt.kN,fogC:tt.fogC,fogD:tt.fogD,flash:tt.flash},vertexShader:`attribute vec4 A,B,C;uniform float time;varying vec3 w,o;varying float d,sd;mat3 ro(vec3 a,float t){float c=cos(t),s=sin(t),k=1.-c;return mat3(c+a.x*a.x*k,a.x*a.y*k+a.z*s,a.x*a.z*k-a.y*s,a.x*a.y*k-a.z*s,c+a.y*a.y*k,a.y*a.z*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,c+a.z*a.z*k);}
void main(){float t=time-A.w,L=B.w;o=position;sd=fract(A.w*37.+C.x*911.+B.x*3.7);if(t<0.||t>L){gl_Position=vec4(0.,0.,-9.,1.);w=vec3(0.);d=1.;return;}float k=1.7+sd*1.6;vec3 p=A.xyz+B.xyz*(1.-exp(-k*t))/k;p.y-=4.905*t*t/(1.+.35*t);float g=C.w+.02,an=(9.+sd*34.)*min(t,1.1);if(p.y<g){p.y=g+abs(sin((g-p.y)*2.2))*.13*exp(-(g-p.y)*1.3);}float dn=smoothstep(0.,.3,g+.03-p.y);vec3 a=normalize(vec3(sin(sd*40.),cos(sd*71.),sin(sd*113.)+.01));w=p+ro(a,an*(sd>.5?1.:-1.))*(position*C.xyz)*smoothstep(L,L*.8,t);vec4 v=viewMatrix*vec4(w,1.);d=length(v.xyz);gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec3 fogC;uniform float fogD,flash;uniform vec3 pr[6],hp[2],hd[2],kC[8];uniform float hi[2];uniform vec4 tl[2],kL[8];uniform int kN;varying vec3 w,o;varying float d,sd;void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(dot(n,cameraPosition-w)<0.)n=-n;vec3 s=n*n,l=s.x*(n.x>0.?pr[0]:pr[1])+s.y*(n.y>0.?pr[2]:pr[3])+s.z*(n.z>0.?pr[4]:pr[5]);for(int i=0;i<8;i++){if(i>=kN)break;vec3 v=kL[i].xyz-w;float q=dot(v,v);l+=kC[i]*max(dot(n,v/sqrt(q)),0.)/(q+.3)/3.14;}for(int i=0;i<2;i++){vec3 v=hp[i]-w;float q=dot(v,v),z=sqrt(q);v/=z;l+=vec3(.8,.91,1.)*hi[i]*smoothstep(.86,.985,dot(-v,hd[i]))*max(dot(n,v),0.)*95./(q+46.);vec3 u=tl[i].xyz-w;q=dot(u,u);l+=vec3(1.,.035,.045)*tl[i].w*max(dot(n,u/sqrt(q)),0.)*.07/(q+.45);}
 vec3 c=l*mix(vec3(.50,.36,.20),vec3(.34,.23,.125),sd)*(.75+.35*fract(sin(dot(o.yz,vec2(91.,47.)))*437.));float f=1.-exp(-d*fogD);gl_FragColor=vec4(min(mix(c,fogC*(1.+flash*14.),f),vec3(60.)),min(1.,1./max(d,1.)));}`});this.sp=new It(i,l),this.sp.frustumCulled=!1,this.sp.layers.set(3),t.add(this.sp)}throw(t,e,i,n,s){let a=this.G,o=Math.random,l=this.sa,c=a.course.at(this.s0,0).th,f=Math.cos(c),u=Math.sin(c),h=tt.time.value;for(let d=0;d<e;d++){let p=this.at(i+(o()-.5)*1.5,Math.max(.06,n+(o()-.5)*1.2),s-o()*1.1),m=o(),v=t.v*(.25+m*1.25),g=(o()-.5)*(10+m*14),x=.05+o()*o()*.34,b=this.si*12;l.set([p.x,p.y,p.z,h,u*v+f*g,(o()-.2)*10,-f*v+u*g,1.1+o()*1.7,x,.004+o()*.012,.007+o()*.026,this.g.position.y],b),this.si=(this.si+1)%this.SM}this.sb.needsUpdate=!0}at(t,e,i){return this.g.localToWorld(new G(t,e,i))}sound(t,e){if(e<=.05)return;let i=this.G,n=i.audio,s=performance.now(),a=s-(this.heard||-9e3),o=rt(t.v/80,.35,1.1);if(a<34&&!t.hard)return;this.heard=s;let l=this.at(t.x+(Math.random()-.5)*2.4,1,t.z).sub(i.cam.position),c=new G(1,0,0).applyQuaternion(i.cam.quaternion),f=rt(l.normalize().dot(c)*.8,-.7,.7),u=i.ts<.6?.84:1;n.play(t.kind,{gain:e*o*(a<95?.72:1),rate:u*(.93+Math.random()*.14)*(.96+.05*o),pan:f}),t.hard&&t.me&&a>95&&t.kind!=="wcrib"&&n.play("wcrib",{gain:e*o*.28,rate:u*(1.02+Math.random()*.1),pan:-f}),(!this.fell||s-this.fell>620)&&(this.fell=s,n.play("wfall",{gain:e*(.55+.45*o),rate:u*(.95+Math.random()*.1),pan:-f*.6}))}blow(t){let e=this.G,i=e.me,n=Math.abs(-t.z+this.s0-i.s),s=t.me?t.hard?1:.72:rt(1-n/110)*.6;if(this.sound(t,s),t.me&&(t.hard?(e.shake+=.62,e.cf-=7,i.pv+=.75,i.dv+=.7,i.v*=.991):(e.shake+=.3,e.cf-=2.5,i.pv+=.35,i.dv+=.35,i.v*=.997)),n>140)return;let a=Math.random,o=tt.time.value,l=e.parts,c=e.course.at(this.s0,0).th,f=Math.sin(c),u=-Math.cos(c);for(let h=0;h<14;h++){let d=this.at(t.x+(a()-.5)*3,.4+a()*1.6,t.z);l.add(d.x,d.y,d.z,f*t.v*(.1+a()*.35)+(a()-.5)*4,a()*1.6,u*t.v*(.1+a()*.35)+(a()-.5)*4,.7+a()*.9,2,.3+a()*.45,2.6,a(),o)}}chips(t,e,i,n,s){let a=this.G;if(Math.abs(t.s-a.me.s)>90)return;let o=Math.random,l=tt.time.value,c=a.parts,f=a.course.at(this.s0,0).th,u=Math.cos(f),h=Math.sin(f),d=Math.min(110,22*e);this.throw(t,Math.min(130,26*e),i,n,s);for(let p=0;p<d;p++){let m=this.at(i+(o()-.5)*1.3,Math.max(.05,n+(o()-.5)*1.1),s-o()*.8),v=o(),g=(o()-.5)*16,x=(o()-.25)*9,b=t.v*(.15+v*.85);c.add(m.x,m.y,m.z,h*b+u*g,x,-u*b+h*g,.5+o()*1.1,6,.0016+o()*o()*.0075,1.3+o()*1.6,o(),l)}}};var cp={1:["B","\u8D77\u304D\u3066\u308B\uFF1F","\uAE68\uC5B4 \uC788\uC5B4?"],2:["A","\u2026\u2026\u5BDD\u3066\u305F\u3002","\u2026\u2026\uC790\uACE0 \uC788\uC5C8\uC5B4."],3:["B","\u5F8C\u308D\u3001\u6D88\u3048\u3066\u308B\u3002","\uB4A4\uCABD, \uAEBC\uC9C0\uACE0 \uC788\uC5B4."],4:["B","\u9053\u3001\u306A\u3044\u3051\u3069\u3002","\uAE38\uC774 \uC5C6\uB294\uB370."],5:["A","\u3058\u3083\u3001\u98DB\u307C\u3063\u304B\u3002","\uADF8\uB7FC, \uB0A0\uAE4C."],6:["A","\u2026\u2026\u5F53\u305F\u3063\u305F\uFF1F","\u2026\u2026\uB9DE\uC558\uC5B4?"],7:["B","\u2026\u2026\u304B\u3059\u3063\u305F\u3060\u3051\u3002","\u2026\u2026\uC2A4\uCCE4\uC744 \uBFD0\uC774\uC57C."],8:["A","\u982D\u3001\u4E0B\u3052\u3066\u3002","\uACE0\uAC1C \uC219\uC5EC."],9:["A","\u30E9\u30A4\u30C8\u6D88\u3057\u3066\u3002","\uBD88 \uAEBC."],10:["B","\u898B\u3048\u306A\u3044\u3063\u3066\u3002","\uC548 \uBCF4\uC778\uB2E4\uB2C8\uAE4C."],12:["B","\u304A\u5148\uFF01","\uBA3C\uC800 \uAC08\uAC8C!"]},hp=["c01","c02","c03","c04","c05","c06","c07","c08","c09","c10","c12","f_in","f_hit","f_out"],Ey=[[36,"\uC154\uD130 \uACE8\uBAA9","\u30B7\u30E3\u30C3\u30BF\u30FC\u6A2A\u4E01"],[424,"\uB124\uC628 \uAC70\uB9AC","\u30CD\u30AA\u30F3\u901A\u308A"],[1e3,"\uACE0\uAC00 \uBC11","\u9AD8\u67B6\u4E0B"],[1264,"\uACE0\uAC00\uB3C4\uB85C","\u74B0\u72B6\u96F6\u53F7\u7DDA"],[3534,"\uD130\uB110","\u6708\u5149\u30C8\u30F3\u30CD\u30EB"],[5234,"\uD56D\uAD6C","\u6708\u5149\u57E0\u982D"]],ut=(r=0,t=0,e=0)=>new G(r,t,e),Or=9.81,{sin:Vt,cos:ge,abs:qt,min:te,max:Gt,atan:As,sign:vn,PI:Ef,hypot:Zn}=Math,Tf=5,Af=7,Ty={A:{name:"NEMU",bike:"SOMNUS",top:86.7,cruise:65,acc:11.4,grip:4.1,turn:1.1,drain:.78,boost:15},B:{name:"AKANE",bike:"EMBER",top:93.1,cruise:67,acc:11.9,grip:3.4,turn:.98,drain:.88,boost:18}},vc=class{constructor(t,e){this.id=t,this.m=e,this.sp=Ty[t],this.reset(0,0)}reset(t,e){Object.assign(this,{s:t,x:e,h:0,v:0,vx:0,vy:0,air:!1,airT:0,yaw:0,lean:0,pitch:0,pv:0,dip:0,dv:0,spin:0,steer:0,turn:0,drift:0,driftA:0,charge:0,mini:0,boosting:!1,bat:100,free:0,stealth:!1,st:1,heat:1,pain:0,inv:0,scr:0,acc:0,pud:0,out:0,done:0,wall:0,gPrev:0,lamp:1,slip:0,weave:0,bc:1,bOn:!1})}},xc=class{constructor(t,e){Object.assign(this,e),this.ui.lines=cp,this.A=t;let i=this.scene;this.riders={A:new vc("A",new Fr("A",t,i)),B:new vc("B",new Fr("B",t,i))};for(let o of[this.riders.A,this.riders.B])o.beam=Zd(),o.beam.position.set(0,o.m.d.head[1],-(o.id==="A"?1:1.3)),o.m.lean.add(o.beam),o.rifle=Kd(t),o.rifle.visible=!1,o.m.susp.add(o.rifle),o.q={},o.fwd=ut();this.cam=new li(62,16/9,.1,2600),this.cam.layers.enableAll(),this.cam.layers.disable(4),this.cp=ut(),this.cl=ut(),this.cv=ut(),this.cr=0,this.cf=62,this.cx=0,this.ch=0,this.camMode=0,this.plane=new $i;let n=this.vk=pf(t);this.cars=[];for(let o=0;o<18;o++){let l=n[[0,1,0,2,0,1][o%6]],c=new de,f=l.make();c.add(f),i.add(c),c.visible=!1,this.cars.push({g:c,k:l,m:f.userData.m,on:!1,s:0,x:0,v:0})}this.dr=[0,1].map(()=>{let o=cc(t);return i.add(o),o.visible=!1,{g:o,on:!1}});let s=new ds(1,1,1,6,1,!0);s.translate(0,.5,0),s.rotateX(Ef/2);let a=()=>new Rn({color:16719920,transparent:!0,blending:Ge,blendSrc:re,blendDst:re,blendSrcAlpha:Be,blendDstAlpha:re,depthWrite:!1});this.line=[0,1,2].map(o=>{let l=new It(s,a());return l.layers.set(2),l.visible=!1,l.frustumCulled=!1,l.renderOrder=24,i.add(l),{m:l,t:0,L:1}}),this.rub=this.world.rubbleSet(),this.booms=new Na(t.T,i),this.wake=new Na(t.T,i,1600,!0),this.marks=new jl(i),this.guns=new Zl(i),this.mis=new hc(i),this.swarm=new uc(i),this.fires=[],this.stage(n),this.dash=new fc(this.A.props),this.dash2=this.dash.twin(),this.sh=new Vl(this.renderer,i);for(let o of this.cars)this.sh.cast(o.g);for(let o of this.dr)this.sh.cast(o.g);for(let o of this.rub)this.sh.cast(o);this.buildGates(),this.timber=new gc(this),this.R=Ni(99),this.t=0,this.ts=1,this.state="idle",this.inp={steer:0,thr:0,brk:0,drift:0,boost:0,aim:0,fire:0,ax:0,ay:0},this.cut=null,this.flashT=9,this.fl=0,this.shake=0,this.events=[]}buildGates(){let t=this.course,e=this.scene,i={clone:()=>lf(new ce(.4,3.2,5))},n={clone:()=>lf(new ce(8,.35,.5))},s=Ei(),a=(l,c,f,u,h,d)=>{let p=Ud([[[l,-f,c],[u,d,h],[.03,.032,.035],[.4,.5,.4]]],s);return p.layers.set(0),p};this.scan=[3900,4430,4960].map(l=>{let c=t.at(l),f=new de;f.position.set(c.x,c.y,c.z),f.rotation.y=-c.th;let u=i.clone();for(let d of[-8.6,-4.3,0,4.3,8.6]){let p=new It(new mi(.9,.1,.24),u);p.position.set(d,6.35,0),p.layers.set(0),f.add(p)}let h=new It(new Ye(22,6.4),new Rn({color:3134719,transparent:!0,opacity:0,side:2,depthWrite:!1,blending:Ge,blendSrc:Yn,blendDst:re,blendSrcAlpha:Be,blendDstAlpha:re}));return h.position.y=3.2,h.layers.set(2),f.add(h),e.add(f),{s:l,g:f,m:u,sh:h,done:!1}}),this.bar=[3330,5760,6760].map(l=>{let c=t.at(l),f=new de;f.position.set(c.x,c.y,c.z),f.rotation.y=-c.th;let u=n.clone();for(let p of[-3.5,3.5]){f.add(a(p,.75,0,.24,1.5,.3));let m=new It(new mi(.06,1.3,.32),u);m.position.set(p,.78,0),m.layers.set(0),f.add(m)}for(let p=0;p<4;p++){let m=new It(new mi(6.9,.045,.045),u);m.position.set(0,.32+p*.34,0),m.layers.set(0),f.add(m)}let h=new de;h.position.set(0,6.9,0),h.add(a(0,0,0,1.5,.9,.7));let d=new It(new mi(.9,.34,.1),u);d.position.z=.38,d.layers.set(0),h.add(d),f.add(h);for(let p of[-o(l,t),o(l,t)])f.add(a(p,3.6,0,.24,7.2,.24));return f.add(a(0,7.3,0,o(l,t)*2,.2,.2)),e.add(f),{s:l,g:f,m:u,c:h,on:!0,col:u.color.clone()}});function o(l,c){return c.f(l).hw+(l<4e3?-.1:.6)}}start(t,e){this.timber.reset(),this.me=this.riders[t],this.rv=this.riders[t==="A"?"B":"A"],this.demo=!!e;let i=this.course;this.me.reset(i.start,-1.7),this.rv.reset(i.start+2.6,1.9),this.riders.B.m.heal(),this.t=0,this.race=0,this.state="grid",this.cut=null,this.ts=1,this.MAG=24,this.ammo=24,this.ammoT=0,this.fireT=this.hitT=-9,this.t2=0,this.bond=0,this.near=0,this.top=0,this.kills=0,this.hitN=0,this.ev=new Set,this.painG=null,this.aim=0,this.ax=this.ay=0,this.fade=1,this.shot=0,this.R=Ni(99),this.lockS=0,this.reload=0,this.msl=jd,this.mP=0;for(let n of this.cars)n.on=!1,n.g.visible=!1,n.m.uniforms.char_.value=0,n.set&&(n.set.st=void 0,n.set.n=0);this.fires.length=0,this.blast=null;for(let n of this.dr)n.on=!1,n.g.visible=!1;for(let n of this.scan)n.done=!1,n.m.color.setRGB(.4,3.2,5);for(let n of this.bar)n.on=!0,n.m.color.copy(n.col),n.c.visible=!0;for(let n of this.line)n.m.visible=!1;this.wreck(),this.nextCar=i.start+90,this.cp.set(0,0,0),this.snapCam=!0,tt.time.value=0,this.gridT=0,this.last="";{let n=(s,a,o)=>{if(s){for(let l=3;l<s.length;l+=a)s[l]=-99;o&&(o.clearUpdateRanges?.(),o.needsUpdate=!0)}};for(let s of[this.booms,this.wake])n(s?.a,18,s?.b),n(s?.sa,12,s?.sb);n(this.parts.a,12,this.parts.b),n(this.timber.sa,12,this.timber.sb),this.blast=null}this.swarm.reset(),this.marks.reset(),this.guns.reset(),this.mis.reset(),this.bRd=this.bNo=this.sbT=this.kerbT=-9,this.pops=null,this.swHp=[],this.cur={x:0,y:.12,on:!1},this.lk=0,this.combo=0,this.comboT=-9;for(let n of this.cars)n.shot=!1,n.hits=0,n.hy=n.hv=n.tum=0,n.dmg=0;this.ui.insOff?.(),this.cx=this.me.x,this.fx.post.fade.value=1}open(){this.seen||this.demo||!this.ui.cl?.f_in||(this.seen=!0,this.ui.insert("f_in",{subs:[[1.95,1]],end:()=>setTimeout(()=>{this.state==="grid"&&this.talk(2)},160)}),setTimeout(()=>{this.ui.insOn&&this.audio.voice("v01")},1960))}testLab(t){this.labO||(this.labO=new mc(this),Wl(this.scene)),this.labO.enter(t)}menu(t){this.lab&&this.lab.leave(),this.start(t),t==="A"&&(this.me.x=1.75),this.state="menu",this.gridT=0,this.menuT=0}wreck(){if(this.wm)return;this.wm=[];let t=this.vk;for(let e of this.world.wrecks){let i=t[e.kind],n=this.course.at(e.s,e.x,0),s=i.make();this.world.probe(e.s,e.x,1,s.userData.m.uniforms.pr.value),s.position.set(n.x,n.y+(e.tilt?i.W*.5:-.04),n.z),s.rotation.set(0,-n.th+e.yaw,e.tilt,"YXZ"),s.layers.set(3),this.sh.cast(s),this.scene.add(s),this.wm.push({s:e.s,x:e.x,m:s})}}talk(t){let e=cp[t],i=String(t).padStart(2,"0");this.ui.say(t,e),this.audio.voice&&this.audio.voice("v"+i)}blue(){this.ev.has("blue")||(this.ev.add("blue"),this.swarm.burst(),this.audio.play("boom",{gain:1}))}once(t,e){this.ev.has(t)||(this.ev.add(t),e())}view(t,e){t=(t%3+3)%3,t!==this.camMode&&(this.camMode=t,this.snapCam=!0,e||this.ui.view(t))}setCut(t,e,i,n){this.cut={t:0,dur:t,slow:e,fn:i,after:n},this.snapCam=!0}step(t,e,i){let n=this.course,s=n.f(t.s),a=t.sp,o=s.hw,l=s.zone,c=t===this.me;t.brk=e.brk;let f=t.bat<=0&&t.free<=0,u=e.boost&&!t.air&&t.pain<.6;t.boosting=u||t.free>0||t.mini>0;let h=u||t.free>0?a.top:t.mini>0?a.cruise+12:a.cruise;f&&(h*=.62),h*=1-t.pain*.22,t.slip>0&&(h+=5),e.vk&&(h*=e.vk);let d=0;t.air?d=-t.v*t.v*2e-4:(d=e.thr*a.acc*(1-(t.v/h)**3)*(1+.25*Ue(25-t.v,0,20)),(u||t.free>0)&&(d+=a.boost*Gt(0,1-t.v/h)),t.v>h&&(d=te(d,-(t.v-h)*.75)),d-=e.brk*26*(t.v>.5?1:0),d-=.35+t.v*t.v*35e-5,e.thr<.05&&(d-=2.2),d-=Or*s.g*.8,qt(t.x)>o&&l===2&&(d-=1.2)),t.v=Gt(0,t.v+d*i),t.acc=xe(t.acc,d,9,i),t.turn=xe(t.turn,e.steer,qt(e.steer)>qt(t.turn)?6.5:9,i);let p=t.air?.25:1;e.drift&&qt(e.steer)>.25&&t.v>24&&!t.air&&t.pain<.5&&!t.drift&&(t.drift=vn(e.steer),t.charge=0,c&&this.audio.play("scrape",{gain:.25,dur:.35})),t.drift&&(!e.drift||t.v<18||t.air)&&(t.charge>.55&&(t.mini=te(1.6,.5+t.charge*.7),c&&(this.audio.play("boost",{gain:.35}),this.shake+=.12)),t.drift=0);let v=t.drift?1:0;t.driftA=xe(t.driftA,t.drift*(.36+.24*t.turn*t.drift),v?5:7,i),v&&(t.charge+=i*(.6+.6*qt(t.turn)),t.bat=te(100,t.bat+i*5.2),t.v-=i*(1+t.v*.012)),t.mini=Gt(0,t.mini-i),t.free=Gt(0,t.free-i),t.slip=Gt(0,t.slip-i);let g=t.turn*(6+t.v*.17)*a.turn*(v?1.42:1)*(1-t.pain*.25),x=(v?2.3:a.grip)*p*(t.pud>.6?.82:1);t.vx+=(g-t.vx)*(1-Math.exp(-x*i))*p,c&&e.free&&!t.air&&!t.drift&&t.v>3&&!(l===2&&qt(t.x)>o)?(t.lx===void 0&&(t.lx=rt(t.x+t.vx*.22,-o+.9,o-.9)),t.vx+=(rt((t.lx-t.x)*2.6,-4,4)-t.vx)*(1-Math.exp(-7*i))):(t.lx=void 0,t.air||(t.vx-=s.k*t.v*t.v*.3*i));let _=qt(t.x)-o;if(t.wall=0,l===2&&_>0){let I=te(_/4.4,1.5);t.wall=I,t.vx-=vn(t.x)*Or*Vt(I)*i*(t.v>42?.42:1.9),c&&(t.bat=te(100,t.bat+i*2.6))}t.x+=t.vx*i;let w=l===2?o+4.4*1.32:o-.52;if(qt(t.x)>w){let I=vn(t.x),N=qt(t.vx);t.x=I*w,l===2?t.vx*=.3:(N>2.5&&(t.chI=Gt(t.chI||0,te(.9,N*.1)),t.v*=1-te(.1,N*.008),c&&(this.shake+=te(.5,N*.03),this.t2-(this.kerbT??-9)>.8&&this.audio.play("impact",{gain:te(.16,N*.013),rate:.75,pan:I*.3}),this.kerbT=this.t2)),t.vx=-I*te(3,N*.25),t.scr=.16,t.sside=I,t.v-=i*7)}t.scr=Gt(0,t.scr-i);let S=t.s+(this.lab?0:1)*t.v*ge(As(t.vx/Gt(t.v,8)))*i,E=n.hasRoad(S),y=E?n.lift(S,t.x):-99;if(!t.air){let I=(n.f(te(S+3,n.L-3)).g-s.g)/3,N=-t.v*t.v*I;t.crest=N,E&&N>Or*.9&&l!==2&&l!==4&&(t.dv-=te(1.6,(N/Or-.9)*.55)*i*6),y<t.h-.12?(t.air=!0,t.airT=0,t.vy=Gt(0,t.gPrev),t.dv-=.7,c&&this.onJump(t)):(t.gPrev=(y-t.h)/Gt(i,.001),t.h=y)}if(t.air)if(t.airT+=i,t.vy-=(Or*1.45-rt(t.crest||0,-14,5)*.85)*i,t.crest=-t.v*t.v*(n.f(te(S+3,n.L-3)).g-s.g)/3,t.h+=t.vy*i,t.h<=y){let I=-t.vy;t.air=!1,t.h=y,t.gPrev=0,t.dv+=te(3.2,I*.34),c&&this.onLand(t,I,y)}else t.h<-9&&this.respawn(t);t.s=S;let M=t.v*t.v*s.k*.55+t.turn*t.v*.24*(v?1.35:1),T=t.air?t.lean*.6:rt(As(M/Or),-.96,.96);if(t.lean=xe(t.lean,T+t.pain*.1*Vt(this.t*3.1),t.air?1.5:7,i),!t.air&&t.v>4){let I=n.pots[Math.floor(t.s/12)];if(I&&t.potS!==I.s&&t.s>=I.s&&(t.potS=I.s,t.s-I.s<4&&qt(t.x-I.x)<I.r+.13)){let N=rt(I.r*1.7)*rt(t.v/45,.25,1.3);t.dv+=1.5*N,t.pv+=1.5*N,t.v*=1-.018*N,t.vx+=(this.R()-.5)*1.4*N,c&&(this.shake+=.3*N,this.audio.play("land",{gain:.3+.45*N,rate:1.12-.2*N}),this.potN=(this.potN||0)+1),this.splash(t,.5+N)}}{let I=qt(M),N=t.air||t.v<9?0:rt(Ue(I,15.5,27)*.85+(v?.32*Ue(qt(t.driftA),.22,.55):0)+(e.brk?.5*Ue(t.v,14,36):0)+(t.chI||0));if(t.chI=Gt(0,(t.chI||0)-i*1.5),t.chat=xe(t.chat||0,l===4?N*.4:N,N>(t.chat||0)?14:7,i),t.chat>.12&&!t.air){let B=t.chP||0;t.chP=B+i*(11+7*rt(t.v/70)+2.5*Vt(this.t*7.3)+2*Vt(this.t*17.1));let O=t.chP%1;t.hopY=Gt(0,Vt(O*Ef*1.9))*.03*t.chat,Math.floor(t.chP)>Math.floor(B)&&(t.dv+=.42*t.chat,t.vx+=(this.R()-.5)*1.1*t.chat,t.pv+=(this.R()-.3)*.5*t.chat,c&&(this.shake+=.075*t.chat,t.chat>.45&&this.audio.play("hop",{gain:.16*t.chat,rate:.9+.22*rt(t.v/70)+this.R()*.08,pan:-vn(M)*.15})))}else t.hopY=0}let R=190,C=19;t.dv-=t.air?0:rt(t.crest||0,-14,12)*.62*i,t.dv+=(-R*t.dip-C*t.dv+qt(M)*.55+(t.air?-3.5:0)+(t.v>5?(this.R()-.5)*t.v*(l===3?1:.45):0))*i,t.dip=rt(t.dip+t.dv*i,-.09,.105);let k=t.air?rt(t.vy*.016,-.13,.2):rt(t.acc*.004,-.085,.055)+(u?.018:0);t.pv+=((k-t.pitch)*90-t.pv*15)*i,t.pitch+=t.pv*i,t.yaw=xe(t.yaw,As(t.vx/Gt(t.v,10))*.9+t.driftA,10,i),t.steer=xe(t.steer,rt(As(2*(s.k+t.vx/Gt(t.v,6)*.05))-t.driftA*.8+t.turn*.12*Ue(40-t.v,0,40),-.5,.5),12,i),t.spin+=t.v*(1+(u&&t.v<40?.5:0))*i/t.m.R;{let I=t.m.air.value,N=this.lab?0:Ue(t.v,5,58),B=rt(t.acc,-20,20);this.lab?I.y=I.z=0:t===this.me&&(tt.rh.value=tt.time.value),I.y=xe(I.y,N,2.2,i),I.x+=i*Gt(0,.05*Ue(t.v,2,8)+1.15*N*N+.03*B*N),I.x>400&&(I.x-=400),I.z=xe(I.z,N*(.55+(t.chat||0)+te(1,qt(t.dv)*.8)+(u?.4:0)),6,i)}if(this.state==="race"&&!t.done){let I=.35+.65*e.thr;t.bat=rt(t.bat-a.drain*I*i+(e.brk&&t.v>10?5*i:0),0,100)}t.stealth?(t.heat-=i/7,t.heat<=0&&(t.heat=0,t.stealth=!1,c&&this.audio.play("ignite",{gain:.5}))):t.heat=te(1,t.heat+i/9),t.lamp=xe(t.lamp,t.stealth?0:1,16,i),t.pud=xe(t.pud,t.air||l===2?0:$d(t.x,t.s,l),30,i),t.inv=Gt(0,t.inv-i),n.at(t.s,t.x,t.h+(t.hopY||0),t.q),t.m.pose(t.q,t.yaw,t.lean,t.pitch,t.dip,t.spin,t.steer,t.air?.05:0,0,{C:n,at:t.s,hop:t.hopY||0,h:t.h,air:t.air}),t.m.lamps(t.lamp,e.brk),t.fwd.set(Vt(t.q.th+As(t.vx/Gt(t.v,8))),s.g,-ge(t.q.th+As(t.vx/Gt(t.v,8)))).normalize()}respawn(t){let e=this.course;t.s=e.gap[1]+10>t.s&&t.s>e.gap[0]-30?e.gap[1]+12:t.s+4,Object.assign(t,{x:rt(t.x,-3,3),h:0,vx:0,vy:0,v:26,air:!1,drift:0,inv:1.6,gPrev:0,lean:0,pitch:0}),t===this.me&&(this.snapCam=!0,this.fade=1,this.ui.toast("\uBCF5\uADC0"))}onJump(t){this.audio.play("whoosh",{gain:.7});let e=this.course;if(qt(t.s-e.gap[0])<14&&!this.ev.has("gap")&&!this.demo0){this.ev.add("gap");let i=t.s;this.dropRubble();let n=!1,s=t.x;this.setCut(1.9,.34,a=>{let o=t.m.root.position;if(a<.78){let f=a/.78,u=e.at(e.gap[0]+6.4+f*3.4,s>0?-2.9:2.9,-2.5+f*.5);return{p:ut(u.x,u.y,u.z),l:o.clone().add(ut(0,.35,0)).lerp(this.lip0||(this.lip0=(()=>{let h=e.at(e.gap[0],0,.4);return ut(h.x,h.y,h.z)})()),.34*(1-f)),f:66-f*10,r:s>0?.16:-.16,rel:0}}n||(n=!0,this.snapCam=!0);let l=(a-.78)/1.12,c=e.at(i+ae(21,29,l),-9.2+l*1.2,1.4+l*1.5);return{p:ut(c.x,c.y,c.z),l:o.clone().add(ut(0,.75,0)),f:ae(44,36,l),r:-.1+.1*l,rel:0}})}}dropRubble(){let t=this.course,e=Math.random,i=this.parts,n=tt.time.value;for(let s of this.rub){let a=(e()-.5)*11,o=t.at(t.gap[0]+e()*.5,a,1.2-e()*1.3),l=t.at(t.gap[0]);s.position.set(o.x,o.y,o.z),s.visible=!0,s.userData={v:ut(Vt(l.th)*(1+e()*5)+(e()-.5)*2,e()*2.6,-ge(l.th)*(1+e()*5)+(e()-.5)*2),w:ut((e()-.5)*9,(e()-.5)*9,(e()-.5)*9)}}for(let s=0;s<12;s++){let a=t.at(t.gap[0]+e()*.6,(e()-.5)*12,.2-e()*1.3);i.add(a.x,a.y,a.z,(e()-.5)*2,-e()*2.2,(e()-.5)*2,.8+e()*.8,3,.14+e()*.3,1.8,e(),n)}for(let s=0;s<110;s++){let a=t.at(t.gap[0]+e()*.4,(e()-.5)*12.6,1.3-e()*2.2);i.add(a.x,a.y,a.z,(e()-.5)*3,e()*1.5,(e()-.5)*3,.7+e()*.8,0,.0016+e()*e()*.005,.5,e(),n)}this.rubT=2.6}rubble(t){if(this.rubT>0){this.rubT-=t;for(let e of this.rub){let i=e.userData;i.v.y-=9.81*t,e.position.addScaledVector(i.v,t),e.rotation.x+=i.w.x*t,e.rotation.y+=i.w.y*t,e.rotation.z+=i.w.z*t,this.rubT<=0&&(e.visible=!1)}}}onLand(t,e,i){t.chI=Gt(t.chI||0,rt(e*.13,0,.85)),this.audio.play("land",{gain:rt(e*.12,.15,1)}),this.shake+=rt(e*.05,0,.6),e>3&&$s(this,t,Math.floor(40+e*22),0,.6,.05),this.splash(t,te(3,e*.4)),t.airT>.55&&(t.bat=te(100,t.bat+4),this.ui.toast(`\uCCB4\uACF5 ${t.airT.toFixed(1)}\uCD08`,"+4%"))}spray(t,e){let i=t.v;if(t.air||i<3||e<=0)return;let n=this.parts,s=Math.random,a=t.q,o=a.zone,l=o===2?.12:o===4?.05:1,c=tt.time.value,f=t.m,u=t.fwd,h=f.up,d=ut().crossVectors(u,h),p=t.pud,m=i*62*l*(1+p*2)*e*this.pq,v=Math.floor(m+s());v=te(v,420);let g=t===this.me||t.m.root.position.distanceTo(this.me.m.root.position)<60;if(g&&i>12&&l>.1){let w=f.d.tail,S=f.d.head,E=Ue(i,12,60),y=Math.floor((26+190*E)*(t===this.me?1:.4)*this.pq*l*e+s());for(;y-- >0;){let M=s(),T=s()<.5?-1:1,R=M<.55?ut(T*(.05+s()*.2),w[1]-.02-s()*.34,-w[0]+.02-s()*.18):ut(T*(.2+s()*.12),.45+s()*(S[1]-.35),-S[0]+.35+s()*1.1);R.applyMatrix4(f.lean.matrixWorld);let C=(s()-.5)*(1.2+i*.05),k=(s()-.35)*(.8+i*.03),I=i*(.62+s()*.3);n.add(R.x,R.y,R.z,u.x*I+d.x*(C+T*.6),u.y*I+k,u.z*I+d.z*(C+T*.6),.12+s()*.28,0,4e-4+s()*s()*.001,3+s()*4,s(),c-e*s())}}for(let w=0;w<v;w++){let S=s()<.72,E=S?"R":"F",y=f.d.axles[S?1:0],M=f.w[E].hub,T=ut((s()-.5)*t.m.tw*1,-.015,0).add(ut(0,y[1]-f.R,-y[0])).applyMatrix4(f.lean.matrixWorld),R=.1+.95*s()*s(),C=(s()-.5)*2,k=e*s(),I=c-k;T.addScaledVector(u,-i*k);let N=i*(1-ge(R))+s()*i*.05,B=i*Vt(R)*.5+s()*1.5,O=C*(1.2+i*.035);p>.4&&s()<.55*p&&(O=vn(C)*(i*(.1+.13*s())),B=i*(.03+.075*s()),N=i*(.1+.25*s())),T.addScaledVector(u,f.R*Vt(R)*-1*.6),T.addScaledVector(h,f.R*(1-ge(R))),n.add(T.x,T.y+.01,T.z,u.x*N+d.x*O,B+u.y*N,u.z*N+d.z*O,.22+s()*.4,0,4e-4+s()*s()*.0011,6+s()*6,s(),I)}for(t.mk=(t.mk||0)+e*(i*3.4)*l*this.pq;t.mk>1;){t.mk--;let w=e*s(),S=ut((s()-.5)*.36,.05,1.15+s()*.5).applyMatrix4(f.lean.matrixWorld).addScaledVector(u,-i*w);n.add(S.x,S.y+s()*.2,S.z,u.x*i*.22+(s()-.5)*3,1.2+s()*2.4,u.z*i*.22+(s()-.5)*3,.5+s()*.55,2,.26+s()*.34+p*.22,2.2,s(),c-w)}t.mt=(t.mt||0)+e*i/.26*(g?this.pq:.35)*(l>.5?1:l*.5);let x=f.pr,b=[0,1,2].map(w=>(x[0].getComponent(w)+x[1].getComponent(w)+x[4].getComponent(w)+x[5].getComponent(w))*.25),_=[x[2].x,x[2].y,x[2].z];for(;t.mt>1;){t.mt--;let w=e*s(),S=s()<.34,E=f.d.axles[S?0:1],y=(s()-.5)*2,M=ut(y*.24,.1+s()*.12,-E[0]+(S?.35:.8+s()*.6)).applyMatrix4(f.lean.matrixWorld).addScaledVector(u,-i*w),T=rt((i-12)/50);this.wake.add(M,ut(u.x*i*(.62+s()*.16)+d.x*y*(1.2+i*.035),.25+s()*(.5+i*.01)+p*1.2,u.z*i*(.62+s()*.16)+d.z*y*(1.2+i*.035)),(.5+s()*.42)*(1+p*.4)*(S?.8:1),.5+s()*.35,{amb:b,top:_,heat:-(.0065+.0105*T)*(1+p*.7)/(g?this.pq:.35),delay:-w})}t.drift&&l>.5&&s()<.5&&this.splash(t,.25)}sparks(t,e,i){let n=this.parts,s=Math.random,a=tt.time.value,o=t.fwd,l=t.m,c=Gt(8,t.v);for(let f=0;f<e;f++){let u=ut(i*.4,.12+s()*.25,(s()-.3)*1.2).applyMatrix4(l.lean.matrixWorld),h=.35+s()*.55;n.add(u.x,u.y,u.z,o.x*c*h-l.right.x*i*s()*5+(s()-.5)*3,s()*4.5+.5,o.z*c*h-l.right.z*i*s()*5+(s()-.5)*3,.25+s()*.55,1,.0016+s()*.0022,1.4,s(),a)}}splash(t,e){let i=this.parts,n=Math.random,s=tt.time.value,a=t.fwd,o=t.m,l=t.v,c=Math.floor(120*e*this.pq);for(let f=0;f<c;f++){let u=ut((n()-.5)*.25,.02,(n()-.5)*2.2).applyMatrix4(o.lean.matrixWorld),h=n()<.5?-1:1,d=2+n()*9*(.5+e*.3);i.add(u.x,u.y,u.z,a.x*l*.5*n()+o.right.x*h*d,1+n()*4,a.z*l*.5*n()+o.right.z*h*d,.3+n()*.45,0,.001+n()*n()*.0028,4.5,n(),s)}}boom(t,e,i="drone"){let n=this.booms,s=this.parts,a=Math.random,o=tt.time.value,l=this.course,c=i==="truck"?1:i==="tanker"?1.5:0,f=i==="blue",u=[];for(let g=0;g<6;g++)u.push(ut());let h=rt(this.me.s+t.clone().sub(this.me.m.root.position).dot(this.me.fwd),1,l.L-3);this.world.probe(h,0,2.4,u);let d=[0,1,2].map(g=>(u[0].getComponent(g)+u[1].getComponent(g)+u[4].getComponent(g)+u[5].getComponent(g))*.25),p=[u[2].x,u[2].y,u[2].z],m={amb:d,top:p,blue:f},v=l.at(h,0,0).y+.02;if(c){let g=ut().copy(this.me.fwd),x=ut(t.x,v,t.z),b=c>1?7.4:5.6;n.add(x,e,b,2.7,{...m,heat:1.25}),n.add(x.clone().addScaledVector(g,c*2),e.clone().add(ut(1,1.5,0)),b*.82,2.9,{...m,delay:.09}),n.add(x.clone().addScaledVector(g,-c*2.2),e.clone().add(ut(-1,.5,0)),b*.72,2.5,{...m,delay:.05}),n.add(x.clone().add(ut((a()-.5)*3,2.5,(a()-.5)*3)),e.clone().multiplyScalar(.6).add(ut(0,3.5,0)),b*1.15,3.6,{...m,delay:.3,heat:.8});for(let _=0;_<620;_++){let w=a()*6.283,S=a(),E=Math.sqrt(1-S*S),y=4+a()*a()*46;s.add(t.x,t.y+a(),t.z,e.x+ge(w)*E*y,S*y*.8+2,e.z+Vt(w)*E*y,.5+a()*a()*2.4,1,.0022+a()*.005,1.3+a(),a()*.29,o+a()*.06)}for(let _=0;_<62;_++){let w=a()*6.283,S=5+a()*20;n.shard(ut(t.x+ge(w)*.8,t.y+a()*.8,t.z+Vt(w)*.8),ut(e.x+ge(w)*S,4+a()*15,e.z+Vt(w)*S),[.05+a()*a()*.42,.02+a()*.06,.05+a()*.3],2.6+a()*1.6,v,a()*.05)}this.blast={p:t.clone().add(ut(0,1.6,0)),v:e.clone(),t:0,c:[1,.46,.15],pw:c>1?330:240,dec:1.45}}else{let g=f?1.9:i==="gate"?1.5:2.3;for(let x=0;x<2;x++)n.add(t.clone().add(ut((a()-.5)*.5,-g*.3,(a()-.5)*.5)),e,g*(1-.22*x),f?1.15:1.7,{...m,delay:x*.05,heat:f?1.2:1.35});for(let x=0;x<(f?170:300);x++){let b=a()*6.283,_=a()*2-1,w=Math.sqrt(1-_*_),S=f?3+a()*9:5+a()*a()*36;s.add(t.x,t.y,t.z,e.x+ge(b)*w*S,_*S+(f?0:3),e.z+Vt(b)*w*S,.35+a()*.9,1,.002+a()*.0042,f?2.6:1.8,f?.35+a()*.6:a()*.29,o)}for(let x=0;x<(i==="gate"?26:18);x++){let b=a()*6.283,_=3+a()*13;n.shard(t,ut(e.x+ge(b)*_,2+a()*7,e.z+Vt(b)*_),[.03+a()*.13,.012+a()*.03,.03+a()*.1],2.2+a(),v)}this.blast={p:t.clone(),v:e.clone(),t:0,c:f?[.28,.52,1]:[1,.5,.18],pw:f?60:95,dec:f?4.2:2.9}}}flock(t){let e=this.course,i=this.me,n=i.s,s=this.swarm;s.on=s.dead<0&&!this.ev.has("blue")&&n>1330&&n<e.tunnel[0]-150;let a=rt(n+104,0,e.L-4),o=e.f(a);s.update(t,ut(o.x,o.y+26,o.z),ut(Vt(o.th),0,-ge(o.th)),ut(ge(o.th),0,Vt(o.th)))}stage(t){this.sets=[{s:1690,k:2,ln:1},{s:3020,k:1,ln:-1}].map(e=>{let i=t[e.k],n=new de,s=i.make();n.add(s),this.scene.add(n),n.visible=!1;let a={g:n,k:i,m:s.userData.m,on:!1,s:0,x:0,v:0,set:e};return this.cars.push(a),a})}stages(t){let e=this.course,i=this.me,n=Math.random;for(let s of this.sets){let a=s.set;if(a.st===void 0&&i.s>a.s-300&&i.s<a.s&&(a.st=0,a.t=0,Object.assign(s,{on:!0,s:a.s-40,x:a.ln*e.f(a.s).hw*.62,v:21,near:!0,dead:0,yw:0}),s.x0=s.x,s.m.uniforms.char_.value=0,s.g.visible=!0),!s.on||a.st===void 0)continue;let o=s.s-Gt(i.s,this.rv.s);a.t+=t;let l=ut(Vt(e.f(s.s).th),0,-ge(e.f(s.s).th)),c=s.g.position;if(a.st===0&&(o<95||a.t>14)&&(a.st=1,a.t=0,this.audio.play("crack",{gain:.6})),a.st===1){if((a.n||0)<a.t*15){a.n=(a.n||0)+1;let f=c.clone().addScaledVector(l,(n()-.5)*s.k.L*.9).add(ut((n()-.5)*1.2,n()*2.2+.1,(n()-.5)*1.2)),u=f.clone().addScaledVector(l,34+n()*20).add(ut((n()-.5)*26,20+n()*8,(n()-.5)*26));this.tracer(0,u,f,[16,6.5,2.2],.03,.07);for(let h=0;h<46;h++)this.parts.add(f.x,f.y,f.z,l.x*s.v+(n()-.5)*18,n()*10,l.z*s.v+(n()-.5)*18,.25+n()*.5,1,.002+n()*.003,1.6,n()*.29,tt.time.value);this.audio.play("hitm",{gain:.6})}if(a.t>.75||o<46){a.st=2,a.t=0;let f=l.clone().multiplyScalar(s.v*.7);this.boom(c.clone().add(ut(0,1.5,0)),f,a.k===2?"tanker":"truck"),this.audio.play("boom",{gain:1.25,rate:.78}),this.shake+=rt(26/Gt(12,c.distanceTo(i.m.root.position)),0,1.1),s.dead=1,s.yv=a.ln*.85,s.dx=a.ln*.6,s.v*=.75,this.fires.push({c:s,t:0,nx:.5,end:26}),s.m.uniforms.char_.value=1}}}for(let s=this.fires.length-1;s>=0;s--){let a=this.fires[s],o=a.c;if(a.t+=t,a.t>a.end||!o.on){this.fires.splice(s,1);continue}if(a.t>a.nx){a.nx=a.t+.15+n()*.1;let l=this.fD||(this.fD=Array.from({length:6},()=>ut()));this.world.probe(rt(o.s,1,e.L-3),0,2,l);let c=[l[0].x,l[0].y,l[0].z],f=(n()-.5)*o.k.L*.8,u=ut((n()-.5)*o.k.W*.7,.3+n()*o.k.H*.55,f).applyMatrix4(o.g.matrixWorld),h=ut((n()-.5)*1.2,2.6+n()*1.6,(n()-.5)*1.2);this.booms.add(u,h,1.2+n()*1.3,1.25+n()*.6,{amb:c,top:[l[2].x,l[2].y,l[2].z],heat:1.15}),n()<.5&&this.booms.add(u.add(ut(0,1.6,0)),h.add(ut(0,1.4,0)),2.6+n()*1.6,3.4,{amb:c,top:[l[2].x,l[2].y,l[2].z],heat:.35});for(let d=0;d<9;d++)this.parts.add(u.x,u.y,u.z,(n()-.5)*3,3+n()*5,(n()-.5)*3,.8+n()*1.4,1,.0016+n()*.002,.8,n()*.29,tt.time.value)}if(!this.blast||this.blast.t>1.6||this.blast.fire){let l=o.g.position;this.blast={p:l.clone().add(ut(0,2.1,0)),v:ut(),t:.3,c:[1,.4,.11],pw:(40+9*Vt(tt.time.value*17)+7*Vt(tt.time.value*29+1))*te(1,(a.end-a.t)*.3),dec:.01,fire:1}}}}tracer(t,e,i,n,s,a){let o=this.line[t],l=i.clone().sub(e),c=l.length();o.m.position.copy(e),o.m.lookAt(i),o.m.scale.set(s,s,c),o.m.material.color.setRGB(...n),o.m.visible=!0,o.t=a,o.T=a,o.c=n}traffic(t){let e=this.course,i=this.me,n=this.R;for(;this.nextCar<i.s+330&&this.nextCar<e.tunnel[1]-90;){let s=this.nextCar,a=e.zoneAt(s),o=s>450&&(s<e.gap[0]-260||s>e.gap[1]+190);for(let c of this.scan)qt(s-c.s)<40&&(o=!1);for(let c of this.bar)qt(s-c.s)<70&&(o=!1);let l=this.cars.find(c=>!c.on&&!c.set);for(let c of this.sets)s>c.set.s-150&&s<c.set.s+260&&(o=!1);if(o&&l){let c=(n()*3|0)-1;l.on=!0,l.s=s,l.x=c*e.f(s).hw*.63,l.x0=l.x,l.v=a===0?10+n()*4:15+n()*5,l.near=!1,l.dead=0,l.shot=!1,l.dmg=0,l.hy=l.hv=0,l.m.uniforms.char_.value=0,l.g.visible=!0}this.nextCar+=(a===0?52:a===1?64:58)+n()*46}for(let s of this.cars){if(!s.on)continue;if(s.s+=s.v*t,s.dead?(s.v=xe(s.v,0,.8,t),s.yw=(s.yw||0)+s.yv*t,s.yv*=Math.exp(-1.6*t),s.x+=s.dx*t,s.dx*=Math.exp(-2*t)):s.yw=0,s.s>e.gap[0]-190&&s.s<e.gap[1]&&s.v>0&&(s.v=Gt(0,s.v-9*t)),s.s<i.s-70||s.s>i.s+480){s.on=!1,s.g.visible=!1;continue}let a=e.at(s.s,s.x,0);s.g.position.set(a.x,a.y,a.z),s.g.rotation.set(a.slope,-a.th-(s.yw||0),-a.roll,"YXZ"),s.hy>0&&(s.airT+=t,s.hv-=15*t,s.hy=Gt(0,s.hy+s.hv*t),s.g.position.y+=s.hy,s.g.rotation.x+=s.flip*rt(s.airT/s.air0),s.hy===0&&s.airT<9&&this.audio.play("crash",{gain:.6}));for(let o of[i,this.rv]){if(s.shot)break;let l=o.s-s.s,c=o.x-s.x,f=s.k.L/2+1.15,u=s.k.W/2+.4;if(qt(l)<f&&qt(c)<u&&o.h<s.k.H-.2&&o.inv<=0)this.crash(o,vn(c)||1,s);else if(o===i&&!s.near&&l>0&&l<f+3&&qt(c)<u+1.25&&o.v-s.v>18){s.near=!0,this.near++;let h=o.stealth?2:1;o.bat=te(100,o.bat+2.5*h),this.audio.play("whoosh",{gain:.8,pan:rt(-c*.5,-1,1),rate:.9+n()*.25}),this.ui.toast(o.stealth?"\uC740\uD3D0 \uADFC\uC811 \uD68C\uD53C":"\uADFC\uC811 \uD68C\uD53C",`+${2.5*h}%`)}}}for(let s of this.wm)for(let a of[i,this.rv])qt(a.s-s.s)<2.4&&qt(a.x-s.x)<1.55&&a.h<1.2&&a.inv<=0&&this.crash(a,-vn(s.x));for(let s of this.bar)for(let a of[i,this.rv])s.on&&qt(a.s-s.s)<1.3&&qt(a.x)<3.6&&a.h<1.2&&a.inv<=0&&(this.crash(a,vn(a.x)||1),a===i&&this.ui.toast("\uBD09\uC1C4 \uC7A5\uBCBD \uCDA9\uB3CC"))}crash(t,e,i){let n=t.v;t.v*=i?.52:.45,t.vx=e*7,t.chI=1.1,t.inv=1.1,t.dv+=1.2,t.lean+=e*.35,t.drift=0,this.sparks(t,110,-e),i&&(i.dead=1,i.yv=-e*2.2,i.dx=-e*3,i.v=te(n*.55,i.v+16)),t===this.me&&(this.shake+=.9,this.audio.play("crash",{gain:1}),t.bat=Gt(0,t.bat-5),this.ui.toast("\uCDA9\uB3CC","-5%"),this.hitN++)}ai(t,e){let i=this.course,n=this.me,s=i.f(t.s),a=n.s-t.s,o={steer:0,thr:1,brk:0,drift:0,boost:0,vk:1};o.vk=rt([.93,1,1.05][this.diff??1]+a*.0016,.84,1.18),a>45&&(o.boost=1),a<-60&&(o.vk*=.93),t.bat=Gt(t.bat,30);let l=rt(-s.k*900,-2.5,2.5)+Vt(t.s*.004+1.7)*2.2;s.zone===2&&(t.s>3700&&t.s<4250||t.s>4560&&t.s<4880)&&(l=(t.id==="A"?1:-1)*(s.hw+4)),i.kick.find(p=>t.s>p[0]-150&&t.s<p[1])&&(l=rt(t.x,-1.2,1.2));let f=1e9,u=l,h=[];for(let p of this.cars)p.on&&p.s>t.s-3&&p.s<t.s+95&&h.push([p.s,p.x,1.75]);for(let p of this.wm)p.s>t.s-3&&p.s<t.s+95&&h.push([p.s,p.x,2.2]);for(let p of this.bar)p.on&&p.s>t.s-2&&p.s<t.s+130&&h.push([p.s,0,4.5]);qt(a)<7&&h.push([t.s+4,n.x,1.3]);let d=s.zone===2?s.hw+4.6:s.hw-.9;for(let p=-d;p<=d;p+=.6){let m=qt(p-l)*.5+qt(p-t.x)*.35;for(let v of h){let g=qt(p-v[1]);g<v[2]&&(m+=60*(v[2]-g)*(1-(v[0]-t.s)/140))}m<f&&(f=m,u=p)}return this.t<t.weave&&(u+=Vt(this.t*4.2)*3,o.vk*=.8),o.steer=rt((u-t.x)*.42-t.vx*.06+s.k*t.v*t.v*.3/(6+t.v*.17)/t.sp.grip,-1,1),qt(s.k)>.004&&qt(o.steer)>.5&&t.v>50&&s.zone!==2&&(o.drift=1),o}spawnDrone(t,e){let i=this.dr.find(n=>!n.on);i&&(Object.assign(i,{on:!0,tgt:t,script:e,dmg:0,t:0,ph:"in",ds:95,x:(this.R()-.5)*6,h:16,cd:0,shots:0,hp:1,p:ut(),v:ut()}),i.g.visible=!0,this.audio.play("riser",{gain:.4}),!e&&t!==this.me&&this.ui.warn("\uC800\uACA9 \uB4DC\uB860",t===this.me?"\uB098\uB97C \uC870\uC900\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4":`${t.id==="A"?"\uB124\uBB34":"\uC544\uCE74\uB124"}\uB97C \uC870\uC900\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4`))}drones(t){let e=this.course;for(let i of this.dr){if(!i.on)continue;i.t+=t;let n=i.tgt;if((i.jT=(i.jT||0)-t)<=0){let d=e.zoneAt(rt(this.me.s+58,1,e.L-2)),p=d===2||d===4;i.jT=.55+Math.random()*1.1,i.jx=(Math.random()*2-1)*(p?4.2:6.5),i.jh=p?3+Math.random()*1.4:3.4+Math.random()*6.2,i.js=(i.script?50:36)+Math.random()*34}let s=i.ph==="lock"&&i.k>.7,a=i.ph==="out"?40:i.jh,o=i.ph==="out"?170:i.js,l=s?.5:2.8,c=i.x;i.ds=xe(i.ds,o,i.ph==="in"||i.ph==="out"?1.6:l*.7,t),i.h=xe(i.h,a,l,t),i.x=xe(i.x,i.jx,l,t),i.bk=xe(i.bk||0,t>0?rt((i.x-c)/t*.05,-.7,.7):0,8,t);let f=e.at(rt(Gt(n.s,this.me.s)+i.ds,0,e.L-4),i.x,i.h),u=i.p.clone();i.p.set(f.x,f.y,f.z),t>0&&i.v.copy(i.p).sub(u).divideScalar(t),i.g.position.copy(i.p);let h=ut(n.q.x,n.q.y+.75,n.q.z);if(i.g.lookAt(h),i.g.rotateY(Ef),i.g.rotateZ(i.bk+Vt(i.t*1.7)*.08),i.ph==="in"&&i.t>1.1&&(i.ph="lock",i.k=0),i.ph==="lock"){n.stealth?(i.k=Gt(0,i.k-t*2),i.k<=0&&!i.lost&&(i.lost=!0,n===this.me&&this.ui.toast("\uC870\uC900 \uD574\uC81C","\uC2A4\uD154\uC2A4")),i.wait=(i.wait||0)+t,i.wait>3.4&&!i.script&&(i.ph="out")):(i.k+=t/(i.script?1.25:1.55),i.lost=!1),i.k>.8&&i.aimX===void 0&&(i.aimX=n.x),n===this.me&&(this.lockS=Gt(this.lockS,i.k));let d=.006+.012*(i.k>.8?1:0),p=(1-rt(i.k))*1.6,m=e.at(n.s,i.aimX!==void 0?i.aimX:n.x+Vt(i.t*3)*p,.75);if(n.stealth||this.tracer(1,i.p,ut(m.x,m.y,m.z),i.k>.8?[7,.5,.6]:[1.6,.06,.1],d,.05),i.k>=1){let v=i.script||qt(n.x-i.aimX)<.95&&!n.stealth&&n.inv<=0;if(this.audio.play("crack",{gain:.8}),this.tracer(0,i.p,ut(m.x,m.y,m.z),[14,6,5],.022,.12),i.k=0,i.aimX=void 0,i.shots++,i.ph="cool",i.cd=i.script?99:1.7,v&&!i.script&&(i.shots=3),v)this.wound(n,i);else if(n===this.me){n.bat=te(100,n.bat+3),this.ui.toast("\uD0C4\uD658 \uD68C\uD53C","+3%");let g=ut(m.x,m.y-.7,m.z);for(let x=0;x<50;x++)this.parts.add(g.x,g.y,g.z,(Math.random()-.5)*16,Math.random()*9,(Math.random()-.5)*16,.4,1,.002,1.6,Math.random(),tt.time.value)}}}i.ph==="cool"&&(i.cd-=t,i.cd<=0&&(i.ph=i.shots>=2?"out":"lock",i.k=0,i.wait=0)),i.ph==="out"&&(i.oT=(i.oT||0)+t)>3&&(i.on=!1,i.g.visible=!1,i.oT=0),i.script&&i.end&&this.t>i.end&&(i.script=!1,i.ph="out",i.oT=0)}}kill(t,e,i){if(t.on=!1,t.g.visible=!1,this.boom(t.p,t.v),this.audio.play("boom",{gain:1,pan:0}),this.shake+=.25,e===this.me){this.score("\uC800\uACA9 \uB4DC\uB860 \uACA9\uCD94",14),this.spread(t.p,9,.6);let s=t.p.clone(),a=t.v.clone();if(!this.painG&&!i){let o=s.clone();this.setCut(.62,.3,l=>{let c=a.clone().multiplyScalar(l*.3),f=o.clone().add(c),u=this.me.q,h=ut(ge(u.th),0,Vt(u.th));return{p:f.clone().addScaledVector(h,-6.2-l*1.6).add(ut(0,-1.9,0)).addScaledVector(ut(Vt(u.th),0,-ge(u.th)),-8.5),l:f,f:44,r:.16}})}}if(t.saved){let s=t.saved;t.saved=null,s.weave=0,s.saved=!0}e===this.me&&!this.painG&&this.blue()}wound(t,e){this.shake+=.8,t.id==="B"&&t.m.hit(this.A),t.vx+=(this.R()<.5?-1:1)*5,this.sparks(t,70,1);let i=this.course,n=this.me;if(e.script){e.script=!1;let s=t===n;t.inv=2,s||(t.weave=this.t+9,e.saved=t);let a=l=>()=>this.audio.voice&&this.audio.voice(l),o=()=>{s?this.beginPain(7,1):this.later(.5,()=>{this.rv.saved||this.ui.hint("aim","\uC870\uC900\uD574 \uB4DC\uB860\uC744 \uACA9\uCD94\uD558\uACE0 \uC544\uCE74\uB124\uB97C \uC5C4\uD638\uD558\uC138\uC694",9)})};this.ui.cl?.f_hit?(this.ui.hush(),this.ui.insert("f_hit",{subs:[[.27,6,a("v06")],[1.32,7,a("v07")]],end:o})):(this.talk(6),this.later(1.35,()=>this.talk(7)),o()),this.audio.play("hurt",{gain:1.1}),this.audio.play("heart",{gain:.9})}else t===n?(this.beginPain(4,.8),t.bat=Gt(0,t.bat-6),this.ui.toast("\uD53C\uACA9","-6%")):t.weave=this.t+2.5}beginPain(t,e){this.me.pain=e,this.painG={n:t,hit:0,next:this.t+1.15,per:.94,idx:0,p0:e},this.ui.pain(this.painG),this.audio.heart(!0)}painTap(){let t=this.painG;if(!t)return;qt(this.t-t.next)<.2?(t.hit++,t.next+=t.per,t.fb=1,this.me.pain=Gt(0,t.p0*(1-t.hit/t.n)),this.audio.play("heart",{gain:1,rate:1.05}),t.hit>=t.n&&this.endPain(!0)):this.t<t.next-.24&&(t.fb=-1,this.me.pain=te(1,this.me.pain+.06),this.me.vx+=(this.R()<.5?-1:1)*4)}endPain(t){let e=this.painG;this.painG=null,this.me.pain=0,this.ui.pain(null),this.audio.heart(!1),e.n>5?(this.me.free=6.5,this.me.bat=te(100,this.me.bat+25),this.bond+=1,this.audio.play("boost",{gain:.9}),this.audio.play("riser",{gain:.4}),this.shake+=.4,this.white=.35,this.ui.toast("\uADF9\uBCF5","\uBB34\uC18C\uBAA8 \uBD80\uC2A4\uD2B8 6\uCD08")):this.ui.toast("\uD68C\uBCF5")}later(t,e){this.events.push([this.t+t,e])}story(){let t=this.course,e=this.me.s,i=this.me,n=i.id==="A",s=(a,o,l)=>{e>=a&&this.once(o,l)};!this.demo&&!this.taught&&(s(120,"t1",()=>this.ui.hint("Space","\uD55C \uBC88 \uB204\uB974\uBA74 \uBD80\uC2A4\uD2B8. \uAC8C\uC774\uC9C0\uAC00 \uB2E4 \uCC28\uBA74 \uB2E4\uC2DC \uC4F8 \uC218 \uC788\uC2B5\uB2C8\uB2E4",5)),s(1330,"t3",()=>{this.taught=!0}));for(let[a,o,l]of Ey)s(a,"p"+a,()=>this.ui.place(o,l));if(s(300,"l3",()=>this.talk(3)),s(t.gap[0]-340,"l4",()=>{this.ui.warn("\uAD50\uB7C9 \uBD95\uAD34","\uC18D\uB3C4\uB97C \uC720\uC9C0\uD574 \uB6F0\uC5B4\uB118\uC73C\uC138\uC694"),this.talk(4),this.later(2.3,()=>this.talk(5))}),s(t.gap[1]+120,"hit",()=>{let a=this.riders.B,o=()=>{this.spawnDrone(a,!0);let l=this.dr.find(c=>c.on&&c.script);l&&(l.end=0)};qt(this.rv.s-i.s)>60&&(this.rv.s=i.s+(this.rv.s>i.s?26:-16),this.rv.v=i.v,this.rv.x=rt(this.rv.x,-4,4)),o()}),this.ev.has("hit")&&!this.ev.has("cover")){let a=this.dr.find(o=>o.on&&o.saved);if(!n&&this.painG&&this.painG.hit>=3&&this.once("cover",()=>{this.talk(8),this.later(1.15,()=>{let o=this.dr.find(l=>l.on);if(o){let l=ut(.4,.98,-1.1).applyMatrix4(this.rv.m.lean.matrixWorld);this.rv.rifle.visible=!0,this.tracer(2,l,o.p,[5,9,14],.03,.16),this.audio.play("shot",{gain:.9,pan:.3}),this.kill(o,this.rv),this.blue(),this.bond+=1,this.later(1.2,()=>{this.rv.rifle.visible=!1})}})}),n&&this.rv.saved&&this.once("cover",()=>{this.bond+=2,this.rv.weave=0,this.ui.el.hint.classList.remove("on"),this.rv.free=5}),n&&this.rv.weave&&this.t>this.rv.weave+.2&&!this.rv.saved&&this.once("cover",()=>{for(let o of this.dr)o.on&&(o.saved=null,o.ph="out",o.oT=0);this.ui.el.hint.classList.remove("on")}),!n)for(let o of this.dr)o.on&&o.saved===void 0&&o.shots>0&&o.ph==="cool"&&(o.cd=9)}s(t.tunnel[0]-120,"l5",()=>{this.ui.warn("\uAC10\uC9C0\uAE30 \uAD6C\uAC04",(this.ui.keyOf?this.ui.keyOf("Q"):"Shift")+" \uD0A4\uB85C \uB4F1\uD654\uB97C \uB044\uBA74 \uCD94\uC801\uC774 \uB04A\uAE41\uB2C8\uB2E4"),this.talk(9)}),s(5560,"d2",()=>this.spawnDrone(i)),s(6330,"d3",()=>this.spawnDrone(this.R()<.65?i:this.rv)),s(6010,"l8",()=>{this.ui.warn("\uACF5\uC0AC \uAD6C\uAC04","\uBAA9\uC7AC\uB97C \uBD80\uC218\uACE0 \uB3CC\uD30C\uD569\uB2C8\uB2E4")}),s(6780,"l12",()=>this.talk(12));for(let a of this.scan){let o=a.s-e;a.sh.material.opacity=o<120&&o>-10&&!a.done?.1+.07*Vt(this.t*14):0,!a.done&&o<0&&(a.done=!0,i.stealth?(a.m.color.setRGB(.2,6,2),i.bat=te(100,i.bat+9),this.ui.toast("\uBBF8\uD0D0\uC9C0","+9%"),this.once("l10",()=>this.talk(10)),this.audio.play("tick",{gain:.8})):(a.m.color.setRGB(9,.4,.5),this.ui.toast("\uD0D0\uC9C0\uB428","\uB4DC\uB860 \uCD9C\uACA9"),this.shake+=.2,this.audio.play("riser",{gain:.4}),this.dr.some(l=>l.on)||this.spawnDrone(i)))}}aiming(t,e){let i=this.inp,n=this.me,s=this.state==="race"&&!this.painG&&!n.air&&!this.cut;if(this.demo){let u=this.dr.find(h=>h.on&&h.t>1.5&&h.ph!=="out"&&(!h.script||h.shots));if(this.dA=u?(this.dA||0)+e:0,i.aim=u&&this.dA>.25?1:0,this.tg&&this.tg.ref===u&&this.tgd<.03&&this.aim>.9&&this.dA>1&&!this.mis.has(u)&&(i.fire=1),s)for(let h of this.scan){let d=h.s-n.s;!h.done&&d<75&&d>0&&!n.stealth&&n.heat>.3&&(n.stealth=!0,this.audio.play("stealth",{gain:.6}))}n.stealth&&!this.scan.some(h=>h.s-n.s<80&&h.s-n.s>-6)&&(n.stealth=!1)}let a=i.aim&&s;if(this.aim=xe(this.aim,a?1:0,9,e),!a){i.fire=0,this.mH=i.held,this.mP=0,this.aimT=0,this.first=null,this.tgs=null,this.ax=xe(this.ax,0,8,e),this.ay=xe(this.ay,0,8,e),i.ax=i.ay=0,n.rifle.visible=this.aim>.06;return}n.rifle.visible=!0;let o=Zn(i.ax,i.ay)+qt(i.pitch||0)*.01;this.ax=rt(this.ax+i.ax+i.steer*e*.42,-.85,.85),this.ay=rt(this.ay+i.ay+(i.pitch||0)*e*.55,-.25,1.1),i.ax=i.ay=0;let l=this.tgs=this.targets(!0);if(this.cur.on&&!this.demo){let u=this.sight(l,.06,2.6);this.tg=u,this.tgd=u?0:9,this.reload=Gt(0,this.reload-e),i.held&&!this.mH&&(this.mP=1),this.mH=i.held,i.held||(this.mP=0),(i.fire||this.mP)&&this.reload<=0&&(this.mP=0,this.fire()),i.fire=0;return}if(!this.demo&&(this.aimT=(this.aimT||0)+e)<.45&&l.length){if(!this.first){let h=d=>Zn(d.ax,d.ay)-(d.ref.k?.H?-2:d.ref.sw===void 0?3:0);this.first=l.reduce((d,p)=>h(p)<h(d)?p:d).ref}let u=l.find(h=>h.ref===this.first||h.ref.sw!==void 0&&h.ref.sw===this.first.sw);if(u&&o<.004){let h=1-Math.exp(-11*e);this.ax+=(u.ax-this.ax)*h,this.ay+=(u.ay-this.ay)*h}else this.aimT=9}let c=9,f=null;for(let u of l){let h=u.ax-this.ax,d=u.ay-this.ay,p=Zn(h,d);p<c&&(c=p,f=u)}if(this.tg=f,this.tgd=c,f&&(c<.13||this.demo)){let u=1-Math.exp(-(c<.05?9:3.2)*(o>.002&&!this.demo?.22:1)*e);this.ax+=(f.ax-this.ax)*u,this.ay+=(f.ay-this.ay)*u}this.reload=Gt(0,this.reload-e),(i.fire||i.held)&&this.reload<=0&&(i.fire=0,this.fire()),i.fire=0}targets(t){let e=this.me,i=e.q,n=this.cp.clone(),s=ut(Vt(i.th),0,-ge(i.th)),a=ut(ge(i.th),0,Vt(i.th)),o=[],l=(c,f)=>{let u=c.clone().sub(n),h=u.dot(s);h>6&&h<240&&o.push({ax:As(u.dot(a)/h),ay:As(u.y/Zn(h,u.dot(a))),p:c,ref:f,z:h})};if(this.lab)return this.lab.targets(l),o;for(let c of this.dr)c.on&&!(c.script&&!c.shots)&&l(c.p,c);if(t)for(let c of this.cars)c.on&&!c.dead&&c.s>e.s+5&&c.s<e.s+190&&l(c.g.position.clone().add(ut(0,c.k.H*.5,0)),c);{let c=this.swarm,f=c.a;if(c.on&&c.k>.6&&c.dead<0)for(let u=0;u<c.n;u++)c.gone[u]||l(ut(f[u*8],f[u*8+1],f[u*8+2]),{sw:u})}for(let c of this.bar)if(c.on){let f=ut();c.c.getWorldPosition(f),l(f,c)}return o}down(t,e){let i=this.me,n=Math.random;if(t.lab){this.lab&&this.lab.hit(t,e);return}if(t.sw!==void 0){if(this.swarm.gone[t.sw])return;this.swarm.shoot(t.sw),this.score("\uB4DC\uB860 \uACA9\uCD94",2),this.spread(e,8.5,.42),this.t2-(this.sbT??-9)>.09&&(this.sbT=this.t2,this.boom(e,ut(),"drone")),this.audio.play("boom",{gain:.62,rate:1.18,far:e.distanceTo(i.m.root.position)}),this.audio.play("hitm",{gain:.7}),this.blast={p:e.clone(),v:ut(),t:0,k:.7,blue:1};for(let s=0;s<70;s++){let a=n()*6.28,o=n()*2-1,l=Math.sqrt(1-o*o),c=6+n()*26;this.parts.add(e.x,e.y,e.z,ge(a)*l*c,o*c,Vt(a)*l*c,.4+n()*.9,1,.004+n()*.006,1.6,.3+n()*.69,tt.time.value)}}else if(t.k?.H)this.blowCar(t);else if(t.g&&t.c){if(!t.on)return;t.on=!1,t.m.color.setRGB(.05,.06,.07),t.c.visible=!1,this.boom(e,ut(),"gate"),this.audio.play("boom",{gain:.8}),i.bat=te(100,i.bat+8),this.ui.toast("\uBD09\uC1C4 \uD574\uC81C","+8%")}else t.on&&this.kill(t,i,this.aim<.3)}boost(){let t=this.me;if(!(this.state!=="race"||this.painG||this.ui.insOn)){if(t.bOn){t.bOn=!1,this.audio.play("tick",{gain:.5,rate:.8});return}if(t.bc<1){this.bNo=this.t2,this.audio.play("bolt",{gain:.45,rate:.8});return}t.bOn=!0,t.air||(t.v+=4.5),t.pv+=.55,this.shake+=.55,this.audio.play("boost",{gain:1}),this.audio.play("impact",{gain:.35,rate:.7})}}charge(t){let e=this.me;this.state==="race"&&(e.bOn?(e.bc-=t/Tf,(e.bc<=0||this.painG)&&(e.bc=Gt(0,e.bc),e.bOn=!1)):e.bc<1&&(e.bc=te(1,e.bc+t/Af),e.bc>=1&&(this.bRd=this.t2,this.audio.play("tick",{gain:.9,rate:1.25}))))}score(t,e){let i=this.me;!i.bOn&&i.bc<1&&(i.bc=te(.999,i.bc+e*.02)),this.kills++,this.combo=this.t2-this.comboT<2.6?this.combo+1:1,this.comboT=this.t2,i.bat=te(100,i.bat+e),this.ui.toast(this.combo>1?`\uC5F0\uC18D \uACA9\uD30C ${this.combo}`:t,`+${e}%`)}spread(t,e,i){for(let n of this.targets(!0))if(n.p.distanceTo(t)<e&&Math.random()<i){let s=n.ref;(s.sw!==void 0?!this.swarm.gone[s.sw]:!s.dead)&&this.later(.1+Math.random()*.22,()=>this.down(s,n.p))}}blowCar(t){if(t.dead||!t.on)return;let e=this.me,i=Math.random,n=this.course.f(t.s),s=ut(Vt(n.th),0,-ge(n.th)),a=t.g.position.clone().add(ut(0,t.k.H*.45,0)),o=s.multiplyScalar(t.v*.7),l=t.k.H>2.2,c=Gt(6,t.s-e.s);t.dead=1,t.shot=!0,t.near=!0,t.set&&t.set.st!==void 0&&t.set.st<2&&(t.set.st=2,t.set.t=0),this.boom(a,o,t.k.name==="tanker"?"tanker":l?"truck":"drone"),l||this.boom(a.clone().add(ut(0,.6,0)),o,"drone"),this.audio.play("boom",{gain:l?1.25:1.05,rate:l?.86:1,far:c}),this.audio.play("crash",{gain:.55}),this.shake+=rt(18/c,.12,.8);let f=vn(t.x-e.x)||(i()<.5?1:-1);t.yv=f*(l?1:2.6),t.dx=f*(l?5:8),t.v*=l?.8:.9,t.hv=l?3.4:7.5+i()*2.5,t.hy=.01,t.air0=2*t.hv/15,t.airT=0,t.flip=l?0:(i()<.5?1:-1)*6.2832,t.m.uniforms.char_.value=1,this.fires.length>5&&this.fires.shift(),this.fires.push({c:t,t:0,nx:.25,end:l?14:7}),this.score(t.k.name==="taxi"?"\uCC28\uB7C9 \uACA9\uD30C":"\uD2B8\uB7ED \uACA9\uD30C",l?8:4),this.spread(a,l?19:12,.8)}wound2(t,e){if(t.lab){if(!t.on)return;t.hp++,this.hitT=this.t2,t.hp>=t.need&&this.down(t,e);return}if(t.sw!==void 0){(this.swHp[t.sw]=(this.swHp[t.sw]||0)+1)>=1&&(this.swHp[t.sw]=0,this.down(t,e));return}!t.on||t.dead||(t.dmg=(t.dmg||0)+1,this.hitT=this.t2,t.dmg&&t.dmg>=(t.k?.H?t.k.H>2.2?13:6:t.c?5:4)&&(t.dmg=0,this.down(t,e)))}sight(t,e,i,n){let s=this.cam,a=this.cur,o=1/Math.tan(s.fov*Math.PI/360),l=this.sv||(this.sv=ut()),c=e,f=null;for(let d of t){if(l.copy(d.p).project(s),l.z>1)continue;let p=n&&(d.ref===n.ref||d.ref.sw!==void 0&&d.ref.sw===n.ref.sw),m=(d.ref.k?.H?d.ref.k.H*.55:d.ref.sw===void 0?1.1:.9)*o/d.z,v=Zn((l.x-a.x)*s.aspect,l.y-a.y)-m-(p?.2:0);v<c&&(c=v,f=d)}l.set(a.x,a.y,.5).unproject(s).sub(s.position).normalize();let u=this.plane.normal.dot(l),h=this.plane.distanceToPoint(s.position);return this.ray=s.position.clone().addScaledVector(l,u<-.004?te(200,h/-u):200),f}get mslOn(){return!this.lab&&!this.demo}fire(){if(this.mslOn&&this.msl<=0){this.reload=Zs,this.ui.toast("\uBBF8\uC0AC\uC77C \uC18C\uC9C4","\uC608\uAD11\uD0C4 \uC0AC\uC6A9"),this.audio.play("tick",{gain:.8});return}let t=this.me,e=ut(0,.8,-.9).applyMatrix4(t.m.lean.matrixWorld),i=t.q,n=i.th+this.ax,s=this.tg&&this.tgd<.05,a=this.cur.on&&!this.demo&&this.ray?this.ray.clone().sub(e).normalize():ut(Vt(n)*ge(this.ay),Vt(this.ay),-ge(n)*ge(this.ay)),o;if(s)o=this.tg.p.clone();else if(this.cur.on&&!this.demo&&this.ray)o=this.ray.clone();else{let l=this.cp,c=a.y<-.004?te(200,(l.y-this.course.at(te(t.s+40,this.course.L-3),0,0).y)/-a.y):200;o=l.clone().addScaledVector(a,c)}if(!this.mis.launch(this,o.clone().sub(e).normalize(),o,s?this.tg:null)){this.reload=.1;return}this.mslOn&&this.msl--,this.fireT=this.t2,this.reload=Zs,this.audio.play("launch",{gain:1,pan:this.mis.side*.25}),this.shake+=.3,t.pv+=.35}burst(t){let e=t.p.clone(),i=t.ref,n=e.distanceTo(this.me.m.root.position),s=this.kills;this.hitT=i?this.t2:this.hitT,this.lab&&(this.lab.bySc=1),i&&this.down(i,e),this.lab&&(this.lab.bySc=0),(!i||!i.k?.H)&&(this.boom(e,ut(),"drone"),this.boom(e.clone().add(ut(0,.9,0)),ut(0,2,0),"drone")),this.blast={p:e.clone(),v:ut(),t:0,c:[1,.52,.2],pw:190,dec:2.2},this.audio.play("boom",{gain:1.2,rate:.9,far:n}),this.shake+=rt(16/Gt(6,n),.1,.9),this.spread(e,13,.95);let a=Math.random;for(let o=0;o<220;o++){let l=a()*6.283,c=a()*2-1,f=Math.sqrt(1-c*c),u=8+a()*a()*52;this.parts.add(e.x,e.y+.2,e.z,ge(l)*f*u,qt(c)*u*.8+2,Vt(l)*f*u,.4+a()*1.2,1,.002+a()*.004,1.6,a()*.29,tt.time.value)}}pop(t){let e=t.p.clone(),i=e.distanceTo(this.me.m.root.position),n=Math.random,s=(t.ev||ut()).clone();this.boom(e,s.multiplyScalar(.6),"drone"),this.audio.play("boom",{gain:.62,rate:1.12+n()*.3,far:i}),this.shake+=rt(8/Gt(6,i),.05,.4),(!this.blast||this.blast.ms||this.blast.gun||this.blast.t>.06)&&(this.blast={p:e.clone(),v:ut(),t:0,k:.8,c:[1,.52,.2]});for(let a=0;a<70;a++){let o=n()*6.283,l=n()*2-1,c=Math.sqrt(1-l*l),f=6+n()*n()*38;this.parts.add(e.x,e.y,e.z,s.x+ge(o)*c*f,qt(l)*f*.8+1,s.z+Vt(o)*c*f,.3+n()*.9,1,.0018+n()*.003,1.6,n()*.29,tt.time.value)}}update(t){t=te(t,.05);let e=this.me,i=this.course,n=this.inp;if(!e||this.state==="paused")return;if(this.t2+=t,this.ui.insOn&&this.state==="race"){this.snapCam=!1;return}let s=1;this.cut&&(s=this.cut.slow),this.lk=xe(this.lk,this.inp.lock&&this.state==="race"?1:0,10,t),s=te(s,ae(1,this.mis.a.length?.62:.35,this.aim),ae(1,.72,this.lk));{let u=this.timber;u.stop>0&&this.state==="race"&&(u.stop-=t,s=.08,this.ts=.08),u.slow>0&&this.state==="race"&&(u.slow-=t,s=te(s,ae(1,.34,Ue(u.slow,0,.22))))}this.state==="finish"&&(s=ae(.22,.8,Ue(this.finT,.5,2.2))),this.ts=xe(this.ts,s,14,t),this.cut&&(this.ts=s);let a=t*this.ts;if(tt.time.value+=a,this.lockS=0,this.state==="grid"){this.ui.insOn||(this.gridT+=t);let u=3-Math.floor((this.gridT-3.2)/.9375);if(this.gridT>3.2){let h=u>0?String(u):"";h!==this.last&&(this.last=h,h&&(this.ui.count(h),this.audio.play("tick",{gain:.9})))}this.gridT>=3.2+.9375*3&&(this.state="race",this.t=0,this.ui.count("\uC9C8\uC8FC"),this.audio.play("boost",{gain:.8}),this.audio.music("race"),this.snapCam=!0)}let o=this.state==="race"||this.state==="finish";o&&(this.t+=a,this.state==="race"&&(this.race+=a));for(let u=this.events.length-1;u>=0;u--)if(this.t>=this.events[u][0]){let h=this.events[u][1];this.events.splice(u,1),h()}if(this.world.over&&o){let u=this.ovS===void 0||e.s<this.ovS||e.s-this.ovS>20?0:this.world.over.heard(this.ovS,e.s);this.ovS=e.s,u&&e.v>20&&this.audio.play("whoosh",{gain:u*rt(e.v/70,.3,1.15),rate:u>.5?.72:1.55})}this.aiming(a,t);let l,c=this.demo||this.state==="finish"||this.aim>.3&&!this.cur.on&&!this.lab;if(c&&o){let u=this.me;l=this.pilot(u),this.demo||(l.thr=1)}else l={steer:n.steer,thr:n.thr,brk:n.brk,drift:n.drift&&!this.painG,boost:n.boost};o?(this.demo&&l.boost&&e.bc>=1&&!e.bOn&&this.boost(),this.charge(a),l.boost=e.bOn):l={steer:0,thr:0,brk:0,drift:0,boost:0},!c&&qt(l.steer)<.04&&(l.free=1),this.cut&&!this.demo&&(e.inv=Gt(e.inv,.4));let f=a>.018?2:1;for(let u=0;u<f;u++){let h=a/f;this.step(e,l,h),!this.lab&&this.step(this.rv,o?this.ai(this.rv,h):{steer:0,thr:0,brk:0,drift:0,boost:0},h)}if(!o)for(let u of[e,this.rv]){let h=this.gridT;u.dip=.004*Vt(h*9+(u.id==="A"?0:2))}if(this.state==="race"){this.top=Gt(this.top,e.v),this.lab?this.lab.update(a,t):(this.traffic(a),this.stages(a),this.drones(a),this.flock(a)),this.demo&&(this.inp.held=!!(this.guns.lock&&Vt(this.t*.8)>.1&&this.aim<.2));{let d=this.cur.on&&!this.demo?this.aim>.02?[this.aim,.265,3.1]:[this.lk,.175,2]:[0,0,1],p=this.fx.post.lens.value;this.zoom=ae(1,d[2],Ue(d[0],0,.9)),p.set(this.cur.x*.5+.5,this.cur.y*.5+.5,d[0]>.02&&!this.cut?d[1]*Ue(d[0],0,.6):0,this.zoom),this.lensR=p.z}this.guns.update(this,this.inp.held&&!this.inp.aim,a,t),this.mis.update(this,a),this.rubble(a),this.lab||this.story();let u=this.lab?999:this.rv.s-e.s,h=this.rv.x-e.x;if(qt(u)<2.3&&qt(h)<.86&&qt(e.h-this.rv.h)<.8){let d=vn(h)||1;e.vx-=d*3.2,this.rv.vx+=d*3.2,this.shake+=.16,this.sparks(e,24,d),this.t>(this.bT||0)&&(this.bT=this.t+.5,this.audio.play("impact",{gain:.35,pan:d*.6}))}if(u>4&&u<22&&qt(h)<1.3&&e.v>35&&(e.slip=.4,e.bat=te(100,e.bat+a*3),this.once("slip",()=>this.ui.toast("\uC2AC\uB9BD\uC2A4\uD2B8\uB9BC","\uCDA9\uC804 \uC911"))),this.painG){let d=this.painG;this.t>d.next+.24&&(d.fb=-1,d.next+=d.per,e.pain=te(1,e.pain+.05)),this.demo&&qt(this.t-d.next)<.03&&this.painTap()}e.s>=i.finish&&!e.done&&(e.done=this.race,this.rank=this.rv.done?2:1,this.finish()),this.rv.s>=i.finish&&!this.rv.done&&(this.rv.done=this.race)}this.state==="finish"&&(this.finT+=t,e.v=Gt(14,e.v-9*a),this.rv.v=Gt(14,this.rv.v-9*a),e.s>i.L-26&&(e.v=0),this.rv.s>i.L-22&&(this.rv.v=0)),this.timber.update(a);for(let u of[e,this.rv])u.m.root.updateMatrixWorld(!0);a>0&&this.lab?this.lab.wheels(a):a>0&&(this.spray(e,a),Ia(this,e,a),qt(this.rv.s-e.s)<130&&(this.spray(this.rv,a),Ia(this,this.rv,a)));for(let u of this.line)if(u.m.visible)if(u.t-=a,u.t<=0)u.m.visible=!1;else{let h=u.t/u.T;u.m.material.color.setRGB(u.c[0]*h,u.c[1]*h,u.c[2]*h)}this.lights(a,t),this.camera(a,t),this.parts.flush(),this.mixer(t,l)}pilot(t){let e=[this.rv,this.me],i=this.me===t?this.rv:this.me,n=this.me;this.me=i;let s=this.ai(t,.016);return this.me=n,s.vk=this.demo?1.05:1,s.boost=this.demo&&t.bat>45&&qt(this.course.f(t.s).k)<.002?1:0,s}finish(){this.state="finish",this.finT=0,this.cut=null,this.audio.music("end"),this.audio.play("impact",{gain:.5}),this.ui.warn("",""),this.painG&&this.endPain();let t=this.rv.done?this.race-this.rv.done:(this.course.finish-this.rv.s)/Gt(30,this.rv.v),e=()=>this.ui.result({rank:this.rank,time:this.me.done,gap:t,top:this.top*3.6,near:this.near,kills:this.kills,bat:this.me.bat,bond:this.bond,id:this.me.id});this.endT=setTimeout(()=>{this.state==="finish"&&(this.ui.hush(),this.ui.insert("f_out",{keep:!0,end:e}))},1500);for(let i of this.dr)i.on=!1,i.g.visible=!1}lights(t,e){let i=this.me,n=this.world,s=this.course,a=i.q,o=i.m.root.position;[this.riders.A,this.riders.B].forEach((f,u)=>{let h=f.lamp,d=f.m.d;tt.hp.value[u].set(0,d.head[1],-d.head[0]-.1).applyMatrix4(f.m.lean.matrixWorld),tt.hd.value[u].copy(f.m.fwd).addScaledVector(f.m.up,-.07).normalize();{let v=s.inside,g=Ue(f.s,v[0]-30,v[0]+4)*(1-Ue(f.s,v[1]-8,v[1]+30));tt.hi.value[u]=5*h*(1+1.25*g),f.beam.material.uniforms.k.value=h*(1+1.1*g)}f.beam.visible=h>.02;let p=this.parts.u.tl.value[u],m=ut(0,d.tail[1],-d.tail[0]+.05).applyMatrix4(f.m.susp.matrixWorld);p.set(m.x,m.y,m.z,(1.5+1.5*(f.brk||0))*h),tt.tl.value[u].set(m.x,m.y,m.z,(.46+.6*(f.brk||0))*h),n.light(f.s,f.x,.8+f.h,f.m.pr,f===i?0:f.m.root.position.distanceTo(o))}),this.slots=n.lamps(this.cut?this.cp.clone().lerp(o,.6):o,i.s,e,i.fwd);for(let f of this.cars)f.on&&n.light(f.s,f.x,1,f.m.uniforms.pr.value,f.g.position.distanceTo(o));for(let f of this.dr)f.on&&n.light(rt(f.gs||i.s,0,s.L-2),rt(f.x,-5,5),2.4,f.g.userData.m.uniforms.pr.value,f.p.distanceTo(o));if(this.cut){let f=o.clone().sub(this.cp),u=Gt(1.5,f.length());f.divideScalar(u);let h=ut(-f.z,0,f.x).normalize(),d=(m,v,g,x)=>{tt.kL.value[m].set(v.x,v.y,v.z,.35),tt.kC.value[m].set(g[0]*x,g[1]*x,g[2]*x),tt.kD.value[m].set(0,-1,0,-1)};tt.kN.value=8;let p=f.y>.22;d(7,o.clone().addScaledVector(f,p?1.2:3.4).addScaledVector(h,p?4.2:2.3).add(ut(0,p?-.6:2.6,0)),[.72,.87,1],p?46:34),d(6,this.cp.clone().addScaledVector(h,-2.4).add(ut(0,p?-.4:1.3,0)),[.8,.9,1],.42*u*u)}if(this.state==="menu"){let f=o.clone().sub(this.cp);f.y=0;let u=Gt(1.5,f.length());f.divideScalar(u);let h=ut(-f.z,0,f.x),d=(p,m,v,g,x)=>{tt.kL.value[p].set(m.x,m.y,m.z,x),tt.kC.value[p].set(v[0]*g,v[1]*g,v[2]*g),tt.kD.value[p].set(0,-1,0,-1)};tt.kN.value=8,d(5,o.clone().addScaledVector(f,-3.4).addScaledVector(h,-2.6).add(ut(0,2.7,0)),[.9,.96,1],30,.9),d(6,o.clone().addScaledVector(f,-2.4).addScaledVector(h,4.4).add(ut(0,1.5,0)),[1,.95,.88],15,.6),d(7,o.clone().addScaledVector(f,3).addScaledVector(h,-1.2).add(ut(0,3.1,0)),[.7,.86,1],34,.35)}if(this.shade(o),this.flashT-=e,this.flashT<0){this.flashT=9+Math.random()*13,this.flS=[0,.09,.16,.34],this.flA=0;let f=Math.random();setTimeout(()=>this.audio.play(f<.5?"thunder1":"thunder2",{gain:.35+.4*f,pan:Math.random()*1.4-.7}),500+f*1800)}if(this.flA!==void 0){this.flA+=e;let f=0;for(let u of this.flS){let h=this.flA-u;h>0&&(f=Gt(f,Math.exp(-h*13)))}this.fl=f,this.flA>1.2&&(this.flA=void 0)}else this.fl=0;tt.flash.value=this.fl*.75;{let f=this.fx.post.wb.value,u=0,h=0,d=0,p=.97,m=1,v=1.04;if(!this.lab&&this.course.zoneAt(i.s)===2){for(let x=0;x<8;x++){let b=tt.kC.value[x];u+=b.x,h+=b.y,d+=b.z}if(u>0){let x=(b,_)=>Math.pow(h/Math.max(b,h*.04),_);p=rt(x(u,.62),.6,1.05),v=rt(x(d,.55),.92,2.5)}}let g=1-Math.exp(-t*3);f.x+=(p-f.x)*g,f.y+=(m-f.y)*g,f.z+=(v-f.z)*g}let c=this.blast;if(c){c.t+=t;let f=(c.k||.58)*Math.exp(-c.t*(c.k?26:c.dec||3.2))*(c.k?1:te(1,c.t*30+.4)*(.86+.14*Vt(c.t*61)));c.p.addScaledVector(c.v,t*.9);let u=c.c||[1,.6,.26],h=c.p.distanceToSquared(o),d=(c.pw||34)>150?620:80;tt.blast.value.set(c.p.x,c.p.y,c.p.z,(c.pw||34)*f*te(1,(h+9)/d)),tt.blastC.value.setRGB(...u),f<.004&&(this.blast=null)}else tt.blast.value.w=0}shade(t){let e=this.sh,i=wi.shO.value,n=this.me,s=[this.riders.A,this.riders.B],a=s.indexOf(n);i.fill(0),wi.shB.value=0,tt.hs.value=a;let o=ut(t.x,t.y+.45,t.z);if(e.rt){this.slots.forEach((m,v)=>{if(v>=4||v>=e.n||!m.l||m.k<.02)return;let g=m.l.p,x=g.distanceTo(o);x<.8||e.aim(v,g,o,rt(2*Math.atan(6.5/x)*57.3,30,112),.3,x+22,m.l.r*2)});let d=(m,v)=>{tt.hi.value[v]>.15&&e.aim(m,tt.hp.value[v],ut().copy(tt.hp.value[v]).addScaledVector(tt.hd.value[v],10),78,.35,95,.13)};d(4,a);let p=tt.blast.value;if(p.w>.4){wi.shB.value=1;let m=ut(p.x,p.y,p.z),v=m.distanceTo(o);e.aim(5,m,o,rt(2*Math.atan(9/v)*57.3,20,110),.4,v+60,.7)}else this.rv.m.root.position.distanceTo(t)<110&&d(5,1-a)}let l=0,c=wi.aoS.value,f=wi.aoA.value,u=(d,p,m,v,g,x,b)=>{let _=ut(p,m,v).applyMatrix4(d);c[l].set(_.x,_.y,_.z,g),f[l].set(b.x,b.y,b.z,x),l++};for(let d of s){let p=d.m.d,m=d.m.lean.matrixWorld,v=d.m.right,g=p.R/p.tw-1;for(let x of p.axles)u(m,0,x[1],-x[0],p.R,g,v);u(m,0,.62,0,d.id==="A"?.62:.52,.9,v)}let h=this.cars.filter(d=>d.on).sort((d,p)=>qt(d.s-n.s)-qt(p.s-n.s)).slice(0,3);for(let d of h){d.g.updateMatrixWorld();let p=ut().setFromMatrixColumn(d.g.matrixWorld,0),m=d.k;for(let v of[-.34,0,.34])u(d.g.matrixWorld,0,m.H*.42,v*m.L,m.H*.5,m.H/m.W-1,p)}wi.aoN.value=l}camera(t,e){let i=this.course,n=this.me,s=this.cam,a=this.fx.post,o=n.q,l=ut(0,1,0),c=0,f=this.cp.clone();if(this.cut){let g=this.cut,x=g.fn(g.t);g.t+=e,this.cp.copy(x.p),this.cl.copy(x.l),this.cf=x.f,c=x.r||0,g.t>=g.dur&&(this.cut=null,this.snapCam=!0,g.after&&g.after())}else if(this.state==="menu"){this.menuT+=e;let g=this.menuT,x=n.s,b=n.id==="A"?-1:1,_=Vt(g*.16),w=i.at(x+.2+_*1.5,n.x+b*5.6,1+.12*Vt(g*.11)),S=i.at(x+.05,n.x,s.aspect<1.2?-.55:.74);this.cp.set(w.x,w.y,w.z),this.cl.set(S.x,S.y,S.z),this.cf=s.aspect<1.2?66:40,c=0,this.snapCam=!0,this.rv.x=n.x-b*3.4,this.rv.s=x-4.6}else if(this.state==="grid"){let g=this.gridT,x=n.s,b=(E,y,M,T)=>{this.cp.copy(E),this.cl.copy(y),this.cf=M,c=T||0},_=(E,y,M)=>{let T=i.at(x+E,y,M);return ut(T.x,T.y,T.z)},w=n.x,S=this.rv.x;if(g<1.55){let E=g/1.55;b(_(3.6-E*.9,w-1.9+E*.5,.42),_(.2,w,.62),40,.08)}else if(g<3.1){let E=(g-1.55)/1.55;b(_(2.6+4-E*.8,S+1.7-E*.4,.55+.1*E),_(2.6+.2,S,.66),38,-.08)}else{let E=Ue(g,3.1,6);b(_(ae(-9,-4.9,E),ae(1.4,w*.9,E),ae(.55,1.75,E)),_(7,ae(0,w,E),.95),ae(44,62,E),0)}this.snapV=!0}else if(this.state==="finish"){let g=i.at(i.finish-30,-.9,.62),x=i.at(te(i.L-3,i.finish+34),.4,3.1);this.cp.set(g.x,g.y,g.z),this.cl.set(x.x,x.y,x.z),this.cf=ae(46,43,Ue(this.finT,0,3)),c=0}else{let g=n.v,x=rt(g/85),b=n.boosting?1:0;this.bz=xe(this.bz||0,b,3,e);let _=this.camMode,w=this.cur.on&&!this.demo?0:this.aim;this.cx=this.snapCam?n.x:xe(this.cx,n.x-n.vx*.045,9,e),this.ch=this.snapCam?n.h:xe(this.ch,n.h,n.air?7:11,e);{let H=0,Y=0,nt=this.camMode===3,et=n.s-(nt?6.2:ae(4.35,4.6,x)),K=nt?3.1:2,V=(W,J,ct,at,pt)=>{let At=1-rt((qt(W-et)-ct)/2.6),wt=1-rt((qt(J-this.cx)-at)/.7),Rt=At*At*(3-2*At)*wt;Rt<=0||(pt<2?H=Gt(H,Rt*Gt(0,pt+.75-K)):Y+=Rt*(this.cx>=J?1:-1)*Gt(0,at+.5-qt(J-this.cx)))};this.rv.m.root.visible!==!1&&V(this.rv.s,this.rv.x,1.5,.6,n.id==="A"?1.1:1.35);for(let W of this.cars)W.g.visible&&V(W.s,W.x,W.k.L*.5+.2,W.k.W*.5+.2,W.k.H);this.av=this.snapCam?H:xe(this.av||0,H,7,e),this.aw=this.snapCam?Y:xe(this.aw||0,Y,6,e)}let S=this.bz,E=_===0?w:_===2?Ue(w,0,1):w,y=_===3,M=n.id==="A"?1:0,T=i.zoneAt(rt(n.s,1,i.L-2))===4,R=(y?ae(5.8,6.3,x):ae(4.25,4.5,x)+M*.35)+S*.5,C=this.hh=this.snapCam||!this.hh?y?T?3:3.25:1.98+M*.36:xe(this.hh,y?T?3:3.25:1.98+M*.36-x*.12,4,e),k=ae(53,65,x)+S*8,I=i.at(Gt(1,n.s-ae(R,3.1,w)),this.cx-n.driftA*2.2*(1-w)+w*1.15+this.aw,ae(C,1.36,w)+this.ch+this.av),N=i.at(te(i.L-2,n.s+ae(y?20:14,40,w)),ae(this.cx+n.vx*.16-n.driftA*1,this.cx,w),ae(y?.5:.95,1.42,w)+this.ch*.72);this.cp.set(I.x,I.y,I.z),this.cl.set(N.x,N.y,N.z);let B=k,O=(n.lean*.3+(I.sa||0)*.82+n.driftA*.12)*(1-w*.7),U=8,P=5,D=this.snapCam?1:0,F=t>0?rt((g-(this.pvv??g))/Gt(t,.004),-40,30):0;if(this.pvv=g,this.acc=D?0:xe(this.acc||0,F,7,e),_===1){let H=n.m.d,Y=n.id==="A",nt=-H.axles[0][0],et=H.R;n.m.root.updateMatrixWorld(!0);let K=n.m.lean.matrixWorld,V=this.mtc||(Y?[-1,.8,.92,-.3,.95]:[-.92,.6,.5,-.2,.95]),W=ut(V[0],V[1],nt+V[2]).applyMatrix4(K),J=n.m.right,ct=i.at(n.s+1,rt(n.x-.9,-n.q.hw||-9,9),0),at=W.y-ct.y,pt=Gt(0,.34-at);if(n.q.zone===2&&!this.lab){let he=i.at(n.s,n.x,0),Ce=i.at(n.s,n.x,1),Me=ut(Ce.x-he.x,Ce.y-he.y,Ce.z-he.z),Re=n.fwd.clone().cross(Me).normalize(),q=Ue(.62-this.room(W),0,.55),je=ut(he.x,he.y,he.z).addScaledVector(Re,Y?-1.95:-1.75).addScaledVector(Me,.74).addScaledVector(n.fwd,-(nt+V[2])*1);W.lerp(je,q);for(let ye=0;ye<4;ye++){let z=Gt(0,.42-this.room(W));if(z<.004)break;W.addScaledVector(Me,z)}}else W.y+=pt,W.x-=J.x*pt*.9,W.z-=J.z*pt*.9;let At=ut(V[3],et*V[4],nt-1.2).applyMatrix4(K),wt=i.at(te(i.L-2,n.s+30),ae(n.x,0,.4),1+this.ch*.9),Rt=At.sub(W).normalize(),Ft=ut(wt.x,wt.y,wt.z).sub(W).normalize(),Wt=Rt.lerp(Ft,Y?.5:.4).normalize();this.cp.copy(W),this.cl.copy(W).addScaledVector(Wt,30),B=ae(76,90,x)+S*6,O=n.lean*.52+(o.sa||0)*.96,U=12,P=6;let Ot=(n.v/90)**2*.0035;this.cp.y+=Vt(this.t*71)*Ot+Vt(this.t*113)*Ot*.6}else if(_===2){let H=27;for(let J=-26;J<=64;J+=6){let ct=i.zoneAt(rt(n.s+J,1,i.L-2));H=te(H,ct===2?5.7:ct===4?6.6:27)}let Y=H<10,nt=rt(this.rv.s-n.s,-16,30);this.gh=D?H:xe(this.gh??H,H,H<(this.gh??H)?3.4:1.3,e);let et=this.gh,K=rt((et-5)/20);this.gx=D?0:xe(this.gx||0,Y?n.x*.55:rt((n.x+this.rv.x)*.25,-2.5,2.5),3,e),this.gf=D?nt*.3:xe(this.gf||0,nt*.3,1.6,e);let V=i.at(Gt(1,n.s-ae(8.4,19,K)+this.gf*.4*K),this.gx,et),W=i.at(te(i.L-2,n.s+ae(10,13,K)+this.gf*K),this.gx*.6,ae(.6,0,K));this.cp.set(V.x,V.y,V.z),this.cl.set(W.x,W.y,W.z),B=ae(62,46,K)+x*6,O=(o.sa||0)*(1-K)*.4,U=4,P=3}if(_&&w>.02){let H=ut(I.x,I.y,I.z),Y=ut(N.x,N.y,N.z);_===2&&this.cp.lerp(H,E),this.cl.lerp(Y,_===2?E:E*.5)}if(w>.02){let H=o.th+this.ax*w,Y=40,nt=ut(Vt(H)*ge(this.ay*w),Vt(this.ay*w),-ge(H)*ge(this.ay*w)),et=this.cp.clone().addScaledVector(nt,Y);this.cl.lerp(et,w)}B*=1-.08*this.lk,this.cf=ae(this.snapCam?B:xe(this.cf,B,P,e),36,w*.85),this.cr=this.snapCam?O:xe(this.cr,O,U,e),c=this.cr}{let g=this.camMode===1&&!this.cut&&(this.state==="race"||this.state==="paused"),x=g?n.id:"";if(x!==this.pov){this.pov=x;for(let _ of[this.riders.A,this.riders.B])_.m.pov(!1);let b=g?.035:.1;s.near!==b&&(s.near=b,s.updateProjectionMatrix())}this.dash.draw(this,e*.12),this.dash.mount(n.m),this.dash2.mount(this.rv.m)}this.shake=te(1.4,this.shake*Math.exp(-5.2*e));let u=this.shake*.1+(this.cut||this.state!=="race"?0:(n.v/90)**3*.007+(n.boosting?.004:0)+n.scr*.05)*(this.lab?.6:1),h=tt.time.value*(this.cut?1.6:1),d=(Vt(h*53)+Vt(h*31+1))*.5*u,p=(Vt(h*47+2)+Vt(h*67))*.5*u;s.position.copy(this.keep(this.cp)).add(ut(d,p,d*.4)),this.keep(s.position,.36),s.up.copy(l),s.lookAt(this.cl.x+d*.6,this.cl.y+p*.6,this.cl.z),s.rotateZ(-c+d*.12),qt(s.fov-this.cf)>.01&&(s.fov=this.cf,s.updateProjectionMatrix()),s.updateMatrixWorld(!0);let m=n.fwd.clone().multiplyScalar(n.v);if(this.snapCam||t<=0||f.lengthSq()===0||this.state==="grid"||this.state==="menu")this.cv.copy(this.state==="grid"||this.state==="menu"?ut():m);else{let g=this.cp.clone().sub(f).divideScalar(t);g.length()<160&&this.cv.lerp(g,.5)}this.snapCam=!1,this.fade=Gt(0,(this.fade||0)-e*2.2),a.fade.value=this.fade,this.white=Gt(0,(this.white||0)-e*1.6),a.white.value=this.white,a.pain.value=xe(a.pain.value,n.pain,6,e);let v=this.painG;a.beat.value=v?Math.exp(-Gt(0,v.per-(v.next-this.t))*6):0,a.stealth.value=xe(a.stealth.value,n.stealth?1:0,8,e),a.bars.value=xe(a.bars.value,this.cut||this.state==="finish"||this.state==="grid"&&this.gridT<3.1?.105:0,12,e)}room(t){let e=this.course,i=this.me,n=i.q,s=i.s+(t.x-n.x)*Vt(n.th)-(t.z-n.z)*ge(n.th),a=e.f(s),o=Vt(a.th),l=ge(a.th),c=Vt(-a.bank),f=ge(a.bank),u=(t.x-a.x)*l+(t.z-a.z)*o,h=t.y-a.y,d=qt(u*f+h*c),p=-u*c+h*f,m=a.hw,v=4.4,g=m+v*Vt(1.5),x=v*(1-ge(1.5));return te(p,p>x?(1-Zn(d/g,(p-x)/3.5))*3.5:d>m?v-Zn(d-m,v-p):9)}keep(t,e=.52){let i=this.course,n=this.me,s=n.q,a=n.s+(t.x-s.x)*Vt(s.th)-(t.z-s.z)*ge(s.th);if(this.lab||i.zoneAt(rt(a,1,i.L-2))!==2)return t;let o=i.f(a),l=Vt(o.th),c=ge(o.th),f=Vt(-o.bank),u=ge(o.bank),h=(t.x-o.x)*c+(t.z-o.z)*l,d=t.y-o.y,p=(t.x-o.x)*l-(t.z-o.z)*c,m=h*u+d*f,v=-h*f+d*u,g=o.hw,x=4.4,b=g+x*Vt(1.5),_=x*(1-ge(1.5)),w=m,S=v;if(v=Gt(v,.1+e*.5),v>_){let M=b-e,T=3.5-e-.22,R=Zn(m/M,(v-_)/T);R>1&&(m/=R,v=_+(v-_)/R)}else if(qt(m)>g){let M=qt(m)-g,T=Zn(M,x-v),R=x-e;T>R&&(m=vn(m)*(g+M*R/T),v=x-(x-v)*R/T)}if(m===w&&v===S)return t;let E=m*u-v*f,y=m*f+v*u;return t.x=o.x+c*E+l*p,t.z=o.z+l*E-c*p,t.y=o.y+y,t}mixer(t,e){let i=this.me,n=this.rv,s=i.q,a=n.m.root.position.clone().sub(this.cam.position),o=ut(1,0,0).applyQuaternion(this.cam.quaternion);this.audio.update({view:this.camMode,v:i.v,thr:e.thr,boost:i.boosting,id:i.id,drift:i.drift?1:0,slide:Gt(i.chat||0,i.drift?.35+qt(i.driftA)*.8:0),scr:i.scr>0,zone:s.zone,air:i.air,stealth:i.stealth,ts:this.ts,pain:i.pain,pud:i.pud,lab:!!this.lab,rv:{d:a.length(),pan:rt(a.normalize().dot(o),-1,1),v:n.v,ap:n.v-i.v},state:this.state})}draw(){let t=this.course,e=this.me,i=e.q,n=this.cam,s=this.world,a=this.rain,o=a.u,l=(this.cut||this.state==="finish",e.s),c=t.at(te(l+(this.aim>.5?14:8),t.L-3)),f=ut(-Vt(c.slope)*Vt(c.th),ge(c.slope),Vt(c.slope)*ge(c.th)).normalize();this.plane.setFromNormalAndCoplanarPoint(f,ut(c.x,c.y,c.z)),o.res.value.set(this.fx.W,this.fx.H),this.parts.u.res.value.set(this.fx.W,this.fx.H),o.cam.value.copy(n.position),this.parts.u.cam.value.copy(n.position),o.vel.value.copy(this.cv),this.parts.u.vel.value.copy(this.cv),n.getWorldDirection(o.fwd.value);let u=o.off.value,h=tt.time.value-(this.pt||0);this.pt=tt.time.value,u.x=(u.x+(1.2-this.cv.x)*h)%46,u.y=(u.y+(-9.3-this.cv.y)*h)%22,u.z=(u.z+(.6-this.cv.z)*h)%46;for(let x of["x","y","z"])u[x]<0&&(u[x]+=x==="y"?22:46);[2,16,30,44].forEach((x,b)=>{let _=s.lit(rt(e.s+x,0,t.L-3),0);o.L.value[b].set(_[0]*.42,_[1]*.42,_[2]*.42)}),this.parts.u.lit.value.copy(o.L.value[0]),a.v.pl.value.set(f.x,f.y,f.z,this.plane.constant),this.parts.u.pl.value.copy(a.v.pl.value);let d=[t.under,t.tunnel].reduce((x,b)=>{let _=w=>e.s>w[0]&&e.s<w[1]?0:te(qt(e.s-w[0]),qt(e.s-w[1]));return _(b)<_(x)?b:x}),p=t.at(d[0]),m=t.at(d[1]),v=(x,b)=>{let _=Vt(x.th)*b,w=-ge(x.th)*b;return[_,0,w,-(_*x.x+w*x.z)]};qt(e.s-d[0])<200||qt(e.s-d[1])<200||e.s>d[0]&&e.s<d[1]?(o.cov.value[0].set(...v(p,1)),o.cov.value[1].set(...v(m,-1))):(o.cov.value[0].set(0,0,0,-1),o.cov.value[1].set(0,0,0,-1));let g=i.zone===2;this.fx.lens(Gt(0,h),e.v,g?0:1),this.sh.render(),this.fx.render(n,{plane:this.plane,world:s,s:e.s,back:this.state==="race"&&!this.cut&&this.camMode!==2?40:130,env:ut(i.x,i.y+.85,i.z),vel:this.cv.clone().multiplyScalar(this.cut||this.aim>.5?.6:1),shutter:1/900,lens:this.state==="race"&&!this.cut&&this.camMode!==2})}};var yc=new G;var Ay="#2f353c",Ry="rgba(13,16,19,.62)",Fi="#f1f4f5",Rs="#c3ccd3",xn="#dcf53c",yn="#ff5468",Oa="#45d3e8",Cy="Arc,KR,sans-serif",bc=.21,np=r=>{let t=/^마우스 (왼쪽|오른쪽|가운데)/.exec(r);if(!t)return`<kbd>${r}</kbd>`;let e=t[1];return`<svg class="ms" viewBox="0 0 30 42" role="img" aria-label="${r}"><rect class="bd" x="2" y="2" width="26" height="38" rx="13"/>${e==="\uC67C\uCABD"?'<path class="lit" d="M14 4.2C8.4 4.6 4.6 9 4.6 15v4H14Z"/>':e==="\uC624\uB978\uCABD"?'<path class="lit" d="M16 4.2c5.6.4 9.4 4.8 9.4 10.8v4H16Z"/>':'<rect class="lit" x="12" y="7" width="6" height="11" rx="3"/>'}</svg>`},_c=class{constructor(t,e){this.c=t,this.g=t.getContext("2d"),this.ui=e,this.v=0,this.sx=0,this.sy=0,this.on=!1,this.bk={}}text(t,e,i,n,s=Fi,{al:a="left",w:o=900,st:l="normal",sl:c=0,sh:f=1}={}){let u=this.g;u.save(),u.translate(e,i),u.transform(1,0,-c,1,0,0),u.font=`${o} ${n}px ${Cy}`,"fontStretch"in u&&(u.fontStretch=l),"letterSpacing"in u&&(u.letterSpacing=-.02*n+"px"),u.textAlign=a;let h=u.measureText(t).width;return f&&(u.shadowColor="rgba(3,6,10,.62)",u.shadowBlur=Math.min(20,Math.max(5,n*.32))*this.D,u.shadowOffsetY=n*.03*this.D),u.fillStyle=s,u.fillText(t,0,0),u.restore(),h}rr(t,e,i,n,s,a){t.beginPath(),t.roundRect(e,i,n,s,Math.min(a,n/2,s/2))}up(t,e,i,n,s,a,o,l=Ay,c=1){let f=this.D;t.save(),t.shadowColor=`rgba(0,0,0,${.5*c})`,t.shadowBlur=o*2.2*f,t.shadowOffsetX=t.shadowOffsetY=o*f,t.fillStyle=l,this.rr(t,e,i,n,s,a),t.fill(),t.shadowColor=`rgba(255,255,255,${.095*c})`,t.shadowOffsetX=t.shadowOffsetY=-o*.8*f,t.shadowBlur=o*1.8*f,t.fill(),t.restore(),t.fillStyle=l,this.rr(t,e,i,n,s,a),t.fill()}dn(t,e,i,n,s,a,o,l=Ry){let c=this.D;t.save(),this.rr(t,e,i,n,s,a),t.fillStyle=l,t.fill(),t.clip();for(let[f,u]of[[1,"rgba(0,0,0,.62)"],[-1,"rgba(255,255,255,.085)"]])t.shadowColor=u,t.shadowBlur=o*1.7*c,t.shadowOffsetX=t.shadowOffsetY=f*o*c,t.fillStyle="#000",t.beginPath(),t.rect(e-n-40,i-s-40,n*3+80,s*3+80),t.roundRect(e,i,n,s,Math.min(a,n/2,s/2)),t.fill("evenodd");t.restore()}tray(t,e,i,n,s){let a=this.D,o=[t,e.toFixed(3),a,i.toFixed(1)].join(),l=3*e,c=this.bk[t];if(!c||c.k!==o){c=this.bk[t]={k:o,c:document.createElement("canvas")},c.c.width=Math.ceil((i+l*2)*a),c.c.height=Math.ceil((n+l*2)*a);let f=c.c.getContext("2d");f.setTransform(a,0,0,a,l*a,l*a),s(f)}this.g.drawImage(c.c,-l,-l,i+l*2,n+l*2)}slots(t,e,i,n,s,a,o,l=1){this.cell(a,n,s,l,e,i,(c,f,u,h)=>this.dn(t,c,f,u,h,.28*o,.13*o))}cell(t,e,i,n,s,a,o){let l=e/t,c=l*.74;for(let f=0;f<t;f++){let u=t>1?f/(t-1):1,h=i*(1/n+(1-1/n)*Math.pow(u,1.5));o(s+f*l,a+i-h,c,h,f)}}fill(t,e,i,n,s,a,o,l,c=1,f=1){let u=this.g,h=rt(a)*s;this.cell(s,i,n,c,t,e,(d,p,m,v,g)=>{h<=g+.02||(u.globalAlpha=Math.min(1,(h-g)*1.4),u.fillStyle=g/s>=f?yn:o,this.rr(u,d+.06*l,p+.06*l,m-.12*l,v-.12*l,.24*l),u.fill())}),u.globalAlpha=1}lean(t){this.g.transform(1,0,-bc,1,bc*t/2,0)}frame(t,e){let i=this.c,n=t.me;if(!(document.body.dataset.screen==="race"&&n&&t.state==="race"&&!t.cut&&!(t.aim>.4))){this.on&&(this.on=!1,i.style.opacity=0);return}this.on||(this.on=!0,i.style.opacity=1);let a=this.D=Math.min(devicePixelRatio||1,2),o=innerWidth,l=innerHeight,c=this.g;(i.width!==Math.round(o*a)||i.height!==Math.round(l*a))&&(i.width=Math.round(o*a),i.height=Math.round(l*a));let f=o<l,u=this.ui.touch,h=Math.min(o/(f?62:100),l/(f?100:56.25)),d=t.lab;c.setTransform(1,0,0,1,0,0),c.clearRect(0,0,i.width,i.height),c.globalAlpha=1,c.textBaseline="alphabetic";let p=1-Math.exp(-e*9);this.v+=(n.v*3.6-this.v)*(1-Math.exp(-e*16)),this.sx+=(-n.lean*1.3*h-this.sx)*p,this.sy+=(Math.max(-.5,Math.min(.5,(n.acc||0)*.02))*h-this.sy)*p;let m=t.shake?(Math.random()-.5)*Math.min(t.shake,1)*h*.5:0,v=(x,b,_)=>c.setTransform(a*_,0,0,a*_,a*(x+this.sx*.6+m),a*(b+this.sy+m)),g=u||f;v(o-(g?20.5*h:32.4*h),g?(f?18:11)*h:l-19.6*h,g?.62:1),this.speed(t,n,h),v(3.6*h,g?(f?18:11)*h:l-15.4*h,g?.62:1),this.arms(t,n,h),c.setTransform(a,0,0,a,a*this.sx*.3,0),d?this.range(t,d,h,o,l,e):this.road(t,n,h,o,f),this.pops(t,h,o,l,e)}speed(t,e,i){let n=rt(this.v/360),s=rt(e.bat/100),a=e.bat<22,o=29*i,l=17*i;this.lean(l),this.tray("spd",i,o,l,c=>{this.slots(c,2*i,1.5*i,25*i,4.2*i,20,i,3.6),this.slots(c,8*i,14.2*i,11.2*i,1.3*i,13,i)}),this.fill(2*i,1.5*i,25*i,4.2*i,20,n,e.boosting?Oa:xn,i,3.6,.84),this.text(String(Math.round(this.v)),27*i,13.1*i,10*i,Fi,{al:"right"}),this.text("KM/H",2*i,13*i,1.75*i,Rs),this.text("\uBC30\uD130\uB9AC",2*i,15.45*i,1.5*i,Rs),this.fill(8*i,14.2*i,11.2*i,1.3*i,13,s,a?yn:e.free>0?Oa:Fi,i),this.text(Math.ceil(e.bat)+"%",26.4*i,15.55*i,1.95*i,a?yn:Fi,{al:"right"})}arms(t,e,i){let n=this.g,s=t.guns,a=m=>this.ui.keyOf2?this.ui.keyOf2(m):"",o=m=>(6.4+m*8.6)*i,l=[12,12,9,9],c=4.6*i,f=2.75*i,u=38*i,h=12.8*i;this.lean(h);let d=t.mslOn;d&&(l[1]=3),this.tray(d?"arm3":"arm",i,u,h,m=>{for(let v=0;v<4;v++)v!==2&&this.slots(m,o(v)-3.7*i,8.3*i,7.6*i,1.3*i,l[v],i)});let p=(m,v)=>{let g=o(m),x=v.col||(v.hot?yn:v.on?xn:Fi),b=v.num!==void 0;n.save(),n.translate(g-(b?(m?1.9:2)*i:0),c),n.strokeStyle=n.fillStyle=x,n.lineWidth=.52*i,n.lineCap=n.lineJoin="round",n.shadowColor=v.on?"rgba(220,245,60,.75)":"rgba(3,6,10,.7)",n.shadowBlur=(v.on?1.4:.7)*i*this.D,n.scale(b?1:1.2,b?1:1.2),v.icon(n,i),n.restore(),b&&this.text(String(v.num),g+(m?.35:.05)*i,c+(m?1.05:.9)*i,(m?2.9:2.4)*i,v.col||(v.num?Fi:yn)),m!==2&&this.fill(g-3.7*i,8.3*i,7.6*i,1.3*i,l[m],v.v,v.bar||x,i),this.ui.touch||this.key(a(v.key),g,11.05*i,i)};{let m=e.bc>=1&&!e.bOn,v=Math.abs(t.t2-(t.bNo??-9))<.28,g=rt(1-(t.t2-(t.bRd??-9))/.45)*(t.t2>=(t.bRd??-9)?1:0);p(0,{v:e.bc,on:m||e.bOn,num:e.bOn?(e.bc*Tf).toFixed(1):m?void 0:((1-e.bc)*Af).toFixed(1),key:"boost",col:v?yn:e.bOn||e.free>0?Oa:m?xn:Rs,bar:v?yn:e.bOn?Oa:m?xn:Fi,icon:(x,b)=>{let _=1+.35*g;x.scale(_,_),x.lineWidth=.62*b;for(let w of[-1.15,-.05,1.05])x.beginPath(),x.moveTo((w-.5)*b,-1.15*b),x.lineTo((w+.45)*b,0),x.lineTo((w-.5)*b,1.15*b),x.stroke()}})}p(1,{v:d?t.msl/3:1-t.reload/Zs,on:t.reload>0,bar:d?xn:void 0,num:t.mslOn?t.msl:void 0,key:"aim",icon:(m,v)=>{m.beginPath(),m.arc(0,0,.95*v,0,7),m.stroke(),m.beginPath();for(let[g,x]of[[1,0],[-1,0],[0,1],[0,-1]])m.moveTo(g*.95*v,x*.95*v),m.lineTo(g*1.6*v,x*1.6*v);m.stroke()}}),p(2,{v:1,on:s.on,key:"fire",icon:(m,v)=>{m.lineWidth=.66*v;for(let[g,x,b]of[[-1.05,-1,1.5],[0,-1.9,1.9],[1.05,-1.5,1]])m.beginPath(),m.moveTo(x*v,g*v),m.lineTo(b*v,g*v),m.stroke()}}),p(3,{v:e.heat,on:e.stealth,hot:!e.stealth&&e.heat<=.18,key:"stealth",icon:(m,v)=>{m.beginPath(),m.moveTo(-1.8*v,0),m.quadraticCurveTo(0,-2.1*v,1.8*v,0),m.quadraticCurveTo(0,2.1*v,-1.8*v,0),m.stroke(),m.beginPath(),m.arc(0,0,.46*v,0,7),m.fill(),e.stealth&&(m.beginPath(),m.moveTo(-1.4*v,1.4*v),m.lineTo(1.4*v,-1.4*v),m.stroke())}})}key(t,e,i,n){let s=this.g,a=/^마우스 (왼쪽|오른쪽|가운데)/.exec(t);if(a){let o=.78*n,l=1.12*n;s.fillStyle="#4a535c",this.rr(s,e-o,i-l,o*2,l*2,o),s.fill(),s.save(),s.clip(),s.fillStyle=xn,a[1]==="\uC67C\uCABD"?s.fillRect(e-o,i-l,o-.08*n,l*.95):a[1]==="\uC624\uB978\uCABD"?s.fillRect(e+.08*n,i-l,o,l*.95):s.fillRect(e-.22*n,i-l*.7,.44*n,l*.7),s.restore();return}this.text(t.replace("\uC67C\uCABD ","").replace("\uC624\uB978\uCABD ",""),e,i+.55*n,1.5*n,Rs,{al:"center"})}road(t,e,i,n,s){let a=this.g,o=this.D,l=t.course,c=l.finish-l.start,f=[[0,"\uC154\uD130 \uACE8\uBAA9"],[.175,"\uACE0\uAC00\uB3C4\uB85C"],[.499,"\uD130\uB110"],[.742,"\uD56D\uAD6C"],[1]],u=rt((e.s-l.start)/c),h=rt((t.rv.s-l.start)/c),d=e===t.riders.A,p=Oa,m=yn,v=a.getTransform(),g=(M,T,R)=>{a.setTransform(o,0,0,o,v.e+M*o,T*o),this.lean(R)};if(!s){let M=46*i,T=5.9*i,R=2.2*i,C=M-4.4*i,k=40;g(n/2-M/2,1.6*i,T),this.tray("crs",i,M,T,I=>this.slots(I,R,1.3*i,C,1.5*i,k,i)),this.fill(R,1.3*i,C,1.5*i,k,u,Fi,i);for(let I=0;I<4;I++){let N=u>=f[I][0]&&(u<f[I+1][0]||I===3);this.text(f[I][1],R+C*f[I][0]+.1*i,4.85*i,1.45*i,N?xn:Rs)}for(let[I,N,B]of[[h,d?m:p,.8],[u,d?p:m,1]])a.save(),a.shadowColor="rgba(0,0,0,.6)",a.shadowBlur=.7*i*o,a.shadowOffsetY=.2*i*o,a.fillStyle=N,this.rr(a,R+C*I-.55*i*B,2.05*i-1.35*i*B,1.1*i*B,2.7*i*B,.4*i),a.fill(),a.restore()}let x=e.s>=t.rv.s,b=Math.abs(e.s-t.rv.s)/Math.max(20,x?t.rv.v:e.v),_=21*i,w=8*i;g(3.6*i,1.6*i,w),this.tray("pos",i,_,w,()=>{});let S=this.text(x?"1":"2",2.6*i,6.55*i,7*i,x?xn:Fi);this.text("/2",2.6*i+S+.3*i,6.55*i,2.1*i,Rs),this.text((x?"+":"\u2212")+b.toFixed(2),19.6*i,6.5*i,2.6*i,x?Fi:yn,{al:"right"}),this.text("\uCC28\uC774",19.6*i,2.9*i,1.35*i,Rs,{al:"right"});let E=t.race,y=Math.floor(E/60)+":"+(E%60).toFixed(2).padStart(5,"0");if(this.bid!==e){this.bid=e;try{this.best=+localStorage.getItem("midnightarc.best."+(d?"A":"B"))||0}catch{this.best=0}}if(g(n-24.6*i,1.6*i,w),this.tray("clk",i,_,w,()=>{}),this.text(y,18.6*i,this.best?4.75*i:5.35*i,3.75*i,Fi,{al:"right"}),this.best){let M=this.best;this.text("\uCD5C\uACE0 "+Math.floor(M/60)+":"+(M%60).toFixed(2).padStart(5,"0"),18.6*i,6.85*i,1.4*i,Rs,{al:"right"})}a.setTransform(v)}range(t,e,i,n,s,a){let o=this.g,l=this.D,c=e.rush;if(!c||c.end)return;if(c.t<0){let m=Math.ceil(-c.t/.74),v=-c.t/.74%1;this.text(String(Math.max(1,m)),n/2,s*.48,(17+7*v*v)*i,Fi,{al:"center",sh:1,sl:bc});return}let f=o.getTransform(),u=34*i,h=c.T-c.t,d=h<10;this.sc=c.t<.1?0:(this.sc||0)+(c.s-(this.sc||0))*Math.min(1,a*16),o.setTransform(l,0,0,l,f.e+(n/2-u/2)*l,1.6*i*l),this.lean(10*i),this.tray("rng",i,u,10*i,m=>{this.slots(m,2.2*i,7.2*i,23.4*i,1.5*i,27,i)}),this.text(Math.round(this.sc).toLocaleString("en"),u/2+.5*i,5.75*i,5.5*i,Fi,{al:"center"}),this.fill(2.2*i,7.2*i,23.4*i,1.5*i,27,h/c.T,d?yn:xn,i),this.text(h.toFixed(1),31.8*i,8.7*i,2.1*i,d?yn:Fi,{al:"right",st:"normal"});let p=t.t2<(e.cT??-9)?0:rt(1-(t.t2-(e.cT??-9))/1.8);if(p>0&&e.cb>1){let m=u+2*i,v=1+.35*Math.max(0,p-.88)/.12;o.translate(m,0),this.tray("cmb",i,10*i,10*i,g=>{this.slots(g,1.6*i,7.1*i,6.9*i,1.5*i,8,i)}),this.text("\xD7"+e.cb,5*i,6*i,4.6*i*v,xn,{al:"center"}),this.fill(1.6*i,7.1*i,6.9*i,1.5*i,8,p,Fi,i)}o.setTransform(f)}pops(t,e,i,n,s){let a=this.g,o=t.pops;if(!(!o||!t.cam)){for(let l=o.length-1;l>=0;l--){let c=o[l];if(c.t+=s,c.t>.8){o.splice(l,1);continue}if(yc.copy(c.p).project(t.cam),yc.z>1)continue;let f=1-(1-Math.min(1,c.t/.18))**3;a.globalAlpha=rt((.8-c.t)/.3),this.text("+"+c.v,(yc.x*.5+.5)*i+(c.x||0)*e,(.5-yc.y*.5)*n-(1+3.6*f+Math.abs(c.x||0)*.35)*e,(2+.16*c.c+1.4*(1-f))*e,c.c>2?xn:Fi,{al:"center",sh:1,sl:bc})}a.globalAlpha=1}}};var Rf="midnightarc.ctl.3",Mc=[["left","\uC67C\uCABD"],["right","\uC624\uB978\uCABD"],["gas","\uAC00\uC18D"],["brake","\uAC10\uC18D"],["boost","\uBD80\uC2A4\uD2B8"],["drift","\uB4DC\uB9AC\uD504\uD2B8"],["lock","\uC608\uAD11\uD0C4 \uC870\uC900"],["fire","\uBC1C\uC0AC"],["aim","\uBBF8\uC0AC\uC77C \uC2A4\uCF54\uD504"],["stealth","\uC2A4\uD154\uC2A4"],["cam","\uC2DC\uC810 \uBC14\uAFB8\uAE30"],["reset","\uB3C4\uB85C\uB85C \uBCF5\uADC0"],["help","\uC870\uC791\uD0A4 \uD45C\uC2DC"]],Py={left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],gas:["KeyW","ArrowUp"],brake:["KeyS","ArrowDown"],boost:["Space",""],drift:["",""],lock:["Mouse0",""],fire:["Mouse2","KeyF"],aim:["KeyE","Mouse1"],stealth:["ShiftLeft","ShiftRight"],cam:["KeyC",""],reset:["KeyR",""],help:["KeyH",""]},Iy={Space:"Space",ShiftLeft:"\uC67C\uCABD Shift",ShiftRight:"\uC624\uB978\uCABD Shift",ControlLeft:"\uC67C\uCABD Ctrl",ControlRight:"\uC624\uB978\uCABD Ctrl",AltLeft:"\uC67C\uCABD Alt",AltRight:"\uC624\uB978\uCABD Alt",ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowUp:"\u2191",ArrowDown:"\u2193",Mouse0:"\uB9C8\uC6B0\uC2A4 \uC67C\uCABD",Mouse1:"\uB9C8\uC6B0\uC2A4 \uAC00\uC6B4\uB370",Mouse2:"\uB9C8\uC6B0\uC2A4 \uC624\uB978\uCABD",Enter:"Enter",Tab:"Tab",Backspace:"Backspace"},fp=r=>r?Iy[r]||r.replace(/^Key|^Digit/,"").replace(/^Numpad/,"\uC22B\uC790\uD310 "):"\uC5C6\uC74C",up=()=>({b:JSON.parse(JSON.stringify(Py)),sens:1,auto:!0,hold:!0,inv:!1}),wc=class{constructor(){this.o=up();try{let t=JSON.parse(localStorage.getItem(Rf));if(t?.b){for(let[e]of Mc)Array.isArray(t.b[e])&&(this.o.b[e]=t.b[e].slice(0,2));for(let e of["sens","auto","hold","inv"])e in t&&(this.o[e]=t[e])}}catch{}this.wait=null}save(){try{localStorage.setItem(Rf,JSON.stringify(this.o))}catch{}this.render(),this.changed?.()}is(t,e){return this.o.b[t].includes(e)}used(t){return Mc.some(([e])=>this.is(e,t))}key(t){return fp(this.o.b[t][0]||this.o.b[t][1])}mount(t){this.el=t,t.addEventListener("click",e=>{let i=e.target.closest("button");!i||this.wait||(i.dataset.a?(this.wait=[i.dataset.a,+i.dataset.i],this.render()):i.dataset.o?(this.o[i.dataset.o]=!this.o[i.dataset.o],this.save()):i.id==="cDef"&&(this.o=up(),this.save()))}),t.addEventListener("input",e=>{if(e.target.id==="cSens"){this.o.sens=+e.target.value,t.querySelector("#cSensN").textContent=Math.round(this.o.sens*100)+"%";try{localStorage.setItem(Rf,JSON.stringify(this.o))}catch{}}}),this.render()}take(t){if(!this.wait)return!1;let[e,i]=this.wait;if(this.wait=null,this.took=performance.now(),t!=="Escape")if(t==="Backspace")this.o.b[e][i]="";else{for(let[n]of Mc)this.o.b[n]=this.o.b[n].map(s=>s===t?"":s);this.o.b[e][i]=t}return this.save(),!0}render(){if(!this.el)return;let t=this.o,e=this.wait,i=(n,s,a,o)=>`<li><span>${s}</span><button type="button" data-o="${n}" aria-pressed="${t[n]}">${t[n]?a:o}</button></li>`;this.el.innerHTML=`<h3>\uC870\uC791\uD0A4</h3><ul class="binds">${Mc.map(([n,s])=>`<li><span>${s}</span>${[0,1].map(a=>{let o=e&&e[0]===n&&e[1]===a;return`<button type="button" data-a="${n}" data-i="${a}" class="${o?"wait":t.b[n][a]?"":"none"}" aria-label="${s} ${a+1}\uBC88 \uD0A4">${o?"\uD0A4\uB97C \uB204\uB974\uC138\uC694":fp(t.b[n][a])}</button>`}).join("")}</li>`).join("")}</ul><ul class="opts">${i("auto","\uC790\uB3D9 \uAC00\uC18D","\uCF1C\uC9D0","\uAEBC\uC9D0")}${i("hold","\uC2A4\uCF54\uD504 \uBC29\uC2DD","\uB204\uB974\uB294 \uB3D9\uC548","\uD55C \uBC88 \uB20C\uB7EC \uC720\uC9C0")}${i("inv","\uC870\uC900 \uC0C1\uD558 \uBC18\uC804","\uCF1C\uC9D0","\uAEBC\uC9D0")}<li><label for="cSens">\uC870\uC900 \uAC10\uB3C4</label><input id="cSens" type="range" min=".3" max="2.5" step=".05" value="${t.sens}"><em id="cSensN">${Math.round(t.sens*100)}%</em></li></ul><p>${t.auto?"\uC790\uB3D9 \uAC00\uC18D\uC744 \uCF1C \uB450\uBA74 \uAC00\uC18D\uD0A4\uB97C \uB204\uB974\uC9C0 \uC54A\uC544\uB3C4 \uB2EC\uB9BD\uB2C8\uB2E4. ":""}\uC2DC\uC810\uC740 \uC22B\uC790 1\uBD80\uD130 3\uC73C\uB85C \uBC14\uB85C \uACE0\uB97C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uCE78\uC744 \uB204\uB978 \uB4A4 Backspace\uB97C \uB204\uB974\uBA74 \uBE44\uC6CC\uC9D1\uB2C8\uB2E4.</p><button type="button" id="cDef">\uCC98\uC74C \uC124\uC815\uC73C\uB85C</button>`}strip(t){let e=[[this.o.auto?null:"gas","\uAC00\uC18D"],["left","\uC870\uD5A5"],["brake","\uAC10\uC18D"],["boost","\uBD80\uC2A4\uD2B8"],["drift","\uB4DC\uB9AC\uD504\uD2B8"],["lock","\uC870\uC900"],["fire","\uC608\uAD11\uD0C4"],["aim","\uBBF8\uC0AC\uC77C \uC2A4\uCF54\uD504"],["stealth","\uC2A4\uD154\uC2A4"],["cam","\uC2DC\uC810"],["help","\uD45C\uC2DC \uB044\uAE30"]].filter(i=>i[0]&&this.o.b[i[0]].some(Boolean));t.innerHTML=e.map(([i,n])=>`<span><kbd>${i==="left"?this.key("left")+" "+this.key("right"):this.key(i)}</kbd>${n}</span>`).join("")+"<span><kbd>Esc</kbd>\uC124\uC815</span>"}};var Jn=Math.PI,Cs=new G,Sc=class{constructor(t){this.c=t,this.g=t.getContext("2d"),this.lk=0,this.on=!1}mark(t){let e=this.c,i=t.cur,n=t.state==="race"&&!t.cut&&t.guns.lock,s=t.state==="race"&&!t.cut&&!t.demo&&i.on;if(!n&&!s){this.on&&(this.on=!1,e.style.display="none");return}this.on=!0,e.style.display="block";let a=Math.min(devicePixelRatio||1,2),o=innerWidth,l=innerHeight,c=this.g;(e.width!==Math.round(o*a)||e.height!==Math.round(l*a))&&(e.width=Math.round(o*a),e.height=Math.round(l*a)),c.setTransform(a,0,0,a,0,0),c.clearRect(0,0,o,l),c.lineCap="butt";let f=Math.min(o,l)/100,u=t.guns,h=u.on,d=t.lk,p="#ff4a58",m="#eef5fa",v=(w,S)=>{c.lineWidth=w+Math.max(2,f*.3),c.strokeStyle="rgba(3,6,10,.55)",c.stroke(),c.lineWidth=w,c.strokeStyle=S,c.stroke()},g=(i.x*.5+.5)*o,x=(.5-i.y*.5)*l,b=s?(t.lensR||0)*l:0,_=b>0?t.zoom:1;if(b>4){let w=b/100,S=(y,M,T)=>{c.beginPath(),c.arc(g,x,y,0,7),c.lineWidth=M,c.strokeStyle=T,c.stroke()},E=c.createRadialGradient(g,x,b*.72,g,x,b);E.addColorStop(0,"rgba(2,4,7,0)"),E.addColorStop(1,"rgba(2,4,7,.62)"),c.fillStyle=E,c.beginPath(),c.arc(g,x,b,0,7),c.fill(),S(b,w*4.2,"rgba(5,8,12,.96)"),S(b*.975,Math.max(1.2,w*1),n?p:"rgba(190,226,242,.85)"),c.strokeStyle=n?p:m,c.lineWidth=Math.max(1.4,w*1.1),c.beginPath();for(let y=0;y<36;y++){let M=y*Math.PI/18,T=y%9?y%3?4:7:0;T&&(c.moveTo(g+Math.cos(M)*b*.95,x+Math.sin(M)*b*.95),c.lineTo(g+Math.cos(M)*(b*.95-T*w),x+Math.sin(M)*(b*.95-T*w)))}for(let[y,M]of[[1,0],[-1,0],[0,1],[0,-1]])c.moveTo(g+y*b*.95,x+M*b*.95),c.lineTo(g+y*b*.52,x+M*b*.52);c.stroke()}if(n&&(Cs.copy(n.p).project(t.cam),Cs.z<1)){let w=g+((Cs.x*.5+.5)*o-g)*_,S=x+((.5-Cs.y*.5)*l-x)*_,E=(n.ref.k?.H?3.4:n.ref.sw===void 0?2.8:2)*f*(1.2+.5*d);c.beginPath();for(let y of[-1,1])c.moveTo(w+y*E*.45,S-E),c.lineTo(w+y*E,S-E*.45),c.lineTo(w+y*E,S+E*.45),c.lineTo(w+y*E*.45,S+E);v(Math.max(1.6,f*.26),h||d>.5?p:m),c.font=`720 ${Math.max(12,1.9*f)}px Arc,KR,sans-serif`,c.textAlign="left",c.textBaseline="middle",c.fillStyle="#fff",c.fillText(Math.round(n.z)+" m",w+E+.8*f,S)}if(s){let w=(i.x*.5+.5)*o,S=(.5-i.y*.5)*l,E=h&&u.n%2?.5:0,y=(1.5-.6*d+E)*f,M=y+1.5*f;c.beginPath();for(let[R,C]of[[1,0],[-1,0],[0,1],[0,-1]])c.moveTo(w+R*y,S+C*y),c.lineTo(w+R*M,S+C*M);v(Math.max(1.8,f*.28),n?p:m),c.fillStyle=n?p:m,c.beginPath(),c.arc(w,S,Math.max(1.4,f*.2),0,7),c.fill(),u.heat>.02&&(c.beginPath(),c.arc(w,S,4.3*f,Math.PI*.5,Math.PI*(.5+2*u.heat)),v(Math.max(1.8,f*.32),u.hot||u.heat>.8?p:"#ffc9a0"));let T=1-(t.t2-t.hitT)/.18;if(T>0){c.globalAlpha=T,c.beginPath();for(let[R,C]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.moveTo(w+R*1.6*f,S+C*1.6*f),c.lineTo(w+R*2.8*f,S+C*2.8*f);v(f*.3,"#fff"),c.globalAlpha=1}}}frame(t,e){let i=t.state==="race"&&!t.cut?rt((t.aim-.25)/.6):0,n=this.c,s=this.g;if(i<=0){this.mark(t);return}this.on||(this.on=!0,n.style.display="block",this.lk=0),this.sz=0;let a=Math.min(devicePixelRatio||1,2),o=innerWidth,l=innerHeight;(n.width!==Math.round(o*a)||n.height!==Math.round(l*a))&&(n.width=Math.round(o*a),n.height=Math.round(l*a)),s.setTransform(a,0,0,a,0,0),s.clearRect(0,0,o,l),s.globalAlpha=1;let c=rt(1-(t.t2-(t.fireT??-9))/.22),f=t.cur.on&&!t.demo,u=f&&t.zoom||1,h=f?(t.cur.x*.5+.5)*o:o/2,d=f?(.5-t.cur.y*.5)*l:l/2,p=f?l*Math.max(.01,t.lensR||0):Math.min(o,l)*.43*(1+(1-i)*.55+c*.035),m=p/100,v=t.tg&&t.tgd<.05,g="#cfeaf5",x="#ff4a58",b=v?x:g,_=(D,F=700)=>s.font=`${F} ${Math.max(11,D*m)}px Arc,KR,sans-serif`;this.lk+=((v?1:0)-this.lk)*(1-Math.exp(-16*e));let w=s.createRadialGradient(h,d,p*.9,h,d,p*(f?1.35:1.9));f?(w.addColorStop(0,"rgba(2,4,7,0)"),w.addColorStop(.22,`rgba(2,4,7,${.5*i})`),w.addColorStop(1,"rgba(2,4,7,0)")):(w.addColorStop(0,"rgba(2,4,7,0)"),w.addColorStop(.105,`rgba(2,4,7,${.62*i})`),w.addColorStop(1,`rgba(2,4,7,${.8*i})`)),s.fillStyle=w,s.fillRect(0,0,o,l),s.globalAlpha=i,s.lineCap="butt";let S=(D,F,H,Y,nt)=>{s.beginPath(),s.arc(h,d,D,F,H),s.lineWidth=Y,s.strokeStyle=nt,s.stroke()};S(p,0,7,m*2.2,"rgba(4,7,11,.95)"),S(p*.985,0,7,Math.max(1,m*.35),"rgba(150,205,228,.55)"),S(p*1.012,Jn*1.1,Jn*1.45,m*.7,"rgba(120,220,255,.35)"),S(p*1.012,Jn*.12,Jn*.42,m*.7,"rgba(255,110,70,.22)"),s.save(),s.translate(h,d),s.beginPath(),s.arc(0,0,p*.965,0,7),s.clip(),s.strokeStyle=g;let E=f?t.cur.x*30:t.ax*57.3;for(let D=-40;D<=40;D+=2){let F=(D-E)*.03-Jn/2;if(Math.abs(F+Jn/2)>.62)continue;let H=D%10?2.6:5.2;s.globalAlpha=i*(1-Math.abs(F+Jn/2)/.62)*.9,s.lineWidth=Math.max(1,m*(D%10?.28:.5)),s.beginPath(),s.moveTo(Math.cos(F)*p*.955,Math.sin(F)*p*.955),s.lineTo(Math.cos(F)*(p*.955-H*m),Math.sin(F)*(p*.955-H*m)),s.stroke()}let y=f?t.cur.y*24:t.ay*57.3;_(3.6,650),s.textBaseline="middle",s.textAlign="right";for(let D=-10;D<=70;D+=5){let F=(y-D)*2.3*m;if(Math.abs(F)>p*.42)continue;s.globalAlpha=i*(1-Math.abs(F)/(p*.42))*.85,s.lineWidth=Math.max(1,m*.35);let H=-p*.8;s.beginPath(),s.moveTo(H,F),s.lineTo(H+(D%10?3:6)*m,F),s.stroke(),D%10===0&&(s.fillStyle=g,s.fillText(D+"\xB0",H-1.6*m,F))}s.globalAlpha=i,s.fillStyle=b,s.beginPath(),s.moveTo(-p*.8+8*m,0),s.lineTo(-p*.8+11*m,-1.7*m),s.lineTo(-p*.8+11*m,1.7*m),s.fill(),s.restore();let M=(5+8*(1-this.lk)+c*7)*m;s.strokeStyle="rgba(8,12,16,.7)";let T=(D,F)=>{s.strokeStyle=F,s.lineWidth=D,s.beginPath();for(let[H,Y]of[[1,0],[-1,0],[0,1]])s.moveTo(h+H*M,d+Y*M),s.lineTo(h+H*p*.6,d+Y*p*.6);s.moveTo(h,d-M),s.lineTo(h,d-M-8*m),s.stroke(),s.lineWidth=D*2.6,s.beginPath();for(let[H,Y]of[[1,0],[-1,0],[0,1]])s.moveTo(h+H*p*.6,d+Y*p*.6),s.lineTo(h+H*p*.78,d+Y*p*.78);s.stroke()};T(m*.9,"rgba(4,8,12,.55)"),T(Math.max(1,m*.36),g),s.lineWidth=Math.max(1,m*.36),s.strokeStyle=g,s.beginPath();for(let D=1;D<=4;D++){let F=(12+D*9.5)*m,H=(D%2?1.5:2.6)*m;s.moveTo(h-H,d+F),s.lineTo(h+H,d+F),s.moveTo(h-F,d-H*.7),s.lineTo(h-F,d+H*.7),s.moveTo(h+F,d-H*.7),s.lineTo(h+F,d+H*.7)}s.stroke(),s.shadowColor=x,s.shadowBlur=6*m,s.fillStyle="#ff5a5f",s.beginPath(),s.arc(h,d,Math.max(1.6,m*.95),0,7),s.fill(),s.shadowBlur=0;let R=t.tgs||[],C=t.cam,k=[];for(let D of R){if(Cs.copy(D.p).project(C),Cs.z>1)continue;let F=h+((Cs.x*.5+.5)*o-h)*u,H=d+((.5-Cs.y*.5)*l-d)*u,Y=D===t.tg||t.tg&&D.ref===t.tg.ref,nt=D.ref.sw===void 0;if(Math.hypot(F-h,H-d)>p*.94){nt&&k.push([F,H]);continue}let K=(nt?9:5)*m*(Y?1.15:1)*rt(70/D.z,.7,1.6)*(f?1.5:1);s.globalAlpha=i*(Y?1:nt?.9:.42),s.strokeStyle=Y&&v?x:nt?"#ffb0a8":g,s.lineWidth=Math.max(1.2,m*(Y?.75:.4));let V=K*.42;s.beginPath();for(let[W,J]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.moveTo(F+W*K,H+J*(K-V)),s.lineTo(F+W*K,H+J*K),s.lineTo(F+W*(K-V),H+J*K);s.stroke(),Y&&(s.fillStyle=s.strokeStyle,s.textAlign="left",_(4.4,760),s.fillText(Math.round(D.z)+" m",F+K+2*m,H-K*.45),_(3.7,600),s.fillText(nt?D.ref.k?.H?"\uCC28\uB7C9":D.ref.c?"\uBD09\uC1C4 \uAC8C\uC774\uD2B8":"\uC800\uACA9 \uB4DC\uB860":"\uAC10\uC2DC \uB4DC\uB860",F+K+2*m,H+K*.45))}s.globalAlpha=i,s.fillStyle=x;for(let[D,F]of k){let H=Math.atan2(F-d,D-h);s.save(),s.translate(h+Math.cos(H)*p*.88,d+Math.sin(H)*p*.88),s.rotate(H),s.beginPath(),s.moveTo(4.5*m,0),s.lineTo(-2*m,-3.4*m),s.lineTo(-.6*m,0),s.lineTo(-2*m,3.4*m),s.fill(),s.restore()}let I=10,N=Jn*.13,B=Jn*.37,O=(B-N)/I,U=t.mslOn&&!t.msl?0:rt(1-(t.reload||0)/Zs)*I;for(let D=0;D<I;D++){let F=B-(D+.5)*O;S(p*.925,F-O*.34,F+O*.34,3.2*m,D<U?g:"rgba(180,205,220,.20)")}let P=t.t2<(t.hitT??-9)?0:1-(t.t2-(t.hitT??-9))/.38;if(P>0){s.globalAlpha=i*P,s.strokeStyle="#fff",s.lineWidth=m*1.1;let D=(5+6*(1-P))*m,F=D+5*m;s.beginPath();for(let[H,Y]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.moveTo(h+H*D,d+Y*D),s.lineTo(h+H*F,d+Y*F);s.stroke()}s.globalAlpha=1}};async function dp(r,t,e,i={}){let n=new Bl(t,e),s=i.mat||1024,a={T:n.T,strips:{},bike:{}},o=(c,f)=>Promise.all(c.map(f)),l=[];if(l.push(o(rf,c=>n.img("m/"+c+"_c.webp")).then(c=>{a.mA=Aa(r,c,s,s,!0)}),o(rf,c=>n.img("m/"+c+"_n.webp")).then(c=>{a.mN=Aa(r,c,s,s,!1)}),o(Lr,c=>n.img("c/"+c+"_l.webp")).then(c=>{a.lmA=Aa(r,c,768,768,!1,!1)}),o(Lr,c=>n.img("c/"+c+"_d.webp")).then(c=>{a.lmD=Aa(r,c,384,384,!1,!1)})),l.push(...Lr.map(c=>n.pack("c/"+c+".bin").then(f=>{a.strips[c]=f})),n.tex("atlas",{srgb:1,clamp:1,an:8}),n.tex("boomA",{clamp:1,an:1}),n.tex("boomB",{clamp:1,an:1}),n.tex("boomF",{clamp:1,an:1}),n.bin("props.bin").then(Fd).then(c=>{a.props=c}),n.json("atlas.json").then(c=>{a.cells=c;let f=c.man;a.cell=new ne(f[0]/4096,1-(f[1]+f[3])/4096,f[2]/4096,f[3]/4096)})),i.bikes!==!1){for(let c of["E","S"])l.push(n.bin(c+"_geo.bin").then(Wd).then(f=>{a.bike[c]=f}),...["Pc","Mc"].map(f=>n.tex(c+f,{srgb:1})),...["Pn","Po","Mn","Mo"].map(f=>n.tex(c+f)));if(l.push(n.tex("tyre_n"),n.tex("tyre_r")),a.rider={},i.riders!==!1){for(let c of["RA","RB"])l.push(n.bin(c+".bin").then(Hd).then(f=>{a.rider[c]=f}),n.tex(c+"c",{srgb:1}),n.tex(c+"n"),n.tex(c+"o"));l.push(n.tex("hair"))}}return l.push(Od(r,n,s<1024).then(c=>{a.road=c})),await Promise.all(l),a}var Ec=r=>{let t=Math.floor(r/60),e=r%60;return t+":"+e.toFixed(2).padStart(5,"0")};var pp={1:["c01",.5,.6,.8,0],2:["c02",.52,.5,.84,1],3:["c03",.56,.54,.62,1],4:["c04",.36,.46,.66,0],5:["c05",.46,.48,.7,0],6:["c06",.55,.52,.66,1],7:["c07",.44,.46,.66,0],8:["c08",.62,.52,.8,0],9:["c09",.56,.46,.66,1],10:["c10",.4,.56,.6,0],12:["c12",.38,.56,.6,1]},Ly=[[[-3,17],[33,29],[39,61],[-3,47]],[[-3,20],[26,31],[36,68],[-3,55]],[[-3,20],[36,31],[44,76],[-3,60]]],Tc=class{constructor(){this.el={};for(let t of document.querySelectorAll("[id]"))this.el[t.id]=t;this.c={},this.toasts=[],this.touch=matchMedia("(pointer:coarse)").matches}set(t,e){this.c[t]!==e&&(this.c[t]=e,this.el[t].textContent=e)}sty(t,e,i){let n=t+e;this.c[n]!==i&&(this.c[n]=i,this.el[t].style.setProperty(e,i))}cls(t,e,i){let n=t+"."+e;this.c[n]!==!!i&&(this.c[n]=!!i,this.el[t].classList.toggle(e,!!i))}screen(t){document.body.dataset.screen=t}async clips(t,e,i){this.cl=this.cl||{},await Promise.all(e.map(async n=>{try{let s=await fetch(t+n+".mp4");if(!s.ok)throw Error(s.status);this.cl[n]=URL.createObjectURL(await s.blob())}catch(s){console.warn("clip",n,s.message)}i&&i()}))}say(t,e=this.lines[t],i=2.9,n=!1){let s=this.el.say,a=this.el.sayV,o=e[0]==="A",l=pp[t]||pp[3],c=this.cl?.[l[0]];if(clearTimeout(this.sT),s.className="",c){a.src!==c&&(a.src=c);try{a.currentTime=0}catch{}a.loop=!0,a.play().catch(()=>{})}this.el.sayName.textContent=o?"NEMU":"AKANE",this.el.sayText.textContent=e[2],this.el.sayJ.textContent=e[1].replace(/……/g,"\u2026"),s.offsetWidth,this.shard(t,l,o,n),s.className=`on ${o?"a":"b"}${n?" page":""}`,this.balloon(t,o),this.sT=setTimeout(()=>this.hush(),i*1e3)}shard(t,e,i,n){let s=innerWidth,a=innerHeight,o=s<a,l=Ly[n?2:e[4]||0],c=o?1.45:1,f=l.map(([nt,et])=>[(i?100-nt*c:nt*c)*s/100,(o?et*.55+6:et)*a/100]),[u,h,d,p]=f,m=nt=>"M"+nt.map(et=>et[0].toFixed(1)+" "+et[1].toFixed(1)).join("L")+"Z",v=i?-1:1,g=Math.min(s/100,a/56.25),x=this.el.sayV;this.el.sayK.setAttribute("d",m([[u[0],u[1]-g*1],[h[0]+v*g*1.6,h[1]-g*1.5],[d[0]+v*g*3.4,d[1]+g*2.6],[p[0],p[1]+g*2]])),this.el.sayC.setAttribute("d",m([[u[0],u[1]+g*4],[h[0]+v*g*1,h[1]+g*3],[d[0]+v*g*5.2,d[1]+g*3.8],[p[0],p[1]+g*.9]])),this.el.sayE.setAttribute("d",m(f));let b=f.map(nt=>Math.min(s,Math.max(0,nt[0]))),_=f.map(nt=>nt[1]),w=Math.min(...b),S=Math.max(...b),E=Math.min(..._),y=Math.max(..._),M=(w+S)/2+v*(S-w)*.1,T=(h[1]+d[1]+(u[1]+p[1]))/4,R=e[3],C=Math.max((S-w)/R,(y-E)*2),k=C/2,I=Math.min(w,Math.max(S-C,M-e[1]*C)),N=Math.min(E,Math.max(y-k,T-e[2]*k));x.style.cssText=`width:${C}px;height:${k}px;left:${I}px;top:${N}px;clip-path:polygon(${f.map(nt=>(nt[0]-I).toFixed(1)+"px "+(nt[1]-N).toFixed(1)+"px").join(",")})`;let B=this.el.sayJ,O=this.el.sayName,U=this.el.sayP,P=(nt,et,K)=>[nt[0]+(et[0]-nt[0])*K,nt[1]+(et[1]-nt[1])*K],D=(nt,et,K,V,W)=>{nt.style.left=et[0]+"px",nt.style.top=et[1]+"px",nt.style.transform=`translate(${V}%,${W}%) rotate(${K}deg)`},F=(nt,et)=>Math.atan2((et[1]-nt[1])*v,Math.abs(et[0]-nt[0]))*57.3;B.style.transformOrigin=i?"0 100%":"100% 100%",D(B,P(u,h,.99),F(u,h),i?0:-100,-82);let H=P(p,d,.1);O.style.transformOrigin=i?"100% 0":"0 0",D(O,[i?s-g*2.4:g*2.4,H[1]+g*.4],F(p,d),i?-100:0,-20);let Y=P(p,d,.62);U.style.left=Y[0]+"px",U.style.top=Y[1]+g*2.2+"px"}balloon(t,e){let i=this.el.sayP,n=i.offsetWidth,s=i.offsetHeight,a=this.el.sayB,o=n*.5,l=s*.5,c=26,f=[],u=t*97.13,h=()=>(u=(u*16807+11)%2147483647)/2147483647,d=e?-Math.PI*.3:-Math.PI*.7,p=0;for(let m=0;m<c*2;m++){let v=m/c*Math.PI-Math.PI,g=m%2?1:1.17+h()*.13,x=Math.cos(v),b=Math.sin(v),_=Math.pow(Math.pow(Math.abs(x),3)+Math.pow(Math.abs(b),3),-1/3);if(f.push([o+x*_*o*g,l+b*_*l*(g+(m%2?0:.1)),v]),!p&&v>=d){p=1;let w=Math.min(n,s),S=Math.cos(d),E=Math.sin(d),y=[o+S*o*1.02,l+E*l*1.02],M=(T,R)=>[y[0]+S*w*T-E*w*R,y[1]+E*w*T+S*w*R];f.pop(),f.push(M(0,-.3),M(.55,-.02),M(.42,-.16),M(1.15,.1),M(.5,.12),M(.6,.02),M(0,.26))}}a.setAttribute("viewBox",`0 0 ${n} ${s}`),a.firstElementChild.setAttribute("d","M"+f.map(m=>m[0].toFixed(1)+" "+m[1].toFixed(1)).join("L")+"Z")}hush(){clearTimeout(this.sT),this.el.say.className&&(this.el.say.classList.add("off"),this.el.say.classList.remove("on")),setTimeout(()=>{this.el.say.classList.contains("on")||this.el.sayV.pause()},260)}place(t,e){let i=this.el.place;clearTimeout(this.pT),this.el.placeA.textContent=t,this.el.placeB.textContent=e,i.classList.remove("on"),i.offsetWidth,i.classList.add("on"),this.pT=setTimeout(()=>i.classList.remove("on"),2600)}insert(t,{subs:e=[],keep:i=!1,fill:n=!0,end:s}={}){let a=this.el.ins,o=this.el.insV,l=this.cl?.[t],c=this.insId=(this.insId||0)+1,f=()=>{c===this.insId&&(this.insId++,clearInterval(this.iI),i||a.classList.remove("on"),this.el.insT.textContent="",this.insOn=!1,s&&s())};if(!l){this.insOn=!1,s&&s();return}this.insOn=!0,a.classList.toggle("fill",n),this.el.insT.textContent="",o.src!==l&&(o.src=l);try{o.currentTime=0}catch{}let u=()=>{c===this.insId&&a.classList.add("on")};o.requestVideoFrameCallback?o.requestVideoFrameCallback(u):o.addEventListener("playing",u,{once:!0}),o.onended=f,o.onerror=f,o.play().catch(f),clearInterval(this.iI),this.iI=setInterval(()=>{let h="";for(let d of e)o.currentTime>=d[0]&&(h=typeof d[1]=="number"?this.lines[d[1]][2]:d[1],d.done||(d.done=1,d[2]&&d[2]()));this.el.insT.textContent!==h&&(this.el.insT.textContent=h)},60),clearTimeout(this.iT),this.iT=setTimeout(()=>{c===this.insId&&!o.ended&&o.paused&&f()},9e3)}insOff(){this.insId=(this.insId||0)+1,clearInterval(this.iI),this.insOn=!1,this.el.ins.classList.remove("on"),this.el.insT.textContent="",this.el.insV.pause()}warn(t,e){let i=this.el.warn;if(clearTimeout(this.wT),!t){i.classList.remove("on");return}this.el.warnA.textContent=t,this.el.warnB.textContent=e,i.classList.remove("on"),i.offsetWidth,i.classList.add("on"),this.wT=setTimeout(()=>i.classList.remove("on"),3e3)}view(t,e){document.body.dataset.view=t;let i=["\uCD94\uACA9","\uCE21\uBA74 \uB9C8\uC6B4\uD2B8","\uC804\uC9C0\uC801"],n=document.querySelector("#pView");n&&(n.textContent="\uC2DC\uC810 "+i[t]);let s=document.querySelector("#views");[...s.children].forEach((a,o)=>a.classList.toggle("on",o===t)),!e&&(s.classList.add("on"),clearTimeout(this.vT),this.vT=setTimeout(()=>s.classList.remove("on"),1700))}toast(t,e=""){let i=document.createElement("div");i.innerHTML="<b></b><i></i>",i.firstChild.textContent=t,i.lastChild.textContent=e;for(let n of[...this.el.toasts.children])n.firstChild.textContent.replace(/[\d.]+/g,"")===t.replace(/[\d.]+/g,"")&&n.remove();for(this.el.toasts.prepend(i);this.el.toasts.children.length>2;)this.el.toasts.lastChild.remove();setTimeout(()=>i.remove(),1500)}hint(t,e,i=6){this.el.hintT.textContent=e,this.el.hintK.textContent=this.touch?{aim:"\uC870\uC900",Shift:"\uBD80\uC2A4\uD2B8",Space:"\uB4DC\uB9AC\uD504\uD2B8",Q:"\uC2A4\uD154\uC2A4"}[t]:this.keyOf?this.keyOf(t):t,this.el.hint.classList.add("on"),clearTimeout(this.hT),this.hT=setTimeout(()=>this.el.hint.classList.remove("on"),i*1e3)}count(t){let e=this.el.count;e.textContent=t,e.classList.remove("go"),e.offsetWidth,e.classList.add("go")}pain(t){this.pg=t,this.cls("pain","on",!!t),t&&(this.el.painK.textContent=this.touch?"\uD654\uBA74\uC744 \uB204\uB974\uC138\uC694":this.keyOf?this.keyOf("Space"):"Space")}frame(t){let e=t.me,i=t.rv,n=t.course,s=t.state==="race";if(!e)return;let a=n.finish-n.start,o=rt((e.s-n.start)/a),l=rt((i.s-n.start)/a);this.set("spd",String(Math.round(e.v*3.6)));let c=Math.ceil(e.bat);this.set("batN",c+"%"),this.sty("batF","transform",`scaleX(${(e.bat/100).toFixed(3)})`),this.cls("bat","low",e.bat<22),this.cls("bat","free",e.free>0);let f=e.s>=i.s;this.set("pos",f?"1":"2");let u=Math.abs(e.s-i.s)/Math.max(20,f?i.v:e.v);if(this.set("gap",(f?"+":"\u2212")+u.toFixed(2)+"\uCD08"),this.set("time",Ec(t.race)),this.sty("pMe","left",(o*100).toFixed(2)+"%"),this.sty("pRv","left",(l*100).toFixed(2)+"%"),this.sty("heatF","transform",`scaleX(${e.heat.toFixed(3)})`),this.cls("heat","on",e.stealth),this.cls("hud","dim",e.stealth),this.cls("hud","cut",!!t.cut||!s),this.cls("lock","on",s&&t.lockS>.12&&!e.stealth&&!t.cut),t.lockS>.12&&(this.sty("lockF","transform",`scaleX(${rt(t.lockS).toFixed(3)})`),this.cls("lock","hot",t.lockS>.78)),this.cls("hud","scope",s&&t.aim>.4),this.pg){let h=this.pg,d=rt((h.next-t.t)/h.per,-.3,1.2);this.sty("painO","transform",`scale(${(1+Math.max(0,d)*1.15).toFixed(3)})`),this.sty("painI","transform",`scale(${(.35+.65*h.hit/h.n).toFixed(3)})`),this.set("painN",h.hit+" / "+h.n),this.cls("pain","near",Math.abs(h.next-t.t)<.2)}}result(t){let e=this.el,i=t.rank===1,n=t.id==="A";this.screen("result"),e.rRank.textContent=i?"1\uC704":"2\uC704",e.rTitle.textContent=t.bond>1?"\uB458 \uB2E4 \uD1B5\uACFC\uD588\uB2E4":i?"\uBB38\uC774 \uC5F4\uB838\uB2E4":"\uD55C \uBF18 \uB2A6\uC5C8\uB2E4",e.rLine.textContent=i?n?"\u304A\u3084\u3059\u307F, \uB124\uBB34.":"\u304A\u3084\u3059\u307F, \uC544\uCE74\uB124.":n?"\uC544\uCE74\uB124\uAC00 \uBA3C\uC800 \uB3C4\uCC29\uD588\uC2B5\uB2C8\uB2E4.":"\uB124\uBB34\uAC00 \uBA3C\uC800 \uB3C4\uCC29\uD588\uC2B5\uB2C8\uB2E4.";let s=[["\uAE30\uB85D",Ec(t.time)],["\uC0C1\uB300\uC640 \uCC28\uC774",(i?"+":"\u2212")+t.gap.toFixed(2)+"\uCD08"],["\uCD5C\uACE0 \uC18D\uB3C4",Math.round(t.top)+" km/h"],["\uB0A8\uC740 \uBC30\uD130\uB9AC",Math.ceil(t.bat)+"%"],["\uADFC\uC811 \uD68C\uD53C",t.near+"\uD68C"],["\uACA9\uD30C",t.kills+"\uAE30"]];e.rRows.innerHTML="";for(let[o,l]of s){let c=document.createElement("div");c.innerHTML="<dt></dt><dd></dd>",c.firstChild.textContent=o,c.lastChild.textContent=l,e.rRows.append(c)}let a=null;try{let o="midnightarc.best."+t.id;a=+localStorage.getItem(o)||null,(!a||t.time<a)&&localStorage.setItem(o,t.time)}catch{}e.rBest.textContent=a?t.time<a?`\uAC1C\uC778 \uAE30\uB85D \uAC31\uC2E0 (\uC774\uC804 ${Ec(a)})`:`\uAC1C\uC778 \uAE30\uB85D ${Ec(a)}`:"\uCCAB \uC644\uC8FC \uAE30\uB85D"}};var mp={motA:4,motB:4,scrape:2.1,race:120},Dy=60.952375,Ny=["click","title","gun1","gun2","gun3","gun4","gun5","gun6","guntail","hitm1","hitm2","hitm3","hitm4","hurt1","hurt2","hurt3","boom1","boom2","boom3","boomfar","crash","bolt","hop1","hop2","hop3","hop4","hop5","boost","crack","wsheet1","wsheet2","wsheet3","wpost1","wpost2","wpost3","wcrib1","wcrib2","wcrib3","wheap1","wheap2","wheap3","wfall1","wfall2","wfall3","heart","ignite","impact","land","riser","shot","launch","stick","stealth","thunder1","thunder2","tick","whoosh","v01","v02","v03","v04","v05","v06","v07","v08","v09","v10","v12"],Cf={wsheet:3,wpost:3,wcrib:3,wheap:3,wfall:3,hop:5,gun:6,hitm:4,hurt:3,boom:3},gp={hop:0,whoosh:.22,land:.45,scrape:.3,impact:.9,riser:.5,tick:.7,bolt:.8,hitm:1.5,gun:1,guntail:.6,shot:2,launch:1.35,stick:1.7,boom:1.3,crash:1,hurt:1.3,boost:.9,wsheet:1.9,wpost:2,wcrib:.8,wheap:.62,wfall:.62,crack:1.1,thunder1:.35,thunder2:.35,stealth:.8},vp={gun:.085,wsheet:.05,wpost:.05,wcrib:.05,wheap:.05,wfall:.5,whoosh:.45,land:.35,scrape:.6,crack:.2,boom:.07,hitm:.09,impact:.05,crash:.25,boost:.25,bolt:.12},xp=[[.72,1100],[1.12,2300],[.4,620],[.54,800]],ky={launch:1,stick:1,wsheet:1,wpost:1,boom:1,shot:1,hurt:1,crash:1,guntail:1},Ac=class{constructor(){this.ready=!1,this.buf={},this.vol=1,this.want=null}async init(t){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});e.resume();let i=(m,v)=>{let g=e.createGain();return g.gain.value=m,g.connect(v),g},n=e.createDynamicsCompressor();n.threshold.value=-3,n.knee.value=2,n.ratio.value=16,n.attack.value=.001,n.release.value=.09,n.connect(e.destination),this.master=i(this.vol*.8,window.__nolim?e.destination:n),this.mlp=e.createBiquadFilter(),this.mlp.type="lowpass",this.mlp.frequency.value=2e4,this.mus=i(.42,this.master),this.mlp.connect(this.mus),this.sfx=i(1,this.master),this.last={},this.took={};let s=e.createWaveShaper(),a=new Float32Array(1025);for(let m=0;m<1025;m++){let v=m/512-1;a[m]=Math.tanh(v*1.7)/Math.tanh(1.7)}s.curve=a;let o=e.createBiquadFilter();o.type="lowshelf",o.frequency.value=105,o.gain.value=3.5;let l=e.createBiquadFilter();l.type="peaking",l.frequency.value=2300,l.Q.value=.8,l.gain.value=2.5,this.gunB=i(1.05,s),s.connect(o),o.connect(l),l.connect(i(.7,this.master));let c=e.createBiquadFilter();c.type="lowshelf",c.frequency.value=130,c.gain.value=7;let f=e.createWaveShaper(),u=new Float32Array(2049);for(let m=0;m<2049;m++){let v=(m/1024-1)*1;u[m]=Math.tanh(v*3.2)}f.curve=u,this.bang=i(1.7,c),c.connect(f),f.connect(i(1.3,this.master));let h=Math.floor(e.sampleRate*2.2),d=e.createBuffer(2,h,e.sampleRate);for(let m=0;m<2;m++){let v=d.getChannelData(m),g=0;for(let x=0;x<h;x++){let b=x/e.sampleRate;g+=(Math.random()*2-1-g)*(.55*Math.exp(-b*1.4)+.05),v[x]=g*Math.exp(-b*3.1)*(x<900?x/900:1)}}this.cv=e.createConvolver(),this.cv.buffer=d,this.wet=i(0,this.master),this.cv.connect(this.wet),this.send=i(1,this.cv);let p=async m=>{try{let v=await fetch(t+m+".mp3"),g=await v.arrayBuffer();this.buf[m]=await e.decodeAudioData(g)}catch(v){console.warn("audio",m,v.message)}};await Promise.all(["click","title"].map(p)),this.want==="title"&&this.music("title"),await Promise.all([...Object.keys(mp),...Ny].filter(m=>!this.buf[m]).map(p)),this.ready=!0,this.mk(),this.want&&this.music(this.want)}loop(t,e,i=0){let n=this.ctx,s=this.buf[t];if(!s)return null;let a=n.createBufferSource();a.buffer=s,a.loop=!0,a.loopStart=.12,a.loopEnd=.12+mp[t];let o=n.createGain();return o.gain.value=0,a.connect(o),o.connect(e),a.start(0,.12+i),{s:a,g:o}}mk(){let t=this.ctx,e=this.bus=t.createGain();e.gain.value=0,this.blp=t.createBiquadFilter(),this.blp.type="lowpass",this.blp.frequency.value=700,e.connect(this.blp),this.dk=t.createGain(),this.blp.connect(this.dk),this.dk.connect(this.sfx),this.dk.connect(this.send),this.L={};for(let n of["motA","motB","scrape"])this.L[n]=this.loop(n,e,n==="rain"?2:0);let i=this.rp=t.createPanner();i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=5,i.rolloffFactor=1.25,i.connect(this.blp),this.Q={motA:this.loop("motA",i,1.3),motB:this.loop("motB",i,1.1)}}set(t,e,i=.05){t&&t.setTargetAtTime(e,this.ctx.currentTime,i)}update(t){if(!this.ready)return;let e=this.L,i=(_,w,S)=>this.set(_,w,S),n=rt(t.v/92),s=t.id==="A"?"motA":"motB",a=t.id==="A"?"motB":"motA",o=t.state==="race"||t.state==="finish"||t.state==="grid"||t.state==="menu",l=t.zone===2,c=t.zone===4,f=ae(.55,1,rt((t.ts-.25)/.75)),u=xp[t.view]||xp[0];i(this.bus.gain,o?t.state==="menu"?0:u[0]:0,.12);let h=.35+.65*t.thr;e[s]&&(i(e[s].g.gain,(.16+.34*n*h+(t.boost?.16:0))*(t.stealth?.32:1)*(t.air?1.1:1)),i(e[s].s.playbackRate,(.42+n*1.72+(t.boost?.1:0)+(t.air?.1:0))*f,.06)),e[a]&&i(e[a].g.gain,0),i(e.tyre?.g.gain,t.air||t.state==="menu"?0:(.01+.05*n*(l?.45:1)*(1+t.pud*.7))*(n>.01?1:0)),i(e.tyre?.s.playbackRate,(.7+n*.75)*f),i(e.room?.g.gain,t.lab?.1:0,.5),i(e.wind?.g.gain,(t.lab?.25:1)*(n*n*.1+(t.air?.05:0))),i(e.wind?.s.playbackRate,(.7+n*.7)*f),i(e.rain?.g.gain,0,t.state==="race"?2.5:.08),i(e.rain?.s.playbackRate,f),i(e.scrape?.g.gain,t.scr?.03:0,t.scr?.3:.06),i(e.skid?.g.gain,(t.air,0),.035),i(e.skid?.s.playbackRate,(.8+.34*n+.16*t.slide)*f,.05),i(e.scrape?.s.playbackRate,.62*f),i(this.wet.gain,l?.1:c?.08:.02,.2),i(this.blp.frequency,t.pain>.05?ae(700,300,t.pain):u[1]*ae(.55,1,rt((t.ts-.3)/.7))*(t.stealth?.6:1)*(.75+.35*n),.06),i(this.mlp.frequency,t.pain>.05?ae(4e3,420,t.pain):t.ts<.7?1500:2e4,.09),i(this.mus.gain,t.state==="paused"?.1:t.stealth?.3:this.gf?.27:.42,.12),this.dk&&i(this.dk.gain,this.gf?.72:1,.1),this.ms&&i(this.ms.playbackRate,1);let d=t.rv,p=d.pan*1.4,m=Math.sin(p)*d.d,v=-Math.cos(p)*d.d,g=this.rp;g.positionX?(i(g.positionX,m),i(g.positionZ,v)):g.setPosition(m,0,v);let x=rt(d.v/92),b=rt(1-d.ap*Math.sign(-v)*-1/343,.75,1.3);for(let _ of["motA","motB"])this.Q[_]&&(i(this.Q[_].g.gain,_===a?.75:0),i(this.Q[_].s.playbackRate,(.42+x*1.72)*b*f));this.Q.tyre&&i(this.Q.tyre.g.gain,.5*x)}duck(t,e,i){let n=this.ctx.currentTime;for(let s of i?[this.dk,this.mus,this.gunB]:[this.dk,this.mus])if(s){let a=s.gain,o=s===this.mus?.42:s===this.gunB?.9:1;a.cancelScheduledValues(n),a.setTargetAtTime(o*t,n,.012),a.setTargetAtTime(o,n+e,.2)}}firing(t){!this.ready||t===!!this.gf||(this.gf=t,t||(this.play("guntail",{gain:.75}),this.duck(.55,.1)))}play(t,e={}){if(!this.ready||gp[t]===0)return;let i=this.ctx,n=i.currentTime;if(vp[t]&&n-(this.last[t]??-9)<vp[t])return;let s=t==="boom"&&n-(this.last[t]??-9)<.65?.55:1;this.last[t]=n;let a=t;if(t==="boom"&&(e.far||0)>230)t="boomfar";else if(Cf[t]){let u=1+Math.floor(Math.random()*Cf[t]);u===this.took[t]&&(u=u%Cf[t]+1),this.took[t]=u,t+=u}if(!this.buf[t])return;a==="boom"?this.duck(.2,.38,1):ky[a]&&(e.gain??1)>.5&&this.duck(a==="hurt"?.25:.5,a==="hurt"?.45:.16);let o=i.createBufferSource(),l=i.createGain(),c=i.createStereoPanner?i.createStereoPanner():null;o.buffer=this.buf[t],o.playbackRate.value=(e.rate||1)*(.97+Math.random()*.06),l.gain.value=(e.gain??1)*.85*(gp[a]??1)*s,o.connect(l);let f=a==="gun"?this.gunB:a==="boom"||a==="crash"||a==="wsheet"||a==="wpost"||a==="wcrib"?this.bang:this.sfx;if(c?(c.pan.value=e.pan||0,l.connect(c),c.connect(f),c.connect(this.send)):l.connect(f),o.start(),a==="gun"){let u=i.currentTime+.05;l.gain.setTargetAtTime(0,u,.022),o.stop(u+.16)}else e.dur&&(l.gain.setTargetAtTime(0,i.currentTime+e.dur,.05),o.stop(i.currentTime+e.dur+.3))}heart(t){clearInterval(this.hi),t&&(this.hi=setInterval(()=>this.play("heart",{gain:.55}),940))}calm(){if(this.ctx){if(this.heart(!1),this.firing(!1),this.vo)try{this.vo.stop()}catch{}this.bus&&(this.bus.gain.cancelScheduledValues(this.ctx.currentTime),this.set(this.bus.gain,0,.08))}}click(){let t=this.ctx;if(!t||!this.buf.click||t.state!=="running")return;let e=t.createBufferSource(),i=t.createGain();e.buffer=this.buf.click,i.gain.value=.95,e.connect(i),i.connect(this.master),e.start()}voice(t){if(!this.ready||!this.buf[t])return 0;let e=this.ctx,i=e.currentTime,n=this.buf[t],s=e.createBufferSource(),a=e.createGain();if(this.vo)try{this.vo.stop()}catch{}this.vo=s,s.buffer=n,a.gain.value=1.35,s.connect(a),a.connect(this.sfx),s.start();let o=i+n.duration;for(let[l,c,f]of[[this.dk,.42,1],[this.mus,.2,.42]])if(l){let u=l.gain;u.cancelScheduledValues(i),u.setTargetAtTime(c,i,.05),u.setTargetAtTime(f,o,.22)}return n.duration}music(t){if(this.want=t,!this.ready&&!(t==="title"&&this.buf.title)){t!=="title"&&this.ctx&&this.stopM(.3);return}let e=this.ctx,i=e.currentTime;if(t==="race"){this.stopM(.05);let n=e.createBufferSource(),s=e.createGain();if(n.buffer=this.buf.race,!n.buffer)return;n.loop=!0,n.loopStart=.12,n.loopEnd=120.12,n.connect(s),s.connect(this.mlp),s.gain.value=1,n.start(0,.026),this.ms=n,this.mg=s}else if(t==="title"){if(this.mt)return;this.stopM(1.2);let n=e.createBufferSource(),s=e.createGain();if(n.buffer=this.buf.title,!n.buffer)return;n.loop=!0,n.loopStart=.12,n.loopEnd=.12+Dy,s.gain.value=0,s.gain.setTargetAtTime(.3,i,.7),n.connect(s),s.connect(this.master),n.start(0,.12),this.ms=n,this.mg=s,this.mt=1}else this.stopM(t==="end"?2.4:.4)}stopM(t){if(this.mt=0,this.ms){let e=this.ms;this.mg.gain.setTargetAtTime(0,this.ctx.currentTime,t/3),e.stop(this.ctx.currentTime+t+.5),this.ms=null}}mute(t){this.vol=t?0:1,this.master&&this.set(this.master.gain,this.vol*.8,.03)}pause(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}};var Cc=(r,t=0,e=1)=>r<t?t:r>e?e:r,yp=r=>1-Math.pow(1-Cc(r),4),ji=(r,t)=>`<b class="${r}">${r==="a"?"\uB124\uBB34":"\uC544\uCE74\uB124"}</b>${t}`,Rc=(r,t,e)=>`<span>${r}</span><strong>${t}<i>${e}</i></strong>`,Fy=[[6.55,12.1,"name l","SOMNUS",{d:-3}],[6.75,12.1,"name r","EMBER",{d:3}],[8.25,12.1,"who l","\uB124\uBB34, \uC800\uACA9\uC218",{d:-2}],[8.45,12.1,"who r","\uC544\uCE74\uB124, \uC8FC\uC790",{d:2}],[8.75,12.1,"cell l c0",Rc("\uCD5C\uACE0\uCD9C\uB825","248","kW"),{}],[8.95,12.1,"cell r c0",Rc("\uCD5C\uACE0\uCD9C\uB825","320","kW"),{}],[9.25,12.1,"cell l c1",Rc("\uCD5C\uACE0\uC18D\uB3C4","312","km/h"),{}],[9.45,12.1,"cell r c1",Rc("\uCD5C\uACE0\uC18D\uB3C4","335","km/h"),{}],[1.25,2,"say",ji("b","\uAE68\uC5B4 \uC788\uC5B4?")],[2.1,2.95,"say",ji("a","\u2026\u2026\uC790\uACE0 \uC788\uC5C8\uC5B4.")],[3.05,4.75,"say",ji("b","\uB4A4\uCABD, \uAEBC\uC9C0\uACE0 \uC788\uC5B4.")],[9.77,10.75,"say",ji("b","\uAE68\uC5B4 \uC788\uC5B4?")],[10.85,12,"say",ji("a","\u2026\u2026\uC790\uACE0 \uC788\uC5C8\uC5B4.")],[12.27,14.2,"say",ji("b","\uB4A4\uCABD, \uAEBC\uC9C0\uACE0 \uC788\uC5B4.")],[21.1,22.1,"say",ji("b","\uAE38\uC774 \uC5C6\uB294\uB370.")],[22.16,23.4,"say",ji("a","\uADF8\uB7FC, \uB0A0\uAE4C.")],[27.19,28.15,"say",ji("a","\u2026\u2026\uB9DE\uC558\uC5B4?")],[28.24,29.4,"say",ji("b","\u2026\u2026\uC2A4\uCCE4\uC744 \uBFD0\uC774\uC57C.")],[29.87,31,"say",ji("a","\uACE0\uAC1C \uC219\uC5EC.")],[33.04,33.92,"say",ji("a","\uBD88 \uAEBC.")],[33.97,35.2,"say",ji("b","\uC548 \uBCF4\uC778\uB2E4\uB2C8\uAE4C.")]],Pc=class{constructor(t,e){this.v=t,this.o=e,this.on=!1;let i=this.g=document.createElement("div");i.className="low",e.append(i),this.it=Fy.map(([n,s,a,o,l={}])=>{let c=document.createElement("div");return c.className="f "+a,c.innerHTML=o,c.style.visibility="hidden",e.append(c),{a:n,b:s,say:a==="say",e:c,q:l,vis:!1}})}draw(t){for(let e of this.it){let i=t>=e.a&&t<e.b;if(i!==e.vis&&(e.vis=i,e.e.style.visibility=i?"visible":"hidden"),!i||e.say)continue;let n=yp((t-e.a)/.5),s=Cc((e.b-t)/.16);e.e.style.transform=e.q.d?`translateX(${(1-n)*e.q.d}cqw)`:`translateY(${(1-n)*1.4}cqw)`,e.e.style.opacity=Math.min(Cc(n*1.5),s)}this.g.style.opacity=t>6.4&&t<12.2?yp((t-6.4)/.6)*Cc((12.2-t)/.2):0}loop(){this.on&&(this.draw(this.v.currentTime),requestAnimationFrame(()=>this.loop()))}async play(){this.on=!0;let t=this.v;try{t.currentTime=0}catch{}this.draw(0),this.loop();try{await t.play()}catch{t.muted=!0;try{await t.play()}catch{}}}stop(){this.on=!1,this.v.pause(),this.draw(-1)}};var oe=r=>document.querySelector(r),ze=new Tc,De=new Ac,Ha=oe("#view"),Uy=oe("#boot"),Qi=matchMedia("(pointer:coarse)").matches,jn=new URLSearchParams(location.search),Wi,mt,Is,Nf,kc,Qs=!1,kf=0,Ds="A",Uf=1,Fn=0,Ic=r=>new Promise(t=>setTimeout(t,r)),zy={A:{bike:"SOMNUS",rider:"\uB124\uBB34",txt:"\uC7A0\uC774 \uBAA8\uC790\uB780 \uC800\uACA9\uC218. \uD06C\uB9BC\uC0C9 \uBE44\uD589\uBCF5 \uCC28\uB9BC\uC73C\uB85C \uB3C4\uC2DC\uC758 \uBD09\uC1C4 \uB4DC\uB860\uC744 \uB5A8\uC5B4\uB728\uB9B0\uB2E4.",spec:[["\uCD5C\uACE0\uCD9C\uB825",248,"kW"],["\uCD5C\uACE0\uC18D\uB3C4",312,"km/h"],["0\u2192100",2.4,"\uCD08"],["\uBC30\uD130\uB9AC",24.6,"kWh"],["\uD720\uBCA0\uC774\uC2A4",2744,"mm"]],trait:"\uD3ED 45cm \uD0C0\uC774\uC5B4\uC758 \uC811\uC9C0\uB825\uACFC \uB0AE\uC740 \uC18C\uBAA8. \uCF54\uB108\uC640 \uBCBD\uBA74 \uC8FC\uD589\uC5D0\uC11C \uC55E\uC120\uB2E4."},B:{bike:"EMBER",rider:"\uC544\uCE74\uB124",txt:"\uC9C0\uB294 \uBC95\uC744 \uBC30\uC6B0\uC9C0 \uC54A\uC740 \uC8FC\uC790. \uB2E4\uCE5C \uC5B4\uAE68\uB85C\uB3C4 \uD578\uB4E4\uC744 \uB193\uC9C0 \uC54A\uB294\uB2E4.",spec:[["\uCD5C\uACE0\uCD9C\uB825",320,"kW"],["\uCD5C\uACE0\uC18D\uB3C4",335,"km/h"],["0\u2192100",2.3,"\uCD08"],["\uBC30\uD130\uB9AC",32.8,"kWh"],["\uD720\uBCA0\uC774\uC2A4",2172,"mm"]],trait:"\uAC00\uBCBC\uC6B4 \uBAA8\uB178\uCF54\uD06C \uCC28\uCCB4\uC640 \uAC15\uD55C \uBD80\uC2A4\uD2B8. \uC9C1\uC120\uACFC \uB3C4\uC57D\uC5D0\uC11C \uC55E\uC120\uB2E4."}},Ba=[{ss:.6,px:.8,msaa:2,refl:.25,faces:.34,rain:700,blur:4,cost:2.1},{ss:.8,px:1.4,msaa:2,refl:.34,faces:1,rain:1500,blur:6,cost:1.8},{ss:1,px:2.4,msaa:4,refl:.5,faces:1,rain:2400,blur:8,cost:1.8},{ss:1.3,px:4.6,msaa:4,refl:.62,faces:2,rain:3600,blur:11,cost:1.75},{ss:1.7,px:8.8,msaa:4,refl:.75,faces:3,rain:5200,blur:16,cost:9}],Va=Ba.length-1,Ai=Qi?0:Va,Pf=0,If=0,Ps=1,Lc=0;function Hr(r){Ai=rt(r,0,Va),Object.assign(Is.q,Ba[Ai]),Nf.set(Ba[Ai].rain),mt.sh.quality(Ai),mt.pq=[.35,.7,1,1.2,1.4][Ai],Ap()}function Ap(){let r=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,2),i=Ba[Ai];Wi.setPixelRatio(1),Wi.setSize(Math.round(r*e),Math.round(t*e),!1);let n=r*t*1e-6,s=Math.min(i.ss*(Qi?e*.8:e),Math.sqrt(i.px/n));Is.q.scale=1,Is.size(r*s,t*s),mt.cam.aspect=r/t,mt.cam.updateProjectionMatrix()}var bp=["\uB0AE\uC74C","\uBCF4\uD1B5","\uB192\uC74C","\uCD5C\uACE0","\uADF9\uC0C1"],Rp=()=>"\uD654\uC9C8 "+(Fn?bp[Fn-1]:`\uC790\uB3D9, \uD604\uC7AC ${bp[Ai]}`)+(Vr?` (${Vr} fps)`:""),Vr=0,Lf=0,Df=0,js={q:[],ms:0,n:0,L:[],begin(){let r=this.g;!r||this.on||this.q.length>5||(this.cur=this.gl.createQuery(),this.gl.beginQuery(r.TIME_ELAPSED_EXT,this.cur),this.on=!0)},end(){this.on&&(this.gl.endQuery(this.g.TIME_ELAPSED_EXT),this.on=!1,this.q.push(this.cur))},poll(){let r=this.gl;for(;this.q.length&&r.getQueryParameter(this.q[0],r.QUERY_RESULT_AVAILABLE);){let t=this.q.shift(),e=r.getQueryParameter(t,r.QUERY_RESULT)/1e6;r.deleteQuery(t),e>0&&e<400&&!r.getParameter(this.g.GPU_DISJOINT_EXT)&&this.L.push(e)}},med(){let r=this.L.splice(0).sort((t,e)=>t-e);return r.length>12?r[Math.floor(r.length*.6)]:0}},_p=0,Mp=0,Fc=!1,Dc=0,wp=[];function Oy(r){if(Lf+=r,++Df>=45&&(Vr=Math.round(1e3*Df/Lf),Lf=Df=0),js.poll(),!Qi&&Fn&&mt&&mt.state==="race"&&Vr&&Vr<26?(_p+=r)>9e3&&!Mp&&(Mp=1,ze.toast("\uD504\uB808\uC784\uC774 \uB0AE\uC2B5\uB2C8\uB2E4","\uC124\uC815\uC5D0\uC11C \uD654\uC9C8\uC744 \uC790\uB3D9\uC73C\uB85C")):_p=0,Fn||document.hidden||(Pf+=r,Fc&&wp.push(r),++If<70))return;let t=Pf/If,e=js.med();if(Pf=If=0,Fc){let i=wp.splice(0).sort((n,s)=>n-s)[35]||0;if(mt.state!=="race"||Ps>0||!mt.lab&&mt.me.s<700){Ps>0&&Ps--,Dc=0;return}i>22.2&&Ai>0?++Dc>=3&&(Hr(Ai-1),Dc=0,Ps=1):Dc=0;return}if(Lc>0&&Lc--,Ps>0){Ps--;return}Ai>0&&(t>21&&(!e||e>9)||e>13.5)?(Hr(Ai-1),Ps=2,Lc=22):(e?e*Ba[Ai].cost<10.5&&Ai<Va&&!Qi&&!Lc:t<9.5&&Ai<3&&!Qi)&&(Hr(Ai+1),Ps=2)}async function By(){let r=oe("#loadN");try{if(!document.createElement("canvas").getContext("webgl2"))throw Error("gl")}catch{oe("#fail").textContent="\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C WebGL 2\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC5B4 \uC2E4\uD589\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB370\uC2A4\uD06C\uD1B1\uC758 Chrome, Edge, Safari \uCD5C\uC2E0\uD310\uC5D0\uC11C \uD558\uB4DC\uC6E8\uC5B4 \uAC00\uC18D\uC744 \uCF1C\uACE0 \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.",oe("#load").style.display="none";return}try{Wi=new Fl({canvas:Ha,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),Wi.autoClear=!0,Wi.info.autoReset=!0,Id(Wi);let t=await dp(Wi,"assets/",o=>{r.textContent=Math.round(o*88)},{mat:Qi||jn.has("lite")?512:1024});ze.el.loadT.textContent="\uAC70\uB9AC\uC640 \uBE5B\uC744 \uC9D3\uB294 \uC911",await Ic(30);let e=new Wn,i=new Ol,n=new oc(i,t,e,Wi);await n.build(),r.textContent=94,await Ic(20),Is=new $l(Wi,e),Nf=new Xl(5200,e);let s=new Yl(26e3,e);mt=new xc(t,{world:n,fx:Is,rain:Nf,parts:s,scene:e,renderer:Wi,ui:ze,audio:De,course:i}),js.gl=Wi.getContext(),js.g=js.gl.getExtension("EXT_disjoint_timer_query_webgl2"),mt.pq=1,Hr(jn.has("q")?+jn.get("q"):Ai),jn.has("q")&&(Fn=1),Fc=!jn.has("q")&&!Qi&&(jn.has("auto")||!/^(localhost|127\.|192\.168\.|10\.|$)/.test(location.hostname)),!jn.has("q")&&!Qi&&!Fc&&(Fn=Va+1),kc=new Pc(oe("#vid"),oe("#ov")),Wl(e),Wi.setRenderTarget(Is.hdr);for(let o of mt.dr)o.g.visible=!0;for(let o of mt.cars)o.g.visible=!0;try{await Wi.compileAsync(e,mt.cam)}catch{}Wi.setRenderTarget(null),mt.menu(Ds);for(let o of mt.dr)o.g.visible=!0,o.g.position.set(0,-60,0);let a=[60,1500,2700,4200,5500,6090,6980];for(let o=0;o<a.length;o++)mt.me.s=a[o],mt.update(.016),mt.draw(),r.textContent=95+Math.round(o*.7),await Ic(0);mt.menu(Ds),mt.update(.016),mt.draw(),r.textContent=100,await Ic(30),Uy.classList.add("ready"),De.music("title"),De.init("audio/"),(async()=>{let o=["f_in","c01","c02","c03"];await ze.clips("film/",o),await ze.clips("film/",hp.filter(l=>!o.includes(l)))})(),ze.el.loadT.textContent="\uC18C\uB9AC\uB97C \uCF1C\uACE0 \uC804\uCCB4 \uD654\uBA74\uC73C\uB85C \uC990\uAE30\uB294 \uAC83\uC744 \uAD8C\uD569\uB2C8\uB2E4",window.__G=mt,window.__film=kc,window.__tier=Hr,window.__q=()=>[Ai,Vr,Is.W,Is.H],window.__snd=De,window.__scope=()=>{Np.frame(mt,.016),Dp.frame(mt,.016)},window.__step=o=>{Up(),mt.update(o),ze.frame(mt)},window.__ready=1}catch(t){console.error(t),oe("#fail").textContent="\uBD88\uB7EC\uC624\uB294 \uC911 \uBB38\uC81C\uAC00 \uC0DD\uACBC\uC2B5\uB2C8\uB2E4. \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uC0C8\uB85C \uACE0\uCCD0 \uC8FC\uC138\uC694. ("+t.message+")"}}function Cp(r){if(requestAnimationFrame(Cp),!Qs||window.__hold)return;let t=Math.min(.1,(r-kf)/1e3);kf=r,Up(),mt.update(t),js.begin(),mt.draw(),js.end(),ze.frame(mt),Np.frame(mt,t),Dp.frame(mt,t),Oy(t*1e3)}var zf=()=>{Qs||(Qs=!0,kf=performance.now())},Sp=0,Uc=()=>{let r=oe("#film");r.classList.remove("idle"),clearTimeout(Sp),Sp=setTimeout(()=>r.classList.add("idle"),3200)};for(let r of["pointermove","pointerdown","keydown"])oe("#film").addEventListener(r,Uc);async function Pp(){Uc(),Qs=!1,De.music("none"),De.calm(),ze.screen("film"),await kc.play()}function Ns(){mt.lab&&mt.lab.leave(),clearTimeout(mt.endT),ze.insOff(),kc.stop(),ze.screen("select"),De.init("audio/"),De.pause(!1),De.calm(),De.music("title"),Oc(Ds),Qs=!1}function Oc(r){Ds=r;let t=zy[r];oe("#select").dataset.rider=r,oe("#sBike").textContent=t.bike,oe("#sRider b").textContent=t.rider,oe("#sRider span").textContent=t.txt,oe("#sTrait").textContent=t.trait;let e=oe("#sSpec");e.innerHTML="";for(let[i,n,s]of t.spec){let a=document.createElement("div");a.innerHTML="<dt></dt><dd></dd>",a.firstChild.textContent=i,a.lastChild.textContent=n>999?n.toLocaleString("en"):n;let o=document.createElement("small");o.textContent=s,a.lastChild.append(o),e.append(a)}for(let i of document.querySelectorAll(".tabs button"))i.setAttribute("aria-selected",i.dataset.r===r);for(let i of document.querySelectorAll(".diff button"))i.setAttribute("aria-checked",+i.dataset.d===Uf);document.documentElement.style.setProperty("--me",r==="A"?"var(--a)":"var(--b)"),document.documentElement.style.setProperty("--rv",r==="A"?"var(--b)":"var(--a)"),mt.menu(r)}var Ip=null;function Bc(r,t){t&&(Ip=r?1:0),ze.el.keys.classList.toggle("on",r),oe("#xKey").lastChild.textContent=r?"\uC870\uC791\uD0A4 \uB044\uAE30":"\uC870\uC791\uD0A4 \uCF1C\uAE30"}function Ls(r,t){mt.lab&&mt.lab.leave(),ze.screen("race"),De.init("audio/"),De.pause(!1),De.music("none"),mt.diff=Uf,mt.start(Ds,t===!0),mt.open(),ze.pain(null),ze.hush(),Bc(!1),Ga(),zf(),Ha.focus?.()}function Of(){ze.screen("race"),De.init("audio/"),De.pause(!1),mt.testLab(Ds),mt.labO.ctl=Se,mt.labO.next(0),ze.pain(null),ze.hush(),Bc(Ip!==0),De.music("none"),Ga(),zf(),Ha.focus?.()}var Lp=()=>["boot","select"].includes(document.body.dataset.screen);for(let r of["pointerdown","keydown"])addEventListener(r,()=>{Lp()&&De.ctx?.state==="suspended"&&De.ctx.resume()},!0);addEventListener("click",r=>{if(!r.target.closest?.("button")||r.target.closest("#touch"))return;let t=De.ctx;Lp()&&t?.state==="suspended"?t.resume().then(()=>De.click()):setTimeout(()=>De.click(),12)},!0);var Ep="race";function ks(r){if(r){if(oe("#pQ").textContent=Rp(),document.body.dataset.screen!=="race")return;Ep=mt.state,mt.state="paused",ze.screen("pause"),De.pause(!0),Qs=!1,oe("#pGo").focus()}else mt.state=Ep,ze.screen("race"),De.pause(!1),Ga(),zf()}addEventListener("blur",()=>{er.clear(),document.body.dataset.screen==="race"&&!jn.has("nopause")&&ks(!0)});document.addEventListener("visibilitychange",()=>{document.hidden&&document.body.dataset.screen==="race"&&ks(!0)});oe("#play").onclick=()=>{De.init("audio/"),Pp()};oe("#direct").onclick=Ns;oe("#skip").onclick=Ns;oe("#again").onclick=Pp;oe("#race").onclick=Ls;oe("#toLab").onclick=Of;oe("#auto").onclick=()=>Ls(null,!0);oe("#pGo").onclick=()=>ks(!1);for(let[r,t]of[["#xGo",Ls],["#xBack",Ns],["#xKey",()=>Bc(!ze.el.keys.classList.contains("on"),1)]]){let e=oe(r);e.onpointerdown=i=>i.stopPropagation(),e.onclick=()=>{e.blur(),t()}}oe("#pRe").onclick=()=>mt.lab?Of():Ls(null,mt.demo);oe("#pSel").onclick=oe("#rSel").onclick=Ns;oe("#rRe").onclick=Ls;oe("#tPause").onclick=()=>ks(!0);oe("#pMute").onclick=r=>{let t=De.vol>0;De.mute(t),r.target.textContent=t?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30"};oe("#pView").onclick=r=>{mt.view(mt.camMode+1,!0),ze.view(mt.camMode,!0)};oe("#pQ").onclick=r=>{Fn=(Fn+1)%(Va+2),Fn&&Hr(Fn-1),r.target.textContent=Rp()};for(let r of document.querySelectorAll(".tabs button"))r.onclick=()=>Oc(r.dataset.r);for(let r of document.querySelectorAll(".diff button"))r.onclick=()=>{Uf=+r.dataset.d,Oc(Ds)};oe("#vid").addEventListener("ended",Ns);oe("#vid").lastElementChild?.addEventListener("error",()=>{document.body.dataset.film="0",document.body.dataset.screen==="film"&&Ns()});var Hy=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}catch{}};oe("#full").onclick=oe("#pFull").onclick=Hy;var er=new Set,Gr=()=>mt.inp,Se=new wc,Dp=new Sc(oe("#scope")),Np=new _c(oe("#hudc"),ze),zc=!1,Nc=0;Se.mount(oe("#ctl"));Se.changed=()=>Se.strip(ze.el.keys);Se.strip(ze.el.keys);var Vy={aim:"aim",Shift:"boost",Space:"boost",Q:"stealth",lock:"lock",fire:"fire"};ze.keyOf2=r=>Se.key(r);ze.keyOf=r=>Se.key(Vy[r]||"drift");var tr=()=>document.body.dataset.screen==="race",Ga=()=>{if(!Qi&&!mt?.demo&&tr()&&!document.pointerLockElement)try{Ha.requestPointerLock()?.catch?.(()=>{})}catch{}},kp=()=>{document.pointerLockElement&&(Nc=1,document.exitPointerLock())};document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement){Nc=0,tr()||kp();return}!Nc&&tr()&&!jn.has("nopause")&&ks(!0),Nc=0});new MutationObserver(()=>{tr()||(er.clear(),zc=!1,kp())}).observe(document.body,{attributes:!0,attributeFilter:["data-screen"]});function Fp(r){Se.is("stealth",r)&&qi("stealth"),Se.is("cam",r)&&qi("cam"),Se.is("reset",r)&&qi("reset"),Se.is("boost",r)&&qi("boost"),(Se.is("fire",r)||Se.is("lock",r)&&mt.aim>.3)&&qi("fire"),Se.is("aim",r)&&(Se.o.hold||(zc=!zc),Ga()),Se.is("help",r)&&mt.lab&&Bc(!ze.el.keys.classList.contains("on"),1)}var Ff=0,Br={},Tp={};function qi(r){if(!mt?.me)return;let t=mt.me;r==="stealth"&&!mt.painG?t.stealth?t.stealth=!1:t.heat>.18&&(t.stealth=!0,De.play("stealth",{gain:.7})):r==="cam"?mt.view(mt.camMode+1):r==="reset"?mt.lab||mt.respawn(t):r==="boost"?mt.painG?mt.painTap():mt.boost():r==="tap"?mt.painTap():r==="fire"&&(Gr().fire=1)}addEventListener("keydown",r=>{let t=document.body.dataset.screen;if(Se.wait){r.preventDefault(),r.stopPropagation(),Se.take(r.code);return}if(r.repeat&&t==="race"){r.preventDefault();return}if(t==="film"){["Escape","Enter","Space"].includes(r.code)&&(r.preventDefault(),Ns());return}if(t==="select"){r.code==="ArrowLeft"||r.code==="ArrowRight"?(r.preventDefault(),De.click(),Oc(Ds==="A"?"B":"A")):r.code==="Enter"&&r.target.tagName!=="BUTTON"&&(De.click(),Ls());return}if(t==="pause"){r.code==="Escape"&&ks(!1);return}if(t!=="race")return;if(r.code==="Escape"||r.code==="KeyP"){ks(!0);return}if(mt.lab&&(r.code==="Enter"||r.code==="NumpadEnter")){if(r.preventDefault(),document.body.dataset.rush)return;mt.lab.done?Ls():mt.lab.skip();return}if(mt.lab&&r.code==="KeyT"){mt.lab.goRush();return}if(mt.lab&&(r.code==="KeyG"||r.code==="KeyB")&&!r.ctrlKey&&!r.metaKey){De.click(),r.code==="KeyG"?Ls():Ns();return}if(r.ctrlKey||r.metaKey)return;(Se.used(r.code)||/^(Arrow|Space|Tab|Enter)/.test(r.code))&&r.preventDefault(),er.add(r.code),Fp(r.code);let e=/^(?:Digit|Numpad)([1-3])$/.exec(r.code);e&&!Se.used(r.code)&&mt?.me&&mt.view(+e[1]-1)});addEventListener("keyup",r=>er.delete(r.code));Ha.addEventListener("contextmenu",r=>r.preventDefault());addEventListener("mousedown",r=>{let t="Mouse"+r.button;if(Se.wait){r.preventDefault(),Se.take(t);return}!tr()||Qi||(r.preventDefault(),Ga(),er.add(t),Fp(t))});addEventListener("mouseup",r=>er.delete("Mouse"+r.button));addEventListener("wheel",r=>{tr()&&!Se.wait&&Math.abs(r.deltaY)>20&&performance.now()-(Uc.w||0)>350&&(Uc.w=performance.now(),mt.view(mt.camMode+(r.deltaY>0?1:-1)))},{passive:!0});addEventListener("click",r=>{performance.now()-(Se.took||-999)<250&&(r.preventDefault(),r.stopPropagation())},!0);addEventListener("mousemove",r=>{if(mt&&mt.aim>.15&&mt.demo){let t=.0021*Se.o.sens;Gr().ax+=rt(r.movementX,-160,160)*t,Gr().ay-=rt(r.movementY,-160,160)*t*(Se.o.inv?-1:1)}else if(mt?.me&&tr()&&!Qi){let t=mt.cur,e=1.35*Se.o.sens*(mt.aim>.3?.45:mt.inp.lock?.62:1);t.on=!0,document.pointerLockElement?(t.x=rt(t.x+r.movementX*2/innerWidth*e,-.97,.97),t.y=rt(t.y-r.movementY*2/innerHeight*e*(Se.o.inv?-1:1),-.94,.95)):(t.x=r.clientX/innerWidth*2-1,t.y=1-r.clientY/innerHeight*2)}});addEventListener("contextmenu",r=>{document.body.dataset.screen==="race"&&r.preventDefault()});{let r=oe("#tSteer"),t=r.firstElementChild,e=null,i=0,n=0,s=0,a=0;r.addEventListener("pointerdown",l=>{if(mt.painG){qi("tap");return}e=l.pointerId,r.setPointerCapture(e),i=s=l.clientX,n=a=l.clientY,t.style.display="block",t.style.left=i+"px",t.style.top=n-r.getBoundingClientRect().top+"px"}),r.addEventListener("pointermove",l=>{l.pointerId===e&&(mt.aim>.3&&(Gr().ax+=(l.clientX-s)*.0022,Gr().ay-=(l.clientY-a)*.0022),s=l.clientX,a=l.clientY,Ff=rt((l.clientX-i)/62,-1,1))});let o=l=>{l.pointerId===e&&(e=null,Ff=0,t.style.display="none")};r.addEventListener("pointerup",o),r.addEventListener("pointercancel",o);for(let l of document.querySelectorAll("#touch [data-k]")){let c=l.dataset.k;l.addEventListener("pointerdown",u=>{if(u.preventDefault(),l.setPointerCapture(u.pointerId),mt.painG){qi("tap");return}if(c==="stealth"||c==="boost"){qi(c);return}if(c==="aim"&&Br.aim){qi("fire");return}Br[c]=1,l.classList.add("on"),c==="aim"&&(l.textContent="\uBC1C\uC0AC")});let f=()=>{if(c==="aim"){clearTimeout(l._t),l._t=setTimeout(()=>{Br.aim=0,l.classList.remove("on"),l.textContent="\uC870\uC900"},900);return}Br[c]=0,l.classList.remove("on")};l.addEventListener("pointerup",f),l.addEventListener("pointercancel",f)}}function Up(){if(mt.demo)return;let r=Gr(),t=u=>Se.o.b[u].some(h=>h&&er.has(h)),e=t("gas"),i=t("brake"),n=mt.aim>.3&&!mt.cur.on;r.lock=t("lock")&&mt.aim<.3;let s=(t("right")?1:0)-(t("left")?1:0)+Ff,a=i&&!n?1:0,o=e||(Se.o.auto||Qi)&&!a?1:0,l=t("drift")||Br.drift,c=(Se.o.hold?t("aim"):zc)||Br.aim;r.pitch=n?((e?1:0)-(i?1:0))*(Se.o.inv?-1:1):0,r.held=t("fire")||mt.aim>.3&&t("lock")||Qi&&!!mt.guns.lock&&!n;let f=navigator.getGamepads?.()[0];if(f){let u=p=>f.buttons[p]?.value||0,h=p=>Math.abs(p)<.24?0:(p-Math.sign(p)*.24)/.76;s+=h(f.axes[0])+u(15)-u(14),o=Math.max(o,u(7)),a=Math.max(a,u(6)),l=l||u(1)>.5,c=c||u(4)>.5,mt.aim>.3&&(r.ax+=h(f.axes[2]||0)*.017*Se.o.sens,r.ay-=h(f.axes[3]||0)*.017*Se.o.sens*(Se.o.inv?-1:1)),r.held=r.held||u(5)>.5;let d=(p,m)=>{let v=u(p)>.5;v&&!Tp[p]&&m(),Tp[p]=v};d(5,()=>qi("fire")),d(2,()=>qi("stealth")),d(3,()=>qi("cam")),d(8,()=>qi("reset")),d(9,()=>ks(!0)),d(0,()=>qi("boost"))}r.steer=rt(s,-1,1),r.thr=o,r.brk=a,r.drift=!!l,r.aim=!!c}addEventListener("resize",()=>{mt&&(Ap(),!Qs&&document.body.dataset.screen!=="select"&&mt.draw())});requestAnimationFrame(Cp);By();window.__lab=Of;export{Oc as pick,Of as toLab,Ls as toRace,Ns as toSelect};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

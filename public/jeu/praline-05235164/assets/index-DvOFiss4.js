(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bl="187",gf=0,xc=1,xf=2,js=1,uu=2,$s=3,On=0,jt=1,di=2,Yn=0,er=1,To=2,_c=3,vc=4,_f=5,ds=100,vf=101,Mf=102,yf=103,Sf=104,bf=200,Tf=201,wf=202,Ef=203,fu=204,du=205,Af=206,Rf=207,Cf=208,Pf=209,Lf=210,If=211,Df=212,Nf=213,Uf=214,wo=0,Eo=1,Ao=2,sr=3,Ro=4,Co=5,Po=6,Lo=7,pu=0,Of=1,zf=2,gn=0,Tl=1,wl=2,El=3,Sa=4,Al=5,Rl=6,Cl=7,Mc="attached",Ff="detached",mu=300,Ts=301,rr=302,Na=303,Ua=304,vn=1e3,Ui=1001,ha=1002,Lt=1003,gu=1004,Zs=1005,Vt=1006,ta=1007,Oi=1008,pi=1009,xu=1010,_u=1011,ar=1012,Pl=1013,ji=1014,wi=1015,ei=1016,Ll=1017,Il=1018,ws=1020,vu=35902,Mu=35899,yu=1021,Su=1022,zi=1023,zn=1026,Dn=1027,Dl=1028,Nl=1029,$n=1030,Ul=1031,Ol=1033,ia=33776,na=33777,sa=33778,ra=33779,Io=35840,Do=35841,No=35842,Uo=35843,Oo=36196,zo=37492,Fo=37496,ko=37488,Bo=37489,ua=37490,Ho=37491,Go=37808,Vo=37809,Wo=37810,Xo=37811,qo=37812,Ko=37813,Yo=37814,$o=37815,Zo=37816,Jo=37817,Qo=37818,jo=37819,el=37820,tl=37821,il=36492,nl=36494,sl=36495,rl=36283,al=36284,fa=36285,ol=36286,or=2300,lr=2301,Oa=2302,yc=2303,Sc=2400,bc=2401,Tc=2402,kf=2500,Bf=0,bu=1,ll=2,Hf=3200,cl=0,Gf=1,Ln="",Pt="srgb",xi="srgb-linear",da="linear",lt="srgb",za=7680,Vf=519,Wf=512,Xf=513,qf=514,Tu=515,Kf=516,Yf=517,wu=518,Eu=519,Au=35044,wc="300 es",Fi=2e3,cr=2001;function $f(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Zf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function hr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Jf(){const r=hr("canvas");return r.style.display="block",r}const Ec={};function pa(...r){const e="THREE."+r.shift();console.log(e,...r)}function Ru(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ie(...r){r=Ru(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function He(...r){r=Ru(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function gs(...r){const e=r.join(" ");e in Ec||(Ec[e]=!0,Ie(...r))}function Qf(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const jf={[wo]:wo,[Ao]:Po,[Ro]:Ro,[sr]:Co,[Eo]:Eo,[Po]:Ao,[Lo]:Lo,[Co]:sr};class Zn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ac=1234567;const tr=Math.PI/180,Es=180/Math.PI;function nn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[r&255]+Kt[r>>8&255]+Kt[r>>16&255]+Kt[r>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function Qe(r,e,t){return Math.max(e,Math.min(t,r))}function zl(r,e){return(r%e+e)%e}function ed(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function td(r,e,t){return r!==e?(t-r)/(e-r):0}function ir(r,e,t){return(1-t)*r+t*e}function id(r,e,t,i){return ir(r,e,1-Math.exp(-t*i))}function nd(r,e=1){return e-Math.abs(zl(r,e*2)-e)}function sd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function rd(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function ad(r,e){return r+Math.floor(Math.random()*(e-r+1))}function od(r,e){return r+Math.random()*(e-r)}function ld(r){return r*(.5-Math.random())}function cd(r){r!==void 0&&(Ac=r);let e=Ac+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hd(r){return r*tr}function ud(r){return r*Es}function fd(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function dd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Cu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function pd(r,e,t,i,n){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),f=a((e-i)/2),d=s((i-e)/2),m=a((i-e)/2);switch(n){case"XYX":r.set(o*h,l*u,l*f,o*c);break;case"YZY":r.set(l*f,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*f,o*h,o*c);break;case"XZX":r.set(o*h,l*m,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*m,o*c);break;case"ZYZ":r.set(l*m,l*d,o*h,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ba(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fl(r,e){if(e.constructor===Float32Array)return r;const t=ba(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function kl(r,e){if(e.constructor===Float32Array)return r;const t=ba(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const md={DEG2RAD:tr,RAD2DEG:Es,generateUUID:nn,clamp:Qe,euclideanModulo:zl,mapLinear:ed,inverseLerp:td,lerp:ir,damp:id,pingpong:nd,smoothstep:sd,smootherstep:rd,randInt:ad,randFloat:od,randFloatSpread:ld,seededRandom:cd,degToRad:hd,radToDeg:ud,isPowerOfTwo:fd,ceilPowerOfTwo:dd,floorPowerOfTwo:Cu,setQuaternionFromProperEuler:pd,normalize:kl,denormalize:Fl},ic=class ic{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ic.prototype.isVector2=!0;let Ue=ic;class oi{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=s[a+0],d=s[a+1],m=s[a+2],x=s[a+3];if(u!==x||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){const v=Math.acos(p),y=Math.sin(v);g=Math.sin(g*v)/y,o=Math.sin(o*v)/y,l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+x*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],f=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-o*d,e[t+2]=c*m+h*d+o*f-l*u,e[t+3]=h*m-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),f=l(i/2),d=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-n)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(s-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nc=class nc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nc.prototype.isVector3=!0;let I=nc;const Fa=new I,Rc=new oi,sc=class sc{constructor(e,t,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=n[0],p=n[3],g=n[6],v=n[1],y=n[4],M=n[7],S=n[2],T=n[5],_=n[8];return s[0]=a*x+o*v+l*S,s[3]=a*p+o*y+l*T,s[6]=a*g+o*M+l*_,s[1]=c*x+h*v+u*S,s[4]=c*p+h*y+u*T,s[7]=c*g+h*M+u*_,s[2]=f*x+d*v+m*S,s[5]=f*p+d*y+m*T,s[8]=f*g+d*M+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,m=t*u+i*f+n*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=u*x,e[1]=(n*c-h*i)*x,e[2]=(o*i-n*a)*x,e[3]=f*x,e[4]=(h*t-n*l)*x,e[5]=(n*s-o*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ka.makeScale(e,t)),this}rotate(e){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ka.makeRotation(-e)),this}translate(e,t){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};sc.prototype.isMatrix3=!0;let Ve=sc;const ka=new Ve,Cc=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pc=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gd(){const r={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===lt&&(n.r=xn(n.r),n.g=xn(n.g),n.b=xn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(n.r=xs(n.r),n.g=xs(n.g),n.b=xs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ln?da:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[xi]:{primaries:e,whitePoint:i,transfer:da,toXYZ:Cc,fromXYZ:Pc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:Cc,fromXYZ:Pc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),r}const Ze=gd();function xn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Qn;class xd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qn===void 0&&(Qn=hr("canvas")),Qn.width=e.width,Qn.height=e.height;const n=Qn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Qn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=xn(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xn(t[i]/255)*255):t[i]=xn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _d=0;class Bl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Ba(n[a].image)):s.push(Ba(n[a]))}else s=Ba(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ba(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?xd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let vd=0;const Ha=new I;class It extends Zn{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,i=Ui,n=Ui,s=Vt,a=Oi,o=zi,l=pi,c=It.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=nn(),this.name="",this.source=new Bl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=mu;It.DEFAULT_ANISOTROPY=1;const rc=class rc{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(d+1)/2,S=(g+1)/2,T=(h+f)/4,_=(u+x)/4,b=(m+p)/4;return y>M&&y>S?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=T/i,s=_/i):M>S?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=T/n,s=b/n):S<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(S),i=_/s,n=b/s),this.set(i,n,s,t),this}let v=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rc.prototype.isVector4=!0;let ft=rc;class Md extends Zn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];const n=i.count;for(let s=0;s<n;s++)this.textures[s]=new It({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Bl(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends Md{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Pu extends It{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yd extends It{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ya=class ya{constructor(e,t,i,n,s,a,o,l,c,h,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,u,f,d,m,x,p)}set(e,t,i,n,s,a,o,l,c,h,u,f,d,m,x,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ya().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/jn.setFromMatrixColumn(e,0).length(),s=1/jn.setFromMatrixColumn(e,1).length(),a=1/jn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=a*h,d=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){const f=a*l,d=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sd,e,bd)}lookAt(e,t,i){const n=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),bn.crossVectors(i,li),bn.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),bn.crossVectors(i,li)),bn.normalize(),yr.crossVectors(li,bn),n[0]=bn.x,n[4]=yr.x,n[8]=li.x,n[1]=bn.y,n[5]=yr.y,n[9]=li.y,n[2]=bn.z,n[6]=yr.z,n[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],p=i[10],g=i[14],v=i[3],y=i[7],M=i[11],S=i[15],T=n[0],_=n[4],b=n[8],C=n[12],R=n[1],D=n[5],O=n[9],G=n[13],L=n[2],P=n[6],k=n[10],F=n[14],j=n[3],W=n[7],$=n[11],ie=n[15];return s[0]=a*T+o*R+l*L+c*j,s[4]=a*_+o*D+l*P+c*W,s[8]=a*b+o*O+l*k+c*$,s[12]=a*C+o*G+l*F+c*ie,s[1]=h*T+u*R+f*L+d*j,s[5]=h*_+u*D+f*P+d*W,s[9]=h*b+u*O+f*k+d*$,s[13]=h*C+u*G+f*F+d*ie,s[2]=m*T+x*R+p*L+g*j,s[6]=m*_+x*D+p*P+g*W,s[10]=m*b+x*O+p*k+g*$,s[14]=m*C+x*G+p*F+g*ie,s[3]=v*T+y*R+M*L+S*j,s[7]=v*_+y*D+M*P+S*W,s[11]=v*b+y*O+M*k+S*$,s[15]=v*C+y*G+M*F+S*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],p=e[11],g=e[15],v=l*d-c*f,y=o*d-c*u,M=o*f-l*u,S=a*d-c*h,T=a*f-l*h,_=a*u-o*h;return t*(x*v-p*y+g*M)-i*(m*v-p*S+g*T)+n*(m*y-x*S+g*_)-s*(m*M-x*T+p*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],p=e[14],g=e[15],v=t*o-i*a,y=t*l-n*a,M=t*c-s*a,S=i*l-n*o,T=i*c-s*o,_=n*c-s*l,b=h*x-u*m,C=h*p-f*m,R=h*g-d*m,D=u*p-f*x,O=u*g-d*x,G=f*g-d*p,L=v*G-y*O+M*D+S*R-T*C+_*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/L;return e[0]=(o*G-l*O+c*D)*P,e[1]=(n*O-i*G-s*D)*P,e[2]=(x*_-p*T+g*S)*P,e[3]=(f*T-u*_-d*S)*P,e[4]=(l*R-a*G-c*C)*P,e[5]=(t*G-n*R+s*C)*P,e[6]=(p*M-m*_-g*y)*P,e[7]=(h*_-f*M+d*y)*P,e[8]=(a*O-o*R+c*b)*P,e[9]=(i*R-t*O-s*b)*P,e[10]=(m*T-x*M+g*v)*P,e[11]=(u*M-h*T-d*v)*P,e[12]=(o*C-a*D-l*b)*P,e[13]=(t*D-i*C+n*b)*P,e[14]=(x*y-m*S-p*v)*P,e[15]=(h*S-u*y+f*v)*P,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,m=s*u,x=a*h,p=a*u,g=o*u,v=l*c,y=l*h,M=l*u,S=i.x,T=i.y,_=i.z;return n[0]=(1-(x+g))*S,n[1]=(d+M)*S,n[2]=(m-y)*S,n[3]=0,n[4]=(d-M)*T,n[5]=(1-(f+g))*T,n[6]=(p+v)*T,n[7]=0,n[8]=(m+y)*_,n[9]=(p-v)*_,n[10]=(1-(f+x))*_,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=jn.set(n[0],n[1],n[2]).length();const o=jn.set(n[4],n[5],n[6]).length(),l=jn.set(n[8],n[9],n[10]).length();s<0&&(a=-a),Ci.copy(this);const c=1/a,h=1/o,u=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,t.setFromRotationMatrix(Ci),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,s,a,o=Fi,l=!1){const c=this.elements,h=2*s/(t-e),u=2*s/(i-n),f=(t+e)/(t-e),d=(i+n)/(i-n);let m,x;if(l)m=s/(a-s),x=a*s/(a-s);else if(o===Fi)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===cr)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=Fi,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-n),f=-(t+e)/(t-e),d=-(i+n)/(i-n);let m,x;if(l)m=1/(a-s),x=a/(a-s);else if(o===Fi)m=-2/(a-s),x=-(a+s)/(a-s);else if(o===cr)m=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ya.prototype.isMatrix4=!0;let ze=ya;const jn=new I,Ci=new ze,Sd=new I(0,0,0),bd=new I(1,1,1),bn=new I,yr=new I,li=new I,Lc=new ze,Ic=new oi;class mi{constructor(e=0,t=0,i=0,n=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class Lu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Td=0;const Dc=new I,es=new oi,on=new ze,Sr=new I,zs=new I,wd=new I,Ed=new oi,Nc=new I(1,0,0),Uc=new I(0,1,0),Oc=new I(0,0,1),zc={type:"added"},Ad={type:"removed"},ts={type:"childadded",child:null},Ga={type:"childremoved",child:null};class vt extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new I,t=new mi,i=new oi,n=new I(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ve}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Nc,e)}rotateY(e){return this.rotateOnAxis(Uc,e)}rotateZ(e){return this.rotateOnAxis(Oc,e)}translateOnAxis(e,t){return Dc.copy(e).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nc,e)}translateY(e){return this.translateOnAxis(Uc,e)}translateZ(e){return this.translateOnAxis(Oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sr.copy(e):Sr.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(zs,Sr,this.up):on.lookAt(Sr,zs,this.up),this.quaternion.setFromRotationMatrix(on),n&&(on.extractRotation(n.matrixWorld),es.setFromRotationMatrix(on),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zc),ts.child=e,this.dispatchEvent(ts),ts.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ad),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),on.multiply(e.parent.matrixWorld)),e.applyMatrix4(on),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zc),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}vt.DEFAULT_UP=new I(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class dt extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rd={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rd)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},br={h:0,s:0,l:0};function Wa(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ze.workingColorSpace){if(e=zl(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Wa(a,s,e+1/3),this.g=Wa(a,s,e),this.b=Wa(a,s,e-1/3)}return Ze.colorSpaceToWorking(this,n),this}setStyle(e,t=Pt){function i(s){s!==void 0&&parseFloat(s)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const i=Iu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Ze.workingToColorSpace(Yt.copy(this),e),Math.round(Qe(Yt.r*255,0,255))*65536+Math.round(Qe(Yt.g*255,0,255))*256+Math.round(Qe(Yt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Yt.copy(this),t);const i=Yt.r,n=Yt.g,s=Yt.b,a=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Pt){Ze.workingToColorSpace(Yt.copy(this),e);const t=Yt.r,i=Yt.g,n=Yt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(br);const i=ir(Tn.h,br.h,t),n=ir(Tn.s,br.s,t),s=ir(Tn.l,br.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new xe;xe.NAMES=Iu;class Hl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new xe(e),this.near=t,this.far=i}clone(){return new Hl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Du extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Pi=new I,ln=new I,Xa=new I,cn=new I,is=new I,ns=new I,Fc=new I,qa=new I,Ka=new I,Ya=new I,$a=new ft,Za=new ft,Ja=new ft;class Di{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Pi.subVectors(e,t),n.cross(Pi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Pi.subVectors(n,t),ln.subVectors(i,t),Xa.subVectors(e,t);const a=Pi.dot(Pi),o=Pi.dot(ln),l=Pi.dot(Xa),c=ln.dot(ln),h=ln.dot(Xa),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,cn)===null?!1:cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cn.x),l.addScaledVector(a,cn.y),l.addScaledVector(o,cn.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return $a.setScalar(0),Za.setScalar(0),Ja.setScalar(0),$a.fromBufferAttribute(e,t),Za.fromBufferAttribute(e,i),Ja.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector($a,s.x),a.addScaledVector(Za,s.y),a.addScaledVector(Ja,s.z),a}static isFrontFacing(e,t,i,n){return Pi.subVectors(i,t),ln.subVectors(e,t),Pi.cross(ln).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Pi.cross(ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return Di.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return Di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let a,o;is.subVectors(n,i),ns.subVectors(s,i),qa.subVectors(e,i);const l=is.dot(qa),c=ns.dot(qa);if(l<=0&&c<=0)return t.copy(i);Ka.subVectors(e,n);const h=is.dot(Ka),u=ns.dot(Ka);if(h>=0&&u<=h)return t.copy(n);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(is,a);Ya.subVectors(e,s);const d=is.dot(Ya),m=ns.dot(Ya);if(m>=0&&d<=m)return t.copy(s);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(ns,o);const p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Fc.subVectors(s,n),o=(u-h)/(u-h+(d-m)),t.copy(n).addScaledVector(Fc,o);const g=1/(p+x+f);return a=x*g,o=f*g,t.copy(i).addScaledVector(is,a).addScaledVector(ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class sn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Li):Li.fromBufferAttribute(s,a),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}const n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),wr.subVectors(this.max,Fs),ss.subVectors(e.a,Fs),rs.subVectors(e.b,Fs),as.subVectors(e.c,Fs),wn.subVectors(rs,ss),En.subVectors(as,rs),Vn.subVectors(ss,as);let t=[0,-wn.z,wn.y,0,-En.z,En.y,0,-Vn.z,Vn.y,wn.z,0,-wn.x,En.z,0,-En.x,Vn.z,0,-Vn.x,-wn.y,wn.x,0,-En.y,En.x,0,-Vn.y,Vn.x,0];return!Qa(t,ss,rs,as,wr)||(t=[1,0,0,0,1,0,0,0,1],!Qa(t,ss,rs,as,wr))?!1:(Er.crossVectors(wn,En),t=[Er.x,Er.y,Er.z],Qa(t,ss,rs,as,wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hn=[new I,new I,new I,new I,new I,new I,new I,new I],Li=new I,Tr=new sn,ss=new I,rs=new I,as=new I,wn=new I,En=new I,Vn=new I,Fs=new I,wr=new I,Er=new I,Wn=new I;function Qa(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Wn.fromArray(r,s);const o=n.x*Math.abs(Wn.x)+n.y*Math.abs(Wn.y)+n.z*Math.abs(Wn.z),l=e.dot(Wn),c=t.dot(Wn),h=i.dot(Wn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Et=new I,Ar=new Ue;let Cd=0;class ai extends Zn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Au,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?ba(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ar.fromBufferAttribute(this,t),Ar.applyMatrix3(e),this.setXY(t,Ar.x,Ar.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):kl(e,this.array)}}class Nu extends ai{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Uu extends ai{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Je extends ai{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Pd=new sn,ks=new I,ja=new I;class rn{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Pd.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);const t=ks.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(ks,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(ja)),this.expandByPoint(ks.copy(e.center).sub(ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ld=0;const Si=new ze,eo=new vt,os=new I,ci=new sn,Bs=new sn,Ft=new I;class Tt extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($f(e)?Uu:Nu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,i){return Si.makeTranslation(e,t,i),this.applyMatrix4(Si),this}scale(e,t,i){return Si.makeScale(e,t,i),this.applyMatrix4(Si),this}lookAt(e){return eo.lookAt(e),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,s=e.length;n<s;n++){const a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(ci.min,Bs.min),ci.expandByPoint(Ft),Ft.addVectors(ci.max,Bs.max),ci.expandByPoint(Ft)):(ci.expandByPoint(Bs.min),ci.expandByPoint(Bs.max))}ci.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Ft.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Ft));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ft.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(e,c),Ft.add(os)),n=Math.max(n,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ai(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new I,l[C]=new I;const h=new I,u=new I,f=new I,d=new Ue,m=new Ue,x=new Ue,p=new I,g=new I;function v(C,R,D){c[C]=c[R]=c[D]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,D),d.fromBufferAttribute(s,C),m.fromBufferAttribute(s,R),x.fromBufferAttribute(s,D),u.sub(h),f.sub(h),m.sub(d),x.sub(d);const O=1/(m.x*x.y-x.x*m.y);isFinite(O)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(O),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(O),o[C].add(p),o[R].add(p),o[D].add(p),l[C].add(g),l[R].add(g),l[D].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,R=y.length;C<R;++C){const D=y[C],O=D.start,G=D.count;for(let L=O,P=O+G;L<P;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new I,S=new I,T=new I,_=new I;function b(C){T.fromBufferAttribute(n,C),_.copy(T);const R=o[C];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),S.crossVectors(_,R);const O=S.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,O)}for(let C=0,R=i.count;C<R;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ai(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const n=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)n.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new ai(f,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Id{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=kc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=kc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function kc(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=nn()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const Zt=new I;class Gl{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?ba(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new ai(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Gl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):kl(e,this.data.array)}}const to=new I,Dd=new I,Nd=new Ve;class Cn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=to.subVectors(i,t).cross(Dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(to),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Nd.getNormalMatrix(e),n=this.coplanarPoint(to).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Ud=0;class Qi extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=nn(),this.name="",this.type="Material",this.blending=er,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=du,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=za,this.stencilZFail=za,this.stencilZPass=za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Cn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const un=new I,io=new I,Rr=new I,Cr=new I;class Ta{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(un.copy(this.origin).addScaledVector(this.direction,t),un.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){io.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(io);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Rr),o=Cr.dot(this.direction),l=-Cr.dot(Rr),c=Cr.lengthSq(),h=Math.abs(1-a*a);let u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=s*h,u>=0)if(f>=-m)if(f<=m){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(io).addScaledVector(Rr,f),d}intersectSphere(e,t){if(e.radius<0)return null;un.subVectors(e.center,this.origin);const i=un.dot(this.direction),n=un.dot(un)-i*i,s=e.radius*e.radius;if(n>s)return null;const a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,n=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,n=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,un)!==null}intersectTriangle(e,t,i,n,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,m=t.x-a.x,x=t.y-a.y,p=t.z-a.z,g=i.x-a.x,v=i.y-a.y,y=i.z-a.z,M=Math.abs(l),S=Math.abs(c),T=Math.abs(h);let _,b,C,R,D,O,G,L,P,k,F,j;if(M>=S&&M>=T?(C=l,O=u,P=m,j=g,l>=0?(_=c,b=h,R=f,D=d,G=x,L=p,k=v,F=y):(_=h,b=c,R=d,D=f,G=p,L=x,k=y,F=v)):S>=T?(C=c,O=f,P=x,j=v,c>=0?(_=h,b=l,R=d,D=u,G=p,L=m,k=y,F=g):(_=l,b=h,R=u,D=d,G=m,L=p,k=g,F=y)):(C=h,O=d,P=p,j=y,h>=0?(_=l,b=c,R=u,D=f,G=m,L=x,k=g,F=v):(_=c,b=l,R=f,D=u,G=x,L=m,k=v,F=g)),C===0)return null;const W=_/C,$=b/C,ie=1/C,be=R-W*O,ke=D-$*O,K=G-W*P,ue=L-$*P,Te=k-W*j,Pe=F-$*j,ve=Te*ue-Pe*K,Be=be*Pe-ke*Te,Mt=K*ke-ue*be;if(n){if(ve<0||Be<0||Mt<0)return null}else if((ve<0||Be<0||Mt<0)&&(ve>0||Be>0||Mt>0))return null;const Oe=ve+Be+Mt;if(Oe===0)return null;const it=ie*(ve*O+Be*P+Mt*j);return(Oe>0?it<0:it>0)?null:this.at(it/Oe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bc=new ze,Xn=new Ta,Pr=new rn,Hc=new I,Lr=new I,Ir=new I,Dr=new I,no=new I,Nr=new I,Gc=new I,Ur=new I;class Q extends vt{constructor(e=new Tt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(s&&o){Nr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(no.fromBufferAttribute(u,e),a?Nr.addScaledVector(no,h):Nr.addScaledVector(no.sub(t),h))}t.add(Nr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(s),Xn.copy(e.ray).recast(e.near),!(Pr.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(Pr,Hc)===null||Xn.origin.distanceToSquared(Hc)>(e.far-e.near)**2))&&(Bc.copy(s).invert(),Xn.copy(e.ray).applyMatrix4(Bc),!(i.boundingBox!==null&&Xn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xn)))}_computeIntersections(e,t,i){let n;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){const p=f[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,S=y;M<S;M+=3){const T=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);n=Or(this,g,e,i,c,h,u,T,_,b),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){const v=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);n=Or(this,a,e,i,c,h,u,v,y,M),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){const p=f[m],g=a[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,S=y;M<S;M+=3){const T=M,_=M+1,b=M+2;n=Or(this,g,e,i,c,h,u,T,_,b),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){const v=p,y=p+1,M=p+2;n=Or(this,a,e,i,c,h,u,v,y,M),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}}function Od(r,e,t,i,n,s,a,o){let l;if(e.side===jt?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,e.side===On,o),l===null)return null;Ur.copy(o),Ur.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Ur);return c<t.near||c>t.far?null:{distance:c,point:Ur.clone(),object:r}}function Or(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Lr),r.getVertexPosition(l,Ir),r.getVertexPosition(c,Dr);const h=Od(r,e,t,i,Lr,Ir,Dr,Gc);if(h){const u=new I;Di.getBarycoord(Gc,Lr,Ir,Dr,u),n&&(h.uv=Di.getInterpolatedAttribute(n,o,l,c,u,new Ue)),s&&(h.uv1=Di.getInterpolatedAttribute(s,o,l,c,u,new Ue)),a&&(h.normal=Di.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};Di.getNormal(Lr,Ir,Dr,f.normal),h.face=f,h.barycoord=u}return h}const Hs=new ft,Vc=new ft,Wc=new ft,zd=new ft,Xc=new ze,zr=new I,so=new rn,qc=new ze,ro=new Ta;class Fd extends Q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mc,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,zr),this.boundingBox.expandByPoint(zr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,zr),this.boundingSphere.expandByPoint(zr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),e.ray.intersectsSphere(so)!==!1&&(qc.copy(n).invert(),ro.copy(e.ray).applyMatrix4(qc),!(this.boundingBox!==null&&ro.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ro)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ft,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Mc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ff?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,n=this.geometry;Vc.fromBufferAttribute(n.attributes.skinIndex,e),Wc.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(Hs.copy(t),t.set(0,0,0,0)):(Hs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const a=Wc.getComponent(s);if(a!==0){const o=Vc.getComponent(s);Xc.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(zd.copy(Hs).applyMatrix4(Xc),a)}}return t.isVector4&&(t.w=Hs.w),t.applyMatrix4(this.bindMatrixInverse)}}class Ou extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Vl extends It{constructor(e=null,t=1,i=1,n,s,a,o,l,c=Lt,h=Lt,u,f){super(null,a,o,l,c,h,n,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Kc=new ze,kd=new ze;class Wl{constructor(e=[],t=[]){this.uuid=nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=e.length;s<a;s++){const o=e[s]?e[s].matrixWorld:kd;Kc.multiplyMatrices(o,t[s]),Kc.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Wl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Vl(t,e,e,zi,wi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){const s=e.bones[i];let a=t[s];a===void 0&&(Ie("Skeleton: No bone found with UUID:",s),a=new Ou),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){const a=t[n];e.bones.push(a.uuid);const o=i[n];e.boneInverses.push(o.toArray())}return e}}class ma extends ai{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ls=new ze,Yc=new ze,Fr=[],$c=new sn,Bd=new ze,Gs=new Q,Vs=new rn;class Ti extends Q{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Bd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ls),$c.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union($c)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ls),Vs.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(i),e.ray.intersectsSphere(Vs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,ls),Yc.multiplyMatrices(i,ls),Gs.matrixWorld=Yc,Gs.raycast(e,Fr);for(let a=0,o=Fr.length;a<o;a++){const l=Fr[a];l.instanceId=s,l.object=this,t.push(l)}Fr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vl(new Float32Array(n*this.count),n,this.count,Dl,wi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qn=new rn,Hd=new Ue(.5,.5),kr=new I;class ur{constructor(e=new Cn,t=new Cn,i=new Cn,n=new Cn,s=new Cn,a=new Cn){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi,i=!1){const n=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],x=s[9],p=s[10],g=s[11],v=s[12],y=s[13],M=s[14],S=s[15];if(n[0].setComponents(c-a,d-h,g-m,S-v).normalize(),n[1].setComponents(c+a,d+h,g+m,S+v).normalize(),n[2].setComponents(c+o,d+u,g+x,S+y).normalize(),n[3].setComponents(c-o,d-u,g-x,S-y).normalize(),i)n[4].setComponents(l,f,p,M).normalize(),n[5].setComponents(c-l,d-f,g-p,S-M).normalize();else if(n[4].setComponents(c-l,d-f,g-p,S-M).normalize(),t===Fi)n[5].setComponents(c+l,d+f,g+p,S+M).normalize();else if(t===cr)n[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(e){qn.center.set(0,0,0);const t=Hd.distanceTo(e.center);return qn.radius=.7071067811865476+t,qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(kr.x=n.normal.x>0?e.max.x:e.min.x,kr.y=n.normal.y>0?e.max.y:e.min.y,kr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(kr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Zc=new ze;class Xl{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){const s=t[n];Zc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new ur),i[n].setFromProjectionMatrix(Zc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new ur),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new Xl().copy(this)}}class ql extends Qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ga=new I,xa=new I,Jc=new ze,Ws=new Ta,Br=new rn,ao=new I,Qc=new I;class wa extends vt{constructor(e=new Tt,t=new ql){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)ga.fromBufferAttribute(t,n-1),xa.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=ga.distanceTo(xa);e.setAttribute("lineDistance",new Je(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(n),Br.radius+=s,e.ray.intersectsSphere(Br)===!1)return;Jc.copy(n).invert(),Ws.copy(e.ray).applyMatrix4(Jc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,p=m-1;x<p;x+=c){const g=h.getX(x),v=h.getX(x+1),y=Hr(this,e,Ws,l,g,v,x);y&&t.push(y)}if(this.isLineLoop){const x=h.getX(m-1),p=h.getX(d),g=Hr(this,e,Ws,l,x,p,m-1);g&&t.push(g)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,p=m-1;x<p;x+=c){const g=Hr(this,e,Ws,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){const x=Hr(this,e,Ws,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Hr(r,e,t,i,n,s,a){const o=r.geometry.attributes.position;if(ga.fromBufferAttribute(o,n),xa.fromBufferAttribute(o,s),t.distanceSqToSegment(ga,xa,ao,Qc)>i)return;ao.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(ao);if(!(c<e.near||c>e.far))return{distance:c,point:Qc.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const jc=new I,eh=new I;class Gd extends wa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)jc.fromBufferAttribute(t,n),eh.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+jc.distanceTo(eh);e.setAttribute("lineDistance",new Je(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vd extends wa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class zu extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const th=new ze,hl=new Ta,Gr=new rn,Vr=new I;class Wd extends vt{constructor(e=new Tt,t=new zu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(n),Gr.radius+=s,e.ray.intersectsSphere(Gr)===!1)return;th.copy(n).invert(),hl.copy(e.ray).applyMatrix4(th);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,x=d;m<x;m++){const p=c.getX(m);Vr.fromBufferAttribute(u,p),ih(Vr,p,l,n,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)Vr.fromBufferAttribute(u,m),ih(Vr,m,l,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ih(r,e,t,i,n,s,a){const o=hl.distanceSqToPoint(r);if(o<t){const l=new I;hl.closestPointToPoint(r,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Fu extends It{constructor(e=[],t=Ts,i,n,s,a,o,l,c,h){super(e,t,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ku extends It{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class As extends It{constructor(e,t,i=ji,n,s,a,o=Lt,l=Lt,c,h=zn,u=1){if(h!==zn&&h!==Dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Bu extends As{constructor(e,t=ji,i=Ts,n,s,a=Lt,o=Lt,l,c=zn){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,n,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Hu extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ae extends Tt{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function m(x,p,g,v,y,M,S,T,_,b,C){const R=M/_,D=S/b,O=M/2,G=S/2,L=T/2,P=_+1,k=b+1;let F=0,j=0;const W=new I;for(let $=0;$<k;$++){const ie=$*D-G;for(let be=0;be<P;be++){const ke=be*R-O;W[x]=ke*v,W[p]=ie*y,W[g]=L,c.push(W.x,W.y,W.z),W[x]=0,W[p]=0,W[g]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(be/_),u.push(1-$/b),F+=1}}for(let $=0;$<b;$++)for(let ie=0;ie<_;ie++){const be=f+ie+P*$,ke=f+ie+P*($+1),K=f+(ie+1)+P*($+1),ue=f+(ie+1)+P*$;l.push(be,ke,ue),l.push(ke,K,ue),j+=6}o.addGroup(d,j,C),d+=j,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ae(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ki extends Tt{constructor(e=1,t=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=i*2+s,x=n+1,p=new I,g=new I;for(let v=0;v<=m;v++){let y=0,M=0,S=0,T=0;if(v<=i){const C=v/i,R=C*Math.PI/2;M=-h-e*Math.cos(R),S=e*Math.sin(R),T=-e*Math.cos(R),y=C*u}else if(v<=i+s){const C=(v-i)/s;M=-h+C*t,S=e,T=0,y=u+C*f}else{const C=(v-i-s)/i,R=C*Math.PI/2;M=h+e*Math.sin(R),S=e*Math.cos(R),T=e*Math.sin(R),y=u+f+C*u}const _=Math.max(0,Math.min(1,y/d));let b=0;v===0?b=.5/n:v===m&&(b=-.5/n);for(let C=0;C<=n;C++){const R=C/n,D=R*Math.PI*2,O=Math.sin(D),G=Math.cos(D);g.x=-S*G,g.y=M,g.z=S*O,o.push(g.x,g.y,g.z),p.set(-S*G,T,S*O),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+b,_)}if(v>0){const C=(v-1)*x;for(let R=0;R<n;R++){const D=C+R,O=C+R+1,G=v*x+R,L=v*x+R+1;a.push(D,O,G),a.push(O,L,G)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Kl extends Tt{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new I,h=new Ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=i+u/t*n;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class tt extends Tt{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const x=[],p=i/2;let g=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(d,2));function v(){const M=new I,S=new I;let T=0;const _=(t-e)/i;for(let b=0;b<=s;b++){const C=[],R=b/s,D=R*(t-e)+e;for(let O=0;O<=n;O++){const G=O/n,L=G*l+o,P=Math.sin(L),k=Math.cos(L);S.x=D*P,S.y=-R*i+p,S.z=D*k,u.push(S.x,S.y,S.z),M.set(P,_,k).normalize(),f.push(M.x,M.y,M.z),d.push(G,1-R),C.push(m++)}x.push(C)}for(let b=0;b<n;b++)for(let C=0;C<s;C++){const R=x[C][b],D=x[C+1][b],O=x[C+1][b+1],G=x[C][b+1];(e>0||C!==0)&&(h.push(R,D,G),T+=3),(t>0||C!==s-1)&&(h.push(D,O,G),T+=3)}c.addGroup(g,T,0),g+=T}function y(M){const S=m,T=new Ue,_=new I;let b=0;const C=M===!0?e:t,R=M===!0?1:-1;for(let O=1;O<=n;O++)u.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),m++;const D=m;for(let O=0;O<=n;O++){const L=O/n*l+o,P=Math.cos(L),k=Math.sin(L);_.x=C*k,_.y=p*R,_.z=C*P,u.push(_.x,_.y,_.z),f.push(0,R,0),T.x=P*.5+.5,T.y=k*.5*R+.5,d.push(T.x,T.y),m++}for(let O=0;O<n;O++){const G=S+O,L=D+O;M===!0?h.push(L,L+1,G):h.push(L+1,L,G),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jn extends tt{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Jn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yl extends Tt{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};const s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(s.slice(),3)),this.setAttribute("uv",new Je(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const y=new I,M=new I,S=new I;for(let T=0;T<t.length;T+=3)d(t[T+0],y),d(t[T+1],M),d(t[T+2],S),l(y,M,S,v)}function l(v,y,M,S){const T=S+1,_=[];for(let b=0;b<=T;b++){_[b]=[];const C=v.clone().lerp(M,b/T),R=y.clone().lerp(M,b/T),D=T-b;for(let O=0;O<=D;O++)O===0&&b===T?_[b][O]=C:_[b][O]=C.clone().lerp(R,O/D)}for(let b=0;b<T;b++)for(let C=0;C<2*(T-b)-1;C++){const R=Math.floor(C/2);C%2===0?(f(_[b][R+1]),f(_[b+1][R]),f(_[b][R])):(f(_[b][R+1]),f(_[b+1][R+1]),f(_[b+1][R]))}}function c(v){const y=new I;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(v),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function h(){const v=new I;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const M=p(v)/2/Math.PI+.5,S=g(v)/Math.PI+.5;a.push(M,1-S)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){const y=a[v+0],M=a[v+2],S=a[v+4],T=Math.max(y,M,S),_=Math.min(y,M,S);T>.9&&_<.1&&(y<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,y){const M=v*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function m(){const v=new I,y=new I,M=new I,S=new I,T=new Ue,_=new Ue,b=new Ue;for(let C=0,R=0;C<s.length;C+=9,R+=6){v.set(s[C+0],s[C+1],s[C+2]),y.set(s[C+3],s[C+4],s[C+5]),M.set(s[C+6],s[C+7],s[C+8]),T.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),S.copy(v).add(y).add(M).divideScalar(3);const D=p(S);x(T,R+0,v,D),x(_,R+2,y,D),x(b,R+4,M,D)}}function x(v,y,M,S){S<0&&v.x===1&&(a[y]=v.x-1),M.x===0&&M.z===0&&(a[y]=S/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yl(e.vertices,e.indices,e.radius,e.detail)}}class Fn extends Yl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fn(e.radius,e.detail)}}class gt extends Tt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,f=t/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){const v=g*f-a;for(let y=0;y<c;y++){const M=y*u-s;m.push(M,-v,0),x.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){const y=v+c*g,M=v+c*(g+1),S=v+1+c*(g+1),T=v+1+c*g;d.push(y,M,T),d.push(M,S,T)}this.setIndex(d),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ea extends Tt{constructor(e=.5,t=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let u=e;const f=(t-e)/n,d=new I,m=new Ue;for(let x=0;x<=n;x++){for(let p=0;p<=i;p++){const g=s+p/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<n;x++){const p=x*(i+1);for(let g=0;g<i;g++){const v=g+p,y=v,M=v+i+1,S=v+i+2,T=v+1;o.push(y,M,T),o.push(M,S,T)}}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ea(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Qt extends Tt{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,f=new I,d=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){const v=[],y=g/i,M=a+y*o,S=e*Math.cos(M),T=Math.sqrt(e*e-S*S);let _=0;g===0&&a===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){const C=b/t,R=n+C*s;u.x=-T*Math.cos(R),u.y=S,u.z=T*Math.sin(R),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(C+_,1-y),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){const y=h[g][v+1],M=h[g][v],S=h[g+1][v],T=h[g+1][v+1];(g!==0||a>0)&&d.push(y,M,T),(g!==i-1||l<Math.PI)&&d.push(M,S,T)}this.setIndex(d),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fr extends Tt{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],h=[],u=[],f=new I,d=new I,m=new I;for(let x=0;x<=i;x++){const p=a+x/i*o;for(let g=0;g<=n;g++){const v=g/n*s;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=n;p++){const g=(n+1)*x+p-1,v=(n+1)*(x-1)+p-1,y=(n+1)*(x-1)+p,M=(n+1)*x+p;l.push(g,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Rs(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];if(nh(n))n.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(nh(n[0])){const s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Jt(r){const e={};for(let t=0;t<r.length;t++){const i=Rs(r[t]);for(const n in i)e[n]=i[n]}return e}function nh(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Xd(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Gu(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const dr={clone:Rs,merge:Jt};var qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new xe().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ue().fromArray(n.value);break;case"v3":this.uniforms[i].value=new I().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ft().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ze().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Vu extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ne extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gi extends ne{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Yd extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $d extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Pn(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Js(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function Zd(r){function e(n,s){return r[n]-r[s]}const t=r.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function sh(r,e,t){const i=r.length,n=new r.constructor(i);for(let s=0,a=0;a!==i;++s){const o=t[s]*e;for(let l=0;l!==e;++l)n[a++]=r[o+l]}return n}function Jd(r,e,t,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[n++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[n++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=r[n++];while(s!==void 0)}class Ps{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=s)){const o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){const o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Qd extends Ps{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(e,t,i){const n=this.parameterPositions;let s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case bc:s=e,o=2*t-i;break;case Tc:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:a=e,l=2*i-t;break;case Tc:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}const c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(n-t),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*p+(1.5+d)*x+.5*m,M=d*p-d*x;for(let S=0;S!==o;++S)s[S]=g*a[h+S]+v*a[c+S]+y*a[l+S]+M*a[u+S];return s}}class jd extends Ps{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}}class ep extends Ps{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}}class tp extends Ps{interpolate_(e,t,i,n){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const m=(i-t)/(n-t),x=1-m;for(let p=0;p!==o;++p)s[p]=a[c+p]*x+a[l+p]*m;return s}const f=o*2,d=e-1;for(let m=0;m!==o;++m){const x=a[c+m],p=a[l+m],g=d*f+m*2,v=u[g],y=u[g+1],M=e*f+m*2,S=h[M],T=h[M+1],_=np(i,t,v,S,n);s[m]=Wu(_,x,y,T,p)}return s}}function Wu(r,e,t,i,n){const s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function ip(r,e,t,i,n){const s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function np(r,e,t,i,n){let s=(r-e)/(n-e);for(let a=0;a<8;a++){const o=Wu(s,e,t,i,n)-r;if(Math.abs(o)<1e-10)break;const l=ip(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}class Vi{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pn(t,this.TimeBufferType),this.values=Pn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Pn(e.times,Array),values:Pn(e.values,Array)};const n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Js(e.settings)&&(i.settings={inTangents:Pn(e.settings.inTangents,Array),outTangents:Pn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new tp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case lr:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break;case yc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return lr;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Js(this.settings)&&(rh(this.settings.inTangents,e),rh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Js(this.settings)&&(ah(this.settings.inTangents,e),ah(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,n=i.length;let s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,n=this.values,s=i.length;s===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Zf(n))for(let o=0,l=n.length;o!==l;++o){const c=n[o];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Oa,s=e.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(n)l=!0;else{const u=o*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){const x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Js(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}}function rh(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function ah(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}Vi.prototype.ValueTypeName="";Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=lr;class Ls extends Vi{constructor(e,t,i){super(e,t,i)}}Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=or;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Xu extends Vi{constructor(e,t,i,n){super(e,t,i,n)}}Xu.prototype.ValueTypeName="color";class pr extends Vi{constructor(e,t,i,n){super(e,t,i,n)}}pr.prototype.ValueTypeName="number";class sp extends Ps{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t);let c=e*o;for(let h=c+o;c!==h;c+=4)oi.slerpFlat(s,0,a,c-o,a,c,l);return s}}class mr extends Vi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new sp(this.times,this.values,this.getValueSize(),e)}}mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;class Is extends Vi{constructor(e,t,i){super(e,t,i)}}Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=or;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;class _a extends Vi{constructor(e,t,i,n){super(e,t,i,n)}}_a.prototype.ValueTypeName="vector";class rp{constructor(e="",t=-1,i=[],n=kf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=nn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(op(i[a]).scale(n));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=i.length;s!==a;++s)t.push(Vi.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){const s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=Zd(l);l=sh(l,1,h),c=sh(c,1,h),!n&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new pr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const n={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=n[u];f||(n[u]=f=[]),f.push(c)}}const a=[];for(const o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}resetDuration(){const e=this.tracks;let t=0;for(let i=0,n=e.length;i!==n;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function ap(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return pr;case"vector":case"vector2":case"vector3":case"vector4":return _a;case"color":return Xu;case"quaternion":return mr;case"bool":case"boolean":return Ls;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function op(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=ap(r.type);if(r.times===void 0){const i=[],n=[];Jd(r.keys,i,n,"value"),r.times=i,r.values=n}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),Js(r.settings)&&(t.settings={inTangents:Pn(r.settings.inTangents,Float32Array),outTangents:Pn(r.settings.outTangents,Float32Array)}),t}const pn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(oh(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!oh(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function oh(r){try{const e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class lp{constructor(e,t,i){const n=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const cp=new lp;class Ds{constructor(e){this.manager=e!==void 0?e:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";const fn={};class hp extends Error{constructor(e,t){super(e),this.response=t}}class qu extends Ds{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=pn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(fn[e]!==void 0){fn[e].push({onLoad:t,onProgress:i,onError:n});return}fn[e]=[],fn[e].push({onLoad:t,onProgress:i,onError:n});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=fn[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let x=0;const p=new ReadableStream({start(g){v();function v(){u.read().then(({done:y,value:M})=>{if(y)g.close();else{x+=M.byteLength;const S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,_=h.length;T<_;T++){const b=h[T];b.onProgress&&b.onProgress(S)}g.enqueue(M),v()}},y=>{g.error(y)})}}});return new Response(p)}else throw new hp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{pn.add(`file:${e}`,c);const h=fn[e];delete fn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=fn[e];if(h===void 0)throw this.manager.itemError(e),c;delete fn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const cs=new WeakMap;class up extends Ds{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=pn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=cs.get(a);u===void 0&&(u=[],cs.set(a,u)),u.push({onLoad:t,onError:n})}return a}const o=hr("img");function l(){h(),t&&t(this);const u=cs.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}cs.delete(this),s.manager.itemEnd(e)}function c(u){h(),n&&n(u),pn.remove(`image:${e}`);const f=cs.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(u)}cs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pn.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class fp extends Ds{constructor(e){super(e)}load(e,t,i,n){const s=new It,a=new up(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,n),s}}class Aa extends vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class dp extends Aa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const oo=new ze,lh=new I,ch=new I;class $l{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ur,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;lh.setFromMatrixPosition(e.matrixWorld),t.position.copy(lh),ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ch),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(oo,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===cr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(oo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wr=new I,Xr=new oi,Xi=new I;class Ku extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wr,Xr,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,Xr,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Wr,Xr,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,Xr,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const An=new I,hh=new Ue,uh=new Ue;class ni extends Ku{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(An.x,An.y).multiplyScalar(-e/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(An.x,An.y).multiplyScalar(-e/An.z)}getViewSize(e,t){return this.getViewBounds(e,hh,uh),t.subVectors(uh,hh)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(tr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class pp extends $l{constructor(){super(new ni(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Es*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||n!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Zl extends Aa{constructor(e,t,i=0,n=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new pp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class mp extends $l{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0}}class va extends Aa{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new mp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ra extends Ku{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class gp extends $l{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ul extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new gp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class nr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const lo=new WeakMap;class xp extends Ds{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=pn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{lo.has(a)===!0?(n&&n(lo.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return pn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){n&&n(c),lo.set(l,c),pn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});pn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const hs=-90,us=1;class fl extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ni(hs,us,e,t);n.layers=this.layers,this.add(n);const s=new ni(hs,us,e,t);s.layers=this.layers,this.add(s);const a=new ni(hs,us,e,t);a.layers=this.layers,this.add(a);const o=new ni(hs,us,e,t);o.layers=this.layers,this.add(o);const l=new ni(hs,us,e,t);l.layers=this.layers,this.add(l);const c=new ni(hs,us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class _p extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class vp{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Mp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Mp(){this._document.hidden===!1&&this.reset()}const Jl="\\[\\]\\.:\\/",yp=new RegExp("["+Jl+"]","g"),Ql="[^"+Jl+"]",Sp="[^"+Jl.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",Ql),Tp=/(WCOD+)?/.source.replace("WCOD",Sp),wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),Ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),Ap=new RegExp("^"+bp+Tp+wp+Ep+"$"),Rp=["material","materials","bones","map"];class Cp{constructor(e,t,i){const n=i||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class ht{constructor(e,t,i){this.path=t,this.parsedPath=i||ht.parseTrackName(t),this.node=ht.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new ht.Composite(e,t,i):new ht(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yp,"")}static parseTrackName(e){const t=Ap.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const s=i.nodeName.substring(n+1);Rp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===t||o.uuid===t)return o;const l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,n=t.propertyName;let s=t.propertyIndex;if(e||(e=ht.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[n];if(a===void 0){const c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ht.Composite=Cp;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function fh(r,e,t,i){const n=Pp(i);switch(t){case yu:return r*e;case Dl:return r*e/n.components*n.byteLength;case Nl:return r*e/n.components*n.byteLength;case $n:return r*e*2/n.components*n.byteLength;case Ul:return r*e*2/n.components*n.byteLength;case Su:return r*e*3/n.components*n.byteLength;case zi:return r*e*4/n.components*n.byteLength;case Ol:return r*e*4/n.components*n.byteLength;case ia:case na:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Do:case Uo:return Math.max(r,16)*Math.max(e,8)/4;case Io:case No:return Math.max(r,8)*Math.max(e,8)/2;case Oo:case zo:case ko:case Bo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Fo:case ua:case Ho:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case qo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case jo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case el:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case tl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case il:case nl:case sl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case rl:case al:return Math.ceil(r/4)*Math.ceil(e/4)*8;case fa:case ol:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pp(r){switch(r){case pi:case xu:return{byteLength:1,components:1};case ar:case _u:case ei:return{byteLength:2,components:1};case Ll:case Il:return{byteLength:2,components:4};case ji:case Pl:case wi:return{byteLength:4,components:1};case vu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bl}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yu(){let r=null,e=!1,t=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Lp(r){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}var Ip=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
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
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bm=`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Cm=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Pm=`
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,x0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I0=`uniform sampler2D t2D;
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
}`,N0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,B0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,K0=`#define LAMBERT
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
}`,Y0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,J0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,j0=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,sg=`#define TOON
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
}`,rg=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Ip,alphahash_pars_fragment:Dp,alphamap_fragment:Np,alphamap_pars_fragment:Up,alphatest_fragment:Op,alphatest_pars_fragment:zp,aomap_fragment:Fp,aomap_pars_fragment:kp,batching_pars_vertex:Bp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Vp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Zp,color_fragment:Jp,color_pars_fragment:Qp,color_pars_vertex:jp,color_vertex:em,common:tm,defaultnormal_vertex:im,displacementmap_pars_vertex:nm,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:am,colorspace_fragment:om,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:hm,envmap_pars_fragment:um,envmap_pars_vertex:fm,envmap_physical_pars_fragment:bm,envmap_vertex:dm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:xm,gradientmap_pars_fragment:_m,lightmap_pars_fragment:vm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:ym,lights_pars_begin:Sm,lights_toon_fragment:Tm,lights_toon_pars_fragment:wm,lights_phong_fragment:Em,lights_phong_pars_fragment:Am,lights_physical_fragment:Rm,lights_physical_pars_fragment:Cm,lights_fragment_begin:Pm,lights_fragment_maps:Lm,lights_fragment_end:Im,lightprobes_pars_fragment:Dm,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:zm,map_fragment:Fm,map_pars_fragment:km,map_particle_fragment:Bm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Km,morphtarget_vertex:Ym,normal_fragment_begin:$m,normal_fragment_maps:Zm,normal_pars_fragment:Jm,normal_pars_vertex:Qm,normal_vertex:jm,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:a0,premultiplied_alpha_fragment:o0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:f0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:x0,skinning_pars_vertex:_0,skinning_vertex:v0,skinnormal_vertex:M0,specularmap_fragment:y0,specularmap_pars_fragment:S0,tonemapping_fragment:b0,tonemapping_pars_fragment:T0,transmission_fragment:w0,transmission_pars_fragment:E0,uv_pars_fragment:A0,uv_pars_vertex:R0,uv_vertex:C0,worldpos_vertex:P0,background_vert:L0,background_frag:I0,backgroundCube_vert:D0,backgroundCube_frag:N0,cube_vert:U0,cube_frag:O0,depth_vert:z0,depth_frag:F0,distance_vert:k0,distance_frag:B0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:V0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:K0,meshlambert_frag:Y0,meshmatcap_vert:$0,meshmatcap_frag:Z0,meshnormal_vert:J0,meshnormal_frag:Q0,meshphong_vert:j0,meshphong_frag:eg,meshphysical_vert:tg,meshphysical_frag:ig,meshtoon_vert:ng,meshtoon_frag:sg,points_vert:rg,points_frag:ag,shadow_vert:og,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},ye={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Zi={basic:{uniforms:Jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Jt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Jt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Jt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Jt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Jt([ye.points,ye.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Jt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Jt([ye.common,ye.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Jt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Jt([ye.sprite,ye.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Jt([ye.common,ye.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Jt([ye.lights,ye.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Zi.physical={uniforms:Jt([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const qr={r:0,b:0,g:0},ug=new ze,$u=new Ve;$u.set(-1,0,0,0,1,0,0,0,1);function fg(r,e,t,i,n,s){const a=new xe(0);let o=n===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const M=v.backgroundBlurriness>0;y=e.get(y,M)}return y}function m(v){let y=!1;const M=d(v);M===null?p(a,o):M&&M.isColor&&(p(M,1),y=!0);const S=r.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(v,y){const M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new Q(new ae(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Rs(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($u),c.material.toneMapped=Ze.getTransfer(M.colorSpace)!==lt,(h!==M||u!==M.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Q(new gt(2,2),new ri({name:"BackgroundMaterial",uniforms:Rs(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(M.colorSpace)!==lt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(qr,Gu(r)),t.buffers.color.setClear(qr.r,qr.g,qr.b,y,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:m,addToRenderList:x,dispose:g}}function dg(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null);let s=n,a=!1;function o(D,O,G,L,P){let k=!1;const F=u(D,L,G,O);s!==F&&(s=F,c(s.object)),k=d(D,L,G,P),k&&m(D,L,G,P),P!==null&&e.update(P,r.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(D,O,G,L),P!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function h(D){return r.deleteVertexArray(D)}function u(D,O,G,L){const P=L.wireframe===!0;let k=i[O.id];k===void 0&&(k={},i[O.id]=k);const F=D.isInstancedMesh===!0?D.id:0;let j=k[F];j===void 0&&(j={},k[F]=j);let W=j[G.id];W===void 0&&(W={},j[G.id]=W);let $=W[P];return $===void 0&&($=f(l()),W[P]=$),$}function f(D){const O=[],G=[],L=[];for(let P=0;P<t;P++)O[P]=0,G[P]=0,L[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:L,object:D,attributes:{},index:null}}function d(D,O,G,L){const P=s.attributes,k=O.attributes;let F=0;const j=G.getAttributes();for(const W in j)if(j[W].location>=0){const ie=P[W];let be=k[W];if(be===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(be=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(be=D.instanceColor)),ie===void 0||ie.attribute!==be||be&&ie.data!==be.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function m(D,O,G,L){const P={},k=O.attributes;let F=0;const j=G.getAttributes();for(const W in j)if(j[W].location>=0){let ie=k[W];ie===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor));const be={};be.attribute=ie,ie&&ie.data&&(be.data=ie.data),P[W]=be,F++}s.attributes=P,s.attributesNum=F,s.index=L}function x(){const D=s.newAttributes;for(let O=0,G=D.length;O<G;O++)D[O]=0}function p(D){g(D,0)}function g(D,O){const G=s.newAttributes,L=s.enabledAttributes,P=s.attributeDivisors;G[D]=1,L[D]===0&&(r.enableVertexAttribArray(D),L[D]=1),P[D]!==O&&(r.vertexAttribDivisor(D,O),P[D]=O)}function v(){const D=s.newAttributes,O=s.enabledAttributes;for(let G=0,L=O.length;G<L;G++)O[G]!==D[G]&&(r.disableVertexAttribArray(G),O[G]=0)}function y(D,O,G,L,P,k,F){F===!0?r.vertexAttribIPointer(D,O,G,P,k):r.vertexAttribPointer(D,O,G,L,P,k)}function M(D,O,G,L){x();const P=L.attributes,k=G.getAttributes(),F=O.defaultAttributeValues;for(const j in k){const W=k[j];if(W.location>=0){let $=P[j];if($===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){const ie=$.normalized,be=$.itemSize,ke=e.get($);if(ke===void 0)continue;const K=ke.buffer,ue=ke.type,Te=ke.bytesPerElement,Pe=ue===r.INT||ue===r.UNSIGNED_INT||$.gpuType===Pl;if($.isInterleavedBufferAttribute){const ve=$.data,Be=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Mt=$.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Oe=0;Oe<W.locationSize;Oe++)g(W.location+Oe,ve.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Oe=0;Oe<W.locationSize;Oe++)p(W.location+Oe);r.bindBuffer(r.ARRAY_BUFFER,K);for(let Oe=0;Oe<W.locationSize;Oe++)y(W.location+Oe,be/W.locationSize,ue,ie,Be*Te,(Mt+be/W.locationSize*Oe)*Te,Pe)}else{if($.isInstancedBufferAttribute){for(let ve=0;ve<W.locationSize;ve++)g(W.location+ve,$.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ve=0;ve<W.locationSize;ve++)p(W.location+ve);r.bindBuffer(r.ARRAY_BUFFER,K);for(let ve=0;ve<W.locationSize;ve++)y(W.location+ve,be/W.locationSize,ue,ie,be*Te,be/W.locationSize*ve*Te,Pe)}}else if(F!==void 0){const ie=F[j];if(ie!==void 0)switch(ie.length){case 2:r.vertexAttrib2fv(W.location,ie);break;case 3:r.vertexAttrib3fv(W.location,ie);break;case 4:r.vertexAttrib4fv(W.location,ie);break;default:r.vertexAttrib1fv(W.location,ie)}}}}v()}function S(){C();for(const D in i){const O=i[D];for(const G in O){const L=O[G];for(const P in L){const k=L[P];for(const F in k)h(k[F].object),delete k[F];delete L[P]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;const O=i[D.id];for(const G in O){const L=O[G];for(const P in L){const k=L[P];for(const F in k)h(k[F].object),delete k[F];delete L[P]}}delete i[D.id]}function _(D){for(const O in i){const G=i[O];for(const L in G){const P=G[L];if(P[D.id]===void 0)continue;const k=P[D.id];for(const F in k)h(k[F].object),delete k[F];delete P[D.id]}}}function b(D){for(const O in i){const G=i[O],L=D.isInstancedMesh===!0?D.id:0,P=G[L];if(P!==void 0){for(const k in P){const F=P[k];for(const j in F)h(F[j].object),delete F[j];delete P[k]}delete G[L],Object.keys(G).length===0&&delete i[O]}}}function C(){R(),a=!0,s!==n&&(s=n,c(s.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function pg(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function mg(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==zi&&i.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const b=_===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==pi&&_!==wi&&!b&&i.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:S,samples:T}}function gg(r){const e=this;let t=null,i=0,n=!1,s=!1;const a=new Cn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=r.get(u);if(!n||m===null||m.length===0||s&&!p)s?h(null):c();else{const v=s?0:i,y=v*4;let M=g.clippingState||null;l.value=M,M=h(m,f,y,d);for(let S=0;S!==y;++S)M[S]=t[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}class jl extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Fu(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ae(5,5,5),s=new ri({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:Yn});s.uniforms.tEquirect.value=t;const a=new Q(n,s),o=t.minFilter;return t.minFilter===Oi&&(t.minFilter=Vt),new fl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}}const dh=256,xg=3,_g=20,Zu=256,Ju=16,vg=3,Mg=new I,yg=new xe;class gr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fl(1,10,null),this._boxMesh=new Q(new ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){const{size:a=256,position:o=Mg}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(yg));const p=new fl(i,n,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dh,Cu(e))}_fromTexture(e,t){e.mapping===Ts||e.mapping===rr?this._setSize(e.image.length===0?dh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=ph(e,!1,!1),i=Math.log2(e)-xg;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ph(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ts||e.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sg(),this._integrationMaterial=bg());const t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Ju);for(let a=0;a<=i;a++){const o=gr.lodToRoughness(a,i);if(a>i-vg)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Zu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tg());const i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}}function ph(r,e,t){return new jl(r,{minFilter:Oi,generateMipmaps:e,type:ei,colorSpace:xi,depthBuffer:t})}function xr(r,e,t){return new ri({name:r,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:jt,blending:Yn,depthTest:!1,depthWrite:!1})}function Sg(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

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
	`)}function bg(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ju}},`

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
	`)}function Tg(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_g}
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
	`)}function mh(){return xr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gh(){return xr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wg(r){let e=new WeakMap,t=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===Na||d===Ua)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const x=new jl(m.height);return x.fromEquirectangularTexture(r,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,m=d===Na||d===Ua,x=d===Ts||d===rr;if(m||x){let p=t.get(f);const g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new gr(r)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const v=f.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new gr(r)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Na?f.mapping=Ts:d===Ua&&(f.mapping=rr),f}function l(f){let d=0;const m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){const d=f.target;d.removeEventListener("dispose",c);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Eg(r){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&gs("WebGLRenderer: "+i+" extension not supported."),n}}}function Ag(r,e,t,i){const n={},s=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);const x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){const x=m.attributes;for(const p in x)e.update(x[p],r.ARRAY_BUFFER)}function u(m){const x=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const v=x!==null?x.array.length:p.array.length/3-1,y=p.count>=65535?Uu:Nu,M=new y(Math.ceil(v/3)*6,1),S=M.array;if(x!==null){const _=x.array;g=x.version;for(let b=0,C=0;b<v;b+=3){const R=_[b+0],D=_[b+1],O=_[b+2];S[C++]=R,S[C++]=D,S[C++]=D,S[C++]=O,S[C++]=O,S[C++]=R}}else{g=p.version;for(let _=0,b=0;_<v;_+=3){const C=_+0,R=_+1,D=_+2;S[b++]=C,S[b++]=R,S[b++]=R,S[b++]=D,S[b++]=D,S[b++]=C}}M.version=g;const T=s.get(m);T&&e.remove(T),s.set(m,M)}function f(m){const x=s.get(m);if(x){const p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return s.get(m)}function d(){for(const m in n){const x=n[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Rg(r,e,t){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(i,f,s,u*a),t.update(f,i,1)}function c(u,f,d){d!==0&&(r.drawElementsInstanced(i,f,s,u*a,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];t.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cg(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Pg(r,e,t){const i=new WeakMap,n=new ft;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let R=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var d=R;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),x===!0&&(M=2),p===!0&&(M=3);let S=o.attributes.position.count*M,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const _=new Float32Array(S*T*4*u),b=new Pu(_,S,T,u);b.type=wi,b.needsUpdate=!0;const C=M*4;for(let D=0;D<u;D++){const O=g[D],G=v[D],L=y[D],P=S*T*4*D;for(let k=0;k<O.count;k++){const F=k*C;m===!0&&(n.fromBufferAttribute(O,k),_[P+F+0]=n.x,_[P+F+1]=n.y,_[P+F+2]=n.z,_[P+F+3]=0),x===!0&&(n.fromBufferAttribute(G,k),_[P+F+4]=n.x,_[P+F+5]=n.y,_[P+F+6]=n.z,_[P+F+7]=0),p===!0&&(n.fromBufferAttribute(L,k),_[P+F+8]=n.x,_[P+F+9]=n.y,_[P+F+10]=n.z,_[P+F+11]=L.itemSize===4?n.w:1)}}f={count:u,texture:b,size:new Ue(S,T)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Lg(r,e,t,i,n){let s=new WeakMap;function a(c){const h=n.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Ig={[Tl]:"LINEAR_TONE_MAPPING",[wl]:"REINHARD_TONE_MAPPING",[El]:"CINEON_TONE_MAPPING",[Sa]:"ACES_FILMIC_TONE_MAPPING",[Rl]:"AGX_TONE_MAPPING",[Cl]:"NEUTRAL_TONE_MAPPING",[Al]:"CUSTOM_TONE_MAPPING"};function Dg(r,e,t,i,n,s){const a=new ti(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Tt;h.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Je([0,2,0,0,2,0],2));const u=new Vu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Q(h,u),d=new Ra(-1,1,1,-1,0,1);let m=null,x=null,p=!1,g,v=null,y=[],M=!1;this.setSize=function(S,T){a.setSize(S,T),o!==null&&o.setSize(S,T),l!==null&&l.setSize(S,T);for(let _=0;_<y.length;_++){const b=y[_];b.setSize&&b.setSize(S,T)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;const T=a.width,_=a.height;y.length>0&&o===null&&(o=new ti(T,_,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new ti(T,_,{type:ei,depthBuffer:!1,stencilBuffer:!1}));const b=n===!0&&y.some(C=>C.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new As(T,_),s===!0&&(c.format=Dn,c.type=ws)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let C=0;C<y.length;C++){const R=y[C];R.setSize&&R.setSize(T,_),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,T){if(p||S.toneMapping===gn&&y.length===0)return!1;if(v=T,T!==null){const _=T.width,b=T.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=gn,!0},this.hasRenderPass=function(){return M},this.end=function(S,T){S.toneMapping=g,p=!0;let _=a,b=o;for(let C=0;C<y.length;C++){const R=y[C];R.enabled!==!1&&(R.render(S,b,_,T),R.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,u.defines={},Ze.getTransfer(m)===lt&&(u.defines.SRGB_TRANSFER="");const C=Ig[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(v),S.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Qu=new It,ju=new As(1,1),ef=new Bu(1),tf=new Pu,nf=new yd,sf=new Fu,xh=[],_h=[],vh=new Float32Array(16),Mh=new Float32Array(9),yh=new Float32Array(4);function Ns(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let s=xh[n];if(s===void 0&&(s=new Float32Array(n),xh[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Dt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Nt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Ca(r,e){let t=_h[e];t===void 0&&(t=new Int32Array(e),_h[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Ng(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ug(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2fv(this.addr,e),Nt(t,e)}}function Og(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;r.uniform3fv(this.addr,e),Nt(t,e)}}function zg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4fv(this.addr,e),Nt(t,e)}}function Fg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;yh.set(i),r.uniformMatrix2fv(this.addr,!1,yh),Nt(t,i)}}function kg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;Mh.set(i),r.uniformMatrix3fv(this.addr,!1,Mh),Nt(t,i)}}function Bg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,i))return;vh.set(i),r.uniformMatrix4fv(this.addr,!1,vh),Nt(t,i)}}function Hg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Gg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2iv(this.addr,e),Nt(t,e)}}function Vg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;r.uniform3iv(this.addr,e),Nt(t,e)}}function Wg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4iv(this.addr,e),Nt(t,e)}}function Xg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function qg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2uiv(this.addr,e),Nt(t,e)}}function Kg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;r.uniform3uiv(this.addr,e),Nt(t,e)}}function Yg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4uiv(this.addr,e),Nt(t,e)}}function Pa(r){return r.version===0&&(r.compareFunction=Eu,r.needsUpdate=!0),r}function $g(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=Pa(ju):s=Qu,t.setTexture2D(e||s,n)}function Zg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||nf,n)}function Jg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Pa(ef):s=sf,t.setTextureCube(e||s,n)}function Qg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||tf,n)}function jg(r){switch(r){case 5126:return Ng;case 35664:return Ug;case 35665:return Og;case 35666:return zg;case 35674:return Fg;case 35675:return kg;case 35676:return Bg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Kg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Qg}}function ex(r,e){r.uniform1fv(this.addr,e)}function tx(r,e){const t=Ns(e,this.size,2);r.uniform2fv(this.addr,t)}function ix(r,e){const t=Ns(e,this.size,3);r.uniform3fv(this.addr,t)}function nx(r,e){const t=Ns(e,this.size,4);r.uniform4fv(this.addr,t)}function sx(r,e){const t=Ns(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function rx(r,e){const t=Ns(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ax(r,e){const t=Ns(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ox(r,e){r.uniform1iv(this.addr,e)}function lx(r,e){r.uniform2iv(this.addr,e)}function cx(r,e){r.uniform3iv(this.addr,e)}function hx(r,e){r.uniform4iv(this.addr,e)}function ux(r,e){r.uniform1uiv(this.addr,e)}function fx(r,e){r.uniform2uiv(this.addr,e)}function dx(r,e){r.uniform3uiv(this.addr,e)}function px(r,e){r.uniform4uiv(this.addr,e)}function mx(r,e,t){const i=this.cache,n=e.length,s=Ca(t,n);Dt(i,s)||(r.uniform1iv(this.addr,s),Nt(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Pa(ju):a=Qu;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,s[o])}function gx(r,e,t){const i=this.cache,n=e.length,s=Ca(t,n);Dt(i,s)||(r.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||nf,s[a])}function xx(r,e,t){const i=this.cache,n=e.length,s=Ca(t,n);Dt(i,s)||(r.uniform1iv(this.addr,s),Nt(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Pa(ef):a=sf;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,s[o])}function _x(r,e,t){const i=this.cache,n=e.length,s=Ca(t,n);Dt(i,s)||(r.uniform1iv(this.addr,s),Nt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||tf,s[a])}function vx(r){switch(r){case 5126:return ex;case 35664:return tx;case 35665:return ix;case 35666:return nx;case 35674:return sx;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return fx;case 36295:return dx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}class Mx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}}class yx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vx(t.type)}}class Sx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const o=n[s];o.setValue(e,t[o.id],i)}}}const co=/(\w+)(\])?(\[|\.)?/g;function Sh(r,e){r.seq.push(e),r.map[e.id]=e}function bx(r,e,t){const i=r.name,n=i.length;for(co.lastIndex=0;;){const s=co.exec(i),a=co.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Sh(t,c===void 0?new Mx(o,r,e):new yx(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new Sx(o),Sh(t,u)),t=u}}}class aa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);bx(o,l,this)}const n=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const a=e[n];a.id in t&&i.push(a)}return i}}function bh(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const Tx=37297;let wx=0;function Ex(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Th=new Ve;function Ax(r){Ze._getMatrix(Th,Ze.workingColorSpace,r);const e=`mat3( ${Th.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(r)){case da:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function wh(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Ex(r.getShaderSource(e),o)}else return s}function Rx(r,e){const t=Ax(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Cx={[Tl]:"Linear",[wl]:"Reinhard",[El]:"Cineon",[Sa]:"ACESFilmic",[Rl]:"AgX",[Cl]:"Neutral",[Al]:"Custom"};function Px(r,e){const t=Cx[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Kr=new I;function Lx(){Ze.getLuminanceCoefficients(Kr);const r=Kr.x.toFixed(4),e=Kr.y.toFixed(4),t=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function Dx(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Nx(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(e,n),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Qs(r){return r!==""}function Eh(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ah(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(r){return r.replace(Ux,Ox)}function Ox(r,e){const t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dl(t)}const zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(r){return r.replace(zx,Fx)}function Fx(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Ch(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const kx={[js]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function Bx(r){return kx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hx={[rr]:"ENVMAP_MODE_REFRACTION"};function Gx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Hx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Vx={[pu]:"ENVMAP_BLENDING_MULTIPLY",[Of]:"ENVMAP_BLENDING_MIX",[zf]:"ENVMAP_BLENDING_ADD"};function Wx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Vx[r.combine]||"ENVMAP_BLENDING_NONE"}function Xx(r,e,t,i){const n=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Bx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gx(t),u=Wx(t),f=Ix(t),d=Dx(s),m=n.createProgram();let x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Qs).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(x=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gn?"#define TONE_MAPPING":"",t.toneMapping!==gn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==gn?Px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Rx("linearToOutputTexel",t.outputColorSpace),Lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),a=dl(a),a=Eh(a,t),a=Ah(a,t),o=dl(o),o=Eh(o,t),o=Ah(o,t),a=Rh(a),o=Rh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=g+x+a,y=g+p+o,M=bh(n,n.VERTEX_SHADER,v),S=bh(n,n.FRAGMENT_SHADER,y);n.attachShader(m,M),n.attachShader(m,S),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function T(R){if(r.debug.checkShaderErrors){const D=n.getProgramInfoLog(m)||"",O=n.getShaderInfoLog(M)||"",G=n.getShaderInfoLog(S)||"",L=D.trim(),P=O.trim(),k=G.trim();let F=!0,j=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,M,S);else{const W=wh(n,M,"vertex"),$=wh(n,S,"fragment");He("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+W+`
`+$)}else L!==""?Ie("WebGLProgram: Program Info Log:",L):(P===""||k==="")&&(j=!1);j&&(R.diagnostics={runnable:F,programLog:L,vertexShader:{log:P,prefix:x},fragmentShader:{log:k,prefix:p}})}n.deleteShader(M),n.deleteShader(S),_=new aa(n,m),b=Nx(n,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(m,Tx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}let qx=0;class Kx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Yx(e),t.set(e,i)),i}}class Yx{constructor(e){this.id=qx++,this.code=e,this.usedTimes=0}}function $x(r){return r===$n||r===ua||r===fa}function Zx(r,e,t,i,n,s){const a=new Lu,o=new Kx,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,C,R,D,O){const G=R.fog,L=D.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||P,k),j=f[_.type];let W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&Ie("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ie=$!==void 0?$.length:0;let be=0;L.morphAttributes.position!==void 0&&(be=1),L.morphAttributes.normal!==void 0&&(be=2),L.morphAttributes.color!==void 0&&(be=3);let ke,K,ue,Te;if(j){const Me=Zi[j];ke=Me.vertexShader,K=Me.fragmentShader}else{ke=_.vertexShader,K=_.fragmentShader;const Me=o.getVertexShaderStage(_),ct=o.getFragmentShaderStage(_);o.update(_,Me,ct),ue=Me.id,Te=ct.id}const Pe=r.getRenderTarget(),ve=r.state.buffers.depth.getReversed(),Be=D.isInstancedMesh===!0,Mt=D.isBatchedMesh===!0,Oe=!!_.map,it=!!_.matcap,rt=!!F,qe=rt&&F.isPMREMTexture===!0,Bt=!!_.aoMap,Rt=!!_.lightMap,ii=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,Wi=!!_.displacementMap,Ut=!!_.emissiveMap,_i=!!_.metalnessMap,vi=!!_.roughnessMap,Mi=_.anisotropy>0,z=_.clearcoat>0,yi=_.diffuseRoughness>0,xt=_.dispersion>0,_t=_.retroreflectivity>0,_e=_.iridescence>0,Ct=_.sheen>0,Fe=_.transmission>0,Ge=Mi&&!!_.anisotropyMap,A=z&&!!_.clearcoatMap,w=z&&!!_.clearcoatNormalMap,H=z&&!!_.clearcoatRoughnessMap,re=yi&&!!_.diffuseRoughnessMap,ee=_e&&!!_.iridescenceMap,ce=_e&&!!_.iridescenceThicknessMap,me=Ct&&!!_.sheenColorMap,Y=Ct&&!!_.sheenRoughnessMap,Z=!!_.specularMap,fe=!!_.specularColorMap,N=!!_.specularIntensityMap,J=Fe&&!!_.transmissionMap,q=Fe&&!!_.thicknessMap,de=!!_.gradientMap,le=!!_.alphaMap,he=_.alphaTest>0,Le=!!_.alphaHash,Ke=!!_.extensions;let oe=gn;_.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(oe=r.toneMapping);const Ne=qe?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Xe={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:ke,fragmentShader:K,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:Te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Mt,batchingColor:Mt&&D._colorsTexture!==null,instancing:Be,instancingColor:Be&&D.instanceColor!==null,instancingMorph:Be&&D.morphTexture!==null,outputColorSpace:Pe===null?r.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:it,envMap:rt,envMapMode:rt&&F.mapping,envMapPMREM:qe,envMapMaxLod:qe?Ne.length-1:null,envMapSize:qe?Ne[0].width:null,aoMap:Bt,lightMap:Rt,bumpMap:ii,normalMap:yt,displacementMap:Wi,emissiveMap:Ut,normalMapObjectSpace:yt&&_.normalMapType===Gf,normalMapTangentSpace:yt&&_.normalMapType===cl,packedNormalMap:yt&&_.normalMapType===cl&&$x(_.normalMap.format),metalnessMap:_i,roughnessMap:vi,anisotropy:Mi,anisotropyMap:Ge,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:yi,diffuseRoughnessMap:re,dispersion:xt,retroreflection:_t,iridescence:_e,iridescenceMap:ee,iridescenceThicknessMap:ce,sheen:Ct,sheenColorMap:me,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:fe,specularIntensityMap:N,transmission:Fe,transmissionMap:J,thicknessMap:q,gradientMap:de,opaque:_.transparent===!1&&_.blending===er&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:he,alphaHash:Le,combine:_.combine,mapUv:Oe&&d(_.map.channel),aoMapUv:Bt&&d(_.aoMap.channel),lightMapUv:Rt&&d(_.lightMap.channel),bumpMapUv:ii&&d(_.bumpMap.channel),normalMapUv:yt&&d(_.normalMap.channel),displacementMapUv:Wi&&d(_.displacementMap.channel),emissiveMapUv:Ut&&d(_.emissiveMap.channel),metalnessMapUv:_i&&d(_.metalnessMap.channel),roughnessMapUv:vi&&d(_.roughnessMap.channel),anisotropyMapUv:Ge&&d(_.anisotropyMap.channel),clearcoatMapUv:A&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(_.sheenRoughnessMap.channel),specularMapUv:Z&&d(_.specularMap.channel),specularColorMapUv:fe&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:J&&d(_.transmissionMap.channel),thicknessMapUv:q&&d(_.thicknessMap.channel),alphaMapUv:le&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(yt||Mi),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Oe||le),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:be,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:oe,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&Ze.getTransfer(_.map.colorSpace)===lt,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(_.emissiveMap.colorSpace)===lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===di,flipSided:_.side===jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ke&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&_.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(b,_),g(b,_),b.push(r.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const b=f[_.type];let C;if(b){const R=Zi[b];C=dr.clone(R.uniforms)}else C=_.uniforms;return C}function y(_,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new Xx(r,b,_,n),c.push(C),h.set(b,C)),C}function M(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:T}}function Jx(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function Qx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Ph(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Lh(){const r=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,p,g){let v=r[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},r[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=p,v.group=g),e++,v}function l(f,d,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);const y=o(f,d,m,x,p,g);m.transmission>0?i.push(y):m.transparent===!0?n.push(y):t.push(y)}function c(f,d,m,x,p,g){const v=o(f,d,m,x,p,g);m.transmission>0?i.unshift(v):m.transparent===!0?n.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||Qx),i.length>1&&i.sort(d||Ph),n.length>1&&n.sort(d||Ph)}function u(){for(let f=e,d=r.length;f<d;f++){const m=r[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function jx(){let r=new WeakMap;function e(i,n){const s=r.get(i);let a;return s===void 0?(a=new Lh,r.set(i,[a])):n>=s.length?(a=new Lh,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function e_(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new xe};break;case"SpotLight":t={position:new I,direction:new I,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new I,halfWidth:new I,halfHeight:new I};break}return r[e.id]=t,t}}}function t_(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let i_=0;function n_(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function s_(r){const e=new e_,t=t_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const n=new I,s=new ze,a=new ze;function o(c){let h=0,u=0,f=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,v=0,y=0,M=0,S=0,T=0,_=0,b=0,C=0,R=0;c.sort(n_);for(let O=0,G=c.length;O<G;O++){const L=c[O],P=L.color,k=L.intensity,F=L.distance;let j=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===$n?j=L.shadow.map.texture:j=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=P.r*k,u+=P.g*k,f+=P.b*k;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],k);R++}else if(L.isSunLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,ie=t.get(L);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=j;const be=$.getViewportCount();for(let ke=0;ke<be;ke++)i.sunShadowMatrix[x+ke]=$.getMatrix(ke),i.sunShadowCascade[x+ke]=$._cascadeData[ke];x+=be,m++}i.sun[d]=W,d++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,ie=t.get(L);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=L.shadow.matrix,S++}i.directional[p]=W,p++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(P).multiplyScalar(k),W.distance=F,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[v]=W;const $=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,$.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[v]=$.matrix,L.castShadow){const ie=t.get(L);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,i.spotShadow[v]=ie,i.spotShadowMap[v]=j,_++}v++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(P).multiplyScalar(k),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=W,y++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const $=L.shadow,ie=t.get(L);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=L.shadow.matrix,T++}i.point[g]=W,g++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(k),W.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[M]=W,M++}}y>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const D=i.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==y||D.hemiLength!==M||D.numSunShadows!==m||D.numDirectionalShadows!==S||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==b||D.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=y,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,D.sunLength=d,D.directionalLength=p,D.pointLength=g,D.spotLength=v,D.rectAreaLength=y,D.hemiLength=M,D.numSunShadows=m,D.numDirectionalShadows=S,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=b,D.numLightProbes=R,i.version=i_++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,p=0;const g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const M=c[v];if(M.isSunLight){const S=i.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),u++}else if(M.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),f++}else if(M.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const S=i.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const S=i.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Ih(r){const e=new s_(r),t=[],i=[],n=[];function s(u){h.camera=u,t.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r_(r){let e=new WeakMap;function t(n,s=0){const a=e.get(n);let o;return a===void 0?(o=new Ih(r),e.set(n,[o])):s>=a.length?(o=new Ih(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`,l_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],c_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Dh=new ze,Xs=new I,ho=new I;function h_(r,e,t){let i=new ur;const n=new Ue,s=new Ue,a=new ft,o=new Yd,l=new $d,c={},h=t.maxTextureSize,u={[On]:jt,[jt]:On,[di]:di},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:a_,fragmentShader:o_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Tt;m.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Q(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let g=this.type;this.render=function(T,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===uu&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);const C=r.getRenderTarget(),R=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),O=r.state;O.setBlending(Yn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const G=g!==this.type;G&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(P=>P.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,P=T.length;L<P;L++){const k=T[L],F=k.shadow;if(F===void 0){Ie("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);const j=F.getFrameExtents();n.multiply(j),s.copy(F.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/j.x),n.x=s.x*j.x,F.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/j.y),n.y=s.y*j.y,F.mapSize.y=s.y));const W=r.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||G===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===$s){if(k.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new ti(n.x,n.y,{format:$n,type:ei,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new As(n.x,n.y,wi),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=zn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Lt,F.map.depthTexture.magFilter=Lt}else k.isPointLight?(F.map=new jl(n.x),F.map.depthTexture=new Bu(n.x,ji)):(F.map=new ti(n.x,n.y),F.map.depthTexture=new As(n.x,n.y,ji)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=zn,this.type===js?(F.map.depthTexture.compareFunction=W?wu:Tu,F.map.depthTexture.minFilter=Vt,F.map.depthTexture.magFilter=Vt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Lt,F.map.depthTexture.magFilter=Lt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==n.x||F.map.height!==n.y)&&F.map.setSize(n.x,n.y);const $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();k.isPointLight!==!0&&F.updateMatrices(k,b);const ie=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let be=0;be<$;be++){const ke=F.getCamera(be);if(k.isPointLight){const K=F.camera,ue=F.matrix,Te=k.distance||K.far;Te!==K.far&&(K.far=Te,K.updateProjectionMatrix()),Xs.setFromMatrixPosition(k.matrixWorld),K.position.copy(Xs),ho.copy(K.position),ho.add(l_[be]),K.up.copy(c_[be]),K.lookAt(ho),K.updateMatrixWorld(),ue.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Dh.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Dh,K.coordinateSystem,K.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)r.setRenderTarget(F.map,be),r.clear();else{be===0&&(r.setRenderTarget(F.map),r.clear());const K=F.getViewport(be);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),O.viewport(a)}i=F.getFrustum(be),M(_,b,ke,k,ie,this.type)}F.isPointLightShadow!==!0&&this.type===$s&&v(F,b),F.needsUpdate=!1}g=this.type,p.needsUpdate=!1,r.setRenderTarget(C,R,D)};function v(T,_){const b=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new ti(n.x,n.y,{format:$n,type:ei}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(_,null,b,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(_,null,b,d,x,null)}function y(T,_,b,C){let R=null;const D=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:o,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const O=R.uuid,G=_.uuid;let L=c[O];L===void 0&&(L={},c[O]=L);let P=L[G];P===void 0&&(P=R.clone(),L[G]=P,_.addEventListener("dispose",S)),R=P}if(R.visible=_.visible,R.wireframe=_.wireframe,C===$s?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=r.properties.get(R);O.light=b}return R}function M(T,_,b,C,R,D){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===$s)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const L=e.update(T),P=T.material;if(Array.isArray(P)){const k=L.groups;for(let F=0,j=k.length;F<j;F++){const W=k[F],$=P[W.materialIndex];if($&&$.visible){const ie=y(T,$,C,D);T.onBeforeShadow(r,T,_,b,L,ie,W),r.renderBufferDirect(b,null,L,ie,T,W),T.onAfterShadow(r,T,_,b,L,ie,W)}}}else if(P.visible){const k=y(T,P,C,D);T.onBeforeShadow(r,T,_,b,L,k,null),r.renderBufferDirect(b,null,L,k,T,null),T.onAfterShadow(r,T,_,b,L,k,null)}}const G=T.children;for(let L=0,P=G.length;L<P;L++)M(G[L],_,b,C,R,D)}function S(T){T.target.removeEventListener("dispose",S);for(const b in c){const C=c[b],R=T.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function u_(r,e){function t(){let N=!1;const J=new ft;let q=null;const de=new ft(0,0,0,0);return{setMask:function(le){q!==le&&!N&&(r.colorMask(le,le,le,le),q=le)},setLocked:function(le){N=le},setClear:function(le,he,Le,Ke,oe){oe===!0&&(le*=Ke,he*=Ke,Le*=Ke),J.set(le,he,Le,Ke),de.equals(J)===!1&&(r.clearColor(le,he,Le,Ke),de.copy(J))},reset:function(){N=!1,q=null,de.set(-1,0,0,0)}}}function i(){let N=!1,J=!1,q=null,de=null,le=null;return{setReversed:function(he){if(J!==he){const Le=e.get("EXT_clip_control");he?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),J=he;const Ke=le;le=null,this.setClear(Ke)}},getReversed:function(){return J},setTest:function(he){he?ve(r.DEPTH_TEST):Be(r.DEPTH_TEST)},setMask:function(he){q!==he&&!N&&(r.depthMask(he),q=he)},setFunc:function(he){if(J&&(he=jf[he]),de!==he){switch(he){case wo:r.depthFunc(r.NEVER);break;case Eo:r.depthFunc(r.ALWAYS);break;case Ao:r.depthFunc(r.LESS);break;case sr:r.depthFunc(r.LEQUAL);break;case Ro:r.depthFunc(r.EQUAL);break;case Co:r.depthFunc(r.GEQUAL);break;case Po:r.depthFunc(r.GREATER);break;case Lo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}de=he}},setLocked:function(he){N=he},setClear:function(he){le!==he&&(le=he,J&&(he=1-he),r.clearDepth(he))},reset:function(){N=!1,q=null,de=null,le=null,J=!1}}}function n(){let N=!1,J=null,q=null,de=null,le=null,he=null,Le=null,Ke=null,oe=null;return{setTest:function(Ne){N||(Ne?ve(r.STENCIL_TEST):Be(r.STENCIL_TEST))},setMask:function(Ne){J!==Ne&&!N&&(r.stencilMask(Ne),J=Ne)},setFunc:function(Ne,Xe,Me){(q!==Ne||de!==Xe||le!==Me)&&(r.stencilFunc(Ne,Xe,Me),q=Ne,de=Xe,le=Me)},setOp:function(Ne,Xe,Me){(he!==Ne||Le!==Xe||Ke!==Me)&&(r.stencilOp(Ne,Xe,Me),he=Ne,Le=Xe,Ke=Me)},setLocked:function(Ne){N=Ne},setClear:function(Ne){oe!==Ne&&(r.clearStencil(Ne),oe=Ne)},reset:function(){N=!1,J=null,q=null,de=null,le=null,he=null,Le=null,Ke=null,oe=null}}}const s=new t,a=new i,o=new n;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,v=null,y=null,M=null,S=null,T=null,_=null,b=new xe(0,0,0),C=0,R=!1,D=null,O=null,G=null,L=null,P=null;const k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,j=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=j>=2);let $=null,ie={};const be=r.getParameter(r.SCISSOR_BOX),ke=r.getParameter(r.VIEWPORT),K=new ft().fromArray(be),ue=new ft().fromArray(ke);function Te(N,J,q,de){const le=new Uint8Array(4),he=r.createTexture();r.bindTexture(N,he),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Le=0;Le<q;Le++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(J,0,r.RGBA,1,1,de,0,r.RGBA,r.UNSIGNED_BYTE,le):r.texImage2D(J+Le,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,le);return he}const Pe={};Pe[r.TEXTURE_2D]=Te(r.TEXTURE_2D,r.TEXTURE_2D,1),Pe[r.TEXTURE_CUBE_MAP]=Te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[r.TEXTURE_2D_ARRAY]=Te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Pe[r.TEXTURE_3D]=Te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(r.DEPTH_TEST),a.setFunc(sr),ii(!1),yt(xc),ve(r.CULL_FACE),Bt(Yn);function ve(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function Be(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Mt(N,J){return f[N]!==J?(r.bindFramebuffer(N,J),f[N]=J,N===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=J),N===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=J),!0):!1}function Oe(N,J){let q=m,de=!1;if(N){q=d.get(J),q===void 0&&(q=[],d.set(J,q));const le=N.textures;if(q.length!==le.length||q[0]!==r.COLOR_ATTACHMENT0){for(let he=0,Le=le.length;he<Le;he++)q[he]=r.COLOR_ATTACHMENT0+he;q.length=le.length,de=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,de=!0);de&&r.drawBuffers(q)}function it(N){return x!==N?(r.useProgram(N),x=N,!0):!1}const rt={[ds]:r.FUNC_ADD,[vf]:r.FUNC_SUBTRACT,[Mf]:r.FUNC_REVERSE_SUBTRACT};rt[yf]=r.MIN,rt[Sf]=r.MAX;const qe={[bf]:r.ZERO,[Tf]:r.ONE,[wf]:r.SRC_COLOR,[fu]:r.SRC_ALPHA,[Lf]:r.SRC_ALPHA_SATURATE,[Cf]:r.DST_COLOR,[Af]:r.DST_ALPHA,[Ef]:r.ONE_MINUS_SRC_COLOR,[du]:r.ONE_MINUS_SRC_ALPHA,[Pf]:r.ONE_MINUS_DST_COLOR,[Rf]:r.ONE_MINUS_DST_ALPHA,[If]:r.CONSTANT_COLOR,[Df]:r.ONE_MINUS_CONSTANT_COLOR,[Nf]:r.CONSTANT_ALPHA,[Uf]:r.ONE_MINUS_CONSTANT_ALPHA};function Bt(N,J,q,de,le,he,Le,Ke,oe,Ne){if(N===Yn){p===!0&&(Be(r.BLEND),p=!1);return}if(p===!1&&(ve(r.BLEND),p=!0),N!==_f){if(N!==g||Ne!==R){if((v!==ds||S!==ds)&&(r.blendEquation(r.FUNC_ADD),v=ds,S=ds),Ne)switch(N){case er:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case To:r.blendFunc(r.ONE,r.ONE);break;case _c:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case vc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:He("WebGLState: Invalid blending: ",N);break}else switch(N){case er:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case To:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case _c:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",N);break}y=null,M=null,T=null,_=null,b.set(0,0,0),C=0,g=N,R=Ne}return}le=le||J,he=he||q,Le=Le||de,(J!==v||le!==S)&&(r.blendEquationSeparate(rt[J],rt[le]),v=J,S=le),(q!==y||de!==M||he!==T||Le!==_)&&(r.blendFuncSeparate(qe[q],qe[de],qe[he],qe[Le]),y=q,M=de,T=he,_=Le),(Ke.equals(b)===!1||oe!==C)&&(r.blendColor(Ke.r,Ke.g,Ke.b,oe),b.copy(Ke),C=oe),g=N,R=!1}function Rt(N,J){N.side===di?Be(r.CULL_FACE):ve(r.CULL_FACE);let q=N.side===jt;J&&(q=!q),ii(q),N.blending===er&&N.transparent===!1?Bt(Yn):Bt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const de=N.stencilWrite;o.setTest(de),de&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ut(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(r.SAMPLE_ALPHA_TO_COVERAGE):Be(r.SAMPLE_ALPHA_TO_COVERAGE)}function ii(N){D!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),D=N)}function yt(N){N!==gf?(ve(r.CULL_FACE),N!==O&&(N===xc?r.cullFace(r.BACK):N===xf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Be(r.CULL_FACE),O=N}function Wi(N){N!==G&&(F&&r.lineWidth(N),G=N)}function Ut(N,J,q){N?(ve(r.POLYGON_OFFSET_FILL),(L!==J||P!==q)&&(L=J,P=q,a.getReversed()&&(J=-J,q=-q),r.polygonOffset(J,q))):Be(r.POLYGON_OFFSET_FILL)}function _i(N){N?ve(r.SCISSOR_TEST):Be(r.SCISSOR_TEST)}function vi(N){N===void 0&&(N=r.TEXTURE0+k-1),$!==N&&(r.activeTexture(N),$=N)}function Mi(N,J,q){q===void 0&&($===null?q=r.TEXTURE0+k-1:q=$);let de=ie[q];de===void 0&&(de={type:void 0,texture:void 0},ie[q]=de),(de.type!==N||de.texture!==J)&&($!==q&&(r.activeTexture(q),$=q),r.bindTexture(N,J||Pe[N]),de.type=N,de.texture=J)}function z(){const N=ie[$];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function yi(){try{r.compressedTexImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function xt(){try{r.compressedTexImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function _t(){try{r.texSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function _e(){try{r.texSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function Ct(){try{r.compressedTexSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function Fe(){try{r.compressedTexSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function Ge(){try{r.texStorage2D(...arguments)}catch(N){He("WebGLState:",N)}}function A(){try{r.texStorage3D(...arguments)}catch(N){He("WebGLState:",N)}}function w(){try{r.texImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function H(){try{r.texImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function re(N){return u[N]!==void 0?u[N]:r.getParameter(N)}function ee(N,J){u[N]!==J&&(r.pixelStorei(N,J),u[N]=J)}function ce(N){K.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function me(N){ue.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),ue.copy(N))}function Y(N,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let de=q.get(N);de===void 0&&(de=r.getUniformBlockIndex(J,N.name),r.uniformBlockBinding(J,de,de),q.set(N,de))}function Z(N,J,q){const le=c.get(J).get(N);l[le]!==q&&(r.bindBufferBase(r.UNIFORM_BUFFER,le,q),l[le]=q)}function fe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,ie={},f={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,v=null,y=null,M=null,S=null,T=null,_=null,b=new xe(0,0,0),C=0,R=!1,D=null,O=null,G=null,L=null,P=null,K.set(0,0,r.canvas.width,r.canvas.height),ue.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ve,disable:Be,bindFramebuffer:Mt,drawBuffers:Oe,useProgram:it,setBlending:Bt,setMaterial:Rt,setFlipSided:ii,setCullFace:yt,setLineWidth:Wi,setPolygonOffset:Ut,setScissorTest:_i,activeTexture:vi,bindTexture:Mi,unbindTexture:z,compressedTexImage2D:yi,compressedTexImage3D:xt,texImage2D:w,texImage3D:H,pixelStorei:ee,getParameter:re,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Ge,texStorage3D:A,texSubImage2D:_t,texSubImage3D:_e,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Fe,scissor:ce,viewport:me,reset:fe}}function f_(r,e,t,i,n,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,h=new WeakMap,u=new Set;let f;const d=new WeakMap,m=new Set,x=new FinalizationRegistry(A=>m.delete(A));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return p?new OffscreenCanvas(A,w):hr("canvas")}function v(A,w,H){let re=1;const ee=Ge(A);if((ee.width>H||ee.height>H)&&(re=H/Math.max(ee.width,ee.height)),re<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ce=Math.floor(re*ee.width),me=Math.floor(re*ee.height);f===void 0&&(f=g(ce,me));const Y=w?g(ce,me):f;return Y.width=ce,Y.height=me,Y.getContext("2d").drawImage(A,0,0,ce,me),Ie("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ce+"x"+me+")."),Y}else return"data"in A&&Ie("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function y(A){return A.generateMipmaps}function M(A){r.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(A,w,H,re,ee,ce=!1){if(A!==null){if(r[A]!==void 0)return r[A];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;re&&(me=e.get("EXT_texture_norm16"),me||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=w;if(w===r.RED&&(H===r.FLOAT&&(Y=r.R32F),H===r.HALF_FLOAT&&(Y=r.R16F),H===r.UNSIGNED_BYTE&&(Y=r.R8),H===r.UNSIGNED_SHORT&&me&&(Y=me.R16_EXT),H===r.SHORT&&me&&(Y=me.R16_SNORM_EXT)),w===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.R8UI),H===r.UNSIGNED_SHORT&&(Y=r.R16UI),H===r.UNSIGNED_INT&&(Y=r.R32UI),H===r.BYTE&&(Y=r.R8I),H===r.SHORT&&(Y=r.R16I),H===r.INT&&(Y=r.R32I)),w===r.RG&&(H===r.FLOAT&&(Y=r.RG32F),H===r.HALF_FLOAT&&(Y=r.RG16F),H===r.UNSIGNED_BYTE&&(Y=r.RG8),H===r.UNSIGNED_SHORT&&me&&(Y=me.RG16_EXT),H===r.SHORT&&me&&(Y=me.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.RG8UI),H===r.UNSIGNED_SHORT&&(Y=r.RG16UI),H===r.UNSIGNED_INT&&(Y=r.RG32UI),H===r.BYTE&&(Y=r.RG8I),H===r.SHORT&&(Y=r.RG16I),H===r.INT&&(Y=r.RG32I)),w===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),H===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),H===r.UNSIGNED_INT&&(Y=r.RGB32UI),H===r.BYTE&&(Y=r.RGB8I),H===r.SHORT&&(Y=r.RGB16I),H===r.INT&&(Y=r.RGB32I)),w===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),H===r.UNSIGNED_INT&&(Y=r.RGBA32UI),H===r.BYTE&&(Y=r.RGBA8I),H===r.SHORT&&(Y=r.RGBA16I),H===r.INT&&(Y=r.RGBA32I)),w===r.RGB&&(H===r.UNSIGNED_SHORT&&me&&(Y=me.RGB16_EXT),H===r.SHORT&&me&&(Y=me.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),w===r.RGBA){const Z=ce?da:Ze.getTransfer(ee);H===r.FLOAT&&(Y=r.RGBA32F),H===r.HALF_FLOAT&&(Y=r.RGBA16F),H===r.UNSIGNED_BYTE&&(Y=Z===lt?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&me&&(Y=me.RGBA16_EXT),H===r.SHORT&&me&&(Y=me.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(A,w){let H;return A?w===null||w===ji||w===ws?H=r.DEPTH24_STENCIL8:w===wi?H=r.DEPTH32F_STENCIL8:w===ar&&(H=r.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ji||w===ws?H=r.DEPTH_COMPONENT24:w===wi?H=r.DEPTH_COMPONENT32F:w===ar&&(H=r.DEPTH_COMPONENT16),H}function b(A,w){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==Lt&&A.minFilter!==Vt?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function C(A){const w=new WeakRef(A);i.get(A).__ref=w,m.add(w),x.register(A,w,w)}function R(A){const w=i.get(A).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function D(A){G(A.target)}function O(A){L(A.target)}function G(A){A.removeEventListener("dispose",D),R(A),k(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function L(A){A.removeEventListener("dispose",O),R(A),j(A)}function P(){for(const A of m){const w=A.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):G(w))}m.clear(),u.clear()}function k(A){const w=i.get(A);if(w.__webglInit===void 0)return;const H=A.source,re=d.get(H);if(re){const ee=re[w.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&F(A),Object.keys(re).length===0&&d.delete(H)}i.remove(A)}function F(A){const w=i.get(A);r.deleteTexture(w.__webglTexture);const H=A.source,re=d.get(H);delete re[w.__cacheKey],a.memory.textures--}function j(A){const w=i.get(A);w.__depthDisposeCallback&&w.__depthDisposeCallback();const H=A.depthTexture;if(H&&H.renderTarget===A&&G(H),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let ce=0;ce<w.__webglFramebuffer[ee].length;ce++)r.deleteFramebuffer(w.__webglFramebuffer[ee][ce]);else r.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)r.deleteFramebuffer(w.__webglFramebuffer[ee]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const re=A.textures;for(let ee=0,ce=re.length;ee<ce;ee++){const me=i.get(re[ee]);me.__webglTexture&&(r.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(re[ee])}i.remove(A)}let W=0;function $(){W=0}function ie(){return W}function be(A){W=A}function ke(){const A=W;return A>=n.maxTextures&&Ie("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function K(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.mipmapsAutoUpdate),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function ue(A,w){const H=i.get(A);if(A.isVideoTexture&&Ct(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){const re=A.image;if(re===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(H,A,w);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+w)}function Te(A,w){const H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){Rt(H,A,w);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+w)}function Pe(A,w){const H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){Rt(H,A,w);return}t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+w)}function ve(A,w){const H=i.get(A);if(A.version>0&&H.__version!==A.version){ii(H,A,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+w)}const Be={[vn]:r.REPEAT,[Ui]:r.CLAMP_TO_EDGE,[ha]:r.MIRRORED_REPEAT},Mt={[Lt]:r.NEAREST,[gu]:r.NEAREST_MIPMAP_NEAREST,[Zs]:r.NEAREST_MIPMAP_LINEAR,[Vt]:r.LINEAR,[ta]:r.LINEAR_MIPMAP_NEAREST,[Oi]:r.LINEAR_MIPMAP_LINEAR},Oe={[Wf]:r.NEVER,[Eu]:r.ALWAYS,[Xf]:r.LESS,[Tu]:r.LEQUAL,[qf]:r.EQUAL,[wu]:r.GEQUAL,[Kf]:r.GREATER,[Yf]:r.NOTEQUAL};function it(A,w){if(w.type===wi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Vt||w.magFilter===ta||w.magFilter===Zs||w.magFilter===Oi||w.minFilter===Vt||w.minFilter===ta||w.minFilter===Zs||w.minFilter===Oi)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,Be[w.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,Be[w.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,Be[w.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,Mt[w.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,Mt[w.minFilter]),w.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,Oe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Lt||w.minFilter!==Zs&&w.minFilter!==Oi||w.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function rt(A,w){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",D),C(w));const re=w.source;let ee=d.get(re);ee===void 0&&(ee={},d.set(re,ee));const ce=K(w);if(ce!==A.__cacheKey){ee[ce]===void 0&&(ee[ce]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[ce].usedTimes++;const me=ee[A.__cacheKey];me!==void 0&&(ee[A.__cacheKey].usedTimes--,me.usedTimes===0&&F(w)),A.__cacheKey=ce,A.__webglTexture=ee[ce].texture}return H}function qe(A,w,H){return Math.floor(Math.floor(A/H)/w)}function Bt(A,w,H,re){const ce=A.updateRanges;if(ce.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,H,re,w.data);else{ce.sort((N,J)=>N.start-J.start);let me=0;for(let N=1;N<ce.length;N++){const J=ce[me],q=ce[N],de=J.start+J.count,le=qe(q.start,w.width,4),he=qe(J.start,w.width,4);q.start<=de+1&&le===he&&qe(q.start+q.count-1,w.width,4)===le?J.count=Math.max(J.count,q.start+q.count-J.start):(++me,ce[me]=q)}ce.length=me+1;const Y=t.getParameter(r.UNPACK_ROW_LENGTH),Z=t.getParameter(r.UNPACK_SKIP_PIXELS),fe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let N=0,J=ce.length;N<J;N++){const q=ce[N],de=Math.floor(q.start/4),le=Math.ceil(q.count/4),he=de%w.width,Le=Math.floor(de/w.width),Ke=le,oe=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,he),t.pixelStorei(r.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(r.TEXTURE_2D,0,he,Le,Ke,oe,H,re,w.data)}A.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Y),t.pixelStorei(r.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(r.UNPACK_SKIP_ROWS,fe)}}function Rt(A,w,H){let re=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=r.TEXTURE_3D);const ee=rt(A,w),ce=w.source;t.bindTexture(re,A.__webglTexture,r.TEXTURE0+H);const me=i.get(ce);if(ce.version!==me.__version||ee===!0){if(t.activeTexture(r.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const oe=Ze.getPrimaries(Ze.workingColorSpace),Ne=w.colorSpace===Ln?null:Ze.getPrimaries(w.colorSpace),Xe=w.colorSpace===Ln||oe===Ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=v(w.image,!1,n.maxTextureSize);Z=Fe(w,Z);const fe=s.convert(w.format,w.colorSpace),N=s.convert(w.type);let J=T(w.internalFormat,fe,N,w.normalized,w.colorSpace,w.isVideoTexture);it(re,w);let q;const de=w.mipmaps,le=w.isVideoTexture!==!0,he=me.__version===void 0||ee===!0,Le=ce.dataReady,Ke=b(w,Z);if(w.isDepthTexture)J=_(w.format===Dn,w.type),he&&(le?t.texStorage2D(r.TEXTURE_2D,1,J,Z.width,Z.height):t.texImage2D(r.TEXTURE_2D,0,J,Z.width,Z.height,0,fe,N,null));else if(w.isDataTexture)if(de.length>0){le&&he&&t.texStorage2D(r.TEXTURE_2D,Ke,J,de[0].width,de[0].height);for(let oe=0,Ne=de.length;oe<Ne;oe++)q=de[oe],le?Le&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,q.width,q.height,fe,N,q.data):t.texImage2D(r.TEXTURE_2D,oe,J,q.width,q.height,0,fe,N,q.data);w.generateMipmaps=!1}else le?(he&&t.texStorage2D(r.TEXTURE_2D,Ke,J,Z.width,Z.height),Le&&Bt(w,Z,fe,N)):t.texImage2D(r.TEXTURE_2D,0,J,Z.width,Z.height,0,fe,N,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&he&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ke,J,de[0].width,de[0].height,Z.depth);for(let oe=0,Ne=de.length;oe<Ne;oe++)if(q=de[oe],w.format!==zi)if(fe!==null)if(le){if(Le)if(w.layerUpdates.size>0){const Xe=fh(q.width,q.height,w.format,w.type);for(const Me of w.layerUpdates){const ct=q.data.subarray(Me*Xe/q.data.BYTES_PER_ELEMENT,(Me+1)*Xe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,Me,q.width,q.height,1,fe,ct)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,q.width,q.height,Z.depth,fe,q.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,oe,J,q.width,q.height,Z.depth,0,q.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Le&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,oe,0,0,0,q.width,q.height,Z.depth,fe,N,q.data):t.texImage3D(r.TEXTURE_2D_ARRAY,oe,J,q.width,q.height,Z.depth,0,fe,N,q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{le&&he&&t.texStorage2D(r.TEXTURE_2D,Ke,J,de[0].width,de[0].height);for(let oe=0,Ne=de.length;oe<Ne;oe++)q=de[oe],w.format!==zi?fe!==null?le?Le&&t.compressedTexSubImage2D(r.TEXTURE_2D,oe,0,0,q.width,q.height,fe,q.data):t.compressedTexImage2D(r.TEXTURE_2D,oe,J,q.width,q.height,0,q.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Le&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,q.width,q.height,fe,N,q.data):t.texImage2D(r.TEXTURE_2D,oe,J,q.width,q.height,0,fe,N,q.data)}else if(w.isDataArrayTexture)if(le){if(he&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ke,J,Z.width,Z.height,Z.depth),Le)if(w.layerUpdates.size>0){const oe=fh(Z.width,Z.height,w.format,w.type);for(const Ne of w.layerUpdates){const Xe=Z.data.subarray(Ne*oe/Z.data.BYTES_PER_ELEMENT,(Ne+1)*oe/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ne,Z.width,Z.height,1,fe,N,Xe)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,fe,N,Z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,fe,N,Z.data);else if(w.isData3DTexture)le?(he&&t.texStorage3D(r.TEXTURE_3D,Ke,J,Z.width,Z.height,Z.depth),Le&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,fe,N,Z.data)):t.texImage3D(r.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,fe,N,Z.data);else if(w.isFramebufferTexture){if(he)if(le)t.texStorage2D(r.TEXTURE_2D,Ke,J,Z.width,Z.height);else{let oe=Z.width,Ne=Z.height;for(let Xe=0;Xe<Ke;Xe++)t.texImage2D(r.TEXTURE_2D,Xe,J,oe,Ne,0,fe,N,null),oe>>=1,Ne>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in r){const oe=r.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Z.parentNode!==oe){oe.appendChild(Z),u.add(w),oe.onpaint=Ne=>{const Xe=Ne.changedElements;for(const Me of u)Xe.includes(Me.image)&&(Me.needsUpdate=!0)},oe.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,Z);else{const Xe=r.RGBA,Me=r.RGBA,ct=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Xe,Me,ct,Z)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(de.length>0){if(le&&he){const oe=Ge(de[0]);t.texStorage2D(r.TEXTURE_2D,Ke,J,oe.width,oe.height)}for(let oe=0,Ne=de.length;oe<Ne;oe++)q=de[oe],le?Le&&t.texSubImage2D(r.TEXTURE_2D,oe,0,0,fe,N,q):t.texImage2D(r.TEXTURE_2D,oe,J,fe,N,q);w.generateMipmaps=!1}else if(le){if(he){const oe=Ge(Z);t.texStorage2D(r.TEXTURE_2D,Ke,J,oe.width,oe.height)}Le&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,fe,N,Z)}else t.texImage2D(r.TEXTURE_2D,0,J,fe,N,Z);y(w)&&w.mipmapsAutoUpdate===!0&&M(re),me.__version=ce.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function ii(A,w,H){if(w.image.length!==6)return;const re=rt(A,w),ee=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+H);const ce=i.get(ee);if(ee.version!==ce.__version||re===!0){t.activeTexture(r.TEXTURE0+H);const me=Ze.getPrimaries(Ze.workingColorSpace),Y=w.colorSpace===Ln?null:Ze.getPrimaries(w.colorSpace),Z=w.colorSpace===Ln||me===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const fe=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,J=[];for(let Me=0;Me<6;Me++)!fe&&!N?J[Me]=v(w.image[Me],!0,n.maxCubemapSize):J[Me]=N?w.image[Me].image:w.image[Me],J[Me]=Fe(w,J[Me]);const q=J[0],de=s.convert(w.format,w.colorSpace),le=s.convert(w.type);let he=T(w.internalFormat,de,le,w.normalized,w.colorSpace);const Le=w.isVideoTexture!==!0,Ke=ce.__version===void 0||re===!0,oe=ee.dataReady;let Ne=b(w,q);it(r.TEXTURE_CUBE_MAP,w);let Xe;if(w.isDepthTexture){if(he=_(w.format===Dn,w.type),Ke)if(Le)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,he,q.width,q.height);else for(let Me=0;Me<6;Me++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,q.width,q.height,0,de,le,null)}else if(fe){Le&&Ke&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,he,q.width,q.height);for(let Me=0;Me<6;Me++){Xe=J[Me].mipmaps;for(let ct=0;ct<Xe.length;ct++){const Ot=Xe[ct];w.format!==zi?de!==null?Le?oe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct,0,0,Ot.width,Ot.height,de,Ot.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct,he,Ot.width,Ot.height,0,Ot.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct,0,0,Ot.width,Ot.height,de,le,Ot.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct,he,Ot.width,Ot.height,0,de,le,Ot.data)}}}else{if(Xe=w.mipmaps,Le&&Ke){Xe.length>0&&Ne++;const Me=Ge(J[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ne,he,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(N){Le?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,J[Me].width,J[Me].height,de,le,J[Me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,J[Me].width,J[Me].height,0,de,le,J[Me].data);for(let ct=0;ct<Xe.length;ct++){const yn=Xe[ct].image[Me].image;Le?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct+1,0,0,yn.width,yn.height,de,le,yn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct+1,he,yn.width,yn.height,0,de,le,yn.data)}}else{Le?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,de,le,J[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,de,le,J[Me]);for(let ct=0;ct<Xe.length;ct++){const Ot=Xe[ct];Le?oe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct+1,0,0,de,le,Ot.image[Me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct+1,he,de,le,Ot.image[Me])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),ce.__version=ee.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function yt(A,w,H,re,ee,ce){const me=s.convert(H.format,H.colorSpace),Y=s.convert(H.type),Z=T(H.internalFormat,me,Y,H.normalized,H.colorSpace),fe=i.get(w),N=i.get(H);if(N.__renderTarget=w,!fe.__hasExternalTextures){const J=Math.max(1,w.width>>ce),q=Math.max(1,w.height>>ce);ee===r.TEXTURE_3D||ee===r.TEXTURE_2D_ARRAY?t.texImage3D(ee,ce,Z,J,q,w.depth,0,me,Y,null):t.texImage2D(ee,ce,Z,J,q,0,me,Y,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),_e(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,ee,N.__webglTexture,0,_t(w)):(ee===r.TEXTURE_2D||ee>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,ee,N.__webglTexture,ce),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Wi(A,w,H){if(r.bindRenderbuffer(r.RENDERBUFFER,A),w.depthBuffer){const re=w.depthTexture,ee=re&&re.isDepthTexture?re.type:null,ce=_(w.stencilBuffer,ee),me=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;_e(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_t(w),ce,w.width,w.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,_t(w),ce,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ce,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,A)}else{const re=w.textures;for(let ee=0;ee<re.length;ee++){const ce=re[ee],me=s.convert(ce.format,ce.colorSpace),Y=s.convert(ce.type),Z=T(ce.internalFormat,me,Y,ce.normalized,ce.colorSpace);_e(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_t(w),Z,w.width,w.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,_t(w),Z,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Z,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ut(A,w,H){const re=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(w.depthTexture);ee.__renderTarget=w;const ce=re?w.depthTexture.image[0]:w.depthTexture.image;(!ee.__webglTexture||ce.width!==w.width||ce.height!==w.height)&&(ce.width=w.width,ce.height=w.height,w.depthTexture.needsUpdate=!0),re?ve(w.depthTexture,0):ue(w.depthTexture,0);const me=ee.__webglTexture,Y=_t(w),Z=re?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,fe=w.depthTexture.format===Dn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===zn)_e(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,fe,Z,me,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,fe,Z,me,0);else if(w.depthTexture.format===Dn)_e(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,fe,Z,me,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,fe,Z,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _i(A){const w=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){const re=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),re){const ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,re.removeEventListener("dispose",ee)};re.addEventListener("dispose",ee),w.__depthDisposeCallback=ee}w.__boundDepthTexture=re}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let re=0;re<6;re++)Ut(w.__webglFramebuffer[re],A,re);else A.texture.mipmaps.length>0?Ut(w.__webglFramebuffer[0],A,0):Ut(w.__webglFramebuffer,A,0);else if(H){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]===void 0)w.__webglDepthbuffer[re]=r.createRenderbuffer(),Wi(w.__webglDepthbuffer[re],A,!1);else{const ee=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[re];r.bindRenderbuffer(r.RENDERBUFFER,ce),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,ce)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Wi(w.__webglDepthbuffer,A,!1);else{const ee=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ce),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,ce)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function vi(A,w,H){const re=i.get(A);w!==void 0&&yt(re.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&_i(A)}function Mi(A){const w=A.texture,H=i.get(A),re=i.get(w);A.addEventListener("dispose",O),C(A);const ee=A.textures,ce=A.isWebGLCubeRenderTarget===!0,me=ee.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=w.version,a.memory.textures++),ce){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let Z=0;Z<w.mipmaps.length;Z++)H.__webglFramebuffer[Y][Z]=r.createFramebuffer()}else H.__webglFramebuffer[Y]=r.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<w.mipmaps.length;Y++)H.__webglFramebuffer[Y]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(me)for(let Y=0,Z=ee.length;Y<Z;Y++){const fe=i.get(ee[Y]);fe.__webglTexture===void 0&&(fe.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&_e(A)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Y=0;Y<ee.length;Y++){const Z=ee[Y];H.__webglColorRenderbuffer[Y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[Y]);const fe=s.convert(Z.format,Z.colorSpace),N=s.convert(Z.type),J=T(Z.internalFormat,fe,N,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),q=_t(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,q,J,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,H.__webglColorRenderbuffer[Y])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Wi(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ce){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),it(r.TEXTURE_CUBE_MAP,w);for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)yt(H.__webglFramebuffer[Y][Z],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else yt(H.__webglFramebuffer[Y],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(w)?M(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Y=0,Z=ee.length;Y<Z;Y++){const fe=ee[Y],N=i.get(fe);let J=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(J,N.__webglTexture),it(J,fe),yt(H.__webglFramebuffer,A,fe,r.COLOR_ATTACHMENT0+Y,J,0),y(fe)&&M(J)}t.unbindTexture()}else{let Y=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Y,re.__webglTexture),it(Y,w),w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)yt(H.__webglFramebuffer[Z],A,w,r.COLOR_ATTACHMENT0,Y,Z);else yt(H.__webglFramebuffer,A,w,r.COLOR_ATTACHMENT0,Y,0);y(w)?M(Y):w.mipmaps.length>0&&r.texParameteri(Y,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&_i(A)}function z(A){const w=A.textures;for(let H=0,re=w.length;H<re;H++){const ee=w[H];if(y(ee)&&ee.mipmapsAutoUpdate===!0){const ce=S(A),me=i.get(ee).__webglTexture;t.bindTexture(ce,me),M(ce),t.unbindTexture()}}}const yi=[];function xt(A){if(A.samples>0){if(_e(A)===!1){const w=A.textures,H=A.width,re=A.height;let ee=r.COLOR_BUFFER_BIT;const ce=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=i.get(A),Y=w.length>1;if(Y)for(let fe=0;fe<w.length;fe++)t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<w.length;fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=r.STENCIL_BUFFER_BIT)),Y){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);const N=i.get(w[fe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,N,0)}r.blitFramebuffer(0,0,H,re,0,0,H,re,ee,r.NEAREST),l===!0&&(yi.length=0,yi.push(r.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&yi.push(ce),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,yi))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Y)for(let fe=0;fe<w.length;fe++){t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);const N=i.get(w[fe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+fe,r.TEXTURE_2D,N,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const w=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function _t(A){return Math.min(n.maxSamples,A.samples)}function _e(A){const w=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ct(A){const w=a.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function Fe(A,w){const H=A.colorSpace,re=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==xi&&H!==Ln&&(Ze.getTransfer(H)===lt?(re!==zi||ee!==pi)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",H)),w}function Ge(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=$,this.getTextureUnits=ie,this.setTextureUnits=be,this.setTexture2D=ue,this.setTexture2DArray=Te,this.setTexture3D=Pe,this.setTextureCube=ve,this.rebindTextures=vi,this.setupRenderTarget=Mi,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=_i,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=_e,this.dispose=P}function d_(r,e){function t(i,n=Ln){let s;const a=Ze.getTransfer(n);if(i===pi)return r.UNSIGNED_BYTE;if(i===Ll)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Il)return r.UNSIGNED_SHORT_5_5_5_1;if(i===vu)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Mu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===xu)return r.BYTE;if(i===_u)return r.SHORT;if(i===ar)return r.UNSIGNED_SHORT;if(i===Pl)return r.INT;if(i===ji)return r.UNSIGNED_INT;if(i===wi)return r.FLOAT;if(i===ei)return r.HALF_FLOAT;if(i===yu)return r.ALPHA;if(i===Su)return r.RGB;if(i===zi)return r.RGBA;if(i===zn)return r.DEPTH_COMPONENT;if(i===Dn)return r.DEPTH_STENCIL;if(i===Dl)return r.RED;if(i===Nl)return r.RED_INTEGER;if(i===$n)return r.RG;if(i===Ul)return r.RG_INTEGER;if(i===Ol)return r.RGBA_INTEGER;if(i===ia||i===na||i===sa||i===ra)if(a===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Io||i===Do||i===No||i===Uo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Io)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Do)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===No)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oo||i===zo||i===Fo||i===ko||i===Bo||i===ua||i===Ho)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Oo||i===zo)return a===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Fo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ko)return s.COMPRESSED_R11_EAC;if(i===Bo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ua)return s.COMPRESSED_RG11_EAC;if(i===Ho)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Go||i===Vo||i===Wo||i===Xo||i===qo||i===Ko||i===Yo||i===$o||i===Zo||i===Jo||i===Qo||i===jo||i===el||i===tl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Go)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ko)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$o)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jo)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===el)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===tl)return a===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===il||i===nl||i===sl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===il)return a===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rl||i===al||i===fa||i===ol)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===rl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===al)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ol)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`;class g_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Hu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ri({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Q(new gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x_ extends Zn{constructor(e,t){super();const i=this;let n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",p=new g_,g={},v=t.getContextAttributes();let y=null,M=null;const S=[],T=[],_=new Ue;let b=null,C=null;const R=new ni;R.viewport=new ft;const D=new ni;D.viewport=new ft;const O=[R,D],G=new _p;let L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ue=S[K];return ue===void 0&&(ue=new Va,S[K]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(K){let ue=S[K];return ue===void 0&&(ue=new Va,S[K]=ue),ue.getGripSpace()},this.getHand=function(K){let ue=S[K];return ue===void 0&&(ue=new Va,S[K]=ue),ue.getHandSpace()};function k(K){const ue=T.indexOf(K.inputSource);if(ue===-1)return;const Te=S[ue];Te!==void 0&&(Te.update(K.inputSource,K.frame,c||a),Te.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",F),n.removeEventListener("inputsourceschange",j);for(let K=0;K<S.length;K++){const ue=T[K];ue!==null&&(T[K]=null,S[K].disconnect(ue))}L=null,P=null,p.reset();for(const K in g)delete g[K];if(e.setRenderTarget(y),d=null,f=null,u=null,n=null,M=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),C!==null){const K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(y=e.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",F),n.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Pe=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=v.stencil?Dn:zn,Pe=v.stencil?ws:ji);const Be={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Be),n.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new ti(f.textureWidth,f.textureHeight,{format:zi,type:pi,depthTexture:new As(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,t,Te),n.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ti(d.framebufferWidth,d.framebufferHeight,{format:zi,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ke.setContext(n),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(K){for(let ue=0;ue<K.removed.length;ue++){const Te=K.removed[ue],Pe=T.indexOf(Te);Pe>=0&&(T[Pe]=null,S[Pe].disconnect(Te))}for(let ue=0;ue<K.added.length;ue++){const Te=K.added[ue];let Pe=T.indexOf(Te);if(Pe===-1){for(let Be=0;Be<S.length;Be++)if(Be>=T.length){T.push(Te),Pe=Be;break}else if(T[Be]===null){T[Be]=Te,Pe=Be;break}if(Pe===-1)break}const ve=S[Pe];ve&&ve.connect(Te)}}function W(K,ue){ue===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ue.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let ue=K.near,Te=K.far;p.texture!==null&&(p.depthNear>0&&(ue=p.depthNear),p.depthFar>0&&(Te=p.depthFar)),G.near=D.near=R.near=ue,G.far=D.far=R.far=Te,(L!==G.near||P!==G.far)&&(n.updateRenderState({depthNear:G.near,depthFar:G.far}),L=G.near,P=G.far),G.layers.mask=K.layers.mask|6,R.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;const Pe=K.parent,ve=G.cameras;W(G,Pe);for(let Be=0;Be<ve.length;Be++)W(ve[Be],Pe);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),$(K,G,Pe)};function $(K,ue,Te){Te===null?K.matrix.copy(ue.matrixWorld):(K.matrix.copy(Te.matrixWorld),K.matrix.invert(),K.matrix.multiply(ue.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ue.projectionMatrix),K.projectionMatrixInverse.copy(ue.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Es*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(K){return g[K]};let ie=null;function be(K,ue){if(h=ue.getViewerPose(c||a),m=ue,h!==null){const Te=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Pe=!1;Te.length!==G.cameras.length&&(G.cameras.length=0,Pe=!0);for(let Oe=0;Oe<Te.length;Oe++){const it=Te[Oe];let rt=null;if(d!==null)rt=d.getViewport(it);else{const Bt=u.getViewSubImage(f,it);rt=Bt.viewport,Oe===0&&(e.setRenderTargetTextures(M,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(M))}let qe=O[Oe];qe===void 0&&(qe=new ni,qe.layers.enable(Oe),qe.viewport=new ft,O[Oe]=qe),qe.matrix.fromArray(it.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(it.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(rt.x,rt.y,rt.width,rt.height),Oe===0&&(G.matrix.copy(qe.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Pe===!0&&G.cameras.push(qe)}const ve=n.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const Oe=u.getDepthInformation(Te[0]);Oe&&Oe.isValid&&Oe.texture&&p.init(Oe,n.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Oe=0;Oe<Te.length;Oe++){const it=Te[Oe].camera;if(it){let rt=g[it];rt||(rt=new Hu,g[it]=rt);const qe=u.getCameraImage(it);rt.sourceTexture=qe}}}}for(let Te=0;Te<S.length;Te++){const Pe=T[Te],ve=S[Te];Pe!==null&&ve!==void 0&&ve.update(Pe,ue,c||a)}ie&&ie(K,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),m=null}const ke=new Yu;ke.setAnimationLoop(be),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}}const __=new ze,rf=new Ve;rf.set(-1,0,0,0,1,0,0,0,1);function v_(r,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Gu(r)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,v,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),u(p,g)):g.isMeshPhongMaterial?(s(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),x(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===jt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===jt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const v=e.get(g),y=v.envMap,M=v.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(rf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function M_(r,e,t,i){let n={},s={};function a(v,y){const M=y.program;i.uniformBlockBinding(v,M,n[v.id])}function o(v,y){let M=n[v.id];M===void 0&&(m(v),M=l(v),n[v.id]=M,v.addEventListener("dispose",p));const S=y.program;i.updateUBOMapping(v,S);const T=e.render.frame;s[v.id]!==T&&(c(v),s[v.id]=T)}function l(v){const y=r.createBuffer(),M=v.__size,S=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,M,S),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function c(v){const y=n[v.id],M=v.uniforms,S=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,_=M.length;T<_;T++){const b=M[T];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)h(b[C],T,C,S);else h(b,T,0,S)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,y,M,S){if(f(v,y,M,S)===!0){const T=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let C=0;C<_.length;C++){const R=_[C],D=x(R,!0);u(R,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,T,v.__data)}}function u(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function f(v,y,M,S){const T=v.value,_=y+"_"+M;if(Array.isArray(T)){S[_]===void 0&&(S[_]=[]);const b=S[_];let C=!1;for(let R=0;R<T.length;R++)d(T[R],b,R)===!0&&(C=!0);return C}return d(T,S,_)}function d(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{const S=y[M];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function m(v){const y=v.uniforms;let M=0;const S=16;for(let _=0,b=y.length;_<b;_++){const C=Array.isArray(y[_])?y[_]:[y[_]];for(let R=0,D=C.length;R<D;R++){const O=C[R],G=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(y[_])||Array.isArray(O.value);let P=M;for(let F=0,j=G.length;F<j;F++){const W=G[F],$=x(W,L),ie=M%S,be=ie%$.boundary,ke=ie+be;M+=be,ke!==0&&S-ke<$.storage&&(M+=S-ke),F===0&&(P=M),M+=$.storage}const k=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new k((M-P)/Float32Array.BYTES_PER_ELEMENT),O.__offset=P}}const T=M%S;return T>0&&(M+=S-T),v.__size=M,v.__cache={},this}function x(v,y){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){const y=v.target;y.removeEventListener("dispose",p),r.deleteBuffer(n[y.id]),delete n[y.id],delete s[y.id]}function g(){for(const v in n)r.deleteBuffer(n[v]);n={},s={}}return{bind:a,update:o,dispose:g}}const y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let qi=null;function S_(){return qi===null&&(qi=new Vl(y_,16,16,$n,ei),qi.name="DFG_LUT",qi.minFilter=Vt,qi.magFilter=Vt,qi.wrapS=Ui,qi.wrapT=Ui,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}class b_{constructor(e={}){const{canvas:t=Jf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=pi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const x=d,p=new Set([Ol,Ul,Nl]),g=new Set([pi,ji,ar,ws,Ll,Il]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let S=null,T=null;const _=[],b=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,O=null,G=null,L=null,P=null;this._outputColorSpace=Pt;let k=0,F=0,j=null,W=-1,$=null;const ie=new ft,be=new ft;let ke=null;const K=new xe(0);let ue=0,Te=t.width,Pe=t.height,ve=1,Be=null,Mt=null;const Oe=new ft(0,0,Te,Pe),it=new ft(0,0,Te,Pe);let rt=!1;const qe=new ur,Bt=new Xl;let Rt=!1,ii=!1;const yt=new ze,Wi=new I,Ut=new ft,_i={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vi=!1;function Mi(){return j===null?ve:1}let z=i;function yi(E,U){return t.getContext(E,U)}let xt,_t,_e,Ct,Fe,Ge,A,w,H,re,ee,ce,me,Y,Z,fe,N,J,q,de,le,he,Le;try{const E={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bl}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),z===null){const U="webgl2";if(z=yi(U,E),z===null)throw yi(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(E){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),He("WebGLRenderer: "+E.message),E}function Ke(){xt=new Eg(z),xt.init(),le=new d_(z,xt),_t=new mg(z,xt,e,le),_e=new u_(z,xt),_t.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),G=z.createFramebuffer(),L=z.createFramebuffer(),P=z.createFramebuffer(),Ct=new Cg(z),Fe=new Jx,Ge=new f_(z,xt,_e,Fe,_t,le,Ct),A=new wg(R),w=new Lp(z),he=new dg(z,w),H=new Ag(z,w,Ct,he),re=new Lg(z,H,w,he,Ct),J=new Pg(z,_t,Ge),Z=new gg(Fe),ee=new Zx(R,A,xt,_t,he,Z),ce=new v_(R,Fe),me=new jx,Y=new r_(xt),N=new fg(R,A,_e,re,m,l),fe=new h_(R,re,_t),Le=new M_(z,Ct,_t,_e),q=new pg(z,xt,Ct),de=new Rg(z,xt,Ct),Ct.programs=ee.programs,R.capabilities=_t,R.extensions=xt,R.properties=Fe,R.renderLists=me,R.shadowMap=fe,R.state=_e,R.info=Ct}x!==pi&&(C=new Dg(x,t.width,t.height,o,n,s));const oe=new x_(R,z);this.xr=oe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=xt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=xt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(E){E!==void 0&&(ve=E,this.setSize(Te,Pe,!1))},this.getSize=function(E){return E.set(Te,Pe)},this.setSize=function(E,U,X=!0){if(oe.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=E,Pe=U,t.width=Math.floor(E*ve),t.height=Math.floor(U*ve),X===!0&&(t.style.width=E+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Te*ve,Pe*ve).floor()},this.setDrawingBufferSize=function(E,U,X){Te=E,Pe=U,ve=X,t.width=Math.floor(E*X),t.height=Math.floor(U*X),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===pi){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ie)},this.getViewport=function(E){return E.copy(Oe)},this.setViewport=function(E,U,X,B){E.isVector4?Oe.set(E.x,E.y,E.z,E.w):Oe.set(E,U,X,B),_e.viewport(ie.copy(Oe).multiplyScalar(Mi()).round())},this.getScissor=function(E){return E.copy(it)},this.setScissor=function(E,U,X,B){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,U,X,B),_e.scissor(be.copy(it).multiplyScalar(Mi()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){_e.setScissorTest(rt=E)},this.setOpaqueSort=function(E){Be=E},this.setTransparentSort=function(E){Mt=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,X=!0){let B=0;if(E){let V=!1;if(j!==null){const ge=j.texture.format;V=p.has(ge)}if(V){const ge=j.texture.type,we=g.has(ge),pe=N.getClearColor(),Se=N.getClearAlpha(),Ce=pe.r,We=pe.g,je=pe.b;we?(v[0]=Ce,v[1]=We,v[2]=je,v[3]=Se,z.clearBufferuiv(z.COLOR,0,v)):(y[0]=Ce,y[1]=We,y[2]=je,y[3]=Se,z.clearBufferiv(z.COLOR,0,y))}else B|=z.COLOR_BUFFER_BIT}U&&(B|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&z.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),N.dispose(),me.dispose(),Y.dispose(),Ge.dispose(),Fe.dispose(),A.dispose(),re.dispose(),H.dispose(),he.dispose(),Le.dispose(),ee.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",oc),oe.removeEventListener("sessionend",lc),Bn.stop()};function Ne(E){E.preventDefault(),pa("WebGLRenderer: Context Lost."),D=!0}function Xe(){pa("WebGLRenderer: Context Restored."),D=!1;const E=Ct.autoReset,U=fe.enabled,X=fe.autoUpdate,B=fe.needsUpdate,V=fe.type;Ke(),Ct.autoReset=E,fe.enabled=U,fe.autoUpdate=X,fe.needsUpdate=B,fe.type=V}function Me(E){He("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ct(E){const U=E.target;U.removeEventListener("dispose",ct),Ot(U)}function Ot(E){yn(E),Fe.remove(E)}function yn(E){const U=Fe.get(E).programs;U!==void 0&&(U.forEach(function(X){ee.releaseProgram(X)}),E.isShaderMaterial&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,X,B,V,ge){U===null&&(U=_i);const we=V.isMesh&&V.matrixWorld.determinantAffine()<0,pe=df(E,U,X,B,V);_e.setMaterial(B,we);let Se=X.index,Ce=1;if(B.wireframe===!0){if(Se=H.getWireframeAttribute(X),Se===void 0)return;Ce=2}const We=X.drawRange,je=X.attributes.position;let Ee=We.start*Ce,et=(We.start+We.count)*Ce;ge!==null&&(Ee=Math.max(Ee,ge.start*Ce),et=Math.min(et,(ge.start+ge.count)*Ce)),Se!==null?(Ee=Math.max(Ee,0),et=Math.min(et,Se.count)):je!=null&&(Ee=Math.max(Ee,0),et=Math.min(et,je.count));const wt=et-Ee;if(wt<0||wt===1/0)return;he.setup(V,B,pe,X,Se);let mt,pt=q;if(Se!==null&&(mt=w.get(Se),pt=de,pt.setIndex(mt)),V.isMesh)B.wireframe===!0?(_e.setLineWidth(B.wireframeLinewidth*Mi()),pt.setMode(z.LINES)):pt.setMode(z.TRIANGLES);else if(V.isLine){let Xt=B.linewidth;Xt===void 0&&(Xt=1),_e.setLineWidth(Xt*Mi()),V.isLineSegments?pt.setMode(z.LINES):V.isLineLoop?pt.setMode(z.LINE_LOOP):pt.setMode(z.LINE_STRIP)}else V.isPoints?pt.setMode(z.POINTS):V.isSprite&&pt.setMode(z.TRIANGLES);if(V.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))pt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Xt=V._multiDrawStarts,Ae=V._multiDrawCounts,$t=V._multiDrawCount,at=Se?w.get(Se).bytesPerElement:1,Hn=Fe.get(B).currentProgram.getUniforms();for(let qt=0;qt<$t;qt++)Hn.setValue(z,"_gl_DrawID",qt),pt.render(Xt[qt]/at,Ae[qt])}else if(V.isInstancedMesh)pt.renderInstances(Ee,wt,V.count);else if(X.isInstancedBufferGeometry){const Xt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ae=Math.min(X.instanceCount,Xt);pt.renderInstances(Ee,wt,Ae)}else pt.render(Ee,wt)};function ac(E,U,X,B){O!==null&&E.isNodeMaterial&&O.setObject(B,E),Rt===!0&&Z.setState(E,X,!1),E.transparent===!0&&E.side===di&&E.forceSinglePass===!1?(E.side=jt,E.needsUpdate=!0,Os(E,U,B),E.side=On,E.needsUpdate=!0,Os(E,U,B),E.side=di):Os(E,U,B)}this.compile=function(E,U,X=null){X===null&&(X=E),O!==null&&O.renderStart(E,U,X),T=Y.get(X),T.init(U),b.push(T),X.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),E!==X&&E.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),ii=this.localClippingEnabled,Rt=Z.init(this.clippingPlanes,ii),Rt===!0&&Z.setGlobalState(this.clippingPlanes,U),O!==null&&fe.render(T.state.shadowsArray,X,U);const B=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ge=V.material;if(ge)if(Array.isArray(ge))for(let we=0;we<ge.length;we++){const pe=ge[we];ac(pe,X,U,V),B.add(pe)}else ac(ge,X,U,V),B.add(ge)}),T=b.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(E,U,X=null){const B=this.compile(E,U,X);return new Promise(V=>{function ge(){if(B.forEach(function(we){const Se=Fe.get(we).currentProgram;(Se===void 0||Se.isReady())&&B.delete(we)}),B.size===0){V(E);return}setTimeout(ge,10)}xt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ia=null;function uf(E){Ia&&Ia(E)}function oc(){Bn.stop()}function lc(){Bn.start()}const Bn=new Yu;Bn.setAnimationLoop(uf),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(E){Ia=E,oe.setAnimationLoop(E),E===null?Bn.stop():Bn.start()},oe.addEventListener("sessionstart",oc),oe.addEventListener("sessionend",lc),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(E,U);const X=oe.enabled===!0&&oe.isPresenting===!0,B=C!==null&&(j===null||X)&&C.begin(R,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(U),U=oe.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,U,j),T=Y.get(E,b.length),T.init(U),T.state.textureUnits=Ge.getTextureUnits(),b.push(T),yt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Bt.setFromArrayCamera(U):qe.setFromProjectionMatrix(yt,Fi,U.reversedDepth),ii=this.localClippingEnabled,Rt=Z.init(this.clippingPlanes,ii),S=me.get(E,_.length),S.init(),_.push(S),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const we=R.xr.getDepthSensingMesh();we!==null&&Da(we,U,-1/0,R.sortObjects)}Da(E,U,0,R.sortObjects),S.finish(),O!==null&&O.updateLights(T.state.lightsArray),R.sortObjects===!0&&S.sort(Be,Mt),vi=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,vi&&N.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&Z.beginShadows();const V=T.state.shadowsArray;if(fe.render(V,E,U),Rt===!0&&Z.endShadows(),(B&&C.hasRenderPass())===!1){const we=S.opaque,pe=S.transmissive;if(T.setupLights(),U.isArrayCamera){const Se=U.cameras;if(pe.length>0)for(let Ce=0,We=Se.length;Ce<We;Ce++){const je=Se[Ce];hc(we,pe,E,je)}vi&&N.render(E);for(let Ce=0,We=Se.length;Ce<We;Ce++){const je=Se[Ce];cc(S,E,je,je.viewport)}}else pe.length>0&&hc(we,pe,E,U),vi&&N.render(E),cc(S,E,U)}j!==null&&F===0&&(Ge.updateMultisampleRenderTarget(j),Ge.updateRenderTargetMipmap(j)),B&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,U),he.resetDefaultState(),W=-1,$=null,b.pop(),b.length>0?(T=b[b.length-1],Ge.setTextureUnits(T.state.textureUnits),Rt===!0&&Z.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,O!==null&&O.renderEnd()};function Da(E,U,X,B){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){const we=U.isArrayCamera?Bt:qe;if(!E.frustumCulled||E.intersectsFrustum(we)){B&&Ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(yt);const pe=re.update(E),Se=E.material;Se.visible&&S.push(E,pe,Se,X,Ut.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){const we=U.isArrayCamera?Bt:qe;if(!E.frustumCulled||E.intersectsFrustum(we)){const pe=re.update(E),Se=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ut.copy(E.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ut.copy(pe.boundingSphere.center)),Ut.applyMatrix4(E.matrixWorld).applyMatrix4(yt)),Array.isArray(Se)){const Ce=pe.groups;for(let We=0,je=Ce.length;We<je;We++){const Ee=Ce[We],et=Se[Ee.materialIndex];et&&et.visible&&S.push(E,pe,et,X,Ut.z,Ee,U)}}else Se.visible&&S.push(E,pe,Se,X,Ut.z,null,U)}}}const ge=E.children;for(let we=0,pe=ge.length;we<pe;we++)Da(ge[we],U,X,B)}function cc(E,U,X,B){const{opaque:V,transmissive:ge,transparent:we}=E;T.setupLightsView(X),Rt===!0&&Z.setGlobalState(R.clippingPlanes,X),B&&_e.viewport(ie.copy(B)),V.length>0&&vr(V,U,X),ge.length>0&&vr(ge,U,X),we.length>0&&vr(we,U,X),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function hc(E,U,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){const Ee=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new ti(1,1,{generateMipmaps:!0,type:Ee?ei:pi,minFilter:Oi,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const ge=T.state.transmissionRenderTarget[B.id],we=B.viewport||ie;ge.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);const pe=R.getRenderTarget(),Se=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(K),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),vi&&N.render(X);const We=R.toneMapping;R.toneMapping=gn;const je=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),Rt===!0&&Z.setGlobalState(R.clippingPlanes,B),vr(E,X,B),Ge.updateMultisampleRenderTarget(ge),Ge.updateRenderTargetMipmap(ge),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let et=0,wt=U.length;et<wt;et++){const mt=U[et],{object:pt,geometry:Xt,material:Ae,group:$t}=mt;if(Ae.side===di&&pt.layers.test(B.layers)){const at=Ae.side;Ae.side=jt,Ae.needsUpdate=!0,uc(pt,X,B,Xt,Ae,$t),Ae.side=at,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ge.updateMultisampleRenderTarget(ge),Ge.updateRenderTargetMipmap(ge))}R.setRenderTarget(pe,Se,Ce),R.setClearColor(K,ue),je!==void 0&&(B.viewport=je),R.toneMapping=We}function vr(E,U,X){const B=U.isScene===!0?U.overrideMaterial:null;for(let V=0,ge=E.length;V<ge;V++){const we=E[V],{object:pe,geometry:Se,group:Ce}=we;let We=we.material;We.allowOverride===!0&&B!==null&&(We=B),pe.layers.test(X.layers)&&uc(pe,U,X,Se,We,Ce)}}function uc(E,U,X,B,V,ge){O!==null&&V.isNodeMaterial&&O.setObject(E,V),E.onBeforeRender(R,U,X,B,V,ge),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(R,U,X,B,E,ge),V.transparent===!0&&V.side===di&&V.forceSinglePass===!1?(V.side=jt,V.needsUpdate=!0,R.renderBufferDirect(X,U,B,V,E,ge),V.side=On,V.needsUpdate=!0,R.renderBufferDirect(X,U,B,V,E,ge),V.side=di):R.renderBufferDirect(X,U,B,V,E,ge),E.onAfterRender(R,U,X,B,V,ge)}function fc(E){let U=0;for(const X of E)X.texture!==null&&U++;return U}function Os(E,U,X){U.isScene!==!0&&(U=_i);const B=Fe.get(E),V=T.state.lights,ge=T.state.shadowsArray,we=V.state.version,pe=ee.getParameters(E,V.state,ge,U,X,T.state.lightProbeGridArray),Se=ee.getProgramCacheKey(pe);let Ce=B.programs;B.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;const We=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;B.envMap=A.get(E.envMap||B.environment,We),B.envMapRotation=B.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ce===void 0&&(E.addEventListener("dispose",ct),Ce=new Map,B.programs=Ce,B.programVariants=new Map);let je=Ce.get(Se);if(je!==void 0){if(B.currentProgram===je&&B.lightsStateVersion===we)return pc(E,pe),je}else pe.uniforms=ee.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,X,pe),E.onBeforeCompile(pe,R),je=ee.acquireProgram(pe,Se),Ce.set(Se,je),B.uniforms=pe.uniforms;const Ee=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ee.clippingPlanes=Z.uniform),pc(E,pe),B.needsLights=mf(E),B.lightsStateVersion=we,B.needsLights&&(Ee.ambientLightColor.value=V.state.ambient,Ee.lightProbe.value=V.state.probe,Ee.sunLights.value=V.state.sun,Ee.sunLightShadows.value=V.state.sunShadow,Ee.directionalLights.value=V.state.directional,Ee.directionalLightShadows.value=V.state.directionalShadow,Ee.spotLights.value=V.state.spot,Ee.spotLightShadows.value=V.state.spotShadow,Ee.rectAreaLights.value=V.state.rectArea,Ee.ltc_1.value=V.state.rectAreaLTC1,Ee.ltc_2.value=V.state.rectAreaLTC2,Ee.pointLights.value=V.state.point,Ee.pointLightShadows.value=V.state.pointShadow,Ee.hemisphereLights.value=V.state.hemi,Ee.sunShadowMatrix.value=V.state.sunShadowMatrix,Ee.sunShadowCascade.value=V.state.sunShadowCascade,Ee.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ee.spotLightMatrix.value=V.state.spotLightMatrix,Ee.spotLightMap.value=V.state.spotLightMap,Ee.pointShadowMatrix.value=V.state.pointShadowMatrix),B.numLightProbeGrids=fc(T.state.lightProbeGridArray),B.currentProgram=je,B.uniformsList=null,je}function ff(E,U,X,B,V){const ge=Fe.get(E),we=ge.currentProgram.id+","+B+","+V;let pe=ge.programVariants.get(we);return pe===void 0?(pe=Os(E,U,X),ge.programVariants.set(we,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=B,ge.toneMapping=V),pe}function dc(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=aa.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function pc(E,U){const X=Fe.get(E);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function df(E,U,X,B,V){U.isScene!==!0&&(U=_i),Ge.resetTextureUnits();const ge=U.fog,we=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,pe=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ze.workingColorSpace,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ce=A.get(B.envMap||we,Se),We=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,je=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ee=!!X.morphAttributes.position,et=!!X.morphAttributes.normal,wt=!!X.morphAttributes.color;let mt=gn;B.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(mt=R.toneMapping);const pt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Xt=pt!==void 0?pt.length:0,Ae=Fe.get(B),$t=T.state.lights;if(Rt===!0&&(ii===!0||E!==$)){const St=E===$&&B.id===W;Z.setState(B,E,St)}let at=!1,Hn=!1;B.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==$t.state.version||V.isBatchedMesh&&Ae.batching===!1||!V.isBatchedMesh&&Ae.batching===!0||V.isBatchedMesh&&Ae.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ae.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ae.instancing===!1||!V.isInstancedMesh&&Ae.instancing===!0||V.isSkinnedMesh&&Ae.skinning===!1||!V.isSkinnedMesh&&Ae.skinning===!0||V.isInstancedMesh&&Ae.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ae.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ae.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ae.instancingMorph===!1&&V.morphTexture!==null||Ae.envMap!==Ce||B.fog===!0&&Ae.fog!==ge||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Z.numPlanes||Ae.numIntersection!==Z.numIntersection)||Ae.vertexAlphas!==We||Ae.vertexTangents!==je||Ae.morphTargets!==Ee||Ae.morphNormals!==et||Ae.morphColors!==wt||Ae.morphTargetsCount!==Xt||Ae.numLightProbeGrids!==fc(T.state.lightProbeGridArray)?at=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==mt)&&(Hn=!0):(at=!0,Ae.__version=B.version);let qt=Ae.currentProgram;(at===!0||Hn===!0)&&(qt=Hn===!0?ff(B,U,V,pe,mt):Os(B,U,V),O&&B.isNodeMaterial&&O.onUpdateProgram(B,qt,Ae));let Mr=!1,Sn=!1,Gn=!1;const nt=qt.getUniforms(),Ht=Ae.uniforms;if(_e.useProgram(qt.program)&&(Mr=!0,Sn=!0,Gn=!0),B.id!==W&&(W=B.id,Sn=!0),Mr||$!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),nt.setValue(z,"projectionMatrix",E.projectionMatrix),nt.setValue(z,"viewMatrix",E.matrixWorldInverse);const zt=nt.map.cameraPosition;zt!==void 0&&zt.setValue(z,Wi.setFromMatrixPosition(E.matrixWorld)),_t.logarithmicDepthBuffer&&nt.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&nt.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,Sn=!0,Gn=!0)}if(Ae.needsLights&&($t.state.sunShadowMap.length>0&&nt.setValue(z,"sunShadowMap",$t.state.sunShadowMap,Ge),$t.state.directionalShadowMap.length>0&&nt.setValue(z,"directionalShadowMap",$t.state.directionalShadowMap,Ge),$t.state.spotShadowMap.length>0&&nt.setValue(z,"spotShadowMap",$t.state.spotShadowMap,Ge),$t.state.pointShadowMap.length>0&&nt.setValue(z,"pointShadowMap",$t.state.pointShadowMap,Ge)),V.isSkinnedMesh){nt.setOptional(z,V,"bindMatrix"),nt.setOptional(z,V,"bindMatrixInverse");const St=V.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),nt.setValue(z,"boneTexture",St.boneTexture,Ge))}V.isBatchedMesh&&(nt.setOptional(z,V,"batchingTexture"),nt.setValue(z,"batchingTexture",V._matricesTexture,Ge),nt.setOptional(z,V,"batchingIdTexture"),nt.setValue(z,"batchingIdTexture",V._indirectTexture,Ge),nt.setOptional(z,V,"batchingColorTexture"),V._colorsTexture!==null&&nt.setValue(z,"batchingColorTexture",V._colorsTexture,Ge));const Ri=X.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&J.update(V,X,qt),(Sn||Ae.receiveShadow!==V.receiveShadow)&&(Ae.receiveShadow=V.receiveShadow,nt.setValue(z,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(Ht.envMapIntensity.value=U.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=S_()),Sn){if(nt.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&pf(Ht,Gn),ge&&B.fog===!0&&ce.refreshFogUniforms(Ht,ge),ce.refreshMaterialUniforms(Ht,B,ve,Pe,T.state.transmissionRenderTarget[E.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){const St=M;let zt=0;for(const an of T.state.lightProbeGridArray)an.texture!==null&&(St.textures[zt]=an.texture,St.min[zt]=an.boundingBox.min,St.max[zt]=an.boundingBox.max,St.resolution[zt]=an.resolution,zt++);for(const an in St)St[an].length=zt;Ht.probesSH.value=St.textures,Ht.probesMin.value=St.min,Ht.probesMax.value=St.max,Ht.probesResolution.value=St.resolution}aa.upload(z,dc(Ae),Ht,Ge)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(aa.upload(z,dc(Ae),Ht,Ge),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&nt.setValue(z,"center",V.center),nt.setValue(z,"modelViewMatrix",V.modelViewMatrix),nt.setValue(z,"normalMatrix",V.normalMatrix),nt.setValue(z,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){const St=B.uniformsGroups;for(let zt=0,an=St.length;zt<an;zt++){const gc=St[zt];Le.update(gc,qt),Le.bind(gc,qt)}}return qt}function pf(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function mf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,U,X){const B=Fe.get(E);B.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Fe.get(E.texture).__webglTexture=U,Fe.get(E.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){const X=Fe.get(E);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,X=0){j=E,k=U,F=X;let B=null,V=!1,ge=!1;if(E){const pe=Fe.get(E);if(pe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(z.FRAMEBUFFER,pe.__webglFramebuffer),ie.copy(E.viewport),be.copy(E.scissor),ke=E.scissorTest,_e.viewport(ie),_e.scissor(be),_e.setScissorTest(ke),W=-1;return}else if(pe.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(pe.__hasExternalTextures)Ge.rebindTextures(E,Fe.get(E.texture).__webglTexture,Fe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const We=E.depthTexture;if(pe.__boundDepthTexture!==We){if(We!==null&&Fe.has(We)&&(E.width!==We.image.width||E.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}const Se=E.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ge=!0);const Ce=Fe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ce[U])?B=Ce[U][X]:B=Ce[U],V=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?B=Fe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ce)?B=Ce[X]:B=Ce,ie.copy(E.viewport),be.copy(E.scissor),ke=E.scissorTest}else ie.copy(Oe).multiplyScalar(ve).floor(),be.copy(it).multiplyScalar(ve).floor(),ke=rt;if(X!==0&&(B=G),_e.bindFramebuffer(z.FRAMEBUFFER,B)&&_e.drawBuffers(E,B),_e.viewport(ie),_e.scissor(be),_e.setScissorTest(ke),V){const pe=Fe.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,pe.__webglTexture,X)}else if(ge){const pe=U;for(let Se=0;Se<E.textures.length;Se++){const Ce=Fe.get(E.textures[Se]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,X,pe)}}else if(E!==null&&X!==0){const pe=Fe.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,X)}W=-1};function mc(E){const U=Fe.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=_t.textureFormatReadable(E.format),U.__typeReadable=_t.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,X,B,V,ge,we,pe=0){if(!(E&&E.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we],Array.isArray(Se)&&(Se=Se[0])),Se){_e.bindFramebuffer(z.FRAMEBUFFER,Se);try{const Ce=E.textures[pe],We=Ce.format,je=Ce.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe);const Ee=mc(Ce);if(Ee.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-B&&X>=0&&X<=E.height-V&&z.readPixels(U,X,B,V,le.convert(We),le.convert(je),ge)}finally{const Ce=j!==null?Fe.get(j).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,U,X,B,V,ge,we,pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we],Array.isArray(Se)&&(Se=Se[0])),Se)if(U>=0&&U<=E.width-B&&X>=0&&X<=E.height-V){_e.bindFramebuffer(z.FRAMEBUFFER,Se);const Ce=E.textures[pe],We=Ce.format,je=Ce.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe);const Ee=mc(Ce);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,et),z.bufferData(z.PIXEL_PACK_BUFFER,ge.byteLength,z.STREAM_READ),z.readPixels(U,X,B,V,le.convert(We),le.convert(je),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const wt=j!==null?Fe.get(j).__webglFramebuffer:null;_e.bindFramebuffer(z.FRAMEBUFFER,wt);const mt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Qf(z,mt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,et),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ge),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(et),z.deleteSync(mt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,X=0){const B=Math.pow(2,-X),V=Math.floor(E.image.width*B),ge=Math.floor(E.image.height*B),we=U!==null?U.x:0,pe=U!==null?U.y:0;Ge.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,we,pe,V,ge),_e.unbindTexture()},this.copyTextureToTexture=function(E,U,X=null,B=null,V=0,ge=0){let we,pe,Se,Ce,We,je,Ee,et,wt;const mt=E.isCompressedTexture?E.mipmaps[ge]:E.image;if(X!==null)we=X.max.x-X.min.x,pe=X.max.y-X.min.y,Se=X.isBox3?X.max.z-X.min.z:1,Ce=X.min.x,We=X.min.y,je=X.isBox3?X.min.z:0;else{const nt=Math.pow(2,-V);we=Math.floor(mt.width*nt),pe=Math.floor(mt.height*nt),E.isDataArrayTexture?Se=mt.depth:E.isData3DTexture?Se=Math.floor(mt.depth*nt):Se=1,Ce=0,We=0,je=0}B!==null?(Ee=B.x,et=B.y,wt=B.z):(Ee=0,et=0,wt=0);const pt=le.convert(U.format),Xt=le.convert(U.type);let Ae;U.isData3DTexture?(Ge.setTexture3D(U,0),Ae=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ge.setTexture2DArray(U,0),Ae=z.TEXTURE_2D_ARRAY):(Ge.setTexture2D(U,0),Ae=z.TEXTURE_2D),_e.activeTexture(z.TEXTURE0),_e.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),_e.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_e.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);const $t=_e.getParameter(z.UNPACK_ROW_LENGTH),at=_e.getParameter(z.UNPACK_IMAGE_HEIGHT),Hn=_e.getParameter(z.UNPACK_SKIP_PIXELS),qt=_e.getParameter(z.UNPACK_SKIP_ROWS),Mr=_e.getParameter(z.UNPACK_SKIP_IMAGES);_e.pixelStorei(z.UNPACK_ROW_LENGTH,mt.width),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,mt.height),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,Ce),_e.pixelStorei(z.UNPACK_SKIP_ROWS,We),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,je);const Sn=E.isDataArrayTexture||E.isData3DTexture,Gn=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const nt=Fe.get(E),Ht=Fe.get(U),Ri=Fe.get(nt.__renderTarget),St=Fe.get(Ht.__renderTarget);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Ri.__webglFramebuffer),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let zt=0;zt<Se;zt++)Sn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(E).__webglTexture,V,je+zt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,ge,wt+zt)),z.blitFramebuffer(Ce,We,Ce+we,We+pe,Ee,et,Ee+we,et+pe,z.DEPTH_BUFFER_BIT,z.NEAREST);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Fe.has(E)){const nt=Fe.get(E),Ht=Fe.get(U);_e.bindFramebuffer(z.READ_FRAMEBUFFER,L),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,P);for(let Ri=0;Ri<Se;Ri++)Sn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nt.__webglTexture,V,je+Ri):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nt.__webglTexture,V),Gn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ht.__webglTexture,ge,wt+Ri):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ht.__webglTexture,ge),V!==0?z.blitFramebuffer(Ce,We,Ce+we,We+pe,Ee,et,Ee+we,et+pe,z.COLOR_BUFFER_BIT,z.NEAREST):Gn?z.copyTexSubImage3D(Ae,ge,Ee,et,wt+Ri,Ce,We,we,pe):z.copyTexSubImage2D(Ae,ge,Ee,et,Ce,We,we,pe);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Gn?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ae,ge,Ee,et,wt,we,pe,Se,pt,Xt,mt.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,ge,Ee,et,wt,we,pe,Se,pt,mt.data):z.texSubImage3D(Ae,ge,Ee,et,wt,we,pe,Se,pt,Xt,mt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ge,Ee,et,we,pe,pt,Xt,mt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ge,Ee,et,mt.width,mt.height,pt,mt.data):z.texSubImage2D(z.TEXTURE_2D,ge,Ee,et,we,pe,pt,Xt,mt);_e.pixelStorei(z.UNPACK_ROW_LENGTH,$t),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,at),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,Hn),_e.pixelStorei(z.UNPACK_SKIP_ROWS,qt),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,Mr),ge===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(Ae),_e.unbindTexture()},this.initRenderTarget=function(E){Fe.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){k=0,F=0,j=null,_e.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}function Hi(r,e=!1){const t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Tt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(u.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==r[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=Nh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);const m=Nh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Nh(r){let e,t,i,n=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const a=new e(s),o=new ai(a,t,i);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){const x=h.getComponent(f,m);o.setComponent(f+u,m,x)}}else a.set(h.array,l);l+=h.count*t}return n!==void 0&&(o.gpuType=n),o}function Uh(r,e){if(e===Bf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===ll||e===bu){let t=r.getIndex();if(t===null){const s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const i=t.count-2,n=[];if(e===ll)for(let s=1;s<=i;s++)n.push(t.getX(0)),n.push(t.getX(s)),n.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(n.push(t.getX(s)),n.push(t.getX(s+1)),n.push(t.getX(s+2))):(n.push(t.getX(s+2)),n.push(t.getX(s+1)),n.push(t.getX(s)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(n),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function T_(r){const e=new Map,t=new Map,i=r.clone();return af(r,i,function(n,s){e.set(s,n),t.set(n,s)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;const s=n,a=e.get(n),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function af(r,e,t){t(r,e);for(let i=0;i<r.children.length;i++)af(r.children[i],e.children[i],t)}class w_ extends Ds{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new P_(t)}),this.register(function(t){return new L_(t)}),this.register(function(t){return new I_(t)}),this.register(function(t){return new H_(t)}),this.register(function(t){return new G_(t)}),this.register(function(t){return new V_(t)}),this.register(function(t){return new N_(t)}),this.register(function(t){return new U_(t)}),this.register(function(t){return new O_(t)}),this.register(function(t){return new z_(t)}),this.register(function(t){return new C_(t)}),this.register(function(t){return new F_(t)}),this.register(function(t){return new D_(t)}),this.register(function(t){return new B_(t)}),this.register(function(t){return new k_(t)}),this.register(function(t){return new A_(t)}),this.register(function(t){return new Oh(t,$e.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Oh(t,$e.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new W_(t)})}load(e,t,i,n){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=nr.extractUrlBase(e);a=nr.resolveURL(c,this.path)}else a=nr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){n?n(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new qu(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===of){try{a[$e.KHR_BINARY_GLTF]=new X_(e)}catch(u){n&&n(u);return}s=JSON.parse(a[$e.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new sv(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case $e.KHR_MATERIALS_UNLIT:a[u]=new R_;break;case $e.KHR_DRACO_MESH_COMPRESSION:a[u]=new q_(s,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:a[u]=new K_;break;case $e.KHR_MESH_QUANTIZATION:a[u]=new Y_;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){const i=this;return new Promise(function(n,s){i.parse(e,t,n,s)})}}function E_(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function bt(r,e,t){const i=r.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class A_{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let n=t.cache.get(i);if(n)return n;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new xe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],xi);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ul(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new va(h),c.distance=u;break;case"spot":c=new Zl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),$i(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}}class R_{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Wt}extendParams(e,t,i){const n=[];e.color=new xe(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],xi),e.opacity=a[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",s.baseColorTexture,Pt))}return Promise.all(n)}}class C_{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class P_{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return bt(this.parser,e,this.name)!==null?Gi:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(s,s)}return Promise.all(n)}}class L_{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return bt(this.parser,e,this.name)!==null?Gi:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(n)}}class I_{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){return bt(this.parser,e,this.name)!==null?Gi:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class D_{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return bt(this.parser,e,this.name)!==null?Gi:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}}class N_{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){return bt(this.parser,e,this.name)!==null?Gi:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];if(t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],xi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Pt)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}}class U_{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return bt(this.parser,e,this.name)!==null?Gi:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}}class O_{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){return bt(this.parser,e,this.name)!==null?Gi:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const s=i.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(s[0],s[1],s[2],xi),Promise.all(n)}}class z_{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){return bt(this.parser,e,this.name)!==null?Gi:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class F_{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){return bt(this.parser,e,this.name)!==null?Gi:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const s=i.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(s[0],s[1],s[2],xi),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Pt)),Promise.all(n)}}class k_{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){return bt(this.parser,e,this.name)!==null?Gi:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}}class B_{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return bt(this.parser,e,this.name)!==null?Gi:null}extendMaterialParams(e,t){const i=bt(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}}class H_{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;const s=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class G_{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=n.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class V_{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=n.images[a.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}}class Oh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,n.mode,n.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,n.mode,n.filter),d})})}else return null}}class W_{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const n=t.meshes[i.mesh];for(const c of n.primitives)if(c.mode!==bi.TRIANGLES&&c.mode!==bi.TRIANGLE_STRIP&&c.mode!==bi.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=i.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const m of u){const x=new ze,p=new I,g=new oi,v=new I(1,1,1),y=new Ti(m.geometry,m.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,S),l.SCALE&&v.fromBufferAttribute(l.SCALE,S),y.setMatrixAt(S,x.compose(p,g,v));let M=null;for(const S in l)if(S==="_COLOR_0"){const T=l[S];y.instanceColor=new ma(T.array,T.itemSize,T.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(M===null){const _=y.geometry;M=new Tt,M.name=_.name;for(const b in _.attributes)M.setAttribute(b,_.attributes[b]);for(const b in _.morphAttributes)M.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(const b of _.groups)M.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),y.geometry=M}const T=l[S];M.setAttribute(S,new ma(T.array,T.itemSize,T.normalized))}vt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const of="glTF",qs=12,zh={JSON:1313821514,BIN:5130562};class X_{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,qs),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==of)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const n=this.header.length-qs,s=new DataView(e,qs);let a=0;for(;a<n;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===zh.JSON){const c=new Uint8Array(e,qs+a,o);this.content=i.decode(c)}else if(l===zh.BIN){const c=qs+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class q_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,n=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=pl[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=pl[h]||h.toLowerCase();if(a[h]!==void 0){const f=i.accessors[e.attributes[h]],d=_s[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){n.decodeDracoFile(h,function(d){for(const m in d.attributes){const x=d.attributes[m],p=l[m];p!==void 0&&(x.normalized=p)}u(d)},o,c,xi,f)})})}}class K_{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Y_{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class lf extends Ps{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,n){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-t,u=(i-t)/h,f=u*u,d=f*u,m=e*c,x=m-c,p=-2*d+3*f,g=d-f,v=1-p,y=g-f+u;for(let M=0;M!==o;M++){const S=a[x+M+o],T=a[x+M+l]*h,_=a[m+M+o],b=a[m+M]*h;s[M]=v*S+y*T+p*_+g*b}return s}}const $_=new oi;class Z_ extends lf{interpolate_(e,t,i,n){const s=super.interpolate_(e,t,i,n);return $_.fromArray(s).normalize().toArray(s),s}}const bi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},_s={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fh={9728:Lt,9729:Vt,9984:gu,9985:ta,9986:Zs,9987:Oi},kh={33071:Ui,33648:ha,10497:vn},uo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},J_={CUBICSPLINE:void 0,LINEAR:lr,STEP:or},fo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Q_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ne({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:On})),r.DefaultMaterial}function Kn(r,e,t){for(const i in t.extensions)r[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function $i(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function j_(r,e,t){let i=!1,n=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(i){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(f)}if(n){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(f)}if(s){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return i&&(r.morphAttributes.position=h),n&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function ev(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)r.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tv(r){let e;const t=r.extensions&&r.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+po(t.attributes):e=r.indices+":"+po(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)e+=":"+po(r.targets[i]);return e}function po(r){let e="";const t=Object.keys(r).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+r[t[i]]+";";return e}function ml(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function iv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const nv=new ze;class sv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new E_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||s&&a<98?(this.textureLoader=new fp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qu(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){const o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return Kn(s,o,n),$i(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=t.length;n<s;n++){const a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,s=e.length;n<s;n++){const a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const n=i.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())s(h,o.children[c])};return s(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const n=e(t[i]);if(n)return n}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let n=0;n<t.length;n++){const s=e(t[n]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const n=this.options;return new Promise(function(s,a){i.load(nr.resolveURL(t.uri,n.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const n=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(e){const t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){const a=uo[n.type],o=_s[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new ai(c,a,l))}const s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=uo[n.type],c=_s[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=n.byteOffset||0,d=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,m=n.normalized===!0;let x,p;if(d&&d!==u){const g=Math.floor(f/d),v="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+g+":"+n.count;let y=t.cache.get(v);y||(x=new c(o,g*d,n.count*d/h),y=new Id(x,d/h),t.cache.add(v,y)),p=new Gl(y,l,f%d/h,m)}else o===null?x=new c(n.count*l):x=new c(o,f,n.count*l),p=new ai(x,l,m);if(n.sparse!==void 0){const g=uo.SCALAR,v=_s[n.sparse.indices.componentType],y=n.sparse.indices.byteOffset||0,M=n.sparse.values.byteOffset||0,S=new v(a[1],y,n.sparse.count*g),T=new c(a[2],M,n.sparse.count*l);o!==null&&(p=new ai(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,b=S.length;_<b;_++){const C=S[_];if(p.setX(C,T[_*l]),l>=2&&p.setY(C,T[_*l+1]),l>=3&&p.setZ(C,T[_*l+2]),l>=4&&p.setW(C,T[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){const n=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(s.samplers||{})[a.sampler]||{};return h.magFilter=Fh[f.magFilter]||Vt,h.minFilter=Fh[f.minFilter]||Oi,h.wrapS=kh[f.wrapS]||vn,h.wrapT=kh[f.wrapT]||vn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Lt&&h.minFilter!==Vt,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,n=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=n.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,m){let x=d;t.isImageBitmapLoader===!0&&(x=function(p){const g=new It(p);g.needsUpdate=!0,d(g)}),t.load(nr.resolveURL(f,s.path),x,void 0,m)})})}const u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),$i(f,a),f.userData.mimeType=a.mimeType||iv(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,i,n){const s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[$e.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const n=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new zu,Qi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new ql,Qi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||s||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return ne}loadMaterial(e){const t=this,i=this.json,n=this.extensions,s=i.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[$e.KHR_MATERIALS_UNLIT]){const u=n[$e.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new xe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],xi),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Pt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=di);const h=s.alphaMode||fo.OPAQUE;if(h===fo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===fo.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Wt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ue(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Wt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Wt){const u=s.emissiveFactor;o.emissive=new xe().setRGB(u[0],u[1],u[2],xi)}return s.emissiveTexture!==void 0&&a!==Wt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Pt)),Promise.all(c).then(function(){const u=new a(o);return s.name&&(u.name=s.name),$i(u,s),t.associations.set(u,{materials:e}),s.extensions&&Kn(n,u,s),u})}createUniqueName(e){const t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,n=this.primitiveCache;function s(o){return i[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Bh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=tv(c),u=n[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Bh(new Tt,c,t),c.mode===bi.TRIANGLE_STRIP?f=f.then(d=>Uh(d,bu)):c.mode===bi.TRIANGLE_FAN&&(f=f.then(d=>Uh(d,ll))),n[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,i=this.json,n=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?Q_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const x=h[d],p=a[d];let g;const v=c[d];if(p.mode===bi.TRIANGLES||p.mode===bi.TRIANGLE_STRIP||p.mode===bi.TRIANGLE_FAN||p.mode===void 0){const y=s.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&M?new Fd(x,v):new Q(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===bi.LINES)g=new Gd(x,v);else if(p.mode===bi.LINE_STRIP)g=new wa(x,v);else if(p.mode===bi.LINE_LOOP)g=new Vd(x,v);else if(p.mode===bi.POINTS)g=new Wd(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&ev(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),$i(g,s),p.extensions&&Kn(n,g,p),t.assignFinalMaterial(g),u.push(g)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Kn(n,u[0],s),u[0];const f=new dt;s.extensions&&Kn(n,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t;const i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ni(md.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new Ra(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),$i(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let n=0,s=t.joints.length;n<s;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){const s=n.pop(),a=n,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new ze;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Wl(o,l)})}loadAnimation(e){const t=this.json,i=this,n=t.animations[e],s=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=n.channels.length;u<f;u++){const d=n.channels[u],m=n.samplers[d.sampler],x=d.target,p=x.node,g=n.parameters!==void 0?n.parameters[m.input]:m.input,v=n.parameters!==void 0?n.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],x=u[3],p=u[4],g=[];for(let y=0,M=f.length;y<M;y++){const S=f[y],T=d[y],_=m[y],b=x[y],C=p[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const R=i._createAnimationTracks(S,T,_,b,C);if(R)for(let D=0;D<R.length;D++)g.push(R[D])}const v=new rp(s,void 0,g);return $i(v,n),v})}createNodeMesh(e){const t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){const a=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){const t=this.json,i=this,n=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));const l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,nv)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){const d=h.userData.pivot,m=u[0];h.pivot=new I().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?n.createUniqueName(s.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Ou:c.length>1?h=new dt:c.length===1?h=c[0]:h=new vt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),$i(h,s),s.extensions&&Kn(i,h,s),s.matrix!==void 0){const u=new ze;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(s.mesh!==void 0&&n.meshCache.refs[s.mesh]>1){const u=n.associations.get(h);n.associations.set(h,{...u})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],n=this,s=new dt;i.name&&(s.name=n.createUniqueName(i.name)),$i(s,i),i.extensions&&Kn(t,s,i);const a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const f=l[h];f.parent!==null?s.add(T_(f)):s.add(f)}const c=h=>{const u=new Map;for(const[f,d]of n.associations)(f instanceof Qi||f instanceof It)&&u.set(f,d);return h.traverse(f=>{const d=n.associations.get(f);d!=null&&u.set(f,d)}),u};return n.associations=c(s),s})}_createAnimationTracks(e,t,i,n,s){const a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Rn[s.path]===Rn.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Rn[s.path]){case Rn.weights:h=pr;break;case Rn.rotation:h=mr;break;case Rn.translation:case Rn.scale:h=_a;break;default:switch(i.itemSize){case 1:h=pr;break;case 2:case 3:default:h=_a;break}break}const u=n.interpolation!==void 0?J_[n.interpolation]:lr,f=this._getArrayFromAccessor(i);for(let d=0,m=l.length;d<m;d++){const x=new h(l[d]+"."+Rn[s.path],t.array,f,u);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=ml(t.constructor),n=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)n[s]=t[s]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const n=this instanceof mr?Z_:lf;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function rv(r,e,t){const i=e.attributes,n=new sn;if(i.POSITION!==void 0){const o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const h=ml(_s[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new I,l=new I;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const x=ml(_s[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}r.boundingBox=n;const a=new rn;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=a}function Bh(r,e,t){const i=e.attributes,n=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in i){const o=pl[a]||a.toLowerCase();o in r.attributes||n.push(s(i[a],o))}if(e.indices!==void 0&&!r.index){const a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});n.push(a)}return Ze.workingColorSpace!==xi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),$i(r,e),rv(r,e,t),Promise.all(n).then(function(){return e.targets!==void 0?j_(r,e.targets,t):r})}const gi=(r,e,t)=>r<e?e:r>t?t:r,Nn=(r,e,t)=>r+(e-r)*t,Hh=Math.PI*2;function vs(r){for(;r>Math.PI;)r-=Hh;for(;r<-Math.PI;)r+=Hh;return r}function si(r,e,t,i){return r+vs(e-r)*(1-Math.exp(-t*i))}function av(r,e,t,i){const n=r-t,s=e-i;return n*n+s*s}function Re(r,e,t,i){return Math.sqrt(av(r,e,t,i))}function kt(r){let e=r>>>0;const t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.range=(i,n)=>i+(n-i)*t(),t.int=(i,n)=>Math.floor(i+(n-i+1)*t()),t.pick=i=>i[Math.floor(t()*i.length)],t}function ov(r){let e=2166136261;for(let t=0;t<r.length;t++)e^=r.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}const se=kt(Date.now()&4294967295);function Ei(r){return Math.floor(r).toLocaleString("fr-FR")+" €"}class lv{constructor(e){this.items=new Int32Array(e),this.keys=new Float32Array(e),this.size=0}clear(){this.size=0}push(e,t){if(this.size>=this.items.length){const a=new Int32Array(this.items.length*2);a.set(this.items),this.items=a;const o=new Float32Array(this.keys.length*2);o.set(this.keys),this.keys=o}let i=this.size++;const n=this.items,s=this.keys;for(;i>0;){const a=i-1>>1;if(s[a]<=t)break;n[i]=n[a],s[i]=s[a],i=a}n[i]=e,s[i]=t}pop(){const e=this.items,t=this.keys,i=e[0],n=--this.size;if(n>0){const s=e[n],a=t[n];let o=0;for(;;){let l=2*o+1;if(l>=n||(l+1<n&&t[l+1]<t[l]&&l++,t[l]>=a))break;e[o]=e[l],t[o]=t[l],o=l}e[o]=s,t[o]=a}return i}}const te={OPEN:0,ROAD:1,BUILD:2,WATER:3,OBST:4,PLAZA:5,GRASS:6};class Ji{constructor(e,t,i,n){this.minX=e,this.minZ=t,this.w=i,this.h=n,this.cells=new Uint8Array(i*n),this.distBuild=null,this.distEdge=null}inside(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h}ix(e){return Math.floor(e-this.minX)}iz(e){return Math.floor(e-this.minZ)}cx(e){return this.minX+e+.5}cz(e){return this.minZ+e+.5}type(e,t){const i=Math.floor(e-this.minX),n=Math.floor(t-this.minZ);return i<0||n<0||i>=this.w||n>=this.h?te.BUILD:this.cells[n*this.w+i]}typeI(e,t){return e<0||t<0||e>=this.w||t>=this.h?te.BUILD:this.cells[t*this.w+e]}set(e,t,i){this.inside(e,t)&&(this.cells[t*this.w+e]=i)}static blocks(e){return e===te.BUILD||e===te.WATER||e===te.OBST}blocked(e,t){return Ji.blocks(this.type(e,t))}blockedI(e,t){return Ji.blocks(this.typeI(e,t))}isRoad(e,t){return this.type(e,t)===te.ROAD}walkable(e,t){return!Ji.blocks(this.type(e,t))}distB(e,t){const i=Math.floor(e-this.minX),n=Math.floor(t-this.minZ);return this.inside(i,n)?this.distBuild[n*this.w+i]:0}distE(e,t){const i=Math.floor(e-this.minX),n=Math.floor(t-this.minZ);return this.inside(i,n)?this.distEdge[n*this.w+i]:0}fillTriangle(e,t,i,n,s,a,o,l=null){const c=Math.max(0,Math.floor(Math.min(e,i,s)-this.minX)),h=Math.min(this.w-1,Math.ceil(Math.max(e,i,s)-this.minX)),u=Math.max(0,Math.floor(Math.min(t,n,a)-this.minZ)),f=Math.min(this.h-1,Math.ceil(Math.max(t,n,a)-this.minZ)),d=(n-a)*(e-s)+(s-i)*(t-a);if(!(Math.abs(d)<1e-9))for(let m=u;m<=f;m++){const x=this.minZ+m+.5;for(let p=c;p<=h;p++){const g=this.minX+p+.5,v=((n-a)*(g-s)+(s-i)*(x-a))/d,y=((a-t)*(g-s)+(e-s)*(x-a))/d,M=1-v-y;if(v>=-1e-6&&y>=-1e-6&&M>=-1e-6){const S=m*this.w+p;(l===null||l(this.cells[S]))&&(this.cells[S]=o)}}}}fillRect(e,t,i,n,s,a=null){const o=Math.max(0,Math.floor(Math.min(e,i)-this.minX)),l=Math.min(this.w-1,Math.ceil(Math.max(e,i)-this.minX)-1),c=Math.max(0,Math.floor(Math.min(t,n)-this.minZ)),h=Math.min(this.h-1,Math.ceil(Math.max(t,n)-this.minZ)-1);for(let u=c;u<=h;u++)for(let f=o;f<=l;f++){const d=u*this.w+f;(a===null||a(this.cells[d]))&&(this.cells[d]=s)}}fillCircle(e,t,i,n,s=null){const a=i*i;for(let o=Math.floor(t-i-this.minZ);o<=Math.ceil(t+i-this.minZ);o++)for(let l=Math.floor(e-i-this.minX);l<=Math.ceil(e+i-this.minX);l++){if(!this.inside(l,o))continue;const c=this.cx(l)-e,h=this.cz(o)-t;if(c*c+h*h>a)continue;const u=o*this.w+l;(s===null||s(this.cells[u]))&&(this.cells[u]=n)}}distanceField(e,t=60){const i=this.w,n=this.h,s=new Float32Array(i*n);for(let o=0;o<i*n;o++)s[o]=e(this.cells[o])?0:t;const a=1.4142;for(let o=0;o<n;o++)for(let l=0;l<i;l++){const c=o*i+l;let h=s[c];l>0&&(h=Math.min(h,s[c-1]+1)),o>0&&(h=Math.min(h,s[c-i]+1),l>0&&(h=Math.min(h,s[c-i-1]+a)),l<i-1&&(h=Math.min(h,s[c-i+1]+a))),s[c]=h}for(let o=n-1;o>=0;o--)for(let l=i-1;l>=0;l--){const c=o*i+l;let h=s[c];l<i-1&&(h=Math.min(h,s[c+1]+1)),o<n-1&&(h=Math.min(h,s[c+i]+1),l<i-1&&(h=Math.min(h,s[c+i+1]+a)),l>0&&(h=Math.min(h,s[c+i-1]+a))),s[c]=h}return s}computeFields(){this.distBuild=this.distanceField(e=>e===te.BUILD||e===te.WATER),this.distEdge=this.distanceField(e=>e!==te.ROAD,30)}lineOfSight(e,t,i,n){const s=i-e,a=n-t,o=Math.sqrt(s*s+a*a),l=Math.ceil(o/.5);for(let c=1;c<l;c++){const h=c/l;if(this.type(e+s*h,t+a*h)===te.BUILD)return!1}return!0}rayDistance(e,t,i,n,s,a=.75,o=null){for(let l=a;l<=s;l+=a){const c=e+i*l,h=t+n*l,u=this.type(c,h);if(o?o(u):Ji.blocks(u))return l-a}return s}clearPath(e,t,i,n,s){const a=i-e,o=n-t,l=Math.sqrt(a*a+o*o)||1,c=-o/l*s,h=a/l*s,u=Math.ceil(l/.7);for(let f=0;f<=u;f++){const d=f/u,m=e+a*d,x=t+o*d;if(this.blocked(m,x)||this.blocked(m+c,x+h)||this.blocked(m-c,x-h))return!1}return!0}wallNormal(e,t){let i=0,n=0;for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++)this.blocked(e+o,t+a)&&(i-=o,n-=a);const s=Math.sqrt(i*i+n*n);return s<1e-6?null:{x:i/s,z:n/s}}findNearest(e,t,i,n=60){const s=this.ix(e),a=this.iz(t);for(let o=0;o<=n;o++){let l=null,c=1/0;for(let h=-o;h<=o;h++)for(let u=-o;u<=o;u++){if(Math.max(Math.abs(u),Math.abs(h))!==o)continue;const f=s+u,d=a+h;if(!this.inside(f,d)||!i(this.cells[d*this.w+f],f,d))continue;const m=u*u+h*h;m<c&&(c=m,l={x:this.cx(f),z:this.cz(d)})}if(l)return l}return null}buildNav(){this.navS=2,this.nw=Math.floor(this.w/2),this.nh=Math.floor(this.h/2);const t=this.nw,i=this.nh;this.navCost=new Float32Array(t*i);for(let n=0;n<i;n++)for(let s=0;s<t;s++){let a=!1,o=0,l=99;for(let h=0;h<2;h++)for(let u=0;u<2;u++){const f=s*2+u,d=n*2+h,m=this.cells[d*this.w+f];Ji.blocks(m)&&(a=!0),m===te.ROAD&&o++,l=Math.min(l,this.distBuild[d*this.w+f])}let c;a?c=-1:(c=o>=2?1:2.5,l<2.5?c+=3:l<4&&(c+=1)),this.navCost[n*t+s]=c}this.gScore=new Float32Array(t*i),this.came=new Int32Array(t*i),this.stamp=new Uint32Array(t*i),this.closed=new Uint32Array(t*i),this.curStamp=1,this.heap=new lv(4096)}navIndexNear(e,t){const i=this.navS;let n=Math.floor((e-this.minX)/i),s=Math.floor((t-this.minZ)/i);for(let a=0;a<8;a++)for(let o=-a;o<=a;o++)for(let l=-a;l<=a;l++){if(Math.max(Math.abs(l),Math.abs(o))!==a)continue;const c=n+l,h=s+o;if(!(c<0||h<0||c>=this.nw||h>=this.nh)&&this.navCost[h*this.nw+c]>0)return h*this.nw+c}return-1}findPath(e,t,i,n,s=4e4,a=1.2){const o=this.navIndexNear(e,t),l=this.navIndexNear(i,n);if(o<0||l<0)return null;const c=this.nw,h=this.nh,u=this.navS,f=++this.curStamp,d=this.gScore,m=this.came,x=this.stamp,p=this.closed,g=this.navCost,v=this.heap;v.clear();const y=l%c,M=l/c|0,S=L=>{const P=Math.abs(L%c-y),k=Math.abs((L/c|0)-M);return P+k+(1.4142-2)*Math.min(P,k)};x[o]=f,d[o]=0,m[o]=-1,v.push(o,S(o));let T=0,_=!1;const b=[1,-1,0,0,1,1,-1,-1],C=[0,0,1,-1,1,-1,1,-1],R=[1,1,1,1,1.4142,1.4142,1.4142,1.4142];for(;v.size>0&&T++<s;){const L=v.pop();if(p[L]===f)continue;if(p[L]=f,L===l){_=!0;break}const P=L%c,k=L/c|0;for(let F=0;F<8;F++){const j=P+b[F],W=k+C[F];if(j<0||W<0||j>=c||W>=h)continue;const $=W*c+j,ie=g[$];if(ie<0||F>=4&&(g[k*c+j]<0||g[W*c+P]<0))continue;const be=d[L]+R[F]*ie;(x[$]!==f||be<d[$])&&(x[$]=f,d[$]=be,m[$]=L,v.push($,be+S($)))}}if(!_)return null;const D=[];for(let L=l;L>=0&&(D.push({x:this.minX+L%c*u+u/2,z:this.minZ+(L/c|0)*u+u/2}),L!==o);L=m[L]);D.reverse(),D[D.length-1]={x:i,z:n};const O=[D[0]];let G=0;for(let L=2;L<D.length;L++){const P=D[G];(!this.clearPath(P.x,P.z,D[L].x,D[L].z,a)||L-G>25)&&(O.push(D[L-1]),G=L-1)}return D.length>1&&O.push(D[D.length-1]),O}}function en(r,e){const t=document.createElement("canvas");return t.width=r,t.height=e,t}function tn(r,e=!0,t=!0){const i=new ku(r);return e&&(i.wrapS=i.wrapT=vn),i.anisotropy=8,t&&(i.colorSpace=Pt),i.needsUpdate=!0,i}function _r(r,e=2.2,t=!1){const i=r.width,n=r.height,s=r.getContext("2d").getImageData(0,0,i,n).data,a=new Float32Array(i*n);for(let f=0;f<i*n;f++)a[f]=(s[f*4]*.3+s[f*4+1]*.59+s[f*4+2]*.11)/255;if(t)for(let f=0;f<i*n;f++)a[f]=1-a[f];const o=en(i,n),l=o.getContext("2d"),c=l.createImageData(i,n),h=c.data,u=(f,d)=>a[(d+n)%n*i+(f+i)%i];for(let f=0;f<n;f++)for(let d=0;d<i;d++){const m=(u(d+1,f-1)+2*u(d+1,f)+u(d+1,f+1)-u(d-1,f-1)-2*u(d-1,f)-u(d-1,f+1))*e,x=(u(d-1,f+1)+2*u(d,f+1)+u(d+1,f+1)-u(d-1,f-1)-2*u(d,f-1)-u(d+1,f-1))*e,p=-m,g=x,v=1,y=Math.hypot(p,g,v),M=(f*i+d)*4;h[M]=(p/y*.5+.5)*255,h[M+1]=(g/y*.5+.5)*255,h[M+2]=(v/y*.5+.5)*255,h[M+3]=255}return l.putImageData(c,0,0),tn(o,!0,!1)}function La(r,e,t,i,n,s=.06){for(let a=0;a<n;a++){const o=i()<.5?0:255;r.fillStyle=`rgba(${o},${o},${o},${s*i()})`,r.fillRect(i()*e,i()*t,1+i()*3,1+i()*3)}}const Gh=3.3,cv=3.2,Ms=4,ys=4,Yr=4.2,oa=12;function mo(r,e){if(r===2)return hv(e);const t=kt(e),i=128,n=i*Ms,s=i*ys,a=en(n,s),o=en(n,s),l=a.getContext("2d"),c=o.getContext("2d");l.fillStyle=r===0?"#f4efe6":"#f6eee2",l.fillRect(0,0,n,s),La(l,n,s,t,9e3,.07),c.fillStyle="#000",c.fillRect(0,0,n,s);const h=i;for(let u=0;u<ys;u++){const f=s-(u+1)*h;if(r===0){l.strokeStyle="rgba(120,100,80,0.18)",l.lineWidth=1;for(let d=1;d<5;d++)l.beginPath(),l.moveTo(0,f+d*h/5),l.lineTo(n,f+d*h/5),l.stroke();l.fillStyle="rgba(90,75,60,0.25)",l.fillRect(0,f+h-6,n,6),l.fillStyle="rgba(255,255,255,0.35)",l.fillRect(0,f+h-8,n,2)}for(let d=0;d<Ms;d++){const m=d*i,x=i*.42,p=h*.62,g=m+(i-x)/2,v=f+h*.16;l.fillStyle=r===0?"rgba(110,95,75,0.35)":"rgba(255,255,255,0.7)",l.fillRect(g-5,v-6,x+10,p+9);const y=l.createLinearGradient(g,v,g+x,v+p);if(y.addColorStop(0,"#2b3440"),y.addColorStop(.5,"#4c5a68"),y.addColorStop(1,"#1f262e"),l.fillStyle=y,l.fillRect(g,v,x,p),l.fillStyle="#e9e4da",l.fillRect(g+x/2-1.5,v,3,p),l.fillRect(g,v+p*.32,x,3),t()<.4&&(l.fillStyle="rgba(230,225,210,0.55)",l.fillRect(g+2,v+2,x*.22,p-4),l.fillRect(g+x*.76,v+2,x*.22,p-4)),r===1){const S=["#6f7f6a","#7d8f9c","#8a6f55","#a7a59a"][Math.floor(t()*4)],T=t()<.7;l.fillStyle=S,T?(l.fillRect(g-5-x/2,v,x/2-2,p),l.fillRect(g+x+7,v,x/2-2,p)):l.fillRect(g,v,x,p),l.strokeStyle="rgba(0,0,0,0.25)";for(let _=0;_<p;_+=5)T?(l.beginPath(),l.moveTo(g-5-x/2,v+_),l.lineTo(g-7,v+_),l.stroke(),l.beginPath(),l.moveTo(g+x+7,v+_),l.lineTo(g+x+5+x/2,v+_),l.stroke()):(l.beginPath(),l.moveTo(g,v+_),l.lineTo(g+x,v+_),l.stroke())}if(r===0?u===0||u===3||t()<.25:t()<.15){const S=v+p-h*.2;l.fillStyle="rgba(60,55,50,0.35)",l.fillRect(m+6,v+p+1,i-12,5),l.strokeStyle="#2a2a2a",l.lineWidth=2,l.strokeRect(m+8,S,i-16,h*.2),l.lineWidth=1.2;for(let T=m+12;T<m+i-10;T+=6)l.beginPath(),l.moveTo(T,S),l.lineTo(T,S+h*.2),l.stroke()}if(t()<.35){const S=["#ffcf7a","#ffd99a","#ffe7c0","#c8d8ff"][Math.floor(t()*4)];c.fillStyle=S,c.globalAlpha=.6+t()*.4,c.fillRect(g,v,x,p),c.globalAlpha=1,c.fillStyle="#000",c.fillRect(g+x/2-1.5,v,3,p)}}}return{map:tn(a),emissive:tn(o),normal:_r(a,2.4)}}function hv(r){const e=kt(r),t=160,i=t*Ms,n=t*ys,s=en(i,n),a=en(i,n),o=s.getContext("2d"),l=a.getContext("2d");o.fillStyle="#f5ead8",o.fillRect(0,0,i,n),La(o,i,n,e,12e3,.06),l.fillStyle="#000",l.fillRect(0,0,i,n);const c=t;o.strokeStyle="rgba(130,110,85,0.16)";for(let h=0;h<n;h+=c/6)o.beginPath(),o.moveTo(0,h),o.lineTo(i,h),o.stroke();for(let h=0;h<=Ms;h++){const u=h*t;o.fillStyle="rgba(255,255,255,0.35)",o.fillRect(u-10,0,6,n),o.fillStyle="rgba(120,100,80,0.22)",o.fillRect(u+4,0,6,n)}for(let h=0;h<ys;h++){const u=n-(h+1)*c;o.fillStyle="rgba(255,255,255,0.5)",o.fillRect(0,u+c-10,i,3),o.fillStyle="rgba(90,72,55,0.3)",o.fillRect(0,u+c-7,i,7);const f=h===ys-1;for(let d=0;d<Ms;d++){const m=d*t,x=t*.38,p=c*(f?.5:.7),g=m+(t-x)/2,v=u+c*(f?.3:.12);o.fillStyle="rgba(255,252,245,0.9)",o.fillRect(g-8,v-10,x+16,p+14),o.fillStyle="rgba(110,92,70,0.35)",o.fillRect(g-8,v+p+2,x+16,4),o.fillStyle="rgba(230,220,200,1)",o.beginPath(),o.moveTo(g+x/2-8,v-10),o.lineTo(g+x/2+8,v-10),o.lineTo(g+x/2+5,v+2),o.lineTo(g+x/2-5,v+2),o.fill();const y=o.createLinearGradient(g,v,g+x,v+p);y.addColorStop(0,"#26303b"),y.addColorStop(.45,"#5a6b7c"),y.addColorStop(1,"#1c232b"),o.fillStyle=y,o.fillRect(g,v,x,p),o.fillStyle="#efe9df",o.fillRect(g+x/2-1.5,v,3,p);for(let M=1;M<4;M++)o.fillRect(g,v+M*p/4,x,2);if(e()<.35&&(o.fillStyle="rgba(235,228,212,0.6)",o.fillRect(g+2,v+2,x*.2,p-4),o.fillRect(g+x*.78,v+2,x*.2,p-4)),h===0||!f&&e()<.3){const M=v+p-c*.22;o.fillStyle="rgba(70,60,50,0.45)",o.fillRect(h===0?m:g-10,v+p+2,h===0?t:x+20,6),o.strokeStyle="#1e1e1e",o.lineWidth=2.5;const S=h===0?m:g-10,T=h===0?t:x+20;o.strokeRect(S,M,T,c*.22),o.lineWidth=1.4;for(let _=S+4;_<S+T-2;_+=7)o.beginPath(),o.moveTo(_,M),o.lineTo(_,M+c*.22),o.stroke();o.beginPath();for(let _=S;_<S+T;_+=14)o.moveTo(_,M+c*.11),o.arc(_+7,M+c*.11,7,Math.PI,0);o.stroke()}e()<.4&&(l.fillStyle=["#ffcf7a","#ffd99a","#ffe7c0"][Math.floor(e()*3)],l.globalAlpha=.55+e()*.45,l.fillRect(g,v,x,p),l.globalAlpha=1,l.fillStyle="#000",l.fillRect(g+x/2-1.5,v,3,p))}}return{map:tn(s),emissive:tn(a),normal:_r(s,2.6)}}const Vh=["#7a1f2b","#1f3d5a","#2f5a3a","#3a3a3a","#8a5a1f","#5a2f6a","#c2185b","#00695c"];function uv(r){const e=kt(r),t=128,i=t*oa,n=160,s=en(i,n),a=en(i,n),o=s.getContext("2d"),l=a.getContext("2d");o.fillStyle="#ddd3c4",o.fillRect(0,0,i,n),La(o,i,n,e,3e3,.08),l.fillStyle="#000",l.fillRect(0,0,i,n),o.fillStyle="#9d978d",o.fillRect(0,n-10,i,10),o.fillStyle="rgba(80,70,60,0.3)",o.fillRect(0,0,i,8);let c=0;for(;c<oa;){const d=Math.min(oa-c,e()<.5?2:1),m=c*t+6,x=(c+d)*t-6,p=Vh[Math.floor(e()*Vh.length)],g=e();if(g<.12)o.fillStyle="#3b2a1e",o.beginPath(),o.moveTo(m+10,n-10),o.lineTo(m+10,50),o.quadraticCurveTo((m+x)/2,18,x-10,50),o.lineTo(x-10,n-10),o.fill(),o.strokeStyle="rgba(0,0,0,0.4)",o.beginPath(),o.moveTo((m+x)/2,30),o.lineTo((m+x)/2,n-10),o.stroke();else if(g<.22){o.fillStyle="#8f9397",o.fillRect(m,36,x-m,n-46),o.strokeStyle="rgba(0,0,0,0.25)";for(let y=40;y<n-10;y+=4)o.beginPath(),o.moveTo(m,y),o.lineTo(x,y),o.stroke();o.strokeStyle=["#e91e63","#29b6f6","#ffeb3b"][Math.floor(e()*3)],o.lineWidth=3,o.beginPath();let v=m+15;o.moveTo(v,100);for(let y=0;y<6;y++)v+=12,o.lineTo(v,80+e()*40);o.stroke(),o.lineWidth=1}else{o.fillStyle=p,o.fillRect(m,14,x-m,26),o.fillStyle="rgba(255,255,255,0.85)";for(let y=0;y<5+d*3;y++)o.fillRect(m+14+y*12+e()*3,22+e()*4,7,9);const v=o.createLinearGradient(0,44,0,n-12);v.addColorStop(0,"#26303a"),v.addColorStop(1,"#55616d"),o.fillStyle=v,o.fillRect(m+4,46,x-m-8,n-58);for(let y=0;y<10*d;y++)o.fillStyle=`hsl(${Math.floor(e()*360)},45%,${40+e()*30}%)`,o.fillRect(m+10+e()*(x-m-30),n-40-e()*30,6+e()*10,8+e()*14);if(o.fillStyle=p,o.fillRect(m+4,44,x-m-8,4),o.fillRect((m+x)/2-2,46,4,n-58),e()<.5){o.fillStyle=p,o.beginPath(),o.moveTo(m,40),o.lineTo(x,40),o.lineTo(x+4,58),o.lineTo(m-4,58),o.fill(),o.fillStyle="rgba(255,255,255,0.5)";for(let y=m;y<x;y+=16)o.fillRect(y,40,8,18)}l.fillStyle=e()<.7?"#ffe2b0":"#bfe0ff",l.globalAlpha=.85,l.fillRect(m+4,46,x-m-8,n-58),l.fillStyle="#fff",l.globalAlpha=.5,l.fillRect(m,14,x-m,26),l.globalAlpha=1}c+=d}const h=tn(s),u=tn(a),f=_r(s,2);return h.wrapT=u.wrapT=f.wrapT=Ui,{map:h,emissive:u,normal:f}}function fv(r){const e=kt(r),t=en(256,256),i=t.getContext("2d");i.fillStyle="#8a9096",i.fillRect(0,0,256,256),i.strokeStyle="rgba(40,45,50,0.35)";for(let n=0;n<256;n+=16)i.beginPath(),i.moveTo(n,0),i.lineTo(n,256),i.stroke();La(i,256,256,e,4e3,.12);for(let n=0;n<3;n++)i.fillStyle="#a5594a",i.fillRect(e()*220,e()*220,18,30);return{map:tn(t),normal:_r(t,3)}}function Wh(r,e,t=3){const i=r.w*t,n=r.h*t,s=en(i,n),a=s.getContext("2d"),o=a.createImageData(i,n),l=o.data,c=kt(42),h={[e.OPEN]:[176,170,160],[e.ROAD]:[72,74,78],[e.BUILD]:[120,116,110],[e.WATER]:[60,80,80],[e.OBST]:[160,155,148],[e.PLAZA]:[176,104,82],[e.GRASS]:[86,118,62]},u=r.w;for(let d=0;d<n;d++){const m=Math.floor(d/t),x=d%t/t;for(let p=0;p<i;p++){const g=Math.floor(p/t),v=p%t/t,y=r.cells[m*u+g];let[M,S,T]=h[y]||h[0];const _=(c()-.5)*(y===e.ROAD?14:12);if(M+=_,S+=_,T+=_,y===e.ROAD){const C=r.distEdge[m*u+g];if(C<=1.01&&(M=S=T=58),C>=3){const R=r.distEdge[m*u+g-1]||0,D=r.distEdge[m*u+g+1]||0,O=r.distEdge[(m-1)*u+g]||0,G=r.distEdge[(m+1)*u+g]||0,L=C>=R&&C>=D&&(R<C||D<C),P=C>=O&&C>=G&&(O<C||G<C);(L&&Math.floor(m/3)%2===0||P&&Math.floor(g/3)%2===0)&&(v>.25&&v<.75||x>.25&&x<.75)&&(M=205,S=205,T=196)}}else if(y===e.OPEN||y===e.OBST)(v<.12||x<.12)&&(M-=14,S-=14,T-=14),(r.typeI(g-1,m)===e.ROAD||r.typeI(g+1,m)===e.ROAD||r.typeI(g,m-1)===e.ROAD||r.typeI(g,m+1)===e.ROAD)&&(M=196,S=192,T=184);else if(y===e.PLAZA){const C=(c()-.5)*30;M+=C,S+=C*.6,T+=C*.5}else if(y===e.GRASS){const C=(c()-.5)*25;S+=C}const b=(d*i+p)*4;l[b]=M,l[b+1]=S,l[b+2]=T,l[b+3]=255}}a.putImageData(o,0,0);const f=tn(s,!1);return f.minFilter=Oi,f}function kn(r,e="#7a1f2b",t="#fff",i=512,n=128,s="bold 64px Georgia, serif"){const a=en(i,n),o=a.getContext("2d");o.fillStyle=e,o.fillRect(0,0,i,n),o.strokeStyle="rgba(255,255,255,0.6)",o.lineWidth=6,o.strokeRect(8,8,i-16,n-16),o.fillStyle=t,o.font=s,o.textAlign="center",o.textBaseline="middle";let l=parseInt(s.match(/(\d+)px/)[1],10);for(;o.measureText(r).width>i-40&&l>12;)l-=2,o.font=s.replace(/\d+px/,l+"px");return o.fillText(r,i/2,n/2+4),tn(a,!1)}const Ss=(r,e,t)=>new I(r,e,t);function De(r,e,t,i,n=0,s=0,a=0,o=null){const l=r.clone(),c=new ze().compose(Ss(e,t,i),new oi().setFromEuler(new mi(n,s,a)),o||Ss(1,1,1));return l.applyMatrix4(c),l}function Mn(r,e,t=!0){const i=new Q(Hi(r.map(n=>n.index?n.toNonIndexed():n)),e);return i.castShadow=t,i.receiveShadow=!0,i}const mn={bronze:()=>new ne({color:4867638,metalness:.85,roughness:.38}),marble:()=>new ne({color:15460058,roughness:.55}),stone:()=>new ne({color:14273972,roughness:.8}),iron:()=>new ne({color:1909792,metalness:.6,roughness:.45}),gold:()=>new ne({color:14200906,metalness:1,roughness:.25}),glass:()=>new ne({color:10470612,metalness:.2,roughness:.05,transparent:!0,opacity:.35,depthWrite:!1})};function dv(r){const e=[],t=(o,l,c,h,u,f,d,m)=>e.push(De(new ki(o,l,6,12),c,h,u,f,d,m)),i=(o,l,c,h,u,f,d=0,m=0,x=0)=>e.push(De(new tt(o,l,c,10),h,u,f,d,m,x)),n=(o,l,c,h,u=1,f=1,d=1)=>e.push(De(new Qt(o,14,10),l,c,h,0,0,0,Ss(u,f,d)));t(.78,1.7,0,2.55,0,Math.PI/2,0,0),n(.9,0,2.65,1.05,1,1.05,1),n(.92,0,2.7,-1.1,1.05,1,1.1),t(.42,1,0,3.55,1.75,-.65,0,0),t(.26,.75,0,3.95,2.55,-1.75,0,0),n(.18,.12,4.2,2.25),n(.18,-.12,4.2,2.25),e.push(De(new ae(.12,.35,1.2),0,3.95,1.45,-.65,0,0));const s=(o,l,c)=>{c?(t(.15,.75,o,2.15,l+.35,-1.1,0,0),t(.12,.6,o,1.75,l+.75,.3,0,0),i(.16,.18,.18,o,1.5,l+.7)):(t(.17,.9,o,1.5,l,0,0,0),t(.12,.7,o,.55,l,0,0,0),i(.16,.19,.18,o,.1,l))};return s(.38,1.1,!0),s(-.38,1.15,!1),s(.38,-1.25,!1),s(-.38,-1.25,!1),t(.16,.9,0,2.35,-1.95,.5,0,0),t(.14,.7,0,1.75,-2.2,.15,0,0),t(.2,.7,.62,2.85,.25,.25,0,.25),t(.2,.7,-.62,2.85,.25,.25,0,-.25),t(.36,.55,0,3.75,.05,.05,0,0),e.push(De(new Jn(.85,1.4,12,1,!0),0,3.55,-.25,.35,0,0)),n(.27,0,4.48,.1),n(.33,0,4.4,-.05,1.1,1.25,.95),t(.1,.55,.45,4.05,.45,-1.15,0,-.35),i(.04,.05,.75,.62,4.32,.98,-1.35,0,0),t(.1,.5,-.42,3.85,.3,-.6,0,.3),Mn(e,r)}function Xh(r,e){const t=[];return t.push(De(new ki(.4,.6,6,10),0,1,0,-.25,0,0)),t.push(De(new Qt(.24,12,10),0,1.75,.08)),e?t.push(De(new Qt(.27,12,10),0,1.72,-.06,0,0,0,Ss(1,1.2,1))):t.push(De(new Qt(.22,10,8),0,1.5,.22,0,0,0,Ss(1,1.3,.8))),t.push(De(new ki(.18,.8,6,10),.25,.45,.55,Math.PI/2.3,0,0)),t.push(De(new ki(.18,.8,6,10),-.25,.4,.45,Math.PI/2.1,.2,0)),t.push(De(new ki(.12,.6,6,10),.45,1.15,.2,-.6,0,-.3)),t.push(De(new Qt(.32,12,10),-.55,.55,.3,0,0,.6,Ss(1,1.2,1))),t.push(De(new Jn(.22,.9,10),.7,.7,.6,1.2,0,-.4)),Mn(t,r)}function pv(r,e,t){const i=r.grid,n=r.scene,s=mn.bronze(),a=mn.marble(),o=mn.iron(),l=mn.gold(),c=new dt,h=[];h.push(De(new ae(12,.35,8),0,.175,0)),h.push(De(new ae(11,.35,7),0,.525,0)),h.push(De(new ae(8.2,.7,4.6),0,1.05,0)),h.push(De(new ae(7.4,4.6,3.8),0,3.7,0)),h.push(De(new ae(8.2,.5,4.6),0,6.15,0)),h.push(De(new ae(7.8,.3,4.2),0,6.55,0));for(const b of[-1,1])h.push(De(new ae(6.4,3.6,.15),0,3.7,b*1.95));c.add(Mn(h,a));const u=kn("LOUIS XIV","#3b3a2a","#e7d9a0",512,160,"bold 72px Georgia, serif");for(const b of[-1,1]){const C=new Q(new gt(2.6,.8),new ne({map:u,metalness:.7,roughness:.4}));C.position.set(0,4.1,b*1.92),C.rotation.y=b>0?0:Math.PI,c.add(C)}const f=dv(s);f.position.y=6.7,f.rotation.y=Math.PI/2,f.scale.setScalar(1.15),c.add(f);const d=Xh(s,!1);d.position.set(5.2,.7,0),d.rotation.y=Math.PI/2;const m=Xh(s,!0);m.position.set(-5.2,.7,0),m.rotation.y=-Math.PI/2,c.add(d,m);const x=10,p=7,g=[];for(let b=-x;b<=x;b+=.5)g.push([b,-p],[b,p]);for(let b=-p+.5;b<p;b+=.5)g.push([-x,b],[x,b]);const v=new tt(.03,.03,1.3,5);v.translate(0,.65,0);const y=new Jn(.06,.18,6);y.translate(0,1.38,0);const M=new Ti(v,o,g.length),S=new Ti(y,l,g.length),T=new ze;g.forEach(([b,C],R)=>{T.makeTranslation(b,0,C),M.setMatrixAt(R,T),S.setMatrixAt(R,T)}),c.add(M,S);const _=[];for(const b of[.15,1.15])_.push(De(new ae(x*2,.06,.06),0,b,-p),De(new ae(x*2,.06,.06),0,b,p)),_.push(De(new ae(.06,.06,p*2),-x,b,0),De(new ae(.06,.06,p*2),x,b,0));return c.add(Mn(_,o)),c.position.set(e,0,t),n.add(c),i.fillRect(e-6,t-4,e+6,t+4,te.OBST),i.fillRect(e-x,t-p-.5,e+x,t-p+.5,te.OBST),i.fillRect(e-x,t+p-.5,e+x,t+p+.5,te.OBST),i.fillRect(e-x-.5,t-p,e-x+.5,t+p,te.OBST),i.fillRect(e+x-.5,t-p,e+x+.5,t+p,te.OBST),c}function mv(r,e,t){const i=new ne({color:15855334,roughness:.5}),n=[];n.push(De(new tt(1.4,1.6,.6,24),0,.3,0)),n.push(De(new tt(.75,.85,5.6,24),0,3.4,0)),n.push(De(new tt(1,.8,.35,24),0,6.35,0)),n.push(De(new ki(.22,.45,6,10),0,6.95,-.1,-.15,0,0)),n.push(De(new Qt(.15,12,10),0,7.45,-.05)),n.push(De(new ki(.1,.45,6,8),.12,6.65,.25,Math.PI/2.2,0,0)),n.push(De(new ki(.1,.45,6,8),-.12,6.65,.25,Math.PI/2.2,0,0)),n.push(De(new ki(.11,.35,6,8),.1,6.9,-.6)),n.push(De(new Qt(.1,10,8),.1,7.25,-.6)),n.push(De(new ae(.5,.05,.08),.35,7.12,-.6,0,0,.2));const s=Mn(n,i);s.position.set(e,0,t),r.scene.add(s),r.grid.fillCircle(e,t,1.7,te.OBST);const a=new Q(new gt(1.4,.4),new ne({map:kn("ANTOINE DE SAINT-EXUPÉRY","#2e2b25","#e7d9a0",512,128,"bold 40px Georgia, serif")}));a.position.set(e,1.3,t+.86),r.scene.add(a)}function gv(r,e,t,i,n){const s=mn.stone(),a=mn.glass(),o=[];o.push(De(new ae(i+.6,.3,n+.6),0,.15,0)),o.push(De(new ae(i+2.4,.5,n+2.4),0,4.65,0));for(let f=0;f<=6;f++){const d=-i/2+f*i/6;o.push(De(new ae(.5,4.2,.5),d,2.4,-n/2),De(new ae(.5,4.2,.5),d,2.4,n/2))}for(const f of[-1,1])for(let d=1;d<3;d++)o.push(De(new ae(.5,4.2,.5),f*i/2,2.4,-n/2+d*n/3));const l=new dt;l.add(Mn(o,s));const c=new Q(new ae(i-.1,4.1,n-.1),a);c.position.y=2.35,l.add(c);const h=new Q(new ae(i-1,1.1,1),new ne({color:12597547,roughness:.6}));h.position.set(0,.55,0),l.add(h);const u=new Q(new gt(6,.9),new ne({map:kn("LYON TOURISME","#d6001c","#ffffff",768,128,"bold 80px system-ui, sans-serif"),emissive:16777215,emissiveIntensity:.3}));return u.material.emissiveMap=u.material.map,u.position.set(0,4.65,n/2+1.22),l.add(u),l.position.set(e,0,t),r.scene.add(l),r.grid.fillRect(e-i/2-.3,t-n/2-.3,e+i/2+.3,t+n/2+.3,te.BUILD),{x:e,z:t+n/2+.6,nx:0,nz:1}}function xv(r,e,t){const s=new ne({color:15790320,metalness:.5,roughness:.35}),a=new dt;a.position.set(e,0,t);const o=[];for(const S of[-1.6,1.6])for(const T of[-1,1]){const _=Math.hypot(29,6.5);o.push(De(new tt(.35,.45,_,8),S,29/2,T*3.25,Math.atan2(-T*6.5,29),0,0))}o.push(De(new ae(4.6,1,16),0,.5,0)),a.add(Mn(o,s));const l=new dt;l.position.y=29;const c=[];for(const S of[-1.4,1.4]){c.push(De(new fr(25,.22,6,96),S,0,0,0,Math.PI/2,0)),c.push(De(new fr(25*.55,.12,6,64),S,0,0,0,Math.PI/2,0));for(let T=0;T<24;T++){const _=T/24*Math.PI*2;c.push(De(new tt(.07,.07,25,4),S,Math.cos(_)*25/2,Math.sin(_)*25/2,_,0,0))}}c.push(De(new tt(1,1,3.6,16),0,0,0,0,0,Math.PI/2)),l.add(Mn(c,s));const h=new ne({color:16777215,emissive:16777215,emissiveIntensity:0}),u=144,f=new Ti(new Qt(.16,6,4),h,u*2),d=new ze,m=new xe;for(let S=0;S<u;S++){const T=S/u*Math.PI*2;for(const[_,b]of[[0,-1.55],[1,1.55]])d.makeTranslation(b,Math.sin(T)*25,Math.cos(T)*25),f.setMatrixAt(S*2+_,d),f.setColorAt(S*2+_,m.setHSL(S/u*3%1,.9,.6))}l.add(f),a.add(l);const x=[],p=[13840175,1668818,16498733,3706428].map(S=>new ne({color:S,roughness:.5})),g=mn.glass();for(let S=0;S<24;S++){const T=S/24*Math.PI*2,_=new dt,b=new Q(new ae(2.2,.9,1.8),p[S%4]);b.position.y=-1.6;const C=new Q(new ae(2.3,.2,1.9),p[S%4]);C.position.y=-.3;const R=new Q(new ae(2.1,1,1.7),g);R.position.y=-.85;const D=new Q(new tt(.06,.06,.6,4),s);D.position.y=-.1,_.add(b,C,R,D),_.userData.a=T,_.position.set(0,Math.sin(T)*25,Math.cos(T)*25),l.add(_),x.push(_)}a.traverse(S=>{S.isMesh&&(S.castShadow=!0)}),r.scene.add(a),r.grid.fillRect(e-2.6,t-8.5,e+2.6,t+8.5,te.OBST);const v=new Q(new ae(2.2,2.6,2.2),new ne({color:9313082,roughness:.6}));v.position.set(e-6,1.3,t+10),v.castShadow=!0;const y=new Q(new gt(2.1,.5),new ne({map:kn("GRANDE ROUE","#8e1b3a","#ffe082",512,128,"bold 64px Georgia, serif"),emissive:16777215,emissiveIntensity:.3}));y.material.emissiveMap=y.material.map,y.position.set(e-6,2.4,t+11.12),r.scene.add(v,y),r.grid.fillRect(e-7.1,t+8.9,e-4.9,t+11.1,te.OBST);const M={R:25,H:29,wheel:l,gondolas:x,bulbs:f,bulbMat:h,angle:0,x:e,z:t,booth:{x:e-6,z:t+12}};return M.gondolaWorld=(S,T)=>{const _=x[S].userData.a+M.angle;return T.set(e,29+Math.sin(_)*25-1,t+Math.cos(_)*25)},M.update=(S,T,_)=>{M.angle+=S*.045,l.rotation.x=-M.angle;for(const b of x)b.rotation.x=M.angle;h.emissiveIntensity=_*2.2,_>.2&&h.emissive.setHSL(T*.05%1,.8,.55)},M}function gl(r,e,t,i,n){const s=new dt,a=mn.iron(),o=[];o.push(De(new ae(3.4,1,.15),0,.5,-2.6),De(new ae(.15,1,5.2),-1.7,.5,0),De(new ae(.15,1,5.2),1.7,.5,0));for(const p of[-1.6,1.6])for(const g of[-2.5,0,2.5])o.push(De(new ae(.1,2.6,.1),p,1.3,g));s.add(Mn(o,a));const l=new Q(new gt(3.2,5),new ne({color:1382170,roughness:1}));l.rotation.x=-Math.PI/2,l.position.y=.02,s.add(l);for(let p=0;p<6;p++){const g=new Q(new ae(3.1,.06,.3),new ne({color:5593180}));g.position.set(0,.03,-2+p*.75),s.add(g)}const c=new Q(new ae(3.5,.08,5.4),mn.glass());c.position.y=2.65,s.add(c);const h=new Q(new ae(.9,.9,.12),new ne({map:kn("M","#d6001c","#ffffff",128,128,"bold 96px system-ui, sans-serif"),emissive:16777215,emissiveIntensity:.4}));h.material.emissiveMap=h.material.map,h.position.set(1.9,3.1,2.7);const u=new Q(new tt(.06,.06,2.7,6),a);u.position.set(1.9,1.35,2.7);const f=new Q(new gt(2.4,.4),new ne({map:kn(n.toUpperCase()+"  A · D","#1b1b1b","#ffffff",512,96,"bold 52px system-ui, sans-serif")}));f.position.set(0,2.85,2.72),s.add(h,u,f),s.position.set(e,0,t),s.rotation.y=i,s.traverse(p=>{p.isMesh&&(p.castShadow=!0)}),r.scene.add(s);const d=Math.abs(Math.sin(i))>.5,m=d?2.7:1.8,x=d?1.8:2.7;return r.grid.fillRect(e-m,t-x,e+m,t+x,te.OBST),{x:e+Math.sin(i)*3.6,z:t+Math.cos(i)*3.6,ry:i,name:n}}function _v(){const r=Hi([De(new tt(.28,.34,.6,8),0,.3,0),De(new tt(.11,.17,3.8,8),0,2.5,0),De(new fr(.16,.035,4,10),0,1.4,0,Math.PI/2),De(new tt(.07,.1,.9,8),0,4.8,0),De(new tt(.34,.2,.18,6),0,5.3,0),De(new Jn(.42,.45,6),0,6.35,0),De(new Qt(.08,6,4),0,6.65,0)].map(t=>t.toNonIndexed())),e=new tt(.36,.27,.8,6);return e.translate(0,5.8,0),{post:r,glass:e}}function vv(r){const e=r.grid,t=r.plaza,i=kt(1658),n=Math.round((t.x0+t.x1)/2),s=Math.round((t.z0+t.z1)/2);r.bellecourCenter={x:n,z:s};const a={animated:[]},o=[],l=(u,f,d,m,x=8)=>{e.fillRect(u-2,f-2,d+2,m+2,te.GRASS);for(let p=u;p<=d;p+=x)for(let g=f;g<=m;g+=x)o.push({x:p+i.range(-.6,.6),z:g+i.range(-.6,.6),lime:!0})};l(t.x0+14,s+30,n-44,t.z1-12),l(n+44,s+34,t.x1-56,t.z1-12),e.fillRect(t.x0+10,s+58,n-40,s+62,te.PLAZA),e.fillRect((t.x0+n)/2-2,s+26,(t.x0+n)/2+2,t.z1-8,te.PLAZA);for(let u=t.z0+10;u<s+22;u+=9)o.push({x:t.x0+7,z:u},{x:t.x0+15,z:u}),u>t.z0+80&&o.push({x:t.x1-7,z:u});r.addTrees(o),pv(r,n,s),mv(r,t.x0+34,s-30),a.pavilion=gv(r,t.x1-34,t.z1-22,16,9),a.wheel=xv(r,t.x1-26,t.z0+46),a.animated.push(a.wheel),a.metro=[gl(r,t.x1-26,t.z0+10,Math.PI/2,"Bellecour"),gl(r,n+22,t.z1-10,Math.PI,"Bellecour")];const c=[];for(let u=t.x0+4;u<=t.x1-4;u+=22)c.push({x:u,z:t.z0+2.5},{x:u,z:t.z1-2.5});for(let u=t.z0+24;u<=t.z1-24;u+=22)c.push({x:t.x0+2.5,z:u},{x:t.x1-2.5,z:u});for(const[u,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])c.push({x:n+u*13,z:s+f*10});r.addLamps(c);const h=[];for(let u=0;u<10;u++){const f=u/10*Math.PI*2+.3;h.push({x:n+Math.cos(f)*19,z:s+Math.sin(f)*14,ry:Math.atan2(-Math.cos(f),-Math.sin(f))})}for(let u=t.x0+20;u<n-50;u+=14)h.push({x:u,z:s+26,ry:Math.PI});for(let u=n+50;u<t.x1-60;u+=14)h.push({x:u,z:s+30,ry:Math.PI});return r.addBenches(h),a}const qh=[[.98,.82,.62],[.95,.74,.58],[.99,.88,.7],[.92,.7,.6],[.97,.9,.78],[.9,.78,.62]],Kh=[[.98,.94,.86],[.95,.88,.74],[.9,.88,.84],[.96,.84,.74],[.93,.91,.87]],Mv=[[.72,.42,.32],[.66,.38,.3],[.6,.62,.64]];function ut(r,e,t,i,n=0,s=0,a=0){const o=r.index?r.toNonIndexed():r.clone();return o.applyMatrix4(new ze().compose(new I(e,t,i),new oi().setFromEuler(new mi(s,n,a)),new I(1,1,1))),o}function Ks(r,e){if(r>-470)return-2.5;const i=Math.min(1,(-470-r)/330);let n=132*(i*i*(3-2*i));const s=(e+100)/900;return n*=Math.max(.35,1-s*s*.8),n+=Math.sin(r*.013)*Math.cos(e*.011)*6*i,n-2.5}function yv(r,e,t){const i=[],n=[],s=[];i.push(ut(new ae(64,26,24),0,13,0)),i.push(ut(new tt(12,12,24,16,1,!1,0,Math.PI),-32,12,0,Math.PI/2)),n.push(ut(new tt(.1,13.5,10,4,1),0,31,0,Math.PI/4).applyMatrix4(new ze().makeScale(2.4,1,.92)));for(const o of[-1,1])for(const l of[-1,1]){const c=o*30,h=l*13;i.push(ut(new tt(4.6,5,46,8),c,23,h)),i.push(ut(new tt(5.6,5.6,2,8),c,47,h));for(let u=0;u<8;u++){const f=u/8*Math.PI*2;i.push(ut(new ae(1.4,2.2,1.4),c+Math.cos(f)*5,49,h+Math.sin(f)*5))}n.push(ut(new tt(.5,4.2,5,8),c,50.5,h))}i.push(ut(new ae(4,18,22),34,9,0));for(let o=0;o<4;o++)i.push(ut(new tt(.9,.9,12,10),37,6,-7.5+o*5));i.push(ut(new ae(3,4,24),36,20,0)),i.push(ut(new ae(7,34,7),10,17,-22)),n.push(ut(new tt(1,4.5,6,4),10,37,-22,Math.PI/4)),s.push(ut(new tt(.4,1,4.5,8),10,42,-22)),s.push(ut(new Qt(.6,8,6),10,44.8,-22));const a=new dt;return a.add(new Q(Hi(i),r)),a.add(new Q(Hi(n),e)),a.add(new Q(Hi(s),t)),a}function Sv(r){const e=[];for(const[n,s]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const a=Math.hypot(86,9.6);e.push(ut(new tt(.35,.6,a,5),n*8/2,86/2,s*8/2,0,-s*Math.atan2(8/2,86),n*Math.atan2(8/2,86)))}for(let n=6;n<86;n+=7){const s=8*(1-n/86)+.6;e.push(ut(new ae(s,.3,.3),0,n,s/2),ut(new ae(s,.3,.3),0,n,-s/2)),e.push(ut(new ae(.3,.3,s),s/2,n,0),ut(new ae(.3,.3,s),-s/2,n,0))}return e.push(ut(new ae(3.2,3,3.2),0,62,0)),e.push(ut(new tt(.2,.35,22,5),0,96,0)),new Q(Hi(e),r)}function bv(r,e){const t=[],i=[];t.push(ut(new ae(70,24,26),-35,12,0)),i.push(ut(new tt(.1,13.5,8,4),-35,28,0,Math.PI/4).applyMatrix4(new ze().makeScale(2.6,1,1))),t.push(ut(new ae(5,36,30),1,18,0));for(const a of[-1,1])t.push(ut(new ae(8,40,8),1,20,a*11));const n=new dt;n.add(new Q(Hi(t),r),new Q(Hi(i),e));const s=new Q(new Kl(4.2,24),new ne({color:3814736,roughness:.4,emissive:6965914,emissiveIntensity:0}));return s.material.userData.nightK=.8,s.position.set(3.6,24,0),s.rotation.y=Math.PI/2,n.add(s),n.userData.rose=s.material,n}function Yh(r,e,t,i,n){const s=[],a=Math.abs(e-r),o=(r+e)/2;s.push(ut(new ae(a,1.2,i),o,-.1,t));for(const h of[-1,1])s.push(ut(new ae(a,1,.5),o,.95,t+h*(i/2-.25)));const l=Math.max(3,Math.round(a/40));for(let h=1;h<l;h++){const u=Math.min(r,e)+h*a/l;s.push(ut(new ae(5,8,i+1.5),u,-4.5,t))}const c=new Q(Hi(s),n);return c.receiveShadow=!0,c}function Tv(r,e){const t=r.scene,i=kt(99),n=(P,k)=>({style:k??(i()<.4?0:1),tint:i.pick(P),roof:i.pick(Mv),uOff:i()*20});for(let P=-900;P<900;P+=i.range(14,22)){const k=i.range(12,20);e.addBox(500,P,520+i.range(5,20),P+k,i.range(16,30),n(Kh),-2.5),i()<.7&&e.addBox(545,P,575,P+k,i.range(18,34),n(Kh),-2.5)}for(let P=-900;P<900;P+=i.range(8,13)){const k=i.range(7,12);if(!(Math.abs(P-70)<45)){e.addBox(-505-i.range(4,12),P,-486,P+k,i.range(15,24),n(qh,1),-2.5);for(let F=0;F<6;F++){const j=-540-F*32-i.range(0,10);if(i()<.35)continue;const W=Ks(j,P);e.addBox(j-i.range(8,14),P,j,P+k*i.range(.8,1.3),W+i.range(9,16),n(qh,1),W-4)}}}const s=1100,a=2e3,o=new gt(s,a,110,160);o.rotateX(-Math.PI/2),o.translate(-480-s/2,0,0);const l=o.attributes.position,c=new Float32Array(l.count*3),h=new xe;for(let P=0;P<l.count;P++){const k=l.getX(P),F=l.getZ(P),j=Ks(k,F);l.setY(P,j);const W=Math.sin(k*.05)*Math.cos(F*.07)+Math.sin(k*.17+F*.13)*.5;h.setHSL(.24+W*.02,.32,.22+W*.04+(j>120?.03:0)),c[P*3]=h.r,c[P*3+1]=h.g,c[P*3+2]=h.b}o.setAttribute("color",new ai(c,3)),o.computeVertexNormals();const u=new Q(o,new ne({vertexColors:!0,roughness:1}));u.receiveShadow=!0,t.add(u);const f=new Fn(5,1),d=new Ti(f,new ne({color:4151852,roughness:1,flatShading:!0}),1400),m=new ze;let x=0;for(let P=0;P<6e3&&x<1400;P++){const k=i.range(-1300,-560),F=i.range(-900,900),j=Ks(k,F);if(j<15||i()<.35)continue;const W=i.range(.7,1.6);m.compose(new I(k,j+2,F),new oi,new I(W,W*.8,W)),d.setMatrixAt(x,m),d.setColorAt(x++,h.setHSL(.22+i()*.07,.35,.2+i()*.1))}d.count=x,t.add(d);const p=new ne({color:15920868,roughness:.6}),g=new ne({color:9212310,roughness:.5,metalness:.3}),v=new ne({color:14727242,metalness:1,roughness:.25,emissive:9071120,emissiveIntensity:0});v.userData.nightK=1.6,r.nightMaterials.push(v);const y=yv(p,g,v),M=-854,S=-93;y.position.set(M,Ks(M,S)-1,S),y.rotation.y=-.25,t.add(y);const T=new Zl(16773336,0,260,.35,.6,1.2);T.position.set(M+160,y.position.y+40,S+40),T.target.position.set(M,y.position.y+25,S),t.add(T,T.target);const _=Sv(new ne({color:10133670,metalness:.7,roughness:.4}));_.position.set(-964,Ks(-964,-194)-1,-194),t.add(_);const b=new Q(new Qt(1.2,8,6),new Wt({color:16722474}));b.position.set(_.position.x,_.position.y+98,_.position.z),t.add(b);const C=bv(new ne({color:14207920,roughness:.85}),new ne({color:7170662,roughness:.7}));C.position.set(-500,-2.5,70),C.rotation.y=0,t.add(C),r.nightMaterials.push(C.userData.rose);const R=new ne({color:10262150,roughness:1}),D=new Q(new ae(240,2,2600),R);D.position.set(600,-1.5,0),t.add(D);const O=new ne({color:13221542,roughness:.9}),G=(r.district.BARRE[0]+r.district.BARRE[1])/2,L=r.quai.outer+1;return t.add(Yh(-L,-486,G,16,O),Yh(L,500,G,20,O)),{bridgesZ:G,update(P){T.intensity=P*1800,b.visible=P>.3}}}const wv="/jeu/praline-05235164/assets/rue-republique-BT9te1tW.glb",st={minX:-330,maxX:330,minZ:-410,maxZ:640},go=[[.98,.94,.86],[.95,.88,.74],[.9,.88,.84],[.96,.84,.74],[.97,.9,.7],[.93,.91,.87],[.92,.8,.68],[.98,.96,.92]],xo=[[.62,.66,.72],[.55,.58,.62],[.7,.5,.42],[.6,.62,.64]];class $h{constructor(){this.groups=[0,1,2,3,4].map(()=>({pos:[],nor:[],uv:[],col:[]}))}addTriangle(e,t,i){if(t.y>.35){this.emit(3,e,t,i,f=>[f.x/12,f.z/12],i.roof);return}if(t.y<-.5)return;const n=Math.hypot(t.x,t.z)||1,s=t.z/n,a=-t.x/n,o=f=>f.x*s+f.z*a+i.uOff,l=f=>o(f)/(Gh*Ms),c=f=>o(f)/(Gh*oa),h=Zh(e,Yr,!0),u=Zh(e,Yr,!1);h.length>=3&&this.emitPoly(0,h,t,i,f=>[c(f),Math.max(0,f.y)/Yr],[1,1,1]),u.length>=3&&this.emitPoly(i.style===2?4:1+i.style,u,t,i,f=>[l(f),(f.y-Yr)/(cv*ys)],i.tint)}emitPoly(e,t,i,n,s,a){for(let o=1;o+1<t.length;o++)this.emit(e,[t[0],t[o],t[o+1]],i,n,s,a)}emit(e,t,i,n,s,a){const o=this.groups[e];for(const l of t){o.pos.push(l.x,l.y,l.z),o.nor.push(i.x,i.y,i.z);const c=s(l);o.uv.push(c[0],c[1]),o.col.push(a[0],a[1],a[2])}}addBox(e,t,i,n,s,a,o=-.5){const l=(h,u,f)=>new I(h,u,f),c=(h,u,f,d,m)=>{this.addTriangle([h,u,f],m,a),this.addTriangle([h,f,d],m,a)};c(l(e,o,n),l(i,o,n),l(i,s,n),l(e,s,n),new I(0,0,1)),c(l(i,o,t),l(e,o,t),l(e,s,t),l(i,s,t),new I(0,0,-1)),c(l(i,o,n),l(i,o,t),l(i,s,t),l(i,s,n),new I(1,0,0)),c(l(e,o,t),l(e,o,n),l(e,s,n),l(e,s,t),new I(-1,0,0)),c(l(e,s,n),l(i,s,n),l(i,s,t),l(e,s,t),new I(0,1,0))}build(e){const t=new Tt,i=this.groups.reduce((h,u)=>h+u.pos.length/3,0),n=new Float32Array(i*3),s=new Float32Array(i*3),a=new Float32Array(i*2),o=new Float32Array(i*3);let l=0;this.groups.forEach((h,u)=>{n.set(h.pos,l*3),s.set(h.nor,l*3),a.set(h.uv,l*2),o.set(h.col,l*3);const f=h.pos.length/3;t.addGroup(l,f,u),l+=f}),t.setAttribute("position",new Je(n,3)),t.setAttribute("normal",new Je(s,3)),t.setAttribute("uv",new Je(a,2)),t.setAttribute("color",new Je(o,3)),t.computeBoundingSphere();const c=new Q(t,e);return c.castShadow=!0,c.receiveShadow=!0,c}}function Zh(r,e,t){const i=s=>t?s.y<=e:s.y>=e,n=[];for(let s=0;s<r.length;s++){const a=r[s],o=r[(s+1)%r.length],l=i(a),c=i(o);if(l&&n.push(a),l!==c){const h=(e-a.y)/(o.y-a.y);n.push(new I(a.x+(o.x-a.x)*h,e,a.z+(o.z-a.z)*h))}}return n}class Ev{constructor(e){this.scene=e,this.grid=new Ji(st.minX,st.minZ,st.maxX-st.minX,st.maxZ-st.minZ),this.rng=kt(1789),this.materials=[],this.lamps=[],this.trees=[],this.traboules=[],this.pois={},this.nightMaterials=[]}async load(e=()=>{}){e("Chargement de la rue de la République (IGN BD TOPO)…");const t=await new w_().loadAsync(wv);t.scene.updateMatrixWorld(!0);const i=[];let n=null,s=null;t.scene.traverse(l=>{l.isMesh&&(l.name.startsWith("B_")?i.push(l):l.name.startsWith("Roads")?n=l:l.name.startsWith("Ground")&&(s=l))});const a=new sn().setFromObject(s);this.core={x0:a.min.x,x1:a.max.x,z0:a.min.z,z1:a.max.z},this.buildingCount=i.length,e("Rasterisation de la ville…"),this.grid;const o=new $h;return this.layout(o),this.rasterRoads(n),this.addGlbBuildings(i,o),this.finishGrid(),e("Façades lyonnaises…"),this.buildMaterials(),this.buildingMesh=o.build(this.materials),this.scene.add(this.buildingMesh),e("Sol, quais et fleuves…"),this.buildGround(),this.buildWater(),this.buildBackdrop(),e("Platanes et lampadaires…"),this.buildProps(),this.buildBellecour(),this.buildMetro(),this.findTraboules(),this.placePois(),this}layout(e){const t=this.grid,i=this.core,n=this.rng,s=14;this.ring={x0:i.x0-s,x1:i.x1+s,z0:i.z0-s,z1:i.z1+s};const a=288,o=302,l=[-395,-381],c=[596,610];this.quai={inner:a,outer:o};const h=this.ring.z1+1;this.plaza={x0:-250,x1:62,z0:h,z1:h+200};const u=this.plaza,f=[u.z1,u.z1+14],d=[u.x0-14,u.x0],m=[u.x1,u.x1+14],x=[u.z0+86,u.z0+98],p=[-100,-88],g=[100,110],v=[-190,-180];this.district={SOUTH_ST:f,WEST_ST:d,EAST_ST:m,BARRE:x,HUGO:p,CHARITE:g,COMTE:v,SOUTH_ROAD:c},t.cells.fill(te.OPEN);const y=(P,k,F,j)=>t.fillRect(P,k,F,j,te.ROAD);y(-a,this.ring.z0,a,i.z0),y(-a,i.z1,a,this.ring.z1),y(this.ring.x0,l[0],i.x0,this.ring.z1),y(i.x1,l[0],this.ring.x1,c[1]),y(a,l[0],o,c[1]),y(-o,l[0],-a,c[1]),y(-o,l[0],o,l[1]),y(-o,c[0],o,c[1]),y(d[0],this.ring.z1,d[1],f[1]),y(m[0],this.ring.z1,m[1],f[1]),y(-a,f[0],a,f[1]),y(m[1],x[0],a,x[1]),y(-a,x[0],d[0],x[1]),y(g[0],f[1],g[1],c[0]),y(v[0],f[1],v[1],c[0]),t.fillRect(o,st.minZ,o+1,st.maxZ,te.OBST),t.fillRect(-o-1,st.minZ,-o,st.maxZ,te.OBST),t.fillRect(o+1,st.minZ,st.maxX,st.maxZ,te.WATER),t.fillRect(st.minX,st.minZ,-o-1,st.maxZ,te.WATER);const M=[-340,-205,-120,-35,50,135,215];for(const P of M)y(this.ring.x1,P-6,a,P+6),y(-a,P-6,this.ring.x0,P+6);const S=[-110,10,120];for(const P of S)y(P-6,l[1],P+6,this.ring.z0);const T=P=>({style:P??(n()<.55?0:1),tint:n.pick(go),roof:n.pick(xo),uOff:n()*40});this.blocks=[];const _=(P,k,F,j,W={})=>{const $=W.inset??3.5;if(P+=$,k+=$,F-=$,j-=$,F-P<8||j-k<8)return;const ie=W.alongX??F-P>=j-k,be=ie?j-k:F-P,ke=be>34?2:1;for(let K=0;K<ke;K++){let ue=ie?P:k;const Te=ie?F:j;for(;ue<Te-4;){let Pe=n.range(W.minW??12,W.maxW??24);Te-(ue+Pe)<9&&(Pe=Te-ue);const ve=W.height?W.height+n.range(-.6,.6):n.range(15,27),Be=(ie?k:P)+(ke===2?K*be/2+(K===1?4:0):0),Mt=ke===2?Be+be/2-4:ie?j:F,Oe=ie?ue:Be,it=ie?ue+Pe:Mt,rt=ie?Be:ue,qe=ie?Mt:ue+Pe;e.addBox(Oe,rt,it,qe,ve,T(W.style)),t.fillRect(Oe,rt,it,qe,te.BUILD),this.blocks.push({x0:Oe,z0:rt,x1:it,z1:qe,h:ve}),ue+=Pe}}},b=[...M.map(P=>[P-6,P+6]),[this.ring.z0,i.z0]].sort((P,k)=>P[0]-k[0]);let C=l[1];const R=[];for(const[P,k]of b)P>C&&R.push([C,P]),C=Math.max(C,k);R.push([C,i.z1]);for(const[P,k]of R)_(this.ring.x1,P,a,k),_(-a,P,this.ring.x0,k);const D=[this.ring.x0+14,...S.flatMap(P=>[P-6,P+6]),this.ring.x1-14];for(let P=0;P+1<D.length;P+=2)_(D[P],l[1],D[P+1],this.ring.z0);const O={style:2,height:21,minW:14,maxW:18},G=this.ring.z1;_(m[1],G,i.x1,x[0],O),_(m[1],x[1],i.x1,f[0],O),_(this.ring.x1,G,a,x[0]),_(this.ring.x1,x[1],a,f[0]),_(-a,G,d[0],x[0],{...O,alongX:!1}),_(-a,x[1],d[0],f[0],{...O,alongX:!1});const L=[[-a,v[0]],[v[1],p[0]],[p[1],g[0]],[g[1],i.x1],[this.ring.x1,a]];for(const[P,k]of L)_(P,f[1],k,c[0],{style:n()<.5?2:void 0});for(let P=-o;P<o;P+=22){const k=Math.min(22,o-P),F=n.range(18,30),j=n.range(18,30);e.addBox(P,st.minZ-12,P+k,l[0]-3,F,T()),e.addBox(P,c[1]+3,P+k,st.maxZ+12,j,T())}t.fillRect(st.minX,st.minZ,st.maxX,l[0]-3,te.BUILD,P=>P!==te.WATER&&P!==te.OBST),t.fillRect(st.minX,c[1]+3,st.maxX,st.maxZ,te.BUILD,P=>P!==te.WATER&&P!==te.OBST),t.fillRect(u.x0,u.z0,u.x1,u.z1,te.PLAZA),t.fillRect(p[0],f[1],p[1],c[0],te.OPEN,P=>P===te.ROAD)}rasterRoads(e){const t=this.grid,i=e.geometry,n=i.attributes.position,s=i.index,a=[new I,new I,new I],o=s?s.count:n.count;for(let l=0;l<o;l+=3){for(let c=0;c<3;c++)a[c].fromBufferAttribute(n,s?s.getX(l+c):l+c).applyMatrix4(e.matrixWorld);t.fillTriangle(a[0].x,a[0].z,a[1].x,a[1].z,a[2].x,a[2].z,te.ROAD)}}addGlbBuildings(e,t){const i=this.grid,n=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I;this.buildingHeights=[];for(const u of e){const f=kt(ov(u.name)),d={style:f()<.7?0:1,tint:go[Math.floor(f()*go.length)],roof:xo[Math.floor(f()*xo.length)],uOff:f()*40},m=u.geometry,x=m.attributes.position,p=m.attributes.normal,g=m.index,v=g?g.count:x.count;let y=0;for(let M=0;M<v;M+=3){const S=g?g.getX(M):M,T=g?g.getX(M+1):M+1,_=g?g.getX(M+2):M+2;n.fromBufferAttribute(x,S).applyMatrix4(u.matrixWorld),s.fromBufferAttribute(x,T).applyMatrix4(u.matrixWorld),a.fromBufferAttribute(x,_).applyMatrix4(u.matrixWorld),o.subVectors(s,n),l.subVectors(a,n),c.crossVectors(o,l),!(c.lengthSq()<1e-10)&&(c.normalize(),p&&(h.fromBufferAttribute(p,S),h.dot(c)<0&&c.negate()),y=Math.max(y,n.y,s.y,a.y),t.addTriangle([n.clone(),s.clone(),a.clone()],c.clone(),d),c.y>.35&&i.fillTriangle(n.x,n.z,s.x,s.z,a.x,a.z,te.BUILD))}this.buildingHeights.push(y)}}finishGrid(){const e=this.grid,t=e.distanceField(n=>n===te.BUILD||n===te.WATER),i=this.core;for(let n=0;n<6;n++){const s=[];for(let a=e.iz(i.z0);a<e.iz(i.z1);a++)for(let o=e.ix(i.x0);o<e.ix(i.x1);o++){const l=a*e.w+o;e.cells[l]!==te.OPEN||t[l]<3.2||(e.cells[l-1]===te.ROAD||e.cells[l+1]===te.ROAD||e.cells[l-e.w]===te.ROAD||e.cells[l+e.w]===te.ROAD)&&s.push(l)}for(const a of s)e.cells[a]=te.ROAD}e.fillRect(st.minX,st.minZ,st.maxX,st.minZ+1,te.BUILD),e.fillRect(st.minX,st.maxZ-1,st.maxX,st.maxZ,te.BUILD),e.computeFields(),this.distRoad=e.distanceField(n=>n===te.ROAD,40)}buildMaterials(){const e=uv(7),t=mo(0,11),i=mo(1,23),n=mo(2,37),s=fv(5),a=(o,l=.85)=>{const c=new ne({map:o.map||o,vertexColors:!0,roughness:l,metalness:0});return o.normal&&(c.normalMap=o.normal,c.normalScale.set(.9,.9)),o.emissive&&(c.emissiveMap=o.emissive,c.emissive=new xe(1,.9,.75),c.emissiveIntensity=0,this.nightMaterials.push(c)),c};this.materials=[a(e,.7),a(t),a(i),a(s,.6),a(n,.8)]}buildGround(){const e=this.grid,t=Wh(e,te,3),i=new gt(e.w,e.h);i.rotateX(-Math.PI/2);const n=new ne({map:t,roughness:.92}),s=new Q(i,n);s.position.set(e.minX+e.w/2,0,e.minZ+e.h/2),s.receiveShadow=!0,this.scene.add(s),this.groundMaterial=n;const a=document.createElement("canvas");a.width=e.w,a.height=e.h;const o=a.getContext("2d"),l=o.createImageData(e.w,e.h),c={[te.OPEN]:[120,128,140],[te.ROAD]:[52,56,64],[te.BUILD]:[186,178,165],[te.WATER]:[64,116,150],[te.OBST]:[120,128,140],[te.PLAZA]:[168,112,92],[te.GRASS]:[90,130,80]};for(let h=0;h<e.cells.length;h++){const u=c[e.cells[h]];l.data[h*4]=u[0],l.data[h*4+1]=u[1],l.data[h*4+2]=u[2],l.data[h*4+3]=255}o.putImageData(l,0,0),this.mapImage=a}buildWater(){const e=this.quai.outer+1,t=document.createElement("canvas");t.width=t.height=256;const i=t.getContext("2d");i.fillStyle="#808080",i.fillRect(0,0,256,256);const n=kt(5);for(let o=0;o<900;o++){const l=n()*256,c=n()*256,h=3+n()*14;for(const[u,f]of[[0,0],[256,0],[-256,0],[0,256],[0,-256]]){const d=i.createRadialGradient(l+u,c+f,0,l+u,c+f,h),m=n()<.5?255:0;d.addColorStop(0,`rgba(${m},${m},${m},0.12)`),d.addColorStop(1,`rgba(${m},${m},${m},0)`),i.fillStyle=d,i.fillRect(l+u-h,c+f-h,h*2,h*2)}}const s=_r(t,6);s.repeat.set(40,140);const a=new ne({color:2375742,roughness:.06,metalness:.05,normalMap:s});a.normalScale.set(.5,.5),this.waterMaterial=a;for(const o of[1,-1]){const l=new gt(700,2600);l.rotateX(-Math.PI/2);const c=new Q(l,a);c.position.set(o*(e+350),-2.2,0),c.receiveShadow=!0,this.scene.add(c);const h=new Q(new ae(1.2,3.2,2600),new ne({color:12102548,roughness:.9}));h.position.set(o*(e-.4),-.7,0),h.receiveShadow=!0,this.scene.add(h);const u=new Q(new ae(.6,.9,820),new ne({color:13616304,roughness:.85}));u.position.set(o*(e-.5),.45,0),u.castShadow=!0,this.scene.add(u)}}buildBackdrop(){const e=new $h,t=Tv(this,e),i=e.build(this.materials);i.castShadow=!1,this.scene.add(i),this.backdrop=t}buildProps(){const e=this.grid,t=this.rng,i=this.distRoad,n=[],s=[],a=(o,l,c,h)=>{for(let u=o.length-1;u>=Math.max(0,o.length-400);u--){const f=o[u];if((f.x-l)**2+(f.z-c)**2<h*h)return!0}return!1};for(let o=2;o<e.h-2;o+=1)for(let l=2;l<e.w-2;l+=1){const c=o*e.w+l;if(e.cells[c]!==te.OPEN)continue;const h=e.distBuild[c],u=i[c],f=e.cx(l),d=e.cz(o);u>=1&&u<=1.6&&h>=4.5&&t()<.2&&!a(n,f,d,10)?n.push({x:f,z:d}):u>=.9&&u<=1.1&&h>=2.2&&t()<.15&&!a(s,f,d,24)&&!a(n,f,d,3)&&s.push({x:f,z:d})}this.addTrees(n),this.addLamps(s)}addTrees(e){if(!e.length)return;const t=this.rng,i=this.grid;if(!this.treeGeo){const d=new tt(.2,.34,4.4,7);d.translate(0,2.2,0);const m=new Fn(2.6,3),x=m.attributes.position,p=new I,g=kt(7),v=Array.from({length:14},()=>new I(g()-.5,g()-.5,g()-.5).normalize());for(let y=0;y<x.count;y++){p.fromBufferAttribute(x,y);const M=p.clone().normalize();let S=1;for(const T of v)S+=Math.max(0,M.dot(T)-.7)*.9;S+=Math.sin(M.x*13)*Math.sin(M.y*11)*Math.sin(M.z*9)*.08,p.copy(M).multiplyScalar(2.6*S),p.y*=.85,x.setXYZ(y,p.x,p.y,p.z)}m.computeVertexNormals(),this.treeGeo={trunkGeo:d,crownGeo:m},this.trunkMat=new ne({color:10918530,roughness:.95}),this.crownMat=new ne({color:16777215,roughness:.9})}const{trunkGeo:n,crownGeo:s}=this.treeGeo,a=new Ti(n,this.trunkMat,e.length),o=new Ti(s,this.crownMat,e.length*3),l=new ze,c=new oi,h=new I,u=new I,f=new xe;e.forEach((d,m)=>{const x=t.range(.85,1.25);l.compose(u.set(d.x,0,d.z),c.setFromEuler(new mi(0,t()*6,0)),h.set(x,x*t.range(.9,1.3),x)),a.setMatrixAt(m,l);for(let p=0;p<3;p++){c.setFromEuler(new mi(t()*3,t()*3,t()*3));const g=p===0?[0,0]:[t.range(-1.6,1.6),t.range(-1.6,1.6)],v=p===0?1:.7;l.compose(u.set(d.x+g[0]*x,(5.6+p*.8+(p?t.range(-.6,.6):0))*x,d.z+g[1]*x),c,h.set(x*v*t.range(.9,1.15),x*v,x*v*t.range(.9,1.15))),o.setMatrixAt(m*3+p,l);const y=d.lime?.2+t()*.04:.23+t()*.06;o.setColorAt(m*3+p,f.setHSL(y,.42,.24+t()*.1))}i.fillCircle(d.x,d.z,.4,te.OBST,p=>p===te.OPEN||p===te.PLAZA||p===te.GRASS),this.trees.push(d)}),a.castShadow=o.castShadow=!0,a.receiveShadow=o.receiveShadow=!0,this.scene.add(a,o)}addLamps(e){if(!e.length)return;const t=this.grid;this.lampGeo||(this.lampGeo=_v(),this.lampPostMat=new ne({color:2044457,roughness:.5,metalness:.5}),this.lampHeadMat=new ne({color:16773580,emissive:16761963,emissiveIntensity:0,roughness:.2,transparent:!0,opacity:.92}),this.nightMaterials.push(this.lampHeadMat));const i=new Ti(this.lampGeo.post,this.lampPostMat,e.length),n=new Ti(this.lampGeo.glass,this.lampHeadMat,e.length),s=new ze;e.forEach((a,o)=>{s.makeTranslation(a.x,0,a.z),i.setMatrixAt(o,s),n.setMatrixAt(o,s),t.set(t.ix(a.x),t.iz(a.z),te.OBST),this.lamps.push(a)}),i.castShadow=!0,this.scene.add(i,n)}addBenches(e){if(!e.length)return;if(!this.benchGeo){const a=[],o=(c,h,u,f,d,m,x=0)=>{const p=new ae(c,h,u);p.rotateX(x),p.translate(f,d,m),a.push(p.toNonIndexed())};for(let c=0;c<4;c++)o(1.9,.04,.1,0,.45,-.2+c*.13);for(let c=0;c<3;c++)o(1.9,.09,.03,0,.62+c*.13,-.32,-.25);this.benchGeo=Hi(a);const l=[];for(const c of[-.8,.8]){const h=new ae(.06,.45,.5);h.translate(c,.22,-.02),l.push(h.toNonIndexed());const u=new ae(.06,.5,.05);u.rotateX(-.25),u.translate(c,.7,-.3),l.push(u.toNonIndexed())}this.benchLegGeo=Hi(l),this.benchWood=new ne({color:3103293,roughness:.6})}const t=new Ti(this.benchGeo,this.benchWood,e.length),i=new Ti(this.benchLegGeo,this.lampPostMat||new ne({color:2236962}),e.length),n=new ze,s=new oi;e.forEach((a,o)=>{n.compose(new I(a.x,0,a.z),s.setFromEuler(new mi(0,a.ry||0,0)),new I(1,1,1)),t.setMatrixAt(o,n),i.setMatrixAt(o,n)}),t.castShadow=i.castShadow=!0,this.scene.add(t,i),this.benches=(this.benches||[]).concat(e)}buildBellecour(){const e=vv(this);this.bellecour=e,this.animated=(this.animated||[]).concat(e.animated),this.groundMaterial.map.dispose(),this.groundMaterial.map=Wh(this.grid,te,3),this.groundMaterial.needsUpdate=!0}buildMetro(){const e=this.grid,t=[],i=this.bellecour.metro;t.push({name:"Bellecour",lines:"A · D",entrances:i});for(const[n,s,a]of[["Cordeliers",60,-150],["Hôtel de Ville – Louis Pradel",-20,-370]]){const o=e.findNearest(s,a,(c,h,u)=>{if(c!==te.OPEN)return!1;for(let f=-3;f<=3;f++)for(let d=-3;d<=3;d++)if(e.typeI(h+d,u+f)!==te.OPEN)return!1;return!0},80);if(!o)continue;const l=gl(this,o.x,o.z,0,n);t.push({name:n,lines:"A",entrances:[l]})}this.metroStations=t}update(e,t,i){for(const s of this.animated||[])s.update(e,t,i);this.waterMaterial.normalMap.offset.set(t*.004,t*.011)}findTraboules(){const e=this.grid,t=kt(1543),i=[],n=[[1,0],[-1,0],[0,1],[0,-1]],s=l=>l===te.OPEN||l===te.PLAZA;for(let l=0;l<6e3&&i.length<8;l++){const c=t.range(this.core.x0+10,this.core.x1-10),h=t.range(this.core.z0+10,this.core.z1-10);if(!s(e.type(c,h)))continue;const[u,f]=n[Math.floor(t()*4)];if(e.type(c+u,h+f)!==te.BUILD)continue;let d=1;for(;d<50&&e.type(c+u*d,h+f*d)===te.BUILD;)d++;if(d<12||d>=50)continue;const m=c+u*(d+.5),x=h+f*(d+.5);if(!s(e.type(m,x))||!s(e.type(m+u,x+f))||i.some(v=>Re(v.a.x,v.a.z,c,h)<60||Re(v.b.x,v.b.z,m,x)<60))continue;const p={x:Math.floor(c)+.5+u*.45,z:Math.floor(h)+.5+f*.45,nx:-u,nz:-f},g={x:Math.floor(m)+.5-u*.45,z:Math.floor(x)+.5-f*.45,nx:u,nz:f};i.push({a:p,b:g,length:d})}const a=new ne({color:2759700,roughness:.9}),o=new ne({map:kn("TRABOULE","#1e2f4a","#f3e6c8",256,64,"bold 36px Georgia, serif")});for(const l of i)for(const c of[l.a,l.b]){const h=new Q(new gt(2.2,3.4),a);h.position.set(c.x+c.nx*.08,1.7,c.z+c.nz*.08),h.lookAt(c.x+c.nx*2,1.7,c.z+c.nz*2);const u=new Q(new gt(1.4,.35),o);u.position.set(c.x+c.nx*.1,3.8,c.z+c.nz*.1),u.lookAt(c.x+c.nx*2,3.8,c.z+c.nz*2),this.scene.add(h,u)}this.traboules=i}placePois(){const e=this.grid,t={planque:{x:30,z:-140,name:"Planque",color:"#2e7d32"},tatie:{x:-40,z:-30,name:"Pâtisserie Tatie Rose",color:"#c2185b"},armurerie:{x:250,z:80,name:"L'Arsenal du Rhône",color:"#37474f"},boulangerie:{x:-30,z:150,name:"Boulangerie du Bon Pain",color:"#8d6e63"},peinture:{x:-250,z:-120,name:"Peinture Express",color:"#1565c0",road:!0},hopital:{x:110,z:-350,name:"Hôpital",color:"#c62828"},commissariat:{x:-230,z:570,name:"Commissariat",color:"#283593"},sucrerouge:{x:60,z:210,name:"Maison Sucrerouge",color:"#ad1457"},entrepot:{x:270,z:-300,name:"Entrepôt du quai",color:"#5d4037"},garage:{x:-260,z:180,name:"Garage Gerland",color:"#ef6c00",road:!0}};for(const[i,n]of Object.entries(t)){const s=e.findNearest(n.x,n.z,(h,u,f)=>n.road?h===te.ROAD&&e.distEdge[f*e.w+u]>=1.5&&e.distEdge[f*e.w+u]<=2.6:h===te.OPEN&&e.distBuild[f*e.w+u]<=1.5&&e.distBuild[f*e.w+u]>=1,80);if(!s)continue;const a=e.distB(s.x+1,s.z)-e.distB(s.x-1,s.z),o=e.distB(s.x,s.z+1)-e.distB(s.x,s.z-1),l=Math.hypot(a,o)||1,c={id:i,...n,x:s.x,z:s.z,nx:a/l,nz:o/l};if(this.pois[i]=c,!n.road){const h=new Q(new gt(4.5,1.1),new ne({map:kn(n.name,n.color),emissive:16777215,emissiveIntensity:.25}));h.material.emissiveMap=h.material.map,h.position.set(s.x-c.nx*.9,4.6,s.z-c.nz*.9),h.lookAt(h.position.x+c.nx,4.6,h.position.z+c.nz),this.scene.add(h)}}}zoneName(e,t){if(e>this.quai.inner-2)return"Quai Jules-Courmont";if(e<-this.quai.inner+2)return"Quai Saint-Antoine";const i=this.plaza,n=this.district;return e>i.x0&&e<i.x1&&t>i.z0&&t<i.z1?"Place Bellecour":t>n.SOUTH_ST[1]&&e>n.HUGO[0]-3&&e<n.HUGO[1]+3?"Rue Victor-Hugo":t>n.SOUTH_ST[1]&&e>n.CHARITE[0]-3&&e<n.CHARITE[1]+3?"Rue de la Charité":t>n.SOUTH_ST[1]&&e>n.COMTE[0]-3&&e<n.COMTE[1]+3?"Rue Auguste-Comte":t>n.BARRE[0]-3&&t<n.BARRE[1]+3&&e>i.x1?"Rue de la Barre":t>n.BARRE[0]-3&&t<n.BARRE[1]+3&&e<i.x0?"Vers le pont Bonaparte":t>i.z0-16&&t<i.z1+16&&e>i.x0-16&&e<i.x1+16?"Place Bellecour":t>n.SOUTH_ST[1]?"Ainay":Math.abs(e-10)<12&&t>this.core.z0&&t<this.core.z1?"Rue de la République":t<this.ring.z0?"Vers les Terreaux":t<-120?"Cordeliers":t<120?"Jacobins":"Bellecour"}setNight(e){for(const t of this.nightMaterials)t.emissiveIntensity=e*(t===this.lampHeadMat?3:t.userData.nightK||1.1)}}const $r=45.76*Math.PI/180;class Av{constructor(e){this.scene=e,this.time=10.5,this.dayLength=1080,this.sun=new ul(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const t=this.sun.shadow.camera;t.left=-70,t.right=70,t.top=70,t.bottom=-70,t.near=1,t.far=400,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,e.add(this.sun,this.sun.target),this.hemi=new dp(12375295,9075302,1.1),e.add(this.hemi),this.fog=new Hl(13162214,200,2200),e.fog=this.fog,this.uniforms={top:{value:new xe},horizon:{value:new xe},sunDir:{value:new I},sunColor:{value:new xe},night:{value:0},time:{value:0},ground:{value:new xe(4867648)},cloudCol:{value:new xe(1,1,1)}};const i=new ri({uniforms:this.uniforms,side:jt,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w; }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 sunDir; uniform vec3 sunColor; uniform float night; uniform float time; uniform vec3 ground; uniform vec3 cloudCol; varying vec3 vDir;
        float hash(vec3 p){ p = fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * n2(p); p = p * 2.03 + 17.1; a *= 0.5; } return v; }
        void main(){
          vec3 d = normalize(vDir);
          float h = clamp(d.y, -0.2, 1.0);
          vec3 col = mix(horizon, top, pow(max(h,0.0), 0.55));
          float s = max(dot(d, sunDir), 0.0);
          col += sunColor * (pow(s, 900.0) * 6.0 + pow(s, 12.0) * 0.25 + pow(s, 3.0) * 0.08);
          // Clouds: a drifting fbm layer projected on a dome.
          if (d.y > 0.0) {
            vec2 uv = d.xz / (d.y + 0.12) * 1.6 + vec2(time * 0.004, time * 0.0015);
            float c = fbm(uv);
            float cover = smoothstep(0.52, 0.78, c) * smoothstep(0.0, 0.18, d.y);
            float shade = 0.75 + 0.35 * fbm(uv * 1.7 + 3.0);
            vec3 cc = cloudCol * shade + sunColor * pow(s, 6.0) * 0.6;
            col = mix(col, cc, cover * 0.85);
          }
          if (night > 0.5) {
            float st = hash(floor(d*400.0));
            col += vec3(step(0.9975, st)) * (night-0.5) * 1.6 * smoothstep(0.05,0.3,d.y);
          }
          col = mix(col, ground, smoothstep(0.0, 0.12, -d.y));
          gl_FragColor = vec4(col, 1.0);
        }`});this.dome=new Q(new Qt(1500,32,16),i),this.dome.renderOrder=-1,e.add(this.dome),this.moon=new ul(8952268,0),e.add(this.moon,this.moon.target),this.night=0}get hours(){return this.time}label(){const e=Math.floor(this.time),t=Math.floor((this.time-e)*60);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}update(e,t){this.time=(this.time+e*24/this.dayLength)%24;const i=18*Math.PI/180,n=(this.time-12)/12*Math.PI,s=Math.asin(Math.sin($r)*Math.sin(i)+Math.cos($r)*Math.cos(i)*Math.cos(n));let a=Math.atan2(Math.sin(n),Math.cos(n)*Math.sin($r)-Math.tan(i)*Math.cos($r));const o=new I(-Math.sin(a)*Math.cos(s),Math.sin(s),Math.cos(a)*Math.cos(s)),l=gi((Math.sin(s)+.08)/.3,0,1),c=gi(1-Math.abs(Math.sin(s)-.08)/.18,0,1);this.night=1-l;const h=new xe(1,.96,.9).lerp(new xe(1,.55,.28),c);this.sun.color.copy(h),this.sun.intensity=2.6*l;const u=t.x,f=t.z;this.sun.position.set(u+o.x*200,Math.max(o.y,.05)*200,f+o.z*200),this.sun.target.position.set(u,0,f),this.sun.castShadow=l>.05,this.moon.intensity=.45*this.night,this.moon.position.set(u-80,160,f+60),this.moon.target.position.set(u,0,f);const d=new xe(5211849),m=new xe(13623534),x=new xe(15899234),p=new xe(461592),g=new xe(2499118),v=p.clone().lerp(d,l),y=g.clone().lerp(m,l).lerp(x,c*.7);return this.uniforms.top.value.copy(v),this.uniforms.horizon.value.copy(y),this.uniforms.sunDir.value.copy(o),this.uniforms.sunColor.value.copy(h).multiplyScalar(l),this.uniforms.night.value=this.night,this.uniforms.time.value+=e*60,this.uniforms.ground.value.copy(new xe(789520).lerp(new xe(5920076),l)),this.uniforms.cloudCol.value.copy(new xe(1711142).lerp(new xe(16052974),l)).lerp(new xe(16757370),c*.5),this.dome.position.set(u,0,f),this.hemi.intensity=Nn(.35,1.15,l),this.hemi.color.copy(new xe(3820152).lerp(new xe(12375295),l)),this.hemi.groundColor.copy(new xe(2761760).lerp(new xe(9075302),l)),this.fog.color.copy(y),this.fog.near=Nn(90,260,l),this.fog.far=Nn(1100,2600,l),this.day=l,{day:l,night:this.night,golden:c}}}class Rv{constructor(e){this.el=e,this.down=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.buttons=0,this.clicked=0,this.wheel=0,this.locked=!1,this.pad=null,this.padPrev=[],this.sensitivity=1,addEventListener("keydown",t=>{t.repeat||(this.down.add(t.code),this.pressed.add(t.code),["Space","Tab","ArrowUp","ArrowDown"].includes(t.code)&&t.preventDefault())}),addEventListener("keyup",t=>this.down.delete(t.code)),addEventListener("blur",()=>{this.down.clear(),this.buttons=0}),e.addEventListener("mousedown",t=>{this.buttons|=1<<t.button,this.clicked|=1<<t.button}),addEventListener("mouseup",t=>{this.buttons&=~(1<<t.button)}),addEventListener("mousemove",t=>{this.locked&&(this.mouseDX+=t.movementX,this.mouseDY+=t.movementY)}),addEventListener("wheel",t=>{this.wheel+=Math.sign(t.deltaY)},{passive:!0}),e.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===e})}lock(){if(!this.locked&&this.el.requestPointerLock)try{const e=this.el.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}}unlock(){document.exitPointerLock&&document.exitPointerLock()}key(e){return this.down.has(e)}hit(e){return this.pressed.has(e)}pollPad(){const e=navigator.getGamepads?navigator.getGamepads():[];this.pad=null;for(const n of e)if(n&&n.connected){this.pad=n;break}if(!this.pad)return;const t=this.pad.buttons.map(n=>n.pressed),i={0:"Space",1:"KeyF",2:"KeyE",3:"KeyF",9:"Escape",4:"KeyQwheel",5:"KeyEwheel",8:"KeyM",10:"ShiftLeft"};for(const[n,s]of Object.entries(i))t[n]&&!this.padPrev[n]&&this.pressed.add(s),t[n]?this.down.add("pad:"+s):this.down.delete("pad:"+s);t[4]&&!this.padPrev[4]&&(this.wheel-=1),t[5]&&!this.padPrev[5]&&(this.wheel+=1),this.padPrev=t}axis(){let e=0,t=0;if((this.key("KeyW")||this.key("ArrowUp"))&&(t+=1),(this.key("KeyS")||this.key("ArrowDown"))&&(t-=1),(this.key("KeyA")||this.key("ArrowLeft"))&&(e-=1),(this.key("KeyD")||this.key("ArrowRight"))&&(e+=1),this.pad){const i=this.pad.axes;Math.abs(i[0])>.15&&(e+=i[0]),Math.abs(i[1])>.15&&(t-=i[1])}return{x:Math.max(-1,Math.min(1,e)),y:Math.max(-1,Math.min(1,t))}}look(){let e=this.mouseDX*.0024*this.sensitivity,t=this.mouseDY*.0024*this.sensitivity;if(this.pad){const i=this.pad.axes;Math.abs(i[2])>.15&&(e+=i[2]*.05),Math.abs(i[3])>.15&&(t+=i[3]*.04)}return{dx:e,dy:t}}throttle(){var t,i;let e=0;return(this.key("KeyW")||this.key("ArrowUp"))&&(e+=1),(this.key("KeyS")||this.key("ArrowDown"))&&(e-=1),this.pad&&(e+=(((t=this.pad.buttons[7])==null?void 0:t.value)||0)-(((i=this.pad.buttons[6])==null?void 0:i.value)||0)),Math.max(-1,Math.min(1,e))}steer(){let e=0;return(this.key("KeyA")||this.key("ArrowLeft"))&&(e+=1),(this.key("KeyD")||this.key("ArrowRight"))&&(e-=1),this.pad&&Math.abs(this.pad.axes[0])>.12&&(e-=this.pad.axes[0]),Math.max(-1,Math.min(1,e))}aiming(){var e;return(this.buttons&4)!==0||this.pad&&((e=this.pad.buttons[6])==null?void 0:e.pressed)&&!this.inCar}firing(){var e;return(this.buttons&1)!==0||this.pad&&((e=this.pad.buttons[7])==null?void 0:e.pressed)&&!this.inCar}sprint(){return this.key("ShiftLeft")||this.key("ShiftRight")||this.key("pad:ShiftLeft")}action(e){return this.hit(e)}endFrame(){this.pressed.clear(),this.mouseDX=this.mouseDY=0,this.clicked=0,this.wheel=0}}class Cv{constructor(){this.ctx=null,this.master=null,this.volume=.6}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const t=this.ctx.sampleRate*1;this.noise=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const i=this.noise.getChannelData(0);for(let a=0;a<t;a++)i[a]=Math.random()*2-1;this.engGain=this.ctx.createGain(),this.engGain.gain.value=0,this.engFilter=this.ctx.createBiquadFilter(),this.engFilter.type="lowpass",this.engFilter.frequency.value=600,this.engOsc=[this.ctx.createOscillator(),this.ctx.createOscillator()],this.engOsc[0].type="sawtooth",this.engOsc[1].type="square";for(const a of this.engOsc)a.frequency.value=40,a.connect(this.engFilter),a.start();this.engFilter.connect(this.engGain).connect(this.master),this.sirenGain=this.ctx.createGain(),this.sirenGain.gain.value=0,this.sirenOsc=this.ctx.createOscillator(),this.sirenOsc.type="triangle",this.sirenOsc.frequency.value=600,this.sirenOsc.connect(this.sirenGain).connect(this.master),this.sirenOsc.start();const n=this.ctx.createBufferSource();n.buffer=this.noise,n.loop=!0;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=400,this.ambGain=this.ctx.createGain(),this.ambGain.gain.value=.05,n.connect(s).connect(this.ambGain).connect(this.master),n.start()}setVolume(e){this.volume=e,this.master&&(this.master.gain.value=e)}engine(e,t,i){if(!this.ctx)return;const n=this.ctx.currentTime;this.engGain.gain.setTargetAtTime(e?.06+i*.05:0,n,.1);const s=38+t*110;this.engOsc[0].frequency.setTargetAtTime(s,n,.05),this.engOsc[1].frequency.setTargetAtTime(s*.5,n,.05),this.engFilter.frequency.setTargetAtTime(300+t*1400,n,.05)}siren(e,t){if(!this.ctx)return;const i=this.ctx.currentTime;this.sirenGain.gain.setTargetAtTime(e*.07,i,.15),this.sirenOsc.frequency.setTargetAtTime(Math.floor(t/.6)%2?435:580,i,.01)}noiseBurst(e,t,i,n=.8,s="lowpass"){if(!this.ctx)return;const a=this.ctx.currentTime,o=this.ctx.createBufferSource();o.buffer=this.noise;const l=this.ctx.createBiquadFilter();l.type=s,l.frequency.value=t,l.Q.value=n;const c=this.ctx.createGain();c.gain.setValueAtTime(i,a),c.gain.exponentialRampToValueAtTime(.001,a+e),o.connect(l).connect(c).connect(this.master),o.start(a,Math.random()*.5),o.stop(a+e+.05)}tone(e,t,i=.1,n="sine",s=0,a=0){if(!this.ctx)return;const o=this.ctx.currentTime+s,l=this.ctx.createOscillator();l.type=n,l.frequency.setValueAtTime(e,o),a&&l.frequency.exponentialRampToValueAtTime(Math.max(20,e+a),o+t);const c=this.ctx.createGain();c.gain.setValueAtTime(i,o),c.gain.exponentialRampToValueAtTime(.001,o+t),l.connect(c).connect(this.master),l.start(o),l.stop(o+t+.05)}gunshot(e,t=1){const i=.5*t;e==="shotgun"?(this.noiseBurst(.35,1200,i*1.3),this.tone(70,.2,i*.5,"sine",0,-40)):e==="smg"?this.noiseBurst(.09,2500,i*.7):(this.noiseBurst(.18,1800,i),this.tone(110,.1,i*.4,"sine",0,-60))}punch(){this.noiseBurst(.08,300,.35)}crash(e){this.noiseBurst(.3,500,Math.min(.6,.1+e*.03)),this.noiseBurst(.15,3e3,Math.min(.3,e*.015),.5,"highpass")}explosion(){this.noiseBurst(1.4,200,.9),this.noiseBurst(.5,900,.5)}horn(){this.tone(392,.35,.08,"square"),this.tone(330,.35,.06,"square")}pickup(){this.tone(880,.12,.08,"triangle"),this.tone(1320,.18,.08,"triangle",.08)}cash(){this.tone(1500,.06,.06,"square"),this.tone(2e3,.12,.05,"square",.06)}door(){this.noiseBurst(.12,700,.25)}star(){this.tone(660,.15,.07,"square"),this.tone(520,.2,.07,"square",.12)}pass(){[523,659,784,1046].forEach((e,t)=>this.tone(e,.35,.09,"triangle",t*.13))}fail(){[392,330,262].forEach((e,t)=>this.tone(e,.4,.09,"sawtooth",t*.18))}click(){this.tone(1e3,.03,.04,"square")}flush(){this.noiseBurst(1.6,900,.35,.6),this.noiseBurst(.9,250,.3)}sizzle(e=1.2){this.noiseBurst(e,5e3,.12,.4,"highpass")}dryer(){this.noiseBurst(2.2,1400,.22,.3)}beep(){this.tone(1850,.09,.06,"square")}alarm(){for(let e=0;e<6;e++)this.tone(e%2?1300:950,.22,.09,"square",e*.24)}chime(){this.tone(988,.25,.07,"sine"),this.tone(784,.4,.07,"sine",.22)}gulp(){this.tone(220,.12,.08,"sine",0,-80),this.tone(200,.12,.08,"sine",.2,-80)}melody(){[523,659,784,659,880,784,659,587,523].forEach((e,t)=>this.tone(e,.22,.07,"triangle",t*.2))}fart(){this.tone(90,.5,.12,"sawtooth",0,-40)}}const _o={};function hi(r,e,t,i=0){const n=`${r},${e},${t},${i}`;if(!_o[n]){const s=new ae(r,e,t);s.translate(0,i,0),_o[n]=s}return _o[n]}const vo={};function Pv(r){return vo[r]||(vo[r]=new ne({color:r,roughness:.85})),vo[r]}const Lv=[15845797,14724231,13012068,9263675,6109734,16111293],Iv=[2825492,4861724,9071164,13215850,1118481,7829367],Jh=[3033722,8007214,4025157,13682872,2236962,9071272,13208110,5214120,11026283,6712947],Dv=[2042436,2829099,4865845,7040885,3359829,9075296];function xl(){return{skin:se.pick(Lv),hair:se.pick(Iv),top:se.pick(Jh),bottom:se.pick(Dv),shoes:se()<.5?1118481:14540253,hat:se()<.12?se.pick(Jh):null}}const dn={skin:15251862,hair:2825492,top:14701978,bottom:2766160,shoes:15921906,hat:null},cf={skin:14724231,hair:2825492,top:1912156,bottom:1450047,shoes:1118481,hat:989236,cop:!0};class _l{constructor(e,t=1){this.outfit=e;const i=new dt,n=new dt;i.add(n);const s=d=>Pv(d),a=new dt;a.position.y=.95,n.add(a);const o=new Q(hi(.46,.62,.26,.31),s(e.top));o.position.y=.02,a.add(o);const l=new Q(hi(.42,.16,.24,-.02),s(e.bottom));a.add(l);const c=new dt;c.position.y=.66,a.add(c),c.add(new Q(hi(.1,.08,.1,.04),s(e.skin)));const h=new Q(hi(.24,.27,.25,.2),s(e.skin));c.add(h);const u=new Q(hi(.26,.09,.27,.35),s(e.hair));if(c.add(u),e.hat||e.cop){const d=new Q(hi(.28,.1,.3,.38),s(e.hat||989236));c.add(d);const m=new Q(hi(.26,.03,.12,.34),s(1118481));m.position.z=.18,c.add(m)}if(e.cop){const d=new Q(hi(.08,.08,.02),s(14271338));d.position.set(.12,.45,.14),a.add(d);const m=new Q(hi(.48,.06,.28),s(1118481));m.position.y=.06,a.add(m)}const f=(d,m,x,p,g,v,y)=>{const M=new dt;M.position.set(d,m,0);const S=new Q(hi(p,x,p,-x/2),s(g));if(M.add(S),y){const T=new Q(hi(.09,.1,.09,-x-.05),s(y));M.add(T)}return v.add(M),M};this.armL=f(-.3,.58,.58,.12,e.top,a,e.skin),this.armR=f(.3,.58,.58,.12,e.top,a,e.skin),this.legL=f(-.12,-.04,.88,.16,e.bottom,a),this.legR=f(.12,-.04,.88,.16,e.bottom,a);for(const d of[this.legL,this.legR]){const m=new Q(hi(.15,.08,.26,-.88),s(e.shoes));m.position.z=.05,d.add(m)}this.gun=new Q(hi(.06,.1,.3),s(1710618)),this.gun.position.set(0,-.62,.12),this.gun.visible=!1,this.armR.add(this.gun),i.scale.setScalar(t),i.traverse(d=>{d.isMesh&&(d.castShadow=!0)}),this.root=i,this.body=n,this.hips=a,this.head=c,this.phase=se()*10,this.fall=0}animate(e,t,i,n=0){const s=t>3.2;this.phase+=e*(s?11:7.5)*Math.min(1.4,Math.max(t,0)/(s?5.5:1.5));const a=Math.sin(this.phase),o=t<.1?0:s?.9:.5;i==="dead"?this.fall=Math.min(1,this.fall+e*3):this.fall=Math.max(0,this.fall-e*3),this.body.rotation.x=-this.fall*Math.PI/2,this.body.position.y=this.fall*.15,this.legL.rotation.x=a*o,this.legR.rotation.x=-a*o,this.hips.position.y=.95+Math.abs(Math.cos(this.phase))*o*.06,this.hips.rotation.x=s?.12:0;let l=-a*o*.8,c=a*o*.8,h=.06,u=-.06;if(i==="aim"?(c=-Math.PI/2,u=0,l=-Math.PI/2.4,h=-.35):i==="hands"?(l=c=Math.PI,h=.25,u=-.25):i==="punch"?c=-Math.PI/2*Math.sin(Math.min(1,n)*Math.PI):i==="phone"?(c=-2.4,u=-.5):i==="dead"&&(l=-2.8,c=-2.6,this.legL.rotation.x=.1,this.legR.rotation.x=-.15),i==="sit")this.hips.position.y=.5,this.hips.rotation.x=0,this.legL.rotation.x=this.legR.rotation.x=-Math.PI/2+.1,l=c=-.5,h=.1,u=-.1;else if(i==="work"){const f=Math.sin(this.phase*.7+performance.now()*.006)*.25;l=-1.1+f,c=-1.1-f,h=.2,u=-.2}else i==="crouch"&&(this.hips.position.y=.62,this.legL.rotation.x=this.legR.rotation.x=-1,this.hips.rotation.x=.35,l=c=Math.PI*.9,h=.3,u=-.3);this.armL.rotation.x=l,this.armR.rotation.x=c,this.armL.rotation.z=h,this.armR.rotation.z=u}}const Bi={fists:{id:"fists",name:"Poings",melee:!0,dmg:18,rate:.45,range:1.6},pistol:{id:"pistol",name:"Pistolet « Gone 9 »",dmg:34,rate:.26,clip:12,spread:.012,range:90,sound:"pistol",price:400,ammoPrice:60,ammoPack:24},smg:{id:"smg",name:"Pistolet-mitrailleur « Ficelle »",dmg:17,rate:.085,clip:32,spread:.035,range:70,sound:"smg",auto:!0,price:1600,ammoPrice:120,ammoPack:96},shotgun:{id:"shotgun",name:"Fusil à pompe « Bouchon »",dmg:13,pellets:8,rate:.85,clip:6,spread:.09,range:35,sound:"shotgun",price:2200,ammoPrice:100,ammoPack:18}},Qh=["fists","pistol","smg","shotgun"];class Nv{constructor(e){this.game=e,this.cd=0,this.reloadT=0}rayWorld(e,t,i){const n=this.game.grid,s=.3;for(let a=0;a<=i;a+=s){const o=e.x+t.x*a,l=e.y+t.y*a,c=e.z+t.z*a;if(l<=0)return{dist:a,point:new I(o,0,c),kind:"ground"};const h=n.type(o,c);if(h===te.BUILD)return{dist:a,point:new I(o-t.x*s,l,c-t.z*s),kind:"wall"};if(h===te.OBST&&l<(this.game.interior?1:3))return{dist:a,point:new I(o,l,c),kind:"wall"}}return null}rayPerson(e,t,i,n){const s=e.x-i.x,a=e.z-i.z,o=t.x*t.x+t.z*t.z,l=2*(s*t.x+a*t.z),c=i.dead?.9:.38,h=s*s+a*a-c*c,u=l*l-4*o*h;if(u<0||o<1e-9)return-1;const f=Math.sqrt(u);for(const d of[(-l-f)/(2*o),(-l+f)/(2*o)]){if(d<0||d>n)continue;const m=e.y+t.y*d;if(m>=0&&m<=(i.dead?.4:1.95))return d}return-1}trace(e,t,i,n){const s=this.game;let a=this.rayWorld(e,t,i),o=a?a.dist:i,l=a?{...a,target:null}:null;for(const h of s.peds.list){if(h===n||h.inVehicle||Math.abs(h.x-e.x)>o+1&&Math.abs(h.z-e.z)>o+1)continue;const u=this.rayPerson(e,t,h,o);u>=0&&u<o&&(o=u,l={dist:u,point:e.clone().addScaledVector(t,u),kind:"ped",target:h})}const c=s.player;if(n!==c&&!c.vehicle&&!c.dead){const h=this.rayPerson(e,t,c,o);h>=0&&h<o&&(o=h,l={dist:h,point:e.clone().addScaledVector(t,h),kind:"player",target:c})}for(const h of s.vehicles){if(n&&(n===h||n.inVehicle===h||n===c&&c.vehicle===h)||Re(h.x,h.z,e.x,e.z)>o+6)continue;const u=h.rayHit(e,t,o);u>=0&&u<o&&(o=u,l={dist:u,point:e.clone().addScaledVector(t,u),kind:"vehicle",target:h})}return l}applyHit(e,t,i){const n=this.game;if(e)if(e.kind==="ped"){n.effects.blood(e.point);const s=e.point.y>1.55;e.target.damage(t*(s?2.5:1),i)}else if(e.kind==="player")n.effects.blood(e.point),n.player.hurt(t);else if(e.kind==="vehicle"){n.effects.sparks(e.point,16769184,4);const s=e.target;i==="player"&&(s.lastHitBy="player"),s.damage(t*1.2),i==="player"&&(s.police?n.police.crime(3,s.x,s.z,"cop"):s.driver&&!s.driver.dead&&s.ai&&(s.ai.mode="panic",s.ai.cruise=16),n.events.emit("vehicleShot",s))}else n.effects.sparks(e.point,14208437,4)}playerFire(e){const t=this.game,i=t.player,n=t.input;if(this.cd-=e,this.reloadT>0){this.reloadT-=e,this.reloadT<=0&&this.finishReload();return}const s=Bi[i.weapon],a=s.auto?n.firing():(n.clicked&1)!==0;if(n.hit("KeyR")&&!s.melee&&this.reload(),!a||this.cd>0)return;if(this.cd=s.rate,s.melee){this.punch();return}const o=i.ammo[s.id];if(!o||o.clip<=0){o&&o.reserve>0?this.reload():(t.audio.click(),this.cd=.3);return}o.clip--,i.shotT=.15;const l=t.camera,c=new I;l.getWorldDirection(c);const h=i.muzzlePoint(),u=this.trace(l.position.clone().addScaledVector(c,2.5),c,s.range,i),f=u?u.point:l.position.clone().addScaledVector(c,s.range),d=(t.input.aiming()?1:2.2)*(i.speed>3?1.6:1),m=s.pellets||1;for(let x=0;x<m;x++){const p=f.clone().sub(h).normalize();p.x+=se.range(-1,1)*s.spread*d,p.y+=se.range(-1,1)*s.spread*d,p.z+=se.range(-1,1)*s.spread*d,p.normalize();const g=this.trace(h,p,s.range,i),v=g?g.point:h.clone().addScaledVector(p,s.range);t.effects.tracer(h,v),this.applyHit(g,s.dmg,"player")}t.effects.muzzle(h),t.audio.gunshot(s.sound),t.stats.shots++,t.police.crime(1,i.x,i.z,"shot"),o.clip<=0&&o.reserve>0&&this.reload()}reload(){const e=this.game.player,t=Bi[e.weapon],i=e.ammo[t.id];!i||i.reserve<=0||i.clip>=t.clip||this.reloadT>0||(this.reloadT=t.id==="shotgun"?1.6:1.1,this.game.audio.door())}finishReload(){const e=this.game.player,t=Bi[e.weapon],i=e.ammo[t.id];if(!i)return;const n=t.clip-i.clip,s=Math.min(n,i.reserve);i.clip+=s,i.reserve-=s}punch(){const e=this.game,t=e.player;t.punchT=.3;const i=Math.sin(t.heading),n=Math.cos(t.heading);let s=null,a=1.8;for(const o of e.peds.list){if(o.dead||o.inVehicle)continue;const l=o.x-t.x,c=o.z-t.z,h=Math.hypot(l,c);h<a&&(l*i+c*n)/(h||1)>.4&&(a=h,s=o)}s&&(e.audio.punch(),s.damage(Bi.fists.dmg,"player","assault"),s.x+=i*.4,s.z+=n*.4,!s.dead&&s.cop&&(s.state="chase"))}npcShoot(e,t,i){const n=this.game,s=e.y??1.4,a=new I(e.x,s,e.z),o=t.x,l=t.z,c=t.vehicle?1:1.2,h=new I(o-a.x,c-a.y,l-a.z),u=h.length();h.normalize();const f=Math.max(.05,i);se()>f&&(h.x+=se.range(-.08,.08),h.y+=se.range(-.03,.06),h.z+=se.range(-.08,.08),h.normalize());const m=this.trace(a,h,u+8,e.heli?null:e),x=m?m.point:a.clone().addScaledVector(h,u+8);if(e.heli)n.effects.tracer(a,x,16773312);else{const g=a.clone().addScaledVector(h,.6);n.effects.muzzle(g),n.effects.tracer(g,x,16773312)}const p=Re(e.x,e.z,n.player.x,n.player.z);if(n.audio.gunshot("pistol",Math.max(.15,1-p/80)),m&&m.kind==="vehicle"&&m.target===n.player.vehicle)n.effects.sparks(m.point),m.target.damage(14),se()<.25&&n.player.hurt(6);else if(m&&(m.kind==="player"||m.kind==="ped"||m.kind==="vehicle"||m.kind==="wall"||m.kind==="ground")){if(m.kind==="ped"&&m.target.cop)return;this.applyHit(m,9,"npc")}}}class Uv{constructor(e,t,i){this.game=e,this.h=new _l(dn),e.scene.add(this.h.root),this.x=t,this.z=i,this.y=0,this.vy=0,this.heading=0,this.speed=0,this.vx=0,this.vz=0,this.radius=.35,this.health=100,this.armor=0,this.stamina=1,this.vehicle=null,this.lastVehicle=null,this.weapon="fists",this.ammo={},this.dead=!1,this.punchT=0,this.shotT=0,this.hidden=!1,this.traboule=0,this.hurtFlash=0}giveWeapon(e,t){const i=Bi[e];if(this.ammo[e]||(this.ammo[e]={clip:0,reserve:0}),this.ammo[e].reserve+=t,this.ammo[e].clip===0){const n=Math.min(i.clip,this.ammo[e].reserve);this.ammo[e].clip+=n,this.ammo[e].reserve-=n}this.weapon==="fists"&&(this.weapon=e)}hasWeapon(e){return e==="fists"||!!this.ammo[e]}cycleWeapon(e){const t=Qh.filter(n=>this.hasWeapon(n));let i=t.indexOf(this.weapon);i=(i+e+t.length)%t.length,this.weapon=t[i],this.game.weapons.reloadT=0}hurt(e){if(!(this.dead||this.game.god)){if(this.armor>0){const t=Math.min(this.armor,e*.7);this.armor-=t,e-=t}this.health-=e,this.hurtFlash=.35,this.health<=0&&(this.health=0,this.game.wasted())}}muzzlePoint(){const e=Math.sin(this.heading),t=Math.cos(this.heading),i=-Math.cos(this.heading),n=Math.sin(this.heading);return new I(this.x+e*.75+i*.3,this.y+1.45,this.z+t*.75+n*.3)}collide(){const e=this.game.grid,t=this.radius;for(let i=0;i<2;i++){const n=Math.floor(this.x-t-e.minX),s=Math.floor(this.x+t-e.minX),a=Math.floor(this.z-t-e.minZ),o=Math.floor(this.z+t-e.minZ);for(let l=a;l<=o;l++)for(let c=n;c<=s;c++){const h=e.typeI(c,l);if(!Ji.blocks(h)||h===te.OBST&&this.y>1.1)continue;const u=e.minX+c,f=e.minZ+l,d=gi(this.x,u,u+1),m=gi(this.z,f,f+1);let x=this.x-d,p=this.z-m;const g=x*x+p*p;if(g>=t*t)continue;if(g<1e-9){const y=this.x-u,M=u+1-this.x,S=this.z-f,T=f+1-this.z,_=Math.min(y,M,S,T);_===y?this.x=u-t:_===M?this.x=u+1+t:_===S?this.z=f-t:this.z=f+1+t;continue}const v=Math.sqrt(g);this.x+=x/v*(t-v),this.z+=p/v*(t-v)}}for(const i of this.game.vehicles){if(Math.abs(i.x-this.x)>4||Math.abs(i.z-this.z)>4||!i.contains(this.x,this.z,t)||this.y>i.def.hgt-.2)continue;const n=Math.cos(-i.heading),s=Math.sin(-i.heading),a=this.x-i.x,o=this.z-i.z;let l=a*n+o*s,c=-a*s+o*n;const h=i.halfW+t-Math.abs(l),u=i.halfL+t-Math.abs(c);h<u?l+=Math.sign(l||1)*h:c+=Math.sign(c||1)*u,this.x=i.x+l*n-c*s,this.z=i.z+l*s+c*n,i.speed>4&&i!==this.vehicle&&(this.hurt(i.speed*2.2),this.x+=i.vx*.06,this.z+=i.vz*.06,this.game.audio.punch())}}nearestVehicle(e=3.2){let t=null,i=e;for(const n of this.game.vehicles){if(n.dead)continue;const s=Re(n.x,n.z,this.x,this.z)-Math.min(n.halfW,n.halfL)-.3;s<i&&n.contains(this.x,this.z,1.6)&&(i=s,t=n)}return t}enterVehicle(e){const t=this.game;if(e.locked){t.hud.toast("Ce véhicule est verrouillé.");return}if(e.def.armored&&!e.dead){t.hud.toast("Le fourgon blindé est verrouillé de l’intérieur.");return}if(e.driver&&e.driver!=="player"){const i=e.driver;i.inVehicle=null;const n=e.doorPoint(1);i.x=n.x,i.z=n.z,i.cop?(i.state="chase",t.police.cops.push(i)):(i.state="flee",i.threat={x:this.x,z:this.z},i.timer=12),t.police.crime(e.police?3:1,this.x,this.z,"carjack"),t.stats.carjacks++}else(e.parked||!e.driver&&!e.playerOwned)&&e.parked&&t.police.crime(1,this.x,this.z,"theft");if(e.crew){for(const i of e.crew)if(i.inVehicle===e){i.inVehicle=null;const n=e.doorPoint(-1);i.x=n.x,i.z=n.z,i.state="chase",t.police.cops.push(i)}e.crew=[]}if(e.parked=!1,e.driver="player",e.ai=null,e.playerOwned=!0,e.police){const i=t.police.units.indexOf(e);i>=0&&t.police.units.splice(i,1),e.police=!1,e.siren=!1}this.vehicle=e,this.lastVehicle=e,this.h.root.visible=!1,t.audio.door(),t.stats.cars++,t.events.emit("enterVehicle",e)}exitVehicle(e=!1){const t=this.vehicle;if(!t||!e&&t.speed>9)return;const i=this.game;for(const n of[1,-1]){const s=t.doorPoint(n);if(!i.grid.blocked(s.x,s.z)||n===-1){this.x=s.x,this.z=s.z;break}}if(i.grid.blocked(this.x,this.z)){const n=i.grid.findNearest(this.x,this.z,s=>!Ji.blocks(s),10);n&&(this.x=n.x,this.z=n.z)}this.heading=t.heading,t.driver=null,this.vehicle=null,this.h.root.visible=!0,i.audio.door(),i.events.emit("exitVehicle",t)}useTraboule(e,t){const i=this.game,n=t?e.b:e.a;i.hud.fade(.5,()=>{this.x=n.x+n.nx*1,this.z=n.z+n.nz*1,this.heading=Math.atan2(n.nx,n.nz),i.cam.yaw=this.heading+Math.PI,this.traboule=6,i.hud.toast("Traboule : vous ressortez de l’autre côté de l’immeuble."),i.stats.traboules++})}nearTraboule(){for(const e of this.game.world.traboules){if(Re(this.x,this.z,e.a.x,e.a.z)<2.2)return{t:e,fromA:!0};if(Re(this.x,this.z,e.b.x,e.b.z)<2.2)return{t:e,fromA:!1}}return null}update(e){const t=this.game,i=t.input;if(this.hurtFlash=Math.max(0,this.hurtFlash-e),this.traboule=Math.max(0,this.traboule-e),this.hidden=this.traboule>3,this.dead){this.h.animate(e,0,"dead");return}i.wheel&&this.cycleWeapon(i.wheel>0?1:-1);for(let n=1;n<=4;n++)if(i.hit("Digit"+n)){const s=Qh[n-1];this.hasWeapon(s)&&(this.weapon=s)}this.vehicle?this.updateDriving(e):this.updateOnFoot(e)}updateDriving(e){const t=this.game,i=t.input,n=this.vehicle,s={throttle:i.throttle(),steer:i.steer(),handbrake:i.key("Space")},a=n.physics(e,s,t.grid);a>4&&(n.damage((a-4)*30),t.audio.crash(a),t.cam.shake=Math.min(.6,a*.03),a>14&&this.hurt((a-14)*1.5)),this.x=n.x,this.z=n.z,this.heading=n.heading,this.speed=n.speed,(i.hit("KeyF")||i.hit("Enter"))&&this.exitVehicle(),i.hit("KeyH")&&t.audio.horn(),t.audio.engine(!0,Math.min(1,Math.abs(n.forwardSpeed)/n.def.maxSpeed),Math.abs(s.throttle)),n.burnTimer>0&&n.burnTimer<2.5&&!n.dead&&t.hud.help("Le véhicule va exploser ! Sortez (F) !")}setOutfit(e){const t=this.h;this.h=new _l(e),this.outfit=e,this.h.root.position.copy(t.root.position),this.h.root.rotation.copy(t.root.rotation),this.game.scene.remove(t.root),this.game.scene.add(this.h.root)}updateOnFoot(e){const t=this.game,i=t.input;if(t.audio.engine(!1,0,0),this.busy){this.vx=this.vz=0,this.speed=0,this.busyHeading!==void 0&&(this.heading=si(this.heading,this.busyHeading,10,e)),this.h.gun.visible=!1,this.h.animate(e,0,this.busyAnim||"work"),this.h.root.position.set(this.x,this.busyY||0,this.z),this.h.root.rotation.y=this.heading;return}const n=i.axis(),s=i.aiming()&&this.weapon!=="fists",a=t.cam.yaw,o=-Math.sin(a),l=-Math.cos(a),c=-l,h=o;let u=o*n.y+c*n.x,f=l*n.y+h*n.x;const d=Math.hypot(u,f);let m=0;const x=i.sprint()&&this.stamina>.05&&!s;d>.1&&(u/=d,f/=d,m=s?2.2:x?7:4,(i.key("AltLeft")||i.key("KeyC"))&&(m=1.6)),this.stamina=gi(this.stamina+(x&&d>.1?-e*.12:e*.2),0,1);const p=this.y>.01?3:14;if(this.vx=Nn(this.vx,u*m,Math.min(1,p*e)),this.vz=Nn(this.vz,f*m,Math.min(1,p*e)),this.speed=Math.hypot(this.vx,this.vz),s||this.shotT>0?this.heading=si(this.heading,a+Math.PI,20,e):this.speed>.3&&(this.heading=si(this.heading,Math.atan2(this.vx,this.vz),12,e)),this.x+=this.vx*e,this.z+=this.vz*e,i.hit("Space")&&this.y<=.001&&(this.vy=5.2),this.vy-=15*e,this.y=Math.max(0,this.y+this.vy*e),this.y<=0&&(this.vy=0),this.collide(),this.shotT=Math.max(0,this.shotT-e),this.punchT=Math.max(0,this.punchT-e),t.weapons.playerFire(e),s){const S=t.camera,T=new I;S.getWorldDirection(T);const _=t.weapons.trace(S.position.clone().addScaledVector(T,2.5),T,25,this);_&&_.kind==="ped"&&(t.peds.aimedAt(_.target),t.events.emit("aimPed",_.target)),this.aimTarget=_}else this.aimTarget=null;const g=t.interior?null:this.nearestVehicle(),v=t.interior?null:this.nearTraboule();i.hit("KeyF")||i.hit("Enter")?g&&this.enterVehicle(g):i.hit("KeyE")&&v&&this.useTraboule(v.t,v.fromA),g&&!t.hud.helpLocked?t.hud.help(g.driver&&g.driver!=="player"?"F : sortir le conducteur et voler la voiture":`F : monter dans ${g.def.name.toLowerCase().startsWith("f")?"le":"la"} ${g.def.name.toLowerCase()}`):v&&t.hud.help("E : prendre la traboule");let y=this.speed>4.5?"run":"walk";const M=Bi[this.weapon];this.h.gun.visible=!M.melee,s&&(y="aim"),this.punchT>0&&(y="punch"),this.h.animate(e,this.speed,y,this.punchT>0?1-this.punchT/.3:0),this.h.root.position.set(this.x,this.y,this.z),this.h.root.rotation.y=this.heading}}class Ov{constructor(e,t){this.game=e,this.camera=t,this.yaw=Math.PI,this.pitch=.18,this.dist=4.4,this.lookTimer=0,this.shake=0,this.fov=62,this.pos=new I}update(e){const t=this.game,i=t.player,n=t.input,s=n.look();Math.abs(s.dx)+Math.abs(s.dy)>1e-4&&(this.lookTimer=1.6),this.lookTimer-=e,this.yaw-=s.dx,this.pitch=gi(this.pitch+s.dy,-.6,1.2);let a,o,l,c=0,h=62;if(i.vehicle){const _=i.vehicle,b=_.speed;if(this.lookTimer<=0&&b>2){const C=Math.abs(_.forwardSpeed)>1&&_.forwardSpeed<0?_.heading:_.heading+Math.PI;this.yaw=si(this.yaw,C,3,e),this.pitch=Nn(this.pitch,.22,e*2)}o=6.5+_.def.len*.6+Math.min(b,40)*.05,l=1.3+_.def.hgt*.5,a=new I(_.x,l,_.z),h=64+Math.min(b,50)*.25}else{const _=n.aiming()&&i.weapon!=="fists"&&!i.dead;o=_?2.1:4.2,c=_?.75:.35,l=1.55,a=new I(i.x,i.y+l,i.z),h=_?50:62,i.dead&&(o=6,this.yaw+=e*.3)}this.dist=Nn(this.dist,o,Math.min(1,e*6)),this.fov=Nn(this.fov,h,Math.min(1,e*5));const u=Math.cos(this.pitch),f=Math.sin(this.pitch),d=Math.sin(this.yaw)*u,m=Math.cos(this.yaw)*u,x=-Math.cos(this.yaw),p=Math.sin(this.yaw),g=a.x-x*c,v=a.z-p*c;let y=this.dist;const M=Math.hypot(d,m)||1,S=t.grid.rayDistance(g,v,d/M,m/M,y*u+.6,.25,_=>_===te.BUILD);y=Math.min(y,Math.max(.6,(S-.35)/Math.max(u,.2)));const T=this.camera;T.position.set(g+d*y,Math.max(.35,a.y+f*y),v+m*y),this.shake>0&&(this.shake=Math.max(0,this.shake-e*1.5),T.position.x+=(Math.random()-.5)*this.shake,T.position.y+=(Math.random()-.5)*this.shake),t.interior&&(T.position.y=Math.min(T.position.y,t.interior.B.H-.35)),T.lookAt(g,a.y+(i.vehicle?.4:.1),v),Math.abs(T.fov-this.fov)>.05&&(T.fov=this.fov,T.updateProjectionMatrix())}}const zv={citadine:{name:"Citadine",len:3.7,wid:1.7,hgt:1.45,maxSpeed:38,accel:9,grip:9,steer:.6,health:700,cabin:[.55,.15]},berline:{name:"Berline",len:4.6,wid:1.85,hgt:1.45,maxSpeed:46,accel:10,grip:8.5,steer:.55,health:900,cabin:[.5,.05]},sportive:{name:"Sportive",len:4.4,wid:1.9,hgt:1.2,maxSpeed:62,accel:15,grip:10,steer:.55,health:750,cabin:[.42,-.05]},utilitaire:{name:"Utilitaire",len:5.1,wid:2,hgt:2.3,maxSpeed:33,accel:7,grip:7,steer:.5,health:1300,cabin:[.8,0],van:!0},police:{name:"Police",len:4.6,wid:1.85,hgt:1.5,maxSpeed:52,accel:12.5,grip:9.5,steer:.58,health:1200,cabin:[.5,.05],police:!0},taxi:{name:"Taxi",len:4.6,wid:1.85,hgt:1.5,maxSpeed:44,accel:10,grip:8.5,steer:.55,health:900,cabin:[.5,.05],taxi:!0},fourgon:{name:"Fourgon blindé",len:5.6,wid:2.2,hgt:2.6,maxSpeed:31,accel:6.5,grip:7,steer:.45,health:3200,cabin:[.85,0],van:!0,armored:!0},scooter:{name:"Scooter",len:1.9,wid:.7,hgt:1.2,maxSpeed:30,accel:9,grip:11,steer:.7,health:300,bike:!0}},Fv=[12000284,1402304,15658734,2171169,10395294,3046706,16361509,6953882,3622735,14172949,38823,6111287,12632256,8916559],jh={wheel:(()=>{const r=new tt(.34,.34,.24,12);return r.rotateZ(Math.PI/2),r})(),smallWheel:(()=>{const r=new tt(.24,.24,.12,10);return r.rotateZ(Math.PI/2),r})()},ui={tyre:new ne({color:1381653,roughness:.9}),glass:new ne({color:1779251,roughness:.1,metalness:.6}),dark:new ne({color:1710618,roughness:.7}),chrome:new ne({color:13421772,roughness:.3,metalness:.8}),burnt:new ne({color:1841688,roughness:1}),blue:new ne({color:1718922,roughness:.5}),red:new ne({color:11538464,roughness:.5}),pink:new ne({color:14701978,roughness:.5})};let kv=1;class bs{constructor(e,t,i,n,s=null){const a=zv[e];this.id=kv++,this.type=e,this.def=a,this.x=t,this.z=i,this.heading=n,this.vx=0,this.vz=0,this.steerAngle=0,this.health=a.health,this.maxHealth=a.health,this.driver=null,this.ai=null,this.dead=!1,this.burnTimer=0,this.locked=!1,this.siren=!1,this.throttle=0,this.brakeLight=0,this.halfL=a.len/2,this.halfW=a.wid/2,this.radius=Math.max(a.len,a.wid)/2,this.paint=s??(a.police?16053492:a.taxi?15921906:a.armored?9080724:se.pick(Fv)),this.buildModel(),this.sync()}buildModel(){const e=this.def,t=new dt;this.bodyMat=new ne({color:this.paint,roughness:.35,metalness:.4});const i=e.len,n=e.wid,s=e.hgt,a=[];if(e.bike){const o=new Q(new ae(.5,.5,1.4),this.bodyMat);o.position.y=.55;const l=new Q(new ae(.4,.15,.7),ui.dark);l.position.set(0,.88,-.2);const c=new Q(new ae(.7,.08,.08),ui.chrome);c.position.set(0,1.1,.6);const h=new Q(new ae(.12,.7,.12),this.bodyMat);h.position.set(0,.75,.62),a.push(o,l,c,h),this.wheels=[];for(const u of[.7,-.7]){const f=new Q(jh.smallWheel,ui.tyre);f.position.set(0,.24,u),t.add(f),this.wheels.push(f)}this.frontWheels=[this.wheels[0]]}else{const o=s*.45,l=new Q(new ae(n,o,i),this.bodyMat);l.position.y=.3+o/2,a.push(l);const[c,h]=e.cabin,u=s-o-.3,f=new Q(new ae(n*.92,u,i*c),e.van?this.bodyMat:ui.glass);if(f.position.set(0,.3+o+u/2,-h*i),a.push(f),e.van){const x=new Q(new ae(n*.86,u*.45,.05),ui.glass);x.position.set(0,.3+o+u*.68,-h*i+i*c/2+.01),a.push(x);const p=new Q(new ae(n*.94,u*.4,.9),ui.glass);p.position.set(0,.3+o+u*.68,-h*i+i*c/2-.6),a.push(p)}else{const x=new Q(new ae(n*.86,.06,i*c*.8),this.bodyMat);x.position.set(0,.3+o+u,-h*i),a.push(x)}for(const x of[1,-1]){const p=new Q(new ae(n*1.02,.18,.12),ui.dark);p.position.set(0,.38,x*(i/2+.02)),a.push(p)}this.headMat=new ne({color:16776168,emissive:16773568,emissiveIntensity:.2}),this.tailMat=new ne({color:5570560,emissive:16715792,emissiveIntensity:.3});for(const x of[1,-1]){const p=new Q(new ae(.35,.14,.05),this.headMat);p.position.set(x*(n/2-.3),.3+o*.7,i/2+.01);const g=new Q(new ae(.3,.14,.05),this.tailMat);g.position.set(x*(n/2-.25),.3+o*.7,-i/2-.01),a.push(p,g)}if(e.police){for(const v of[1,-1]){const y=new Q(new ae(.02,.16,i*.9),ui.blue);y.position.set(v*(n/2+.01),.3+o*.55,0);const M=new Q(new ae(.02,.05,i*.9),ui.red);M.position.set(v*(n/2+.01),.3+o*.3,0),a.push(y,M)}this.lightA=new ne({color:666367,emissive:2117887,emissiveIntensity:.2}),this.lightB=new ne({color:666367,emissive:2117887,emissiveIntensity:.2});const x=.3+o+u+.12,p=new Q(new ae(.55,.14,.25),this.lightA);p.position.set(-.32,x,-h*i);const g=new Q(new ae(.55,.14,.25),this.lightB);g.position.set(.32,x,-h*i),a.push(p,g)}if(e.taxi){const x=new Q(new ae(.6,.18,.2),new ne({color:16777215,emissive:10092441,emissiveIntensity:.6}));x.position.set(0,.3+o+u+.12,-h*i),a.push(x)}if(e.armored){const x=new Q(new ae(n+.02,.35,i*.55),ui.pink);x.position.set(0,.3+o+u*.5,-i*.2),a.push(x)}this.wheels=[],this.frontWheels=[];const d=n/2-.12,m=i/2-.75;for(const[x,p]of[[d,m],[-d,m],[d,-m],[-d,-m]]){const g=new dt;g.position.set(x,.34,p);const v=new Q(jh.wheel,ui.tyre);g.add(v),t.add(g),this.wheels.push(v),p>0&&this.frontWheels.push(g)}}for(const o of a)t.add(o);t.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!1)}),this.parts=a,this.mesh=t,this.smokeT=0}get speed(){return Math.hypot(this.vx,this.vz)}get fwdX(){return Math.sin(this.heading)}get fwdZ(){return Math.cos(this.heading)}get forwardSpeed(){return this.vx*this.fwdX+this.vz*this.fwdZ}sync(){this.mesh.position.set(this.x,0,this.z),this.mesh.rotation.y=this.heading}samplePoints(e=this.x,t=this.z,i=this.heading){const n=Math.sin(i),s=Math.cos(i),a=Math.cos(i),o=-Math.sin(i),l=this.halfL,c=this.halfW,h=[];for(const[u,f]of[[l,c],[l,-c],[-l,c],[-l,-c],[l,0],[-l,0],[0,c],[0,-c],[l*.5,c],[l*.5,-c],[-l*.5,c],[-l*.5,-c]])h.push({x:e+n*u+a*f,z:t+s*u+o*f});return h}physics(e,t,i){const n=this.def;this.dead&&(t={throttle:0,steer:0,handbrake:!0});const s=Math.sin(this.heading),a=Math.cos(this.heading),o=Math.cos(this.heading),l=-Math.sin(this.heading);let c=this.vx*s+this.vz*a,h=this.vx*o+this.vz*l;const u=n.maxSpeed*(this.health<this.maxHealth*.25?.6:1),f=t.throttle;this.brakeLight=0,f>0?c<-.5?(c+=22*e,this.brakeLight=1):c+=f*n.accel*Math.max(0,1-c/u)*e*1.4:f<0?c>.5?(c-=24*e*-f,this.brakeLight=1):c=Math.max(-u*.3,c+f*n.accel*.7*e):c-=c*.35*e+Math.sign(c)*Math.min(Math.abs(c),1.2*e),t.handbrake&&(c-=Math.sign(c)*Math.min(Math.abs(c),7*e),this.brakeLight=1),c-=c*Math.abs(c)*9e-4*e;const d=Math.min(1,Math.abs(c)/u),m=t.handbrake?1.4:n.grip*(1-.35*d);h*=Math.exp(-m*e);const x=t.steer*n.steer*(1-.6*d);this.steerAngle+=(x-this.steerAngle)*Math.min(1,e*8);const p=n.len*.62;let g=c/p*Math.tan(this.steerAngle);t.handbrake&&(g*=1.45),this.heading=vs(this.heading+g*e);const v=Math.sin(this.heading),y=Math.cos(this.heading),M=Math.cos(this.heading),S=-Math.sin(this.heading);this.vx=v*c+M*h,this.vz=y*c+S*h;const T=this.x,_=this.z,b=this.heading;this.x+=this.vx*e,this.z+=this.vz*e;let C=0;for(let R=0;R<4;R++){let D=null;for(const L of this.samplePoints())if(i.blocked(L.x,L.z)){D=L;break}if(!D)break;const O=i.wallNormal(D.x,D.z)||{x:-this.vx/(this.speed||1),z:-this.vz/(this.speed||1)},G=this.vx*O.x+this.vz*O.z;G<0&&(C=Math.max(C,-G),this.vx-=1.35*G*O.x,this.vz-=1.35*G*O.z,this.vx*=.85,this.vz*=.85),this.x+=O.x*.12,this.z+=O.z*.12}if(this.samplePoints().some(R=>i.blocked(R.x,R.z))){if(this.x=T,this.z=_,this.heading=b,this.samplePoints().some(R=>i.blocked(R.x,R.z))){const R=i.wallNormal(this.x,this.z);R&&(this.x+=R.x*.3,this.z+=R.z*.3)}this.vx*=-.2,this.vz*=-.2}return this.throttle=f,C}damage(e){if(this.dead)return;const t=this.def.armored?.6:1;this.health-=e*t,this.health<=0&&(this.health=0,this.burnTimer=this.burnTimer||4.5)}explode(){this.dead=!0,this.health=0;for(const e of this.parts)e.material=ui.burnt;this.bodyMat=ui.burnt}visuals(e,t,i){const n=this.forwardSpeed;for(const a of this.wheels)a.rotation.x+=n/.34*e;for(const a of this.frontWheels)a.rotation.y=this.steerAngle;if(this.headMat&&(this.headMat.emissiveIntensity=this.dead?0:.2+t*2.5,this.tailMat.emissiveIntensity=this.dead?0:this.brakeLight?2.5:.3+t*.9),this.lightA){const a=this.siren&&!this.dead,o=Math.floor(i*6)%2;this.lightA.emissiveIntensity=a?o?4:.1:.15,this.lightB.emissiveIntensity=a?o?.1:4:.15,this.lightA.emissive.setHex(2117887),this.lightB.emissive.setHex(a?16719920:2117887)}this.sync();const s=this.vx*Math.cos(this.heading)-this.vz*Math.sin(this.heading);this.mesh.rotation.z=gi(-s*.012,-.08,.08)}doorPoint(e=1){const t=Math.cos(this.heading),i=-Math.sin(this.heading),n=this.halfW+.8;return{x:this.x+t*n*e,z:this.z+i*n*e}}rayHit(e,t,i){const n=Math.cos(-this.heading),s=Math.sin(-this.heading),a=e.x-this.x,o=e.z-this.z,l=a*n+o*s,c=-a*s+o*n,h=e.y,u=t.x*n+t.z*s,f=-t.x*s+t.z*n,d=t.y,m=[-this.halfW,.2,-this.halfL],x=[this.halfW,this.def.hgt,this.halfL],p=[l,h,c],g=[u,d,f];let v=0,y=i;for(let M=0;M<3;M++){if(Math.abs(g[M])<1e-8){if(p[M]<m[M]||p[M]>x[M])return-1;continue}let S=(m[M]-p[M])/g[M],T=(x[M]-p[M])/g[M];if(S>T&&([S,T]=[T,S]),v=Math.max(v,S),y=Math.min(y,T),v>y)return-1}return v}contains(e,t,i=0){const n=Math.cos(-this.heading),s=Math.sin(-this.heading),a=e-this.x,o=t-this.z,l=a*n+o*s,c=-a*s+o*n;return Math.abs(l)<=this.halfW+i&&Math.abs(c)<=this.halfL+i}}function Bv(r,e){const t=i=>{const n=Math.sin(i.heading),s=Math.cos(i.heading),a=i.halfW*1.05,o=Math.max(0,i.halfL-a);return[{x:i.x+n*o,z:i.z+s*o,r:a},{x:i.x-n*o,z:i.z-s*o,r:a}]};for(let i=0;i<r.length;i++){const n=r[i];for(let s=i+1;s<r.length;s++){const a=r[s],o=a.x-n.x,l=a.z-n.z,c=n.radius+a.radius;if(o*o+l*l>c*c)continue;const h=t(n),u=t(a);for(const f of h)for(const d of u){const m=d.x-f.x,x=d.z-f.z,p=m*m+x*x,g=f.r+d.r;if(p>=g*g||p<1e-8)continue;const v=Math.sqrt(p),y=m/v,M=x/v,S=g-v,T=n.def.armored?4:n.def.van?1.6:1,_=a.def.armored?4:a.def.van?1.6:1,b=_/(T+_),C=T/(T+_);n.x-=y*S*b,n.z-=M*S*b,a.x+=y*S*C,a.z+=M*S*C;const R=(a.vx-n.vx)*y+(a.vz-n.vz)*M;if(R<0){const D=-1.3*R/(1/T+1/_);n.vx-=D/T*y,n.vz-=D/T*M,a.vx+=D/_*y,a.vz+=D/_*M,e(n,a,-R)}}}}}let Hv=1;class Un{constructor(e,t,i,n={}){this.id=Hv++,this.game=e,this.cop=!!n.cop,this.outfit=n.outfit||(this.cop?cf:xl()),this.h=new _l(this.outfit),this.x=t,this.z=i,this.heading=se()*Math.PI*2,this.speed=0,this.health=this.cop?120:60,this.state="wander",this.timer=se.range(2,6),this.threat=null,this.dead=!1,this.deadTime=0,this.inVehicle=null,this.radius=.35,this.shootCd=se.range(.5,1.5),this.punchT=0,this.persistent=!!n.persistent,this.name=n.name||null,this.h.gun.visible=this.cop,e.scene.add(this.h.root),this.sync()}sync(){const e=this.h.root;e.visible=!this.inVehicle,e.position.set(this.x,0,this.z),e.rotation.y=this.heading}remove(){this.game.scene.remove(this.h.root),this.removed=!0}damage(e,t=null,i="bullet"){if(this.dead)return;this.health-=e;const n=this.game;t==="player"&&n.police.crime(this.cop?3:1,this.x,this.z,this.cop?"cop":i),this.health<=0?this.die(t):this.cop||(this.state="flee",this.threat={x:n.player.x,z:n.player.z},this.timer=12)}die(e){if(this.dead=!0,this.health=0,this.state="dead",this.speed=0,this.deadTime=0,this.h.gun.visible=!1,e==="player"){const t=this.game;t.stats.kills++,this.cop&&t.stats.copKills++,t.police.crime(this.cop?4:2,this.x,this.z,this.cop?"copkill":"murder"),se()<(this.cop?.7:.45)&&t.pickups.dropCash(this.x,this.z,this.cop?0:se.int(10,80),this.cop?"pistol":null)}this.game.events.emit("pedDied",this)}move(e,t=!0){const i=this.game.grid,n=this.x+Math.sin(this.heading)*this.speed*e,s=this.z+Math.cos(this.heading)*this.speed*e,a=i.type(n,s),o=i.type(n+Math.sin(this.heading)*.6,s+Math.cos(this.heading)*.6);return i.constructor.blocks(a)||i.constructor.blocks(o)||!t&&o===te.ROAD?!1:(this.x=n,this.z=s,!0)}steerFree(e,t,i=2.5){const n=this.game.grid;let s=e,a=-1/0;for(let o=0;o<12;o++){const l=e+(o%2?1:-1)*Math.ceil(o/2)*(Math.PI/6),c=Math.sin(l),h=Math.cos(l);let u=!0;for(let f=.7;f<=i;f+=.6){const d=n.type(this.x+c*f,this.z+h*f);if(n.constructor.blocks(d)||!t&&d===te.ROAD){u=!1;break}}if(u){const f=-Math.abs(vs(l-e));f>a&&(a=f,s=l)}}return a===-1/0?e+Math.PI:s}update(e){if(this.inVehicle){this.x=this.inVehicle.x,this.z=this.inVehicle.z,this.sync();return}const t=this.game;let i="walk";if(this.dead){this.deadTime+=e,this.h.animate(e,0,"dead"),this.sync();return}for(const n of t.vehicles){if(n.speed<3.5||!n.contains(this.x,this.z,.3))continue;const s=n.speed*9,a=n===t.player.vehicle;if(this.x+=n.vx*.08,this.z+=n.vz*.08,t.audio.punch(),t.effects.blood(new I(this.x,1,this.z)),this.damage(s,a?"player":null,"runover"),n.vx*=.92,n.vz*=.92,this.dead){this.sync();return}}this.cop?(t.police.copUpdate(this,e),i=this.anim||"walk"):(this.civilianUpdate(e),i=this.anim),this.punchT=Math.max(0,this.punchT-e),this.h.animate(e,this.speed,i,this.punchT>0?1-this.punchT/.3:0),this.sync()}civilianUpdate(e){const t=this.game;switch(this.timer-=e,this.anim="walk",this.state){case"wander":{this.speed=this.walkSpeed||(this.walkSpeed=se.range(1.1,1.6)),this.timer<=0&&(this.heading+=se.range(-1,1),this.timer=se.range(3,9)),this.move(e,!1)||(this.heading=this.steerFree(this.heading+se.range(-.5,.5),!1)),Re(this.x,this.z,t.player.x,t.player.z)<1.2&&!t.player.vehicle&&(this.heading=Math.atan2(this.x-t.player.x,this.z-t.player.z));break}case"flee":{this.speed=5.2,this.anim="run";const i=Math.atan2(this.x-this.threat.x,this.z-this.threat.z);this.heading=si(this.heading,this.steerFree(i,!0,2),8,e),this.move(e,!0)||(this.heading=this.steerFree(this.heading+Math.PI/2,!0)),this.timer<=0&&(this.state="wander",this.timer=4);break}case"phone":{this.speed=0,this.anim="phone",this.timer<=0&&(t.police.report(this.crimeSeverity||1,this.crimeX,this.crimeZ),this.state="flee",this.threat={x:this.crimeX,z:this.crimeZ},this.timer=10);break}case"hands":{this.speed=0,this.anim="hands",this.timer<=0&&(this.state="flee",this.threat={x:t.player.x,z:t.player.z},this.timer=8);break}case"cower":{this.speed=0,this.anim="hands",this.timer<=0&&(this.state="wander");break}case"idle":{this.speed=0,this.anim="idle";break}}}}class Gv{constructor(e){this.game=e,this.list=[],this.target=46,this.spawnCd=0}spawnCiv(e,t,i){const n=new Un(this.game,e,t,i);return this.list.push(n),n}findSpawn(e,t,i,n,s=!0){const a=this.game.grid,o=this.game.camera;for(let l=0;l<30;l++){const c=se()*Math.PI*2,h=se.range(i,n),u=e+Math.sin(c)*h,f=t+Math.cos(c)*h,d=a.type(u,f);if(d!==te.OPEN&&d!==te.PLAZA)continue;const m=a.distB(u,f);if(!(d===te.OPEN&&(m>4||m<.8))){if(s&&h<80){const x=-Math.sin(this.game.cam.yaw),p=-Math.cos(this.game.cam.yaw),g=u-o.position.x,v=f-o.position.z;if((g*x+v*p)/Math.hypot(g,v)>.5&&a.lineOfSight(o.position.x,o.position.z,u,f))continue}return{x:u,z:f}}}return null}witness(e,t,i){const n=this.game.grid;let s=null,a=1/0;for(const o of this.list){if(o.dead||o.cop||o.inVehicle)continue;const l=Re(o.x,o.z,t,i);l>40||n.lineOfSight(o.x,o.z,t,i)&&((o.state==="wander"||o.state==="idle")&&(o.state="flee",o.threat={x:t,z:i},o.timer=se.range(6,12)),l<a&&o.state!=="hands"&&(a=l,s=o))}return s&&this.game.police.wanted<e?(s.state="phone",s.timer=2.5,s.crimeSeverity=e,s.crimeX=t,s.crimeZ=i,s):null}aimedAt(e){e.dead||e.cop||(e.state!=="hands"?(e.state="hands",e.timer=5):e.timer=Math.max(e.timer,2))}update(e){const t=this.game,i=t.player,n=i.x,s=i.z,a=t.sky.night,o=Math.round(this.target*(1-a*.55));this.spawnCd-=e;const l=this.list.filter(h=>!h.cop&&!h.dead&&!h.inVehicle).length;if(this.spawnCd<=0&&l<o&&!t.interior){this.spawnCd=.15;const h=this.findSpawn(n,s,35,110);h&&this.spawnCiv(h.x,h.z)}for(let h=this.list.length-1;h>=0;h--){const u=this.list[h];if(u.removed){this.list.splice(h,1);continue}if(u.managed)continue;const f=Re(u.x,u.z,n,s),d=f>150&&!u.persistent&&!u.inVehicle,m=u.dead&&u.deadTime>40&&f>30;if(d||m){u.remove(),this.list.splice(h,1);continue}f>120&&!u.cop&&!u.persistent||u.update(e)}const c=this.list.filter(h=>!h.dead&&!h.inVehicle&&Math.abs(h.x-n)<40&&Math.abs(h.z-s)<40);for(let h=0;h<c.length;h++)for(let u=h+1;u<c.length;u++){const f=c[h],d=c[u],m=d.x-f.x,x=d.z-f.z,p=m*m+x*x;if(p>.49||p<1e-6)continue;const g=Math.sqrt(p),v=(.7-g)/2,y=m/g,M=x/g;t.grid.blocked(f.x-y*v,f.z-M*v)||(f.x-=y*v,f.z-=M*v),t.grid.blocked(d.x+y*v,d.z+M*v)||(d.x+=y*v,d.z+=M*v)}}nearestTo(e,t,i,n=()=>!0){let s=null,a=i;for(const o of this.list){if(o.inVehicle||!n(o))continue;const l=Re(o.x,o.z,e,t);l<a&&(a=l,s=o)}return s}}const Vv=["citadine","citadine","berline","berline","berline","utilitaire","taxi","sportive","scooter"];class Ma{constructor(e,t={}){this.v=e,this.cruise=t.cruise??se.range(9,12.5),this.mode=t.mode||"cruise",this.turnBias=0,this.biasT=0,this.stuckT=0,this.reverseT=0,this.hornCd=0,this.path=null,this.pathT=0,this.target=null}roadHeading(e,t=!0){const i=this.v,n=l=>t?l!==te.ROAD:e.constructor.blocks(l);let s=i.heading,a=-1/0;const o=this.mode==="cruise"||this.mode==="follow";for(let l=-6;l<=6;l++){const c=l*.2,h=i.heading+c,u=Math.sin(h),f=Math.cos(h),d=e.rayDistance(i.x,i.z,u,f,28,1,n);let m=d-Math.abs(c)*6+this.turnBias*c*10;d>=27&&Math.abs(c)>.9&&(m+=this.turnBias!==0&&Math.sign(c)===Math.sign(this.turnBias)?12:0),m>a&&(a=m,s=h)}if(o){const l=-Math.cos(i.heading),c=Math.sin(i.heading),h=e.rayDistance(i.x,i.z,l,c,10,.5,n),u=e.rayDistance(i.x,i.z,-l,-c,10,.5,n);h+u>5&&(s-=gi((h-2.4)*.07,-.2,.2))}return s}pathHeading(){const e=this.v;if(!this.path||this.path.length===0)return null;for(;this.path.length>1&&Re(e.x,e.z,this.path[0].x,this.path[0].z)<6;)this.path.shift();const t=this.path[0];return Math.atan2(t.x-e.x,t.z-e.z)}drive(e,t){const i=this.v,n=t.grid;if(i.dead){i.physics(e,{throttle:0,steer:0,handbrake:!0},n);return}this.biasT-=e,this.biasT<=0&&(this.biasT=se.range(2,6),this.turnBias=se.pick([-1,0,0,1])),this.hornCd-=e;let s,a=this.cruise;if(this.mode==="stop"){i.physics(e,{throttle:0,steer:0,handbrake:!0},n);return}if(this.mode==="follow"&&this.target){this.pathT-=e;const h=this.target.x,u=this.target.z,f=Re(i.x,i.z,h,u);this.pathT<=0&&(this.pathT=f>60?1.5:.8,this.path=n.findPath(i.x,i.z,h,u,25e3,1.3)),f<30&&n.clearPath(i.x,i.z,h,u,1.1)?s=Math.atan2(h-i.x,u-i.z):s=this.pathHeading()??this.roadHeading(n,!1),a=this.cruise,Math.abs(vs(s-i.heading))>.8&&(a=Math.min(a,9))}else{if(s=this.roadHeading(n,!0),(this.mode==="panic"||this.mode==="flee")&&(a=this.cruise*1.7),n.type(i.x,i.z)!==te.ROAD){const m=n.findNearest(i.x,i.z,x=>x===te.ROAD,12);m&&(s=Math.atan2(m.x-i.x,m.z-i.z))}const h=Math.abs(vs(s-i.heading));a*=gi(1.2-h*1.3,.35,1);const u=Math.sin(i.heading),f=Math.cos(i.heading),d=n.rayDistance(i.x,i.z,u,f,20,1);if(d<10&&(a=Math.min(a,d*.6)),this.mode!=="panic"&&this.mode!=="flee"){let m=1/0,x=null;const p=(g,v,y,M)=>{const S=g-i.x,T=v-i.z,_=S*u+T*f;if(_<0||_>16)return;Math.abs(S*f-T*u)<y&&_<m&&(m=_,x=M)};for(const g of t.vehicles)g!==i&&p(g.x,g.z,1.9,g);for(const g of t.peds.list)!g.dead&&!g.inVehicle&&p(g.x,g.z,1.4,g);t.player.vehicle||p(t.player.x,t.player.z,1.4,t.player),x&&(a=Math.min(a,Math.max(0,(m-i.halfL-3)*.8)),(x===t.player||x===t.player.vehicle)&&m<8&&this.hornCd<=0&&i.speed<1&&(this.hornCd=se.range(3,6),Re(i.x,i.z,t.player.x,t.player.z)<30&&t.audio.horn()))}}let o=gi(vs(s-i.heading)*2.2,-1,1),l;const c=i.forwardSpeed;if(c<a-.5?l=1:c>a+1.5?l=-.7:l=.15,this.reverseT>0)this.reverseT-=e,l=-1,o=-o;else if(a>2){if(this.stuckT+=e,this.anchor||(this.anchor={x:i.x,z:i.z}),this.stuckT>1.8){const h=Re(i.x,i.z,this.anchor.x,this.anchor.z);this.anchor={x:i.x,z:i.z},this.stuckT=0,h<2?(this.reverseT=1.3,this.turnBias=se.pick([-1,1]),this.stuckCount=(this.stuckCount||0)+1):this.stuckCount=0}}else this.stuckT=0,this.anchor=null;i.physics(e,{throttle:l,steer:o,handbrake:!1},n)}}class Wv{constructor(e){this.game=e,this.target=22,this.spawnCd=0,this.parkedDone=!1}roadDir(e,t){const i=this.game.grid;let n=0,s=-1;for(let a=0;a<16;a++){const o=a/16*Math.PI*2,l=i.rayDistance(e,t,Math.sin(o),Math.cos(o),40,1,c=>c!==te.ROAD);l>s&&(s=l,n=o)}return n}spawnTraffic(e,t,i=null){const n=this.game,s=this.roadDir(e,t),a=new bs(i||se.pick(Vv),e,t,s),o=-Math.cos(s),l=Math.sin(s),c=n.grid.rayDistance(e,t,o,l,8,.5,f=>f!==te.ROAD);if(c>2.5&&(a.x+=o*(c-2.2),a.z+=l*(c-2.2)),a.samplePoints().some(f=>n.grid.blocked(f.x,f.z))||n.vehicles.some(f=>Re(f.x,f.z,a.x,a.z)<7))return null;a.ai=new Ma(a);const h=new Un(n,a.x,a.z);h.inVehicle=a,a.driver=h,n.peds.list.push(h),n.addVehicle(a);const u=a.def.maxSpeed>0?a.ai.cruise*.8:0;return a.vx=Math.sin(s)*u,a.vz=Math.cos(s)*u,a.sync(),a}placeParked(){const e=this.game,t=e.grid,i=[];for(let s=4;s<t.h-4;s+=3)for(let a=4;a<t.w-4;a+=3){const o=s*t.w+a;if(t.cells[o]!==te.ROAD)continue;const l=t.distEdge[o];l<1.2||l>1.8||i.push({x:t.cx(a),z:t.cz(s)})}let n=0;for(let s=0;s<400&&n<34;s++){const a=se.pick(i);let o=!1;for(let f=2;f<9;f++)(t.distE(a.x+f,a.z)>5||t.distE(a.x-f,a.z)>5||t.distE(a.x,a.z+f)>5||t.distE(a.x,a.z-f)>5)&&(o=!0);if(!o||e.vehicles.some(f=>Re(f.x,f.z,a.x,a.z)<9))continue;const l=t.distE(a.x+1,a.z)-t.distE(a.x-1,a.z),c=t.distE(a.x,a.z+1)-t.distE(a.x,a.z-1),h=Math.atan2(c,-l)+(se()<.5?0:Math.PI),u=new bs(se.pick(["citadine","citadine","berline","utilitaire","sportive","scooter"]),a.x,a.z,h);u.samplePoints().some(f=>t.blocked(f.x,f.z))||(u.parked=!0,e.addVehicle(u),n++)}}update(e){const t=this.game,i=t.player;this.parkedDone||(this.placeParked(),this.parkedDone=!0);const n=i.x,s=i.z,a=t.sky.night,o=Math.round(this.target*(1-a*.4));let l=0;for(const c of t.vehicles)c.ai&&!c.police&&!c.mission&&c.ai.mode!=="stop"&&l++;if(this.spawnCd-=e,l<o&&this.spawnCd<=0){this.spawnCd=.25;for(let c=0;c<10;c++){const h=se()*Math.PI*2,u=se.range(60,150),f=n+Math.sin(h)*u,d=s+Math.cos(h)*u;if(t.grid.type(f,d)!==te.ROAD||t.grid.distE(f,d)<2)continue;const m=t.camera.position;if(!(u<100&&t.grid.lineOfSight(m.x,m.z,f,d))&&this.spawnTraffic(f,d))break}}for(const c of t.vehicles){if(!c.ai||c.police||c.isPolice||(c.driver&&c.driver.dead&&(c.ai.mode="stop"),!c.driver))continue;const h=Re(c.x,c.z,n,s);if(h>170&&!c.mission){t.removeVehicle(c);continue}h>130&&!c.mission||c.ai.drive(e,t)}for(const c of t.vehicles)c.driver||c.mission||c===t.player.lastVehicle||c.police||!c.parked&&Re(c.x,c.z,n,s)>200&&t.removeVehicle(c)}panic(e,t,i=40){for(const n of this.game.vehicles)!n.ai||n.police||!n.driver||n.mission||Re(n.x,n.z,e,t)<i&&(n.ai.mode="panic",n.ai.cruise=Math.max(n.ai.cruise,14))}}const Xv=[0,1,2,3,4,5],qv=[0,0,.18,.26,.34,.42];class Kv{constructor(e){this.game=e,this.wanted=0,this.seen=!1,this.lastSeen=null,this.evade=0,this.units=[],this.cops=[],this.spawnCd=0,this.arrest=0,this.heli=null,this.sirenLevel=0,this.crimeCd=0}get evadeNeeded(){return 9+this.wanted*3}setWanted(e,t,i){e=gi(Math.round(e),0,5),e>this.wanted&&(this.game.audio.star(),this.lastSeen={x:t??this.game.player.x,z:i??this.game.player.z},this.evade=0),this.wanted=e,e===0&&this.clear()}clear(){this.wanted=0,this.evade=0,this.arrest=0;for(const e of this.units)e.ai&&(e.ai.mode="cruise",e.siren=!1,e.leaving=!0);for(const e of this.cops)e.leaving=!0}crime(e,t,i,n=""){const s=this.game;s.traffic.panic(t,i,35),n==="shot"&&s.peds.witness(1,t,i);const a=this.cops.some(l=>!l.dead&&Re(l.x,l.z,t,i)<45&&s.grid.lineOfSight(l.x,l.z,t,i))||this.units.some(l=>!l.dead&&Re(l.x,l.z,t,i)<50&&s.grid.lineOfSight(l.x,l.z,t,i));let o=e;this.wanted>0&&e>=2&&(o=Math.max(this.wanted+(e>=3?1:0),e)),a||this.wanted>0&&this.seen?(o>this.wanted?this.setWanted(o,t,i):this.wanted>0&&e>=3&&this.crimeCd<=0&&(this.crimeCd=6,this.setWanted(Math.min(5,this.wanted+1),t,i)),this.lastSeen={x:t,z:i},this.evade=0):n!=="shot"&&s.peds.witness(o,t,i)}report(e,t,i){e>this.wanted?this.setWanted(e,t,i):this.lastSeen={x:t,z:i}}spawnUnit(){const e=this.game,t=e.player,i=e.grid;for(let n=0;n<25;n++){const s=se()*Math.PI*2,a=se.range(75,140),o=t.x+Math.sin(s)*a,l=t.z+Math.cos(s)*a;if(i.type(o,l)!==te.ROAD||i.distE(o,l)<2||e.vehicles.some(u=>Re(u.x,u.z,o,l)<8))continue;const c=Math.atan2(t.x-o,t.z-l),h=new bs("police",o,l,c);if(!h.samplePoints().some(u=>i.blocked(u.x,u.z))){h.police=!0,h.siren=!0,h.ai=new Ma(h,{mode:"follow",cruise:18+this.wanted*4}),h.ai.target=this.lastSeen||{x:t.x,z:t.z},h.crew=[];for(let u=0;u<2;u++){const f=new Un(e,o,l,{cop:!0});f.inVehicle=h,f.unit=h,e.peds.list.push(f),h.crew.push(f)}return h.driver=h.crew[0],e.addVehicle(h),this.units.push(h),h}}return null}dismount(e){if(!e.crew)return;e.ai.mode="stop",e.dismounted=!0;let t=1;for(const i of e.crew){if(i.dead)continue;i.inVehicle=null;const n=e.doorPoint(t);t=-t,this.game.grid.blocked(n.x,n.z)||(i.x=n.x,i.z=n.z),i.state="chase",this.cops.push(i)}e.crew=[],e.driver=null}remount(e){e.crew=this.cops.filter(t=>t.unit===e&&!t.dead&&Re(t.x,t.z,e.x,e.z)<4);for(const t of e.crew)t.inVehicle=e,this.cops.splice(this.cops.indexOf(t),1);e.crew.length&&!e.dead&&(e.driver=e.crew[0],e.ai.mode="follow",e.dismounted=!1)}copUpdate(e,t){const i=this.game,n=i.player;e.anim="walk";const s=n.x,a=n.z,o=Re(e.x,e.z,s,a),l=o<60&&i.grid.lineOfSight(e.x,e.z,s,a);if(e.leaving||this.wanted===0){if(e.speed=1.4,e.unit&&!e.unit.dead&&!e.unit.driver){const f=Re(e.x,e.z,e.unit.x,e.unit.z);if(e.heading=si(e.heading,e.steerFree(Math.atan2(e.unit.x-e.x,e.unit.z-e.z),!0),6,t),f<3){e.leaving=!1,this.remount(e.unit);return}}e.move(t,!0);return}if(n.vehicle&&o>25&&e.unit&&!e.unit.dead&&!e.unit.driver&&Re(e.x,e.z,e.unit.x,e.unit.z)<25){e.speed=5.5,e.anim="run",e.heading=si(e.heading,e.steerFree(Math.atan2(e.unit.x-e.x,e.unit.z-e.z),!0),8,t),e.move(t,!0),Re(e.x,e.z,e.unit.x,e.unit.z)<3&&this.remount(e.unit);return}const c=this.wanted>=2&&l&&o<38,h=this.wanted>=2?l?9:1.5:1.2,u=Math.atan2(s-e.x,a-e.z);if(o>h){e.speed=o>12?5.6:3.5,e.anim=c&&o<20?"aim":"run";const f=e.steerFree(u,!0,2);e.heading=si(e.heading,f,8,t),e.move(t,!0)||(e.heading=e.steerFree(e.heading+1,!0))}else e.speed=0,e.heading=si(e.heading,u,10,t),e.anim=c?"aim":"idle";c&&(e.shootCd-=t,e.shootCd<=0&&(e.shootCd=se.range(.7,1.4),e.heading=u,i.weapons.npcShoot(e,n,qv[this.wanted]*(n.vehicle?.7:1)*gi(1.4-o/40,.3,1.2)))),o<1.9&&this.wanted<=2&&(!n.vehicle||n.vehicle.speed<1)&&(this.arrest+=t)}updateHeli(e){var f,d;const t=this.game,i=t.player;if(this.wanted>=4&&!this.heli){const m=new dt,x=new ne({color:1912156,roughness:.5,metalness:.3}),p=new Q(new ae(2.2,2,5),x),g=new Q(new ae(.4,.5,5),x);g.position.set(0,.4,-4.5);const v=new Q(new ae(11,.08,.4),new ne({color:1118481}));v.position.y=1.3;const y=new Q(new ae(2,1.2,1.4),new ne({color:2241348,metalness:.6,roughness:.1}));y.position.set(0,.2,2.6),m.add(p,g,v,y),m.traverse(S=>{S.isMesh&&(S.castShadow=!0)});const M=new Zl(16777215,0,120,.25,.5,1);M.position.set(0,-1,0),m.add(M),t.scene.add(M.target),this.heli={grp:m,rotor:v,spot:M,x:i.x+120,z:i.z+120,y:45,health:600},t.scene.add(m)}if(!this.heli)return;const n=this.heli,s=this.wanted<4,a=s?i.x+400:(((f=this.lastSeen)==null?void 0:f.x)??i.x)+Math.sin(t.time*.3)*18,o=s?i.z+400:(((d=this.lastSeen)==null?void 0:d.z)??i.z)+Math.cos(t.time*.3)*18,l=a-n.x,c=o-n.z,h=Math.hypot(l,c),u=Math.min(h,22)*e;if(h>.1&&(n.x+=l/h*u,n.z+=c/h*u),n.grp.position.set(n.x,n.y+Math.sin(t.time)*.5,n.z),n.grp.rotation.y=Math.atan2(l,c),n.rotor.rotation.y+=e*40,n.spot.intensity=t.sky.night*160,n.spot.target.position.set(i.x,0,i.z),s&&Re(n.x,n.z,i.x,i.z)>300){t.scene.remove(n.grp),t.scene.remove(n.spot.target),this.heli=null;return}this.wanted>=5&&this.seen&&Re(n.x,n.z,i.x,i.z)<70&&(n.cd=(n.cd??2)-e,n.cd<=0&&(n.cd=se.range(1.5,3),t.weapons.npcShoot({x:n.x,z:n.z,y:n.y,heli:!0},i,.2)))}update(e){const t=this.game,i=t.player;if(this.crimeCd-=e,this.seen=!1,this.wanted>0&&!i.hidden){for(const o of this.cops)if(!o.dead&&Re(o.x,o.z,i.x,i.z)<45&&t.grid.lineOfSight(o.x,o.z,i.x,i.z)){this.seen=!0;break}if(!this.seen){for(const o of this.units)if(!o.dead&&o.driver&&Re(o.x,o.z,i.x,i.z)<55&&t.grid.lineOfSight(o.x,o.z,i.x,i.z)){this.seen=!0;break}}!this.seen&&this.heli&&Re(this.heli.x,this.heli.z,i.x,i.z)<75&&t.grid.type(i.x,i.z)!==te.BUILD&&(this.seen=!0)}this.wanted>0&&(this.seen?(this.lastSeen={x:i.x,z:i.z},this.evade=0):(this.evade+=e*(i.traboule>0?2.5:1),this.evade>this.evadeNeeded&&(this.setWanted(0),t.hud.toast("Vous avez semé la police."),t.events.emit("wantedLost"))));const n=Xv[this.wanted],s=this.units.filter(o=>!o.dead&&!o.leaving&&(o.driver||o.dismounted)).length;this.spawnCd-=e,s<n&&this.spawnCd<=0&&(this.spawnCd=3.5,this.spawnUnit());for(let o=this.units.length-1;o>=0;o--){const l=this.units[o],c=Re(l.x,l.z,i.x,i.z);if(l.removed||(l.leaving||l.dead||!l.driver)&&c>120&&l!==i.vehicle){l.removed||t.removeVehicle(l);for(const f of l.crew||[])f.remove();this.units.splice(o,1);continue}if(l===i.vehicle){this.units.splice(o,1),l.police=!1,l.ai=null,l.siren=!1;continue}if(!l.driver||l.dead)continue;if(l.leaving){l.ai.mode="cruise",l.ai.drive(e,t);continue}l.ai.mode="follow",l.ai.cruise=16+this.wanted*4,l.ai.target=this.seen?{x:i.x,z:i.z}:this.lastSeen||{x:i.x,z:i.z};const h=i.vehicle,u=(l.ai.stuckCount||0)>=2&&c<45;c<22&&(!h||h.speed<2)||c<8&&l.speed<1||u&&(!h||h.speed<4)?this.dismount(l):l.ai.drive(e,t)}for(let o=this.cops.length-1;o>=0;o--){const l=this.cops[o];if(l.removed){this.cops.splice(o,1);continue}const c=Re(l.x,l.z,i.x,i.z);(l.dead&&l.deadTime>30||c>110&&(l.leaving||this.wanted===0))&&(l.remove(),this.cops.splice(o,1))}this.cops.some(o=>!o.dead&&Re(o.x,o.z,i.x,i.z)<2.2)||(this.arrest=Math.max(0,this.arrest-e*2)),this.arrest>1.6&&!i.dead&&(this.arrest=0,t.busted()),this.updateHeli(e);let a=1/0;for(const o of this.units)o.siren&&!o.dead&&o.driver&&(a=Math.min(a,Re(o.x,o.z,i.x,i.z)));this.sirenLevel=a<150?1-a/150:0,t.audio.siren(this.sirenLevel,t.time)}reset(){this.clear();const e=this.game;for(const t of this.units)e.removeVehicle(t);for(const t of this.units)for(const i of t.crew||[])i.remove();for(const t of this.cops)t.remove();this.units=[],this.cops=[],this.heli&&(e.scene.remove(this.heli.grp),this.heli=null)}}const la=20;function eu(r=!1){const e=new dt,t=new ne({color:r?16765773:14701978,roughness:r?.25:.6,metalness:r?.8:0,emissive:r?9071120:6950976,emissiveIntensity:.6,flatShading:!0}),i=new Q(new Fn(.28,1),t);e.add(i);for(let n=0;n<10;n++){const s=new Q(new Fn(.08,0),t),a=n*2.4,o=n/10*Math.PI-Math.PI/2;s.position.set(Math.cos(a)*Math.cos(o)*.28,Math.sin(o)*.28,Math.sin(a)*Math.cos(o)*.28),e.add(s)}return e}function Yv(r){switch(r){case"praline":return eu(!1);case"golden":{const e=eu(!0);return e.scale.setScalar(1.6),e}case"cash":return new Q(new ae(.45,.18,.25),new ne({color:4033085,emissive:1923613,emissiveIntensity:.6}));case"crate":{const e=new dt,t=new Q(new ae(.9,.6,.6),new ne({color:10119738,roughness:.9})),i=new Q(new ae(.5,.25,.62),new ne({color:14701978,emissive:6950976,emissiveIntensity:.5}));return e.add(t,i),e}case"briefcase":return new Q(new ae(.5,.38,.14),new ne({color:3810840,emissive:2758152,emissiveIntensity:.5}));case"bag":return new Q(new Fn(.3,1),new ne({color:9076848,emissive:2763280,emissiveIntensity:.5}));case"health":{const e=new dt;e.add(new Q(new ae(.4,.4,.15),new ne({color:16777215,emissive:4473924})));const t=new ne({color:13635600,emissive:8392720});return e.add(new Q(new ae(.28,.08,.17),t),new Q(new ae(.08,.28,.17),t)),e}case"armor":return new Q(new ae(.45,.5,.18),new ne({color:2771594,emissive:1056842,emissiveIntensity:.6}));default:return new Q(new ae(.12,.18,.55),new ne({color:2236962,emissive:4473924,emissiveIntensity:.4}))}}function vl(r){const e=new dt,t=new Wt({color:r,transparent:!0,opacity:.35,depthWrite:!1,side:di}),i=new Q(new tt(1.4,1.4,1.2,24,1,!0),t);i.position.y=.6;const n=new Q(new Ea(1.2,1.45,32),new Wt({color:r,transparent:!0,opacity:.8,side:di}));n.rotation.x=-Math.PI/2,n.position.y=.05;const s=new Q(new Jn(.35,.7,4),new Wt({color:r}));return s.rotation.x=Math.PI,s.position.y=3,e.add(i,n,s),e.userData.arrow=s,e}const Ml={armurerie:{color:16761095,label:"Armurerie"},boulangerie:{color:16761095,label:"Boulangerie"},planque:{color:5025616,label:"Planque"},peinture:{color:2733814,label:"Peinture Express"},garage:{color:16750592,label:"Garage (revente)"}};class $v{constructor(e){this.game=e,this.items=[],this.markers=[],this.pralines=[],this.hints=[]}init(e=[]){const t=this.game,i=t.grid,n=kt(2026),s=[];for(let o=0;o<2e4&&s.length<la;o++){const l=n.range(i.minX+30,i.minX+i.w-30),c=n.range(i.minZ+30,i.minZ+i.h-30),h=i.type(l,c);h!==te.OPEN&&h!==te.PLAZA&&h!==te.GRASS||s.some(u=>Re(u.x,u.z,l,c)<45)||i.distB(l,c)>3&&n()<.7||s.push({x:l,z:c})}s.forEach((o,l)=>{if(e.includes(l))return;const c=this.spawn("praline",o.x,o.z,{index:l});this.pralines.push(c)});for(const[o,l]of Object.entries(Ml)){const c=t.world.pois[o];if(!c)continue;const h=vl(l.color);h.position.set(c.x,0,c.z),t.scene.add(h),this.markers.push({id:o,mesh:h,poi:c})}const a=[["health","boulangerie",4],["armor","planque",-4],["health","hopital",3]];for(const[o,l,c]of a){const h=t.world.pois[l];if(!h)continue;const u=i.findNearest(h.x+c,h.z+c,f=>f===te.OPEN,20);u&&this.spawn(o,u.x,u.z,{respawn:120})}}spawn(e,t,i,n={}){const s=Yv(e);s.position.set(t,.8,i),s.traverse(o=>{o.isMesh&&(o.castShadow=!0)}),this.game.scene.add(s);const a={kind:e,x:t,z:i,mesh:s,data:n,t:se()*6,active:!0};return this.items.push(a),a}remove(e){this.game.scene.remove(e.mesh),this.hints=this.hints.filter(i=>i!==e),e.active=!1;const t=this.items.indexOf(e);t>=0&&this.items.splice(t,1)}dropCash(e,t,i,n){i>0&&this.spawn("cash",e+se.range(-.5,.5),t+se.range(-.5,.5),{amount:i,ttl:45}),n&&this.spawn(n,e+se.range(-.6,.6),t+se.range(-.6,.6),{weapon:n,rounds:12,ttl:45})}collect(e){const t=this.game,i=t.player;switch(e.kind){case"praline":{t.save.pralines.push(e.data.index),this.hints=this.hints.filter(s=>s!==e),t.addMoney(100);const n=t.save.pralines.length;t.hud.toast(`Praline cachée trouvée : ${n} / ${la}  (+100 €)`),n===la&&(t.addMoney(5e3),i.armor=100,i.giveWeapon("smg",128),t.hud.big("TOUTES LES PRALINES !","Bonus : 5 000 €, gilet pare-balles et pistolet-mitrailleur"),t.audio.pass()),t.persist();break}case"cash":t.addMoney(e.data.amount),t.audio.cash();break;case"health":if(i.health>=100)return!1;i.health=Math.min(100,i.health+50),t.hud.toast("+50 santé");break;case"armor":if(i.armor>=100)return!1;i.armor=100,t.hud.toast("Gilet pare-balles");break;case"pistol":case"smg":case"shotgun":i.giveWeapon(e.data.weapon||e.kind,e.data.rounds||12),t.hud.toast(`${Bi[e.data.weapon||e.kind].name} récupéré`);break}if(t.audio.pickup(),t.events.emit("pickup",e),e.data.respawn){const{kind:n,x:s,z:a,data:o}=e;setTimeout(()=>this.spawn(n,s,a,o),o.respawn*1e3)}return!0}nearShop(){const e=this.game.player;for(const t of this.markers){const i=t.id==="peinture"||t.id==="garage"?4.5:2.2;if(Re(e.x,e.z,t.poi.x,t.poi.z)<i)return t}return null}openShop(e){const t=this.game,i=t.player,n=t.hud,s=()=>t.money,a=(o,l)=>()=>s()<o?(n.toast("Pas assez d’argent."),t.audio.fail(),!1):(t.addMoney(-o),l(),t.audio.cash(),!0);if(e==="armurerie"){const o=[];for(const l of[Bi.pistol,Bi.smg,Bi.shotgun])i.hasWeapon(l.id)?o.push({label:`Munitions : ${l.name} (+${l.ammoPack})`,price:l.ammoPrice,action:a(l.ammoPrice,()=>{i.ammo[l.id].reserve+=l.ammoPack})}):o.push({label:l.name,price:l.price,action:a(l.price,()=>i.giveWeapon(l.id,l.clip*2))});o.push({label:"Gilet pare-balles",price:350,action:a(350,()=>{i.armor=100})}),n.shop("L'Arsenal du Rhône","Armes de marques fictives, paiement comptant, aucune question.",o)}else if(e==="boulangerie")n.shop("Boulangerie du Bon Pain","Viennoiseries et douceurs lyonnaises.",[{label:"Tarte à la praline (+60 santé)",price:18,action:a(18,()=>{i.health=Math.min(100,i.health+60)})},{label:"Brioche aux pralines (+30 santé)",price:9,action:a(9,()=>{i.health=Math.min(100,i.health+30)})},{label:"Coussin de Lyon (+10 santé)",price:4,action:a(4,()=>{i.health=Math.min(100,i.health+10)})}]);else if(e==="planque")n.shop("Planque","Votre appartement sous les toits, rue de la République.",[{label:"Sauvegarder la partie",price:0,action:()=>(t.persist(),n.toast("Partie sauvegardée."),!0)},{label:"Dormir 6 heures (santé pleine, sauvegarde)",price:0,action:()=>(t.sky.time=(t.sky.time+6)%24,i.health=100,t.persist(),n.toast("Bien dormi. Partie sauvegardée."),!0)}]);else if(e==="peinture"){const o=i.vehicle;if(!o){n.toast("Venez en voiture pour la repeindre.");return}const l=t.police.wanted>0?300:120;if(t.police.wanted>0&&t.police.seen){n.toast("Les policiers vous voient : semez-les d’abord !");return}if(s()<l){n.toast(`Il faut ${Ei(l)}.`);return}t.addMoney(-l),t.hud.fade(.6,()=>{const c=new xe().setHSL(se(),.6,.45);o.bodyMat.color.copy(c),t.police.wanted>0?(t.police.setWanted(0),t.hud.toast("Nouvelle couleur, nouvelle plaque : la police perd votre trace.")):t.hud.toast("Voiture repeinte."),o.health=Math.max(o.health,o.maxHealth*.8)})}else if(e==="garage"){const o=i.vehicle;if(!o){n.toast("Le garage rachète les voitures… venez avec une voiture.");return}const c=Math.round(({citadine:300,berline:600,sportive:1600,utilitaire:500,police:900,taxi:500,scooter:150,fourgon:2e3}[o.type]||300)*(.3+.7*o.health/o.maxHealth));n.shop("Garage Gerland","On rachète, on ne pose pas de questions.",[{label:`Vendre ${o.def.name} (${Math.round(100*o.health/o.maxHealth)} %)`,price:-c,action:()=>o.mission?(n.toast("Ce véhicule est attendu ailleurs."),!1):(i.exitVehicle(!0),t.removeVehicle(o),t.addMoney(c),t.audio.cash(),!0)}])}}update(e){const t=this.game,i=t.player;for(let s=this.items.length-1;s>=0;s--){const a=this.items[s];if(a.t+=e,a.mesh.rotation.y+=e*1.8,a.mesh.position.y=.8+Math.sin(a.t*2.5)*.15,a.data.ttl!==void 0&&(a.data.ttl-=e,a.data.ttl<=0)){this.remove(a);continue}const o=Re(i.x,i.z,a.x,a.z),l=i.vehicle?2.4:1.3,c=a.kind==="praline"||a.kind==="cash"||a.kind==="health"||a.kind==="armor";!i.dead&&o<l&&(c||!i.vehicle)&&this.collect(a)!==!1&&this.remove(a)}for(const s of this.markers)s.mesh.userData.arrow.position.y=3+Math.sin(t.time*3)*.2,s.mesh.userData.arrow.rotation.y+=e*2,s.mesh.visible=Re(i.x,i.z,s.poi.x,s.poi.z)<160;const n=this.nearShop();if(n&&!i.dead){const s=Ml[n.id].label;t.hud.help(`E : ${s}`),t.input.hit("KeyE")&&this.openShop(n.id)}}}const At="Tatie Rose",Ki=r=>({type:"dialog",start(e){e.d.line=-1,e.d.t=0},update(e,t,i){if(e.d.t-=t,e.d.t<=0||i.input.hit("Enter")||i.input.hit("Space")){if(e.d.line++,e.d.line>=r.length)return i.hud.subtitle(null),!0;const[n,s]=r[e.d.line];i.hud.subtitle(n,s),e.d.t=2.2+s.length*.045}return!1}}),yl=(r,e)=>typeof e=="string"?r.world.pois[e]:typeof e=="function"?e(r):e,Yi=(r,e,t={})=>({type:"goto",text:e,start(i,n){i.setBlip(yl(n,r),t.radius??3)},update(i,n,s){const a=yl(s,r),o=s.player;if(t.vehicle===!0&&!o.vehicle)return s.hud.objective(t.needCar||"Il vous faut un véhicule."),!1;if(t.vehicleRef&&o.vehicle!==i.d[t.vehicleRef])return s.hud.objective("Retournez dans le véhicule de la mission."),i.setBlip(i.d[t.vehicleRef],2),!1;t.onFoot&&o.vehicle?s.hud.objective(e+" (à pied)"):s.hud.objective(e),i.setBlip(a,t.radius??3);const l=(t.radius??3)+(o.vehicle?2:0);return Re(o.x,o.z,a.x,a.z)<l&&(!t.onFoot||!o.vehicle)?o.vehicle&&t.stop!==!1&&o.vehicle.speed>6?(s.hud.objective("Arrêtez-vous."),!1):!0:!1}}),tu=(r,e=null)=>({type:"steal",start(t){t.clearBlip()},update(t,i,n){return n.hud.objective(r),e&&t.d[e]&&t.setBlip(t.d[e],2),e?n.player.vehicle===t.d[e]:!!n.player.vehicle}}),Zr=(r,e,t,i)=>({type:"pickup",start(n,s){const a=yl(s,e),o=s.grid.findNearest(a.x,a.z,l=>l===te.OPEN||l===te.PLAZA||l===te.ROAD,12)||a;n.d[i]=s.pickups.spawn(r,o.x,o.z,{mission:!0}),n.own(n.d[i])},update(n,s,a){const o=n.d[i];return a.hud.objective(t+(a.player.vehicle?" (à pied)":"")),n.setBlip(o,1.5),!o.active}}),Zv=r=>({type:"instant",start(e,t){t.police.setWanted(Math.max(t.police.wanted,r))},update:()=>!0}),Mo=(r="Semez la police.")=>({type:"lose",start(e){e.clearBlip()},update(e,t,i){return i.hud.objective(r),i.police.wanted===0}}),fi=r=>({type:"custom",...r}),In=[{id:"m1",title:"Les pralines de Tatie",reward:500,steps:[Ki([[At,"Nicolito ! Te voilà enfin. Tu sais ce qu’ils ont fait, les Sucrerouge ?"],[At,"Ils ont racheté toutes les pralines de Lyon. Toutes ! Plus une seule pour mes tartes."],[At,"Une caisse m’attend à l’entrepôt du quai, côté Rhône. Prends une voiture et ramène-la-moi."]]),tu("Trouvez une voiture : approchez-vous et appuyez sur F."),Yi("entrepot","Allez à l’entrepôt du quai.",{vehicle:!0,needCar:"Trouvez une voiture."}),Zr("crate","entrepot","Récupérez la caisse de pralines.","crate"),Yi("tatie","Rapportez la caisse à Tatie Rose.",{radius:3}),Ki([[At,"Magnifique ! Ça sent déjà la tarte. Reviens me voir, j’aurai encore besoin de toi."]])]},{id:"m2",title:"Vitrine rose",reward:1500,steps:[fi({start(r,e){e.player.hasWeapon("pistol")||(e.player.giveWeapon("pistol",36),e.hud.toast("Tatie vous glisse son vieux pistolet « Gone 9 »."))},update:()=>!0}),Ki([[At,"La Maison Sucrerouge, vers Bellecour. Leur caisse déborde, et la recette de leurs pralines dort dans le tiroir."],[At,"Montre ton pistolet à la vendeuse, prends la caisse et la première page de la recette."],[At,"Personne n’est blessé, compris ? Et si la police s’en mêle, pense aux traboules."]]),fi({start(r,e){const t=e.world.pois.sucrerouge,i=new Un(e,t.x+t.nx*1.2,t.z+t.nz*1.2,{persistent:!0,outfit:{skin:15845797,hair:9071164,top:11342935,bottom:2236962,shoes:1118481,hat:null}});i.state="idle",i.heading=Math.atan2(t.nx,t.nz),e.peds.list.push(i),r.d.clerk=i,r.own(i)},update:()=>!0}),Yi("sucrerouge","Allez à la Maison Sucrerouge.",{onFoot:!0,radius:6}),fi({start(r){r.d.hold=0},update(r,e,t){const i=r.d.clerk,n=t.player;if(r.setBlip(i,1),i.dead||r.d.hold>=3.5)return t.hud.progress(null),t.pickups.dropCash(i.x,i.z,0),r.d.bagAt={x:i.x-t.world.pois.sucrerouge.nx*.2,z:i.z-t.world.pois.sucrerouge.nz*.2},i.dead||(i.state="cower",i.timer=30),t.police.setWanted(i.dead?3:2,i.x,i.z),!0;const s=Re(n.x,n.z,i.x,i.z),a=Math.abs(Math.atan2(Math.sin(Math.atan2(i.x-n.x,i.z-n.z)-n.heading),Math.cos(Math.atan2(i.x-n.x,i.z-n.z)-n.heading)));return!n.vehicle&&n.weapon!=="fists"&&t.input.aiming()&&s<12&&(a<.35||n.aimTarget&&n.aimTarget.target===i)&&(r.d.hold+=e,i.state="hands",i.timer=3),t.hud.objective(n.weapon==="fists"?"Sortez une arme (molette ou 2) puis visez la vendeuse (clic droit).":"Braquez la vendeuse : visez-la (clic droit) sans tirer."),t.hud.progress("Braquage",r.d.hold/3.5),!1}}),Zr("bag",r=>r.missions.active.d.bagAt,"Ramassez la caisse et la page de recette.","bag"),fi({start(r,e){e.addMoney(800),e.hud.toast("+800 € de la caisse")},update:()=>!0}),Mo("Semez la police (astuce : une traboule, touche E devant une porte « Traboule »)."),Yi("tatie","Retournez chez Tatie Rose."),Ki([[At,"La première page ! « Amandes, noisettes, sucre cuit au cuivre… » Il nous manque la suite."]])]},{id:"m3",title:"Livraison express",reward:2e3,steps:[Ki([[At,"Avec cette page, j’ai sorti une fournée de tartes à la praline. Trois clients attendent."],[At,"L’utilitaire est garé juste là. Doucement : si tu le cabosses, les tartes sont fichues."],[At,"Tu as 3 minutes 30. Les tartes, ça se mange tiède."]]),fi({start(r,e){const t=e.world.pois.tatie,i=e.grid.findNearest(t.x,t.z,(s,a,o)=>s===te.ROAD&&e.grid.distEdge[o*e.grid.w+a]>=2.5,60),n=new bs("utilitaire",i.x,i.z,e.traffic.roadDir(i.x,i.z),15921906);n.mission=!0,e.addVehicle(n),r.d.van=n,r.own(n)},update:()=>!0}),tu("Montez dans l’utilitaire de Tatie Rose.","van"),fi({start(r,e){r.d.deadline=e.time+210},update:()=>!0}),Yi("boulangerie","Livrez la Boulangerie du Bon Pain.",{vehicleRef:"van"}),fi({start(r,e){e.addMoney(150),e.hud.toast("Livraison 1/3 : +150 €")},update:()=>!0}),Yi("armurerie","Livrez l’Arsenal du Rhône (même les armuriers aiment les tartes).",{vehicleRef:"van"}),fi({start(r,e){e.addMoney(150),e.hud.toast("Livraison 2/3 : +150 €")},update:()=>!0}),Yi("hopital","Livrez l’hôpital (pour le moral des infirmières).",{vehicleRef:"van"}),fi({start(r,e){e.addMoney(150),e.hud.toast("Livraison 3/3 : +150 €"),r.d.deadline=null},update:()=>!0}),Yi("tatie","Ramenez l’utilitaire chez Tatie Rose.",{vehicleRef:"van"}),Ki([[At,"Tout le monde en redemande ! Les Sucrerouge doivent être verts de rage."]])],check(r,e){const t=r.d.van;return t&&(t.dead||t.health<t.maxHealth*.4)?"Les tartes sont écrasées !":r.d.deadline&&e.time>r.d.deadline?"Trop tard : les tartes ont refroidi.":(r.d.deadline&&e.hud.timer(r.d.deadline-e.time),t&&r.step>=3&&t.health<t.maxHealth&&e.hud.progress("État des tartes",(t.health/t.maxHealth-.4)/.6),null)}},{id:"m4",title:"Le coursier",reward:2500,steps:[Ki([[At,"Les Sucrerouge font porter la deuxième page de la recette par un coursier en scooter."],[At,"Il vient de passer. Arrête-le et récupère la mallette, tous les moyens sont bons."]]),fi({start(r,e){const t=e.player;let i=null;for(let a=0;a<60&&!i;a++){const o=se()*Math.PI*2,l=se.range(45,80),c=t.x+Math.sin(o)*l,h=t.z+Math.cos(o)*l;e.grid.type(c,h)===te.ROAD&&e.grid.distE(c,h)>=2&&(i={x:c,z:h})}i=i||e.grid.findNearest(t.x,t.z,a=>a===te.ROAD,80);const n=new bs("scooter",i.x,i.z,e.traffic.roadDir(i.x,i.z),11342935);n.mission=!0,n.ai=new Ma(n,{mode:"flee",cruise:13});const s=new Un(e,n.x,n.z,{persistent:!0,outfit:{skin:14724231,hair:1118481,top:11342935,bottom:2236962,shoes:1118481,hat:11342935}});s.inVehicle=n,n.driver=s,e.peds.list.push(s),e.addVehicle(n),r.d.scooter=n,r.d.courier=s,r.own(n),r.own(s)},update:()=>!0}),fi({update(r,e,t){const i=r.d.scooter,n=r.d.courier;return r.setBlip(i,2),t.hud.objective("Arrêtez le coursier Sucrerouge (tirez ou percutez son scooter)."),i.health<i.maxHealth*.55||n.dead||i.dead||n.inVehicle!==i?(n.inVehicle===i&&!n.dead&&(n.inVehicle=null,n.x=i.x+1.5,n.z=i.z,n.state="flee",n.threat={x:t.player.x,z:t.player.z},n.timer=20),i.driver=null,i.ai=null,r.d.caseAt={x:i.x,z:i.z},t.police.setWanted(Math.max(t.police.wanted,2),i.x,i.z),!0):!1}}),Zr("briefcase",r=>r.missions.active.d.caseAt,"Ramassez la mallette.","case"),Mo(),Yi("tatie","Rapportez la mallette à Tatie Rose."),Ki([[At,"Deuxième page : « …puis enrober deux fois, et colorer au rose de Lyon. » Il ne manque plus que le secret final."]])],check(r,e){const t=r.d.scooter;return t&&r.step===2&&Re(t.x,t.z,e.player.x,e.player.z)>260?"Le coursier vous a semé.":null}},{id:"m5",title:"Le casse du fourgon",reward:1e4,steps:[Ki([[At,"Le grand jour. Le fourgon blindé Sucrerouge transporte la Praline d’Or… et la recette complète."],[At,"Il fait le tour de la Presqu’île. Il faudra de la puissance de feu : passe à l’armurerie si besoin."],[At,"Fais-le sauter, prends la Praline d’Or et file à ta planque. Après ça, Lyon retrouvera ses pralines."]]),fi({start(r,e){const t=e.player;let i=null;for(let a=0;a<200;a++){const o=se()*Math.PI*2,l=se.range(110,170),c=t.x+Math.sin(o)*l,h=t.z+Math.cos(o)*l;if(e.grid.type(c,h)===te.ROAD&&e.grid.distE(c,h)>=3){i={x:c,z:h};break}}i=i||e.grid.findNearest(t.x+120,t.z,a=>a===te.ROAD,120);const n=new bs("fourgon",i.x,i.z,e.traffic.roadDir(i.x,i.z));n.mission=!0,n.ai=new Ma(n,{mode:"cruise",cruise:10});const s=new Un(e,n.x,n.z,{persistent:!0,cop:!1});s.inVehicle=n,n.driver=s,e.peds.list.push(s),e.addVehicle(n),r.d.van=n,r.own(n),r.own(s),r.d.attacked=!1,r.d.offShot=e.events.on("vehicleShot",a=>{a===n&&!r.d.attacked&&(r.d.attacked=!0,n.ai.mode="flee",n.ai.cruise=14,e.police.setWanted(Math.max(3,e.police.wanted),n.x,n.z))})},update:()=>!0}),fi({update(r,e,t){const i=r.d.van;if(r.setBlip(i,2.5),t.hud.objective(r.d.attacked?"Détruisez le fourgon blindé !":"Trouvez et détruisez le fourgon blindé Sucrerouge."),t.hud.progress("Blindage",i.health/i.maxHealth),i.health<=i.maxHealth*.2&&!r.d.attacked&&(r.d.attacked=!0,t.police.setWanted(3,i.x,i.z)),i.health<=0){if(t.hud.progress(null),i.driver&&i.driver!=="player"){const n=i.driver;n.inVehicle=null,n.x=i.x+2,n.z=i.z,n.state="flee",n.threat={x:i.x,z:i.z},n.timer=20,i.driver=null}return i.ai=null,r.d.goldAt={x:i.x+Math.sin(i.heading+1.6)*3,z:i.z+Math.cos(i.heading+1.6)*3},!0}return!1}}),Zr("golden",r=>r.missions.active.d.goldAt,"Ramassez la Praline d’Or !","gold"),Zv(4),Mo("Semez la police : quatre étoiles, un hélicoptère vous survole !"),Yi("planque","Rentrez à votre planque."),Ki([[At,"La Praline d’Or… et la recette complète ! Nicolito, tu es un héros de la gastronomie lyonnaise."],[At,"Demain, toutes les boulangeries de la ville auront des pralines. Et les Sucrerouge ? Ruinés."]])],finale:!0}];class Jv{constructor(e){this.game=e,this.index=0,this.active=null,this.blip=null,this.giverMarker=null,this.blipMarker=vl(14701978),this.blipMarker.visible=!1,e.scene.add(this.blipMarker)}init(e){this.index=e;const t=this.game;this.giverMarker=vl(14701978);const i=t.world.pois.tatie;this.giverMarker.position.set(i.x,0,i.z),t.scene.add(this.giverMarker)}get giver(){return this.game.world.pois.tatie}start(e){const t=In[e],i=this.game;this.active={def:t,step:-1,d:{},owned:[],setBlip:(n,s=3)=>{this.blip=n?{x:n.x,z:n.z,r:s}:null},clearBlip:()=>{this.blip=null},own:n=>this.active.owned.push(n)},i.hud.big(t.title,`Mission ${e+1} / ${In.length}`,3),this.next()}next(){const e=this.active,t=this.game;if(e.step++,t.hud.progress(null),e.step>=e.def.steps.length){this.complete();return}const i=e.def.steps[e.step];i.start&&i.start(e,t)}cleanup(e=!1){const t=this.active,i=this.game;if(t){t.d.offShot&&t.d.offShot();for(const n of t.owned){if(n.kind!==void 0&&n.mesh){n.active&&i.pickups.remove(n);continue}if(n.def){n.mission=!1,!e&&n!==i.player.vehicle&&i.removeVehicle(n);continue}n.h&&(n.persistent=!1,!e&&!n.inVehicle&&n.remove())}i.hud.subtitle(null),i.hud.progress(null),i.hud.timer(null),i.hud.objective(""),this.blip=null,this.active=null}}complete(){const e=this.active,t=this.game,i=e.def;this.cleanup(!0),this.index=Math.max(this.index,In.indexOf(i)+1),t.addMoney(i.reward),t.audio.pass(),t.hud.big("MISSION RÉUSSIE",`${i.title} · +${i.reward.toLocaleString("fr-FR")} €`,4),t.persist(),i.finale&&setTimeout(()=>t.hud.credits(t),4500)}fail(e){const t=this.game;this.active&&(t.audio.fail(),t.hud.big("MISSION ÉCHOUÉE",e,4),this.cleanup(!1))}update(e){const t=this.game,i=t.player,n=!this.active&&this.index<In.length;if(this.giverMarker.visible=n,n){this.giverMarker.userData.arrow.rotation.y+=e*2;const o=this.giver;Re(i.x,i.z,o.x,o.z)<2.5&&!i.vehicle&&!i.dead&&(t.police.wanted>0?t.hud.help("Semez d’abord la police avant de voir Tatie Rose."):(t.hud.help(`E : mission « ${In[this.index].title} »`),t.input.hit("KeyE")&&this.start(this.index)))}const s=this.active;if(s){const o=s.def;if(o.check){const c=o.check(s,t);if(c){this.fail(c);return}}const l=o.steps[s.step];l&&l.update(s,e,t)&&this.next()}const a=this.blip;if(a&&this.active){this.blipMarker.visible=!0,this.blipMarker.position.set(a.x,0,a.z);const o=Math.max(.6,a.r/1.4);this.blipMarker.scale.set(o,1,o),this.blipMarker.userData.arrow.rotation.y+=e*2}else this.blipMarker.visible=!1}}class Qv{constructor(e){this.scene=e,this.items=[],this.puffGeo=new Fn(.5,0),this.sparkGeo=new ae(.06,.06,.06),this.flash=new va(16760944,0,12,2),e.add(this.flash),this.flashT=0,this.boom=new va(16744496,0,40,2),e.add(this.boom),this.boomT=0}add(e,t,i){this.scene.add(e),this.items.push({obj:e,life:t,max:t,update:i})}tracer(e,t,i=16771488){const n=new Tt().setFromPoints([e.clone(),t.clone()]),s=new ql({color:i,transparent:!0,opacity:.9}),a=new wa(n,s);this.add(a,.07,(o,l)=>{s.opacity=l*.9})}muzzle(e){this.flash.position.copy(e),this.flash.intensity=30,this.flashT=.05}sparks(e,t=16765562,i=6){for(let n=0;n<i;n++){const s=new Q(this.sparkGeo,new Wt({color:t}));s.position.copy(e);const a=new I(se.range(-3,3),se.range(1,4),se.range(-3,3));this.add(s,.35,(o,l,c)=>{a.y-=12*c,s.position.addScaledVector(a,c),s.scale.setScalar(l)})}}blood(e){this.sparks(e,9048080,5)}smoke(e,t=.4,i=1){const n=new ne({color:new xe(t,t,t),transparent:!0,opacity:.55,depthWrite:!1,roughness:1}),s=new Q(this.puffGeo,n);s.position.copy(e);const a=se.range(1.2,2.4),o=new I(se.range(-.4,.4),0,se.range(-.4,.4));this.add(s,1.8,(l,c,h)=>{s.position.y+=a*h,s.position.addScaledVector(o,h),s.scale.setScalar(i*(.6+(1-c)*2.2)),n.opacity=.55*c})}fire(e){const t=new Wt({color:se()<.5?16742938:16761402,transparent:!0,opacity:.9,depthWrite:!1}),i=new Q(this.puffGeo,t);i.position.copy(e),this.add(i,.6,(n,s,a)=>{i.position.y+=2.5*a,i.scale.setScalar(.4+s*.8),t.opacity=s})}explosion(e){const t=new Wt({color:16752704,transparent:!0,opacity:1,depthWrite:!1}),i=new Q(new Qt(1,16,12),t);i.position.copy(e),this.add(i,.7,(n,s)=>{i.scale.setScalar(1+(1-s)*7),t.opacity=s});for(let n=0;n<12;n++)this.smoke(e.clone().add(new I(se.range(-2,2),se.range(0,2),se.range(-2,2))),.15,2);this.sparks(e,16756800,20),this.boom.position.copy(e).setY(3),this.boom.intensity=400,this.boomT=.6}update(e){for(let t=this.items.length-1;t>=0;t--){const i=this.items[t];if(i.life-=e,i.life<=0){this.scene.remove(i.obj),i.obj.geometry&&i.obj.geometry!==this.puffGeo&&i.obj.geometry!==this.sparkGeo&&i.obj.geometry.dispose(),i.obj.material&&i.obj.material.dispose(),this.items.splice(t,1);continue}i.update(i,i.life/i.max,e)}if(this.flashT>0&&(this.flashT-=e,this.flashT<=0&&(this.flash.intensity=0)),this.boomT>0&&(this.boomT-=e,this.boom.intensity=Math.max(0,this.boomT/.6)*400),this.items.length>400){const t=this.items.splice(0,this.items.length-400);for(const i of t)this.scene.remove(i.obj)}}}function _n(r,e){const t=document.createElement("canvas");return t.width=r,t.height=e,t}function Ai(r,e=!0){const t=new ku(r);return e&&(t.colorSpace=Pt),t.anisotropy=8,t}function ec(r,e,t,i,n){let s=n;for(r.font=i.replace("$",s);r.measureText(e).width>t&&s>10;)s-=2,r.font=i.replace("$",s);return s}function Jr(r,e,t,i){let n=i;for(r.font=`bold ${n}px Helvetica, Arial, sans-serif`;r.measureText(e).width>t&&n>10;)n-=2,r.font=`bold ${n}px Helvetica, Arial, sans-serif`}function jv(r,e,t,i,n,s="#ffc72c"){r.save(),r.strokeStyle=s,r.lineWidth=i*.13,r.lineCap="butt",r.beginPath();const a=e+i*.07,o=e+i/2,l=e+i*.93;r.moveTo(a,t+n),r.bezierCurveTo(a,t-n*.05,o-i*.02,t-n*.05,o,t+n*.55),r.bezierCurveTo(o+i*.02,t-n*.05,l,t-n*.05,l,t+n),r.stroke(),r.restore()}const Ni={mcdo:{name:"McDonald's",short:"McDo",color:"#da291c",icon:"M",iconColor:"#ffc72c",sign(r,e,t){r.fillStyle="#da291c",r.fillRect(0,0,e,t),jv(r,20,t*.18,t*.95,t*.66),r.fillStyle="#fff",Jr(r,"McDonald's",e-t-50,t*.5),r.textAlign="left",r.textBaseline="middle",r.fillText("McDonald's",t+40,t/2+2)},window:{frame:"#27251f",glow:"#ffe7b0",accent:"#da291c"}},starbucks:{name:"Starbucks Coffee",short:"Starbucks",color:"#00704a",icon:"★",iconColor:"#fff",sign(r,e,t){r.fillStyle="#1e3932",r.fillRect(0,0,e,t);const i=t*.4,n=t*.55,s=t/2;r.fillStyle="#00704a",r.beginPath(),r.arc(n,s,i,0,Math.PI*2),r.fill(),r.strokeStyle="#fff",r.lineWidth=i*.12,r.beginPath(),r.arc(n,s,i*.72,0,Math.PI*2),r.stroke(),r.fillStyle="#fff",r.beginPath();for(let a=0;a<10;a++){const o=-Math.PI/2+a*Math.PI/5,l=a%2?i*.2:i*.45;r.lineTo(n+Math.cos(o)*l,s+Math.sin(o)*l)}r.fill(),Jr(r,"STARBUCKS COFFEE",e-t-40,t*.36),r.textAlign="left",r.textBaseline="middle",r.fillText("STARBUCKS COFFEE",t+20,t/2+2)},window:{frame:"#1e3932",glow:"#ffdca0",accent:"#00704a"}},fnac:{name:"Fnac Bellecour",short:"Fnac",color:"#e1a925",icon:"f",iconColor:"#000",sign(r,e,t){r.fillStyle="#1a1a1a",r.fillRect(0,0,e,t),r.fillStyle="#e1a925",r.fillRect(16,10,t-20,t-20),r.fillStyle="#1a1a1a",r.font=`bold ${t*.42}px Helvetica, Arial, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText("fnac",6+t/2,t/2+3),r.textAlign="left",r.fillStyle="#fff",Jr(r,"BELLECOUR",e-t-40,t*.36),r.fillText("BELLECOUR",t+24,t/2+2)},window:{frame:"#1a1a1a",glow:"#f4f6ff",accent:"#e1a925"}},hm:{name:"H&M",short:"H&M",color:"#e50010",icon:"H",iconColor:"#fff",sign(r,e,t){r.fillStyle="#f7f7f7",r.fillRect(0,0,e,t),r.fillStyle="#e50010",r.font=`italic bold ${t*.72}px "Brush Script MT", "Segoe Script", Georgia, serif`,r.textAlign="center",r.textBaseline="middle",r.fillText("H&M",e/2,t/2+4)},window:{frame:"#d8d8d8",glow:"#ffffff",accent:"#e50010"}},monoprix:{name:"Monoprix",short:"Monop",color:"#111111",icon:"m",iconColor:"#e2001a",sign(r,e,t){r.fillStyle="#ffffff",r.fillRect(0,0,e,t),r.fillStyle="#111",Jr(r,"monoprix",e-60,t*.6),r.textAlign="center",r.textBaseline="middle",r.fillText("monoprix",e/2,t/2-4),r.fillStyle="#e2001a",r.fillRect(e*.2,t-18,e*.6,6)},window:{frame:"#333",glow:"#fff4e0",accent:"#e2001a"}},tourisme:{name:"Office du Tourisme",short:"Tourisme",color:"#d6001c",icon:"i",iconColor:"#fff",sign(r,e,t){r.fillStyle="#d6001c",r.fillRect(0,0,e,t),r.fillStyle="#fff",ec(r,"LYON TOURISME",e-40,"bold $px Helvetica, Arial, sans-serif",t*.5),r.textAlign="center",r.textBaseline="middle",r.fillText("LYON TOURISME",e/2,t/2+2)},window:{frame:"#d6001c",glow:"#fff",accent:"#d6001c"}}};function iu(r,e=1024,t=192){const i=_n(e,t);return Ni[r].sign(i.getContext("2d"),e,t),Ai(i)}function eM(r,e=1){const t=Ni[r],i=t.window,n=kt(e),s=1024,a=480,o=_n(s,a),l=_n(s,a),c=o.getContext("2d"),h=l.getContext("2d");c.fillStyle=i.frame,c.fillRect(0,0,s,a),h.fillStyle="#000",h.fillRect(0,0,s,a);const u=_n(s,110);t.sign(u.getContext("2d"),s,110),c.drawImage(u,0,0),h.globalAlpha=.8,h.drawImage(u,0,0),h.globalAlpha=1;const f=(d,m,x)=>{const p=c.createLinearGradient(0,120,0,a-10);p.addColorStop(0,i.glow),p.addColorStop(1,"#6d6a66"),c.fillStyle=p,c.fillRect(d,124,m-d,a-140);for(let g=0;g<14;g++){c.fillStyle=`hsla(${Math.floor(n()*360)},35%,${30+n()*40}%,0.85)`;const v=d+n()*(m-d-20),y=30+n()*120;c.fillRect(v,a-16-y,10+n()*26,y)}c.fillStyle=i.accent,c.globalAlpha=.55,c.fillRect(d,a-70,m-d,54),c.globalAlpha=1,c.fillStyle="rgba(255,255,255,0.18)",c.beginPath(),c.moveTo(d+20,124),c.lineTo(d+70,124),c.lineTo(d+10,a-16),c.lineTo(d,a-16),c.fill(),c.strokeStyle=i.frame,c.lineWidth=8,c.strokeRect(d,124,m-d,a-140),x&&(c.lineWidth=6,c.beginPath(),c.moveTo((d+m)/2,124),c.lineTo((d+m)/2,a-16),c.stroke()),h.fillStyle=i.glow,h.globalAlpha=.75,h.fillRect(d,124,m-d,a-140),h.globalAlpha=1};return f(24,400,!1),f(424,600,!0),f(624,s-24,!1),c.fillStyle="rgba(255,255,255,0.85)",c.fillRect(530,330,40,26),{map:Ai(o),emissive:Ai(l)}}function ps(r="#e8e4dc",e="#d4cfc4",t=8,i="rgba(0,0,0,0.12)"){const n=_n(512,512),s=n.getContext("2d"),a=512/t;for(let l=0;l<t;l++)for(let c=0;c<t;c++)s.fillStyle=(l+c)%2?r:e,s.fillRect(l*a,c*a,a,a);s.strokeStyle=i,s.lineWidth=2;for(let l=0;l<=t;l++)s.beginPath(),s.moveTo(l*a,0),s.lineTo(l*a,512),s.stroke(),s.beginPath(),s.moveTo(0,l*a),s.lineTo(512,l*a),s.stroke();const o=Ai(n);return o.wrapS=o.wrapT=vn,o}function nu(r="#8a5a34"){const e=_n(256,256),t=e.getContext("2d"),i=kt(3);t.fillStyle=r,t.fillRect(0,0,256,256);for(let s=0;s<256;s+=32){t.fillStyle=`rgba(0,0,0,${.05+i()*.1})`,t.fillRect(0,s,256,32),t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(0,s,256,2);for(let a=0;a<12;a++)t.fillStyle="rgba(60,30,10,0.15)",t.fillRect(i()*256,s+i()*30,40+i()*80,1)}const n=Ai(e);return n.wrapS=n.wrapT=vn,n}function su(r,e="#1b1b1b",t="#fff",i="#ffc72c"){const n=_n(1024,320),s=n.getContext("2d");s.fillStyle=e,s.fillRect(0,0,1024,320);const a=r.length,o=1024/a;return r.forEach(([l,c,h],u)=>{const f=u*o;s.fillStyle="rgba(255,255,255,0.06)",s.fillRect(f+6,6,o-12,308),s.fillStyle=h||"#c8802e",s.beginPath(),s.ellipse(f+o/2,120,o*.3,55,0,Math.PI,0),s.fill(),s.fillStyle="#5a3218",s.fillRect(f+o*.2,120,o*.6,16),s.fillStyle="#7fbf3f",s.fillRect(f+o*.18,136,o*.64,8),s.fillStyle=h||"#c8802e",s.fillRect(f+o*.2,144,o*.6,24),s.fillStyle=t,s.textAlign="center",ec(s,l,o-24,"bold $px Helvetica, Arial, sans-serif",34),s.fillText(l,f+o/2,230),s.fillStyle=i,s.font="bold 44px Helvetica, Arial, sans-serif",s.fillText(c,f+o/2,290)}),Ai(n)}function ru(r,e,t,i="#fff"){const n=_n(384,512),s=n.getContext("2d"),a=s.createLinearGradient(0,0,384,512);return a.addColorStop(0,t),a.addColorStop(1,"#111"),s.fillStyle=a,s.fillRect(0,0,384,512),s.fillStyle="rgba(255,255,255,0.12)",s.beginPath(),s.arc(192,210,120,0,Math.PI*2),s.fill(),s.fillStyle=i,s.textAlign="center",ec(s,r,340,"bold $px Helvetica, Arial, sans-serif",56),s.fillText(r,192,400),s.font="26px Helvetica, Arial, sans-serif",s.fillText(e,192,450),Ai(n)}function tM(r=4){const e=_n(1024,384),t=e.getContext("2d"),i=kt(r),n=t.createLinearGradient(0,0,0,120);n.addColorStop(0,"#9cc0e4"),n.addColorStop(1,"#dfe9f2"),t.fillStyle=n,t.fillRect(0,0,1024,384);let s=0;for(;s<1024;){const a=80+i()*120;t.fillStyle=`hsl(${30+i()*15},${30+i()*20}%,${78+i()*10}%)`,t.fillRect(s,40+i()*40,a,260);for(let o=90;o<260;o+=45)for(let l=s+12;l<s+a-20;l+=32)t.fillStyle="#3d4a58",t.fillRect(l,o,14,26);s+=a}t.fillStyle="#b8b2a6",t.fillRect(0,290,1024,30),t.fillStyle="#4a4c50",t.fillRect(0,320,1024,64),t.fillStyle="#e8e8e0";for(let a=0;a<1024;a+=80)t.fillRect(a,350,40,5);return Ai(e)}const ot=r=>document.getElementById(r);class iM{constructor(e){this.game=e,this.el={root:ot("hud"),money:ot("money"),stars:ot("stars"),weapon:ot("weapon"),ammo:ot("ammo"),health:ot("health-bar"),armor:ot("armor-bar"),zone:ot("zone"),clock:ot("clock"),help:ot("help"),objective:ot("objective"),subtitle:ot("subtitle"),big:ot("big"),bigTitle:ot("big-title"),bigSub:ot("big-sub"),toast:ot("toast"),crosshair:ot("crosshair"),speed:ot("speed"),fade:ot("fade"),hurt:ot("hurt"),progress:ot("progress"),progressBar:ot("progress-bar"),progressLabel:ot("progress-label"),timer:ot("timer"),shop:ot("shop"),fullmap:ot("fullmap"),mapCanvas:ot("map-canvas"),arrest:ot("arrest")},this.mini=ot("minimap"),this.mctx=this.mini.getContext("2d"),this.helpText="",this.helpSet=!1,this.toasts=[],this.bigT=0,this.route=null,this.routeT=0,this.shopOpen=!1,this.mapOpen=!1,this.lastMoney=-1}help(e){this.helpText=e,this.helpSet=!0}objective(e){this.el.objective.textContent=e||"",this.el.objective.style.display=e?"block":"none"}subtitle(e,t){const i=this.el.subtitle;if(!e){i.style.display="none";return}i.innerHTML=`<b>${e} :</b> ${t}`,i.style.display="block"}toast(e){this.toasts.push({t:e,life:3.5}),this.toasts.length>4&&this.toasts.shift()}big(e,t="",i=3){this.el.bigTitle.textContent=e,this.el.bigSub.textContent=t,this.el.big.style.display="flex",this.bigT=i}progress(e,t){if(e===null){this.el.progress.style.display="none";return}this.el.progress.style.display="block",this.el.progressLabel.textContent=e,this.el.progressBar.style.width=`${Math.max(0,Math.min(1,t))*100}%`}meter(e,t,i){if(!this.meterEl){const n=document.createElement("div");n.id="meter",n.innerHTML='<div class="label"></div><div class="track"><div class="zone"></div><div class="cursor"></div></div><div class="hint">E au bon moment</div>',this.el.root.appendChild(n),this.meterEl=n,this.meterLabel=n.querySelector(".label"),this.meterZone=n.querySelector(".zone"),this.meterCursor=n.querySelector(".cursor")}if(e===null){this.meterEl.style.display="none";return}this.meterEl.style.display="block",this.meterLabel.textContent=e,this.meterZone.style.left=`${i[0]*100}%`,this.meterZone.style.width=`${(i[1]-i[0])*100}%`,this.meterCursor.style.left=`${Math.min(1,t)*100}%`}timer(e){if(e===null){this.el.timer.style.display="none";return}this.el.timer.style.display="block";const t=Math.max(0,Math.ceil(e));this.el.timer.textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`,this.el.timer.classList.toggle("urgent",t<30)}fade(e,t){const i=this.el.fade;i.style.transition=`opacity ${e/2}s`,i.style.opacity=1,setTimeout(()=>{t&&t(),i.style.opacity=0},e/2*1e3)}shop(e,t,i){const n=this.game;this.shopOpen=!0,n.setPaused(!0,"shop");const s=this.el.shop,a=()=>{s.innerHTML=`<h2>${e}</h2><p class="desc">${t}</p><p class="cash">Votre argent : <b>${Ei(n.money)}</b></p>`;const o=document.createElement("div");o.className="items",i.forEach(c=>{const h=document.createElement("button"),u=c.price>0?Ei(c.price):c.price<0?`+${Ei(-c.price)}`:"gratuit";h.innerHTML=`<span>${c.label}</span><span class="price">${u}</span>`,h.onclick=()=>{c.action()!==!1&&a()},o.appendChild(h)}),s.appendChild(o);const l=document.createElement("button");l.className="close",l.textContent="Fermer (Échap)",l.onclick=()=>this.closeShop(),s.appendChild(l)};a(),s.style.display="block"}closeShop(){this.el.shop.style.display="none",this.shopOpen=!1,this.game.setPaused(!1)}credits(e){this.big("FIN","Lyon a retrouvé ses pralines. Merci d’avoir joué à Gran Theft Praline !",8),setTimeout(()=>this.toast("Le jeu continue en ville libre : pralines cachées, boutiques, police…"),8e3)}toggleMap(){const e=this.game;this.mapOpen=!this.mapOpen,this.el.fullmap.style.display=this.mapOpen?"flex":"none",e.setPaused(this.mapOpen,"map"),this.mapOpen&&this.drawFullMap()}drawFullMap(){const e=this.game,t=e.world,i=e.interior?e.interiors.cityGrid:e.grid,n=this.el.mapCanvas,s=Math.min(innerHeight*.82/i.h,innerWidth*.62/i.w);n.width=i.w*s,n.height=i.h*s;const a=n.getContext("2d");a.imageSmoothingEnabled=!1,a.drawImage(t.mapImage,0,0,n.width,n.height);const o=(f,d)=>[(f-i.minX)*s,(d-i.minZ)*s];a.font=`bold ${Math.max(10,13*s)}px system-ui, sans-serif`,a.textAlign="center";const l=(f,d,m,x)=>{const[p,g]=o(f,d);a.fillStyle="rgba(0,0,0,0.6)",a.fillText(m,p+1,g+1),a.fillStyle=x,a.fillText(m,p,g)};l(10,-60,"Rue de la République","#fff"),l(0,(t.plaza.z0+t.plaza.z1)/2-20,"Place Bellecour","#fff"),l(318,-200,"Rhône","#cfe8ff"),l(-318,-200,"Saône","#cfe8ff");for(const[f,d]of Object.entries(t.pois)){const[m,x]=o(d.x,d.z);a.fillStyle=d.color,a.beginPath(),a.arc(m,x,6,0,Math.PI*2),a.fill(),a.strokeStyle="#fff",a.lineWidth=2,a.stroke(),["tatie","armurerie","planque","peinture","garage","boulangerie","hopital","commissariat"].includes(f)&&l(d.x,d.z-9,d.name,"#fff")}for(const f of t.traboules)for(const d of[f.a,f.b]){const[m,x]=o(d.x,d.z);a.fillStyle="#8fd3ff",a.fillRect(m-3,x-3,6,6)}for(const f of t.shopDoors||[]){const d=Ni[f.brand],[m,x]=o(f.x,f.z);a.fillStyle=d.color,a.beginPath(),a.arc(m,x,7,0,Math.PI*2),a.fill(),a.strokeStyle="#fff",a.lineWidth=2,a.stroke(),l(f.x,f.z+12,d.short,"#ffe9a8")}for(const f of t.metroStations||[])for(const d of f.entrances){const[m,x]=o(d.x,d.z);a.fillStyle="#d6001c",a.fillRect(m-6,x-6,12,12),a.fillStyle="#fff",a.fillText("M",m,x+4)}for(const f of e.pickups.hints){const[d,m]=o(f.x,f.z);a.fillStyle="#e0559a",a.beginPath(),a.arc(d,m,5,0,Math.PI*2),a.fill()}if(e.missions.blip){const[f,d]=o(e.missions.blip.x,e.missions.blip.z);a.fillStyle="#ff4fa3",a.beginPath(),a.arc(f,d,9,0,Math.PI*2),a.fill()}const c=e.player,[h,u]=o(c.x,c.z);a.save(),a.translate(h,u),a.rotate(-c.heading+Math.PI),a.fillStyle="#fff",a.beginPath(),a.moveTo(0,-10),a.lineTo(7,8),a.lineTo(0,4),a.lineTo(-7,8),a.fill(),a.restore(),ot("map-legend").innerHTML=`
      <h3>Carte de la Presqu'île</h3>
      <p>Données : IGN BD TOPO (rue de la République). Place Bellecour à ses vraies dimensions (312 × 200 m).</p>
      <ul>
        <li><i class="c-tatie"></i>Tatie Rose (missions)</li>
        <li><i class="c-planque"></i>Planque (sauvegarde)</li>
        <li><i class="c-arme"></i>Armurerie</li>
        <li><i class="c-boul"></i>Boulangerie (soins)</li>
        <li><i class="c-peint"></i>Peinture Express (efface la recherche)</li>
        <li><i class="c-garage"></i>Garage (revente de voitures)</li>
        <li><i class="c-trab"></i>Traboules</li>
        <li><i class="c-shop"></i>Boutiques à visiter (McDo, Starbucks, Fnac, H&amp;M, Monoprix, office du tourisme)</li>
        <li><i class="c-metro"></i>Métro A · D</li>
        <li><i class="c-obj"></i>Objectif</li>
      </ul>
      <p>Missions : ${Math.min(e.missions.index,In.length)} / ${In.length}<br>
      Pralines cachées : ${e.save.pralines.length} / ${la}</p>
      <p class="dim">M ou Échap pour fermer</p>`}drawMinimap(e){const t=this.game,i=t.player,n=t.grid,s=this.mctx,a=this.mini.width,o=this.mini.height;if(t.interior){const p=Ni[t.interior.def.brand];s.save(),s.clearRect(0,0,a,o),s.beginPath(),s.arc(a/2,o/2,a/2-2,0,Math.PI*2),s.clip(),s.fillStyle="#1b1d24",s.fillRect(0,0,a,o),s.fillStyle=p.color,s.fillRect(0,o/2-30,a,60),s.fillStyle="#fff",s.font="bold 20px system-ui",s.textAlign="center",s.textBaseline="middle",s.fillText(p.short,a/2,o/2-6),s.font="12px system-ui",s.fillText("intérieur · E pour sortir",a/2,o/2+16),s.restore();return}const l=i.vehicle?1.1+Math.min(i.vehicle.speed,40)*.012:1,c=t.cam.yaw;s.save(),s.clearRect(0,0,a,o),s.beginPath(),s.arc(a/2,o/2,a/2-2,0,Math.PI*2),s.clip(),s.fillStyle="#3f5f78",s.fillRect(0,0,a,o),s.translate(a/2,o/2),s.rotate(c),s.scale(1/l,1/l),s.translate(-(i.x-n.minX),-(i.z-n.minZ)),s.imageSmoothingEnabled=!1,s.drawImage(t.world.mapImage,0,0);const h=(p,g)=>[p-n.minX,g-n.minZ];this.routeT-=e;const u=t.missions.blip;if(u&&this.routeT<=0&&(this.routeT=1.2,this.route=Re(i.x,i.z,u.x,u.z)>15?n.findPath(i.x,i.z,u.x,u.z,3e4,1):null),u||(this.route=null),this.route){s.strokeStyle="#ff4fa3",s.lineWidth=4*l,s.lineJoin="round",s.beginPath(),s.moveTo(...h(i.x,i.z));for(const p of this.route)s.lineTo(...h(p.x,p.z));s.stroke()}const f=(p,g,v,y,M="#fff")=>{const[S,T]=h(p,g);s.beginPath(),s.arc(S,T,v*l,0,Math.PI*2),s.fillStyle=y,s.fill(),M&&(s.lineWidth=1.5*l,s.strokeStyle=M,s.stroke())};for(const[p,g]of Object.entries(t.world.pois))p==="tatie"&&(t.missions.active||t.missions.index>=In.length)||(Ml[p]||p==="tatie"||p==="hopital"||p==="commissariat")&&f(g.x,g.z,5,g.color);for(const p of t.world.traboules)for(const g of[p.a,p.b]){const[v,y]=h(g.x,g.z);s.fillStyle="#8fd3ff",s.fillRect(v-2.5*l,y-2.5*l,5*l,5*l)}for(const p of t.world.shopDoors||[]){const g=Ni[p.brand];f(p.x,p.z,6,g.color);const[v,y]=h(p.x,p.z);s.save(),s.translate(v,y),s.rotate(-c),s.scale(l,l),s.fillStyle=g.iconColor,s.font="bold 8px system-ui",s.textAlign="center",s.textBaseline="middle",s.fillText(g.icon,0,.5),s.restore()}for(const p of t.world.metroStations||[])for(const g of p.entrances){const[v,y]=h(g.x,g.z);s.fillStyle="#d6001c",s.fillRect(v-4*l,y-4*l,8*l,8*l)}for(const p of t.pickups.hints)f(p.x,p.z,4,"#e0559a","#ffd34d");const d=Math.floor(t.time*4)%2;for(const p of t.police.units)p.dead||f(p.x,p.z,4,d?"#ff3030":"#3060ff",null);for(const p of t.police.cops)p.dead||f(p.x,p.z,2.5,d?"#3060ff":"#ff3030",null);if(t.police.heli&&f(t.police.heli.x,t.police.heli.z,5,"#ffffff","#3060ff"),s.restore(),u){const p=u.x-i.x,g=u.z-i.z,v=c;let y=(p*Math.cos(v)-g*Math.sin(v))/l,M=(p*Math.sin(v)+g*Math.cos(v))/l;const S=Math.hypot(y,M),T=a/2-10;S>T&&(y*=T/S,M*=T/S),s.beginPath(),s.arc(a/2+y,o/2+M,7,0,Math.PI*2),s.fillStyle="#ff4fa3",s.fill(),s.strokeStyle="#fff",s.lineWidth=2,s.stroke()}s.save(),s.translate(a/2,o/2),s.rotate(-(i.heading-c+Math.PI)),s.fillStyle="#fff",s.strokeStyle="#000",s.lineWidth=1,s.beginPath(),s.moveTo(0,-9),s.lineTo(6,7),s.lineTo(0,3),s.lineTo(-6,7),s.closePath(),s.fill(),s.stroke(),s.restore();const m=a/2+Math.sin(c)*(a/2-12),x=o/2-Math.cos(c)*(o/2-12);s.fillStyle="#fff",s.font="bold 12px system-ui",s.textAlign="center",s.textBaseline="middle",s.fillText("N",m,x)}update(e){const t=this.game,i=t.player,n=this.el;t.money!==this.lastMoney&&(n.money.textContent=Ei(t.money),this.lastMoney=t.money);const s=t.police.wanted,a=s>0&&!t.police.seen&&Math.floor(t.time*3)%2===0;let o="";for(let h=0;h<5;h++)o+=`<span class="${h<s?a?"on blink":"on":""}">★</span>`;n.stars.innerHTML=o;const l=Bi[i.weapon];n.weapon.textContent=l.name;const c=i.ammo[i.weapon];n.ammo.textContent=l.melee?"":c?`${c.clip} / ${c.reserve}${t.weapons.reloadT>0?" · recharge…":""}`:"",n.health.style.width=`${Math.max(0,i.health)}%`,n.armor.style.width=`${Math.max(0,i.armor)}%`,n.armor.parentElement.style.display=i.armor>0?"block":"none",n.zone.textContent=t.interior?Ni[t.interior.def.brand].name:t.world.zoneName(i.x,i.z),n.clock.textContent=t.sky.label(),n.help.style.display=this.helpSet&&this.helpText?"block":"none",n.help.textContent=this.helpText,this.helpSet=!1;for(const h of this.toasts)h.life-=e;for(this.toasts=this.toasts.filter(h=>h.life>0);n.toast.children.length>this.toasts.length;)n.toast.lastChild.remove();this.toasts.forEach((h,u)=>{let f=n.toast.children[u];f||(f=document.createElement("div"),n.toast.appendChild(f)),f.textContent!==h.t&&(f.textContent=h.t),f.style.opacity=Math.min(1,h.life)}),this.bigT>0&&(this.bigT-=e,this.bigT<=0&&(n.big.style.display="none")),n.crosshair.style.display=!i.vehicle&&!i.dead&&(t.input.aiming()||t.input.firing())&&i.weapon!=="fists"?"block":"none",n.crosshair.classList.toggle("target",!!(i.aimTarget&&(i.aimTarget.kind==="ped"||i.aimTarget.kind==="vehicle"))),i.vehicle?(n.speed.style.display="block",this.speedNum||(n.speed.innerHTML='<span></span> <small>km/h</small><div class="vh"><div></div></div>',this.speedNum=n.speed.querySelector("span"),this.speedBar=n.speed.querySelector(".vh div")),this.speedNum.textContent=Math.round(i.vehicle.speed*3.6),this.speedBar.style.width=`${100*i.vehicle.health/i.vehicle.maxHealth}%`):n.speed.style.display="none",n.hurt.style.opacity=Math.min(.6,i.hurtFlash*2+(i.health<25?.25+Math.sin(t.time*5)*.1:0)),n.arrest.style.display=t.police.arrest>.1?"block":"none",this.drawMinimap(e)}}const ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Us{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const nM=new Ra(-1,1,1,-1,0,1);class sM extends Tt{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}}const rM=new sM;class tc{constructor(e){this._mesh=new Q(rM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class hf extends Us{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ri?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dr.clone(e.uniforms),this.material=new ri({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new tc(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class au extends Us{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class aM extends Us{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class oM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ue);this._width=i.width,this._height=i.height,t=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hf(ca),this.copyPass.material.blending=Yn,this.timer=new vp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}au!==void 0&&(a instanceof au?i=!0:a instanceof aM&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class lM extends Us{constructor(e,t,i=null,n=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new xe}render(e,t,i){const n=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}}const cM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Cs extends Us{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ti(s,a,{type:ei,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new ti(s,a,{type:ei,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new ti(s,a,{type:ei,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=cM;this.highPassUniforms=dr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ri({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ue(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dr.clone(ca.uniforms),this.blendMaterial=new ri({uniforms:this.copyUniforms,vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader,premultipliedAlpha:!0,blending:To,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new Wt,this._fsQuad=new tc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new Ue(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Cs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Cs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const n=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),s.push(c)}return new ri({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ri({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Cs.BlurDirectionX=new Ue(1,0);Cs.BlurDirectionY=new Ue(0,1);const Qr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class hM extends Us{constructor(){super(),this.isOutputPass=!0,this.uniforms=dr.clone(Qr.uniforms),this.material=new Vu({name:Qr.name,uniforms:this.uniforms,vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader}),this._fsQuad=new tc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===El?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Rl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Al&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ou="gran-theft-praline-quality",uM={uniforms:{tDiffuse:{value:null},vignette:{value:.28},saturation:{value:1.12},contrast:{value:1.06},warm:{value:.02}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float vignette; uniform float saturation; uniform float contrast; uniform float warm; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec3 col = c.rgb;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, saturation);
      col = (col - 0.18) * contrast + 0.18;
      col.r += warm * l; col.b -= warm * l * 0.6;
      vec2 d = vUv - 0.5;
      col *= 1.0 - vignette * dot(d, d) * 2.2;
      gl_FragColor = vec4(max(col, 0.0), c.a);
    }`};class fM{constructor(e,t,i,n){this.renderer=e,this.scene=t,this.camera=i,this.sky=n,e.shadowMap.type=uu,this.pmrem=new gr(e),this.envScene=new Du,this.envDome=new Q(n.dome.geometry,n.dome.material),this.envScene.add(this.envDome),this.envRT=null,this.envT=0,this.lastEnvHour=-10;let s="haute";try{s=localStorage.getItem(ou)||"haute"}catch{}this.setQuality(s)}setQuality(e){this.quality=e==="basse"?"basse":"haute";try{localStorage.setItem(ou,this.quality)}catch{}const t=this.renderer,i=this.quality==="haute";t.setPixelRatio(Math.min(devicePixelRatio,i?1.75:1));const n=i?4096:2048,s=this.sky.sun;s.shadow.mapSize.x!==n&&(s.shadow.mapSize.set(n,n),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null));const a=s.shadow.camera;a.left=a.bottom=i?-95:-70,a.right=a.top=i?95:70,a.updateProjectionMatrix(),this.composer&&(this.composer.dispose(),this.composer=null),i&&this.buildComposer()}buildComposer(){const e=this.renderer,t=innerWidth,i=innerHeight,n=new ti(t*e.getPixelRatio(),i*e.getPixelRatio(),{type:ei,samples:4}),s=new oM(e,n);s.addPass(new lM(this.scene,this.camera)),this.bloom=new Cs(new Ue(t/2,i/2),.35,.5,.92),s.addPass(this.bloom),this.grade=new hf(uM),s.addPass(this.grade),s.addPass(new hM),this.composer=s}resize(){this.renderer.setSize(innerWidth,innerHeight),this.composer&&this.composer.setSize(innerWidth,innerHeight)}updateEnvironment(e,t=!1){this.envT-=e;const i=this.sky.time,n=Math.abs(i-this.lastEnvHour);if(!t&&(this.envT>0||Math.min(n,24-n)<.15))return;this.envT=2,this.lastEnvHour=i,this.envDome.position.set(0,0,0);const s=this.pmrem.fromScene(this.envScene,0,.1,2e3);this.envRT&&this.envRT.dispose(),this.envRT=s,this.scene.environment=s.texture}render(e,t=0,i=!1){this.updateEnvironment(e),this.scene.environmentIntensity=i?.2:.25+(1-t)*.55,this.composer?(this.bloom.strength=i?.12:.3+t*.55,this.bloom.threshold=i?.98:t>.5?.75:.92,this.grade.uniforms.warm.value=.015+t*.02,this.composer.render(e)):this.renderer.render(this.scene,this.camera)}}function ms(r,e,t,i=14209736,n=3355443,s=1,a=1){r.box(e+.05,t+.05,e+s-.05,t+a-.05,.72,.78,r.mat(i,{roughness:.4}),"obst"),r.box(e+s/2-.05,t+a/2-.05,e+s/2+.05,t+a/2+.05,0,.72,r.mat(n,{metalness:.5}))}function Sl(r,e,t,i=7162945){r.box(e-.22,t-.22,e+.22,t+.22,.42,.47,r.mat(i)),r.box(e-.03,t-.03,e+.03,t+.03,0,.42,r.mat(3355443,{metalness:.5}))}function yo(r,e,t,i,n){ms(r,e,t,i),Sl(r,e+.5,t-.35,n),Sl(r,e+.5,t+1.35,n),r.seat(e+.5,t-.35,0),r.seat(e+.5,t+1.35,Math.PI)}function jr(r,e,t,i,n,s,a,o=1,l=15790320){r.box(e+.05,t+.05,i-.05,n-.05,0,.12,r.mat(8947848),"obst");const c=kt(o),h=i-e>=n-t,u=h?i-e:n-t;r.box(h?e:(e+i)/2-.04,h?(t+n)/2-.04:t,h?i:(e+i)/2+.04,h?(t+n)/2+.04:n,0,s,r.mat(l));const f=Math.floor(s/.45),d=new ae(1,1,1),m=Math.ceil(u/.3)*f*2,x=new Ti(d,new ne({roughness:.6}),m),p=new ze,g=new xe;let v=0;for(let y=0;y<f;y++){const M=.15+y*.45;r.box(h?e:e+.05,h?t+.05:t,h?i:i-.05,h?n-.05:n,M-.03,M,r.mat(l),null,!1);for(const S of[-1,1])for(let T=.15;T<u-.1&&v<m;T+=.28+c()*.08){const _=.18+c()*.2,b=.15+c()*.1,C=h?e+T:(e+i)/2+S*.25,R=h?(t+n)/2+S*.25:t+T;p.makeScale(b,_,.22),p.setPosition(C,M+_/2,R),x.setMatrixAt(v,p),x.setColorAt(v++,g.set(a[Math.floor(c()*a.length)]).offsetHSL(0,0,(c()-.5)*.15))}}x.count=v,x.castShadow=!0,r.group.add(x)}function lu(r,e,t,i={}){const n=new ne({map:ps("#f4f4f4","#e3e6ea",6),roughness:.3}),s=r.mat(i.wall||15330543);r.wallX(t.z,e.x0,e.x1,s,[[t.x0,t.x1]]);const a=r.box(t.x0+.05,t.z+.42,t.x1-.05,t.z+.58,0,2.45,r.mat(i.doorColor||7162945),null);r.solid(t.x0,t.z,t.x1,t.z+1,"wall");const o=r.plane((t.x0+t.x1)/2,2,t.z+.35,.5,.5,Math.PI,new ne({map:dM("WC")}));o.rotation.y=Math.PI;const l={open:!1};r.act({x:(t.x0+t.x1)/2,z:t.z-.7,r:1.4,cond:()=>!l.open,label:x=>x.flags.receipt?"Toilettes : taper le code du ticket":"Toilettes (code sur le ticket) : forcer la porte",act:x=>{const p=()=>{l.open=!0,a.visible=!1,r.open(t.x0,t.z,t.x1,t.z+1)};if(x.flags.receipt){x.game.audio.beep(),x.game.hud.toast(`Code ${i.code||"4521"} : la porte s’ouvre.`),p();return}x.doAction("Vous forcez la porte des toilettes…",2,()=>{p(),x.game.audio.punch(),x.game.hud.toast(`${i.staff||"Un employé"} : « Hé ! Les toilettes, c’est pour les clients ! »`)},{anim:"punch"})}});const c=new Q(new gt(e.x1-e.x0,e.z1-e.z0),n);c.rotation.x=-Math.PI/2,c.position.set((e.x0+e.x1)/2,.006,(e.z0+e.z1)/2),r.group.add(c);const h=r.mat(16777215,{roughness:.2});(i.stalls||[]).forEach((x,p)=>{x.wall!==void 0&&r.wallZ(x.wall,e.z1-3,e.z1,r.mat(9279910),[],2.2),r.box(x.x-.25,e.z1-.75,x.x+.25,e.z1-.05,0,.42,h),r.box(x.x-.3,e.z1-.3,x.x+.3,e.z1-.05,.42,.85,h),r.act({x:x.x,z:e.z1-1.3,r:1.1,label:"Utiliser les toilettes",act:g=>{const v=g.game.player;v.x=r.ox+x.x,v.z=r.oz+e.z1-.9,g.flags.washed=!1,g.doAction("Occupé…",4,()=>{g.game.audio.flush();const y=se();y<.2?g.game.hud.toast("Plus de papier toilette… Vous improvisez. (+5 santé)"):g.game.hud.toast("Ahhh… ça va beaucoup mieux. (+10 santé)"),g.heal(y<.2?5:10)},{anim:"sit",heading:Math.PI,tick:(y,M)=>{M>.5&&!g._farted&&se()<.02&&(g._farted=!0,g.game.audio.fart())},sound:()=>{g._farted=!1}})}})});const f=i.sinkWall==="east"?e.x1-.6:e.x0+.6;for(let x=0;x<(i.sinks||2);x++){const p=e.z0+.8+x*1.2;r.box(f-.3,p-.35,f+.3,p+.35,.8,.95,h),r.solid(Math.floor(f),Math.floor(p),Math.floor(f)+1,Math.floor(p)+1,"obst")}const d=new Q(new gt(1.6,1),new ne({color:14673642,metalness:1,roughness:.02}));d.position.set(i.sinkWall==="east"?e.x1-.02:e.x0+.02,1.7,e.z0+1.4),d.rotation.y=i.sinkWall==="east"?-Math.PI/2:Math.PI/2,r.group.add(d);const m=i.sinkWall==="east"?e.x1-1.6:e.x0+1.6;return r.act({x:m,z:e.z0+1.2,r:1.2,label:"Se laver les mains",act:x=>x.doAction("Savon, eau tiède…",2,()=>{x.flags.washed=!0,x.game.hud.toast("Mains propres. Votre mère serait fière.")},{heading:i.sinkWall==="east"?Math.PI/2:-Math.PI/2,sound:()=>x.game.audio.noiseBurst(2,2500,.08)})}),r.box(f-.15,e.z0+3,f+.15,e.z0+3.4,1.3,1.6,r.mat(11583173,{metalness:.8,roughness:.3})),r.act({x:m,z:e.z0+3.2,r:1,label:"Sèche-mains",act:x=>x.doAction("VRRRRRRRR…",2.5,()=>x.game.hud.toast("Mains sèches (enfin, presque)."),{sound:()=>x.game.audio.dryer()})}),l}function dM(r,e="#263238",t="#fff"){const i=document.createElement("canvas");i.width=i.height=128;const n=i.getContext("2d");return n.fillStyle=e,n.fillRect(0,0,128,128),n.fillStyle=t,n.font="bold 56px Helvetica, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(r,64,68),Ai(i)}function Ys(r,e,t,i,n,s,a,o){const l=document.createElement("canvas");l.width=256,l.height=Math.round(256*s/n),o(l.getContext("2d"),l.width,l.height);const c=Ai(l);return r.plane(e,t,i,n,s,a,new ne({map:c,emissive:16777215,emissiveMap:c,emissiveIntensity:.9}))}function ea(r,e,t){const i=r.game;i.hud.shop(e.name,e.desc||"En rayon.",[{label:"Acheter",price:e.price,action:()=>{const n=r.buy(e.price,()=>t?t():i.hud.toast(`${e.name} acheté.`))();return n&&i.hud.closeShop(),n}},{label:"Le glisser dans votre poche (vol)",price:0,action:()=>(i.hud.closeShop(),r.steal({name:e.name,value:e.price}),!0)}])}const Gt={mcdo:{top:2829099,bottom:1710618,hat:14297372},manager:{top:16119285,bottom:1710618,hat:null},starbucks:{top:28746,bottom:2236962,hat:null},fnac:{top:1710618,bottom:2763306,hat:null},hm:{top:1118481,bottom:2236962,hat:null},monoprix:{top:14811162,bottom:2236962,hat:null},guard:{top:855309,bottom:855309,hat:null,shoes:1118481},tourisme:{top:14024732,bottom:2503224,hat:null}},pM={skin:15251862,hair:2825492,top:2829099,bottom:1710618,shoes:1118481,hat:14297372},mM=[{id:"nicolito",label:"Votre sweat rose (gratuit)",price:0,outfit:dn},{id:"jean",label:"Veste en jean et chino beige",price:40,outfit:{...dn,top:4876950,bottom:13153418,shoes:7162945}},{id:"costume",label:"Costume noir, très « affaires »",price:90,outfit:{...dn,top:1776418,bottom:1776418,shoes:1118481}},{id:"jogging",label:"Survêtement gris",price:30,outfit:{...dn,top:9080725,bottom:9080725}},{id:"doudoune",label:"Doudoune jaune et bonnet",price:60,outfit:{...dn,top:15909376,bottom:2238513,hat:2238513}},{id:"hawai",label:"Chemise hawaïenne",price:25,outfit:{...dn,top:41891,bottom:15261903}}];function So(r,e,t){const i=r.game,n=r.current.door,s=i.pickups.pralines.filter(f=>f.active&&!i.pickups.hints.includes(f));s.sort((f,d)=>Re(f.x,f.z,n.x,n.z)-Re(d.x,d.z,n.x,n.z));const a=s.slice(0,e);if(!a.length){i.hud.toast(`${t} : plus aucune praline à révéler !`);return}i.pickups.hints.push(...a);const o=a[0],l=Math.round(Re(o.x,o.z,n.x,n.z)),c=Math.atan2(o.x-n.x,-(o.z-n.z)),u=["au nord","au nord-est","à l’est","au sud-est","au sud","au sud-ouest","à l’ouest","au nord-ouest"][Math.round((c+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8];i.hud.toast(`${t} : ${a.length} praline(s) cachée(s) marquée(s) sur la minicarte, la plus proche à ~${l} m ${u}.`)}function cu(r,e){for(const t of r.orders)!t.ready&&r.game.time>=t.readyAt&&(t.ready=!0,r.game.audio.chime(),r.game.hud.toast(t.call||`Commande n°${t.n} prête au comptoir de retrait !`))}const gM=[{id:"mcdo",brand:"mcdo",size:[22,20],height:4.2,street:{x:-30,z:276,width:9},welcome:"McDonald’s Bellecour : commandez à la borne, et pas de bêtises.",build(r){r.shell({floor:ps("#d6d1c8","#c4beb3",8),floorTile:4,wall:15986663,frame:2565407,sideWallMat:new ne({map:(()=>{const o=nu("#9c6b3f");return o.repeat.set(6,2),o})(),roughness:.7})});const e=r.mat(14297372,{roughness:.5}),t=r.mat(12041408,{metalness:.8,roughness:.35});for(const o of[-4,3,7])for(const l of[3,6])yo(r,o,l,15327952,14297372);yo(r,-4,8,15327952,16762668);for(const o of[2,4,6])ms(r,-10,o,15327952),r.box(-10.95,o,-10.55,o+1,.42,.5,r.mat(16762668)),r.seat(-10.6,o+.5,Math.PI/2);r.box(-5,12,5,13,0,1.05,e,"obst"),r.box(-5.05,11.95,5.05,13.05,1.05,1.1,t),r.box(7,12,10,13,0,1.05,e,"obst"),r.box(6.95,11.95,10.05,13.05,1.05,1.1,t),r.solid(10,12,11,13,"wall"),r.box(10,12,11,13,0,1.1,e);for(const o of[-3.5,-.5,2.5])r.box(o-.25,12.3,o+.25,12.5,1.1,1.45,r.mat(2236962));const i=su([["Big Mac","5,90 €","#c8802e"],["Best Of","9,90 €","#d79a3c"],["McFlurry","3,90 €","#f2efe6"],["Nuggets","6,20 €","#d9a441"]]);r.plane(-.5,3.35,13.2,8.5,1.3,Math.PI,new ne({map:i,emissive:16777215,emissiveMap:i,emissiveIntensity:.9})),Ys(r,8.5,2.7,13.05,2.4,.8,Math.PI,(o,l,c)=>{o.fillStyle="#111",o.fillRect(0,0,l,c),o.fillStyle="#ffc72c",o.font="bold 22px sans-serif",o.fillText("PRÊT",12,26),o.fillStyle="#fff",o.font="bold 26px sans-serif",o.fillText("118   142   167",12,62)});for(const o of[7,9])r.box(10.3,o+.25,10.8,o+.75,0,1.9,r.mat(1710618),"obst"),Ys(r,10.28,1.35,o+.5,.42,.7,-Math.PI/2,(l,c,h)=>{l.fillStyle="#fff",l.fillRect(0,0,c,h),l.fillStyle="#da291c",l.fillRect(0,0,c,h*.18),l.fillStyle="#ffc72c",l.font="bold 60px sans-serif",l.fillText("M",c/2-22,h*.17);for(let u=0;u<6;u++)l.fillStyle=["#c8802e","#d9a441","#f2efe6"][u%3],l.fillRect(20+u%2*120,110+Math.floor(u/2)*110,100,90)}),r.act({x:9.4,z:o+.5,r:1.1,label:"Commander à la borne",act:l=>xM(l)});r.box(10.2,4,10.9,5,0,1.6,r.mat(3622735,{metalness:.5}),"obst"),r.box(10.15,4.1,10.2,4.9,.9,1.4,r.mat(14297372,{emissive:14297372,emissiveIntensity:.4})),r.act({x:9.4,z:4.5,r:1.1,label:o=>o.flags.receipt?"Remplir votre gobelet":"Fontaine à soda (gobelet avec un menu)",act:o=>{if(!o.flags.receipt){o.game.hud.toast("Il faut un gobelet : commandez un menu à la borne.");return}o.doAction("Glou glou glou…",2,()=>{o.game.player.stamina=1,o.game.audio.gulp(),o.game.hud.toast("Soda bien frais : endurance au maximum.")},{heading:Math.PI/2,sound:()=>o.game.audio.noiseBurst(2,600,.12)})}}),r.act({x:8.5,z:11.3,r:1.3,cond:o=>o.orders.some(l=>l.ready&&l.shop==="mcdo"),label:o=>`Récupérer la commande n°${o.orders.find(l=>l.ready&&l.shop==="mcdo").n}`,act:o=>{const l=o.orders.find(c=>c.ready&&c.shop==="mcdo");o.orders.splice(o.orders.indexOf(l),1),o.doAction(`Vous mangez : ${l.name}…`,3.5,()=>{o.heal(l.heal,`${l.name} avalé (+${l.heal} santé).${l.toy?" Le jouet du Happy Meal : une praline en plastique !":""}`)},{sound:()=>o.game.audio.gulp()})}}),r.box(-5,19,-2,20,0,.95,t,"obst"),r.box(-4.9,19.1,-2.1,19.9,.95,.98,r.mat(2763306,{metalness:.6,roughness:.6})),r.box(-1,19,1,20,0,1.2,t,"obst"),r.box(2,19,4,20,0,.95,t,"obst"),r.box(2.1,19.1,3.9,19.9,.7,.92,r.mat(13934615,{emissive:6965760,emissiveIntensity:.3})),r.box(-3,15,2,16,0,.95,t,"obst"),r.box(8,19,10,20,0,2,r.mat(6323595,{metalness:.6}),"obst"),r.plane(-.5,2.4,19.95,5,.6,Math.PI,new ne({map:fs("CUISINE — PERSONNEL UNIQUEMENT","#da291c"),emissive:2236962})),lu(r,{x0:-11,x1:-6,z0:11,z1:20},{z:10,x0:-10,x1:-8},{stalls:[{x:-10},{x:-7,wall:-9}],staff:"Le manager",code:"4521"}),r.wallZ(-6,10,20,r.mat(15986663));const n=r.till({x:-3.5,z:11.3,cash:[300,700]}),s=r.till({x:-.5,z:11.3,cash:[250,600]});r.npc("cashier",-3.5,13.6,Math.PI,{outfit:Gt.mcdo,till:n,name:"Kevin, l’équipier"}),r.npc("cashier",-.5,13.6,Math.PI,{outfit:Gt.mcdo,till:s,name:"Inès, l’équipière"}),r.npc("cook",4.8,18.3,0,{outfit:Gt.mcdo,anim:"work",name:"le cuisinier"}),r.npc("manager",6,16,-Math.PI/2,{outfit:Gt.manager,name:"Le manager"}),r.npc("customer",3.5,2.65,0,{sit:!0}),r.npc("customer",7.5,7.35,Math.PI,{sit:!0}),r.npc("customer",-10.6,4.5,Math.PI/2,{sit:!0}),r.npc("customer",9.3,9.5,Math.PI/2),r.npc("customer",-1,10.5,0);for(const[o,l]of[[-1,10.5],[2,10.5],[9,8],[0,5],[5,9],[-7,9]])r.spot(o,l);r.light(0,6,16773596,35),r.light(0,16,16777215,30),r.light(-8.5,15,15660287,20),r.act({x:9,z:18.2,r:1.2,label:o=>o.flags.uniform?"Remettre vos vêtements":"Enfiler l’uniforme McDonald’s (casier)",act:o=>{const l=o.game.player;o.doAction("Vous vous changez…",2,()=>{o.flags.uniform=!o.flags.uniform,o.flags.uniform?(o.prevOutfit=l.outfit||dn,l.setOutfit(pM),o.game.hud.toast("Uniforme enfilé. Au boulot : grill, pain, sauce, et on sert !")):l.setOutfit(o.prevOutfit||dn)})}});const a=o=>o.flags.uniform?!0:(o.game.hud.toast("Le manager : « Sans uniforme, pas de cuisine ! » (casier du personnel)"),!1);r.act({x:-3.5,z:18.2,r:1.2,cond:o=>(o.burger||0)===0,label:"1. Cuire les steaks",act:o=>{a(o)&&(o.game.audio.sizzle(4),o.doMeter("Cuisson des steaks : retirez-les au bon moment",.24,[.62,.8],l=>{o.burgerScore=l==="parfait"?2:0,o.game.hud.toast(l==="parfait"?"Steaks parfaits !":l==="tôt"?"Un peu saignants…":"Cramés ! Le client va adorer…"),o.burger=1}))}}),r.act({x:0,z:18.2,r:1.1,cond:o=>o.burger===1,label:"2. Toaster les pains",act:o=>{o.doAction("Les pains toastent…",2.2,()=>{o.burger=2,o.game.hud.toast("Pains dorés.")})}}),r.act({x:-.5,z:16.7,r:1.2,cond:o=>o.burger===2,label:"3. Assembler : la sauce !",act:o=>{o.doMeter("Dosez la sauce (ni trop, ni trop peu)",.38,[.42,.58],l=>{o.burgerScore+=l==="parfait"?1:0,o.burger=3,o.game.hud.toast(l==="parfait"?"Sauce dosée au millimètre.":"Un peu de sauce partout…")})}}),r.act({x:6,z:13.8,r:1.2,cond:o=>o.burger===3,label:"4. Servir le burger au comptoir",act:o=>{const l=1+(o.burgerScore||0),c=4+l*3;o.burger=0,o.game.addMoney(c),o.game.stats.burgers=(o.game.stats.burgers||0)+1,o.game.hud.toast(`Burger servi ! Note du client : ${"★".repeat(l)}${"☆".repeat(3-l)} — salaire +${Ei(c)}`)}}),r.act({x:3,z:18.2,r:1,cond:o=>!o.burger,label:"Faire des frites",act:o=>{a(o)&&(o.game.audio.sizzle(3),o.doMeter("Les frites dorent…",.28,[.55,.75],l=>{l==="parfait"?(o.game.addMoney(4),o.game.hud.toast("Frites parfaites, bien salées (+4 €).")):o.game.hud.toast(l==="tôt"?"Frites molles. Le manager soupire.":"Frites carbonisées. Ça sent le brûlé.")}))}})},update(r){cu(r);const e=r.game.player,t=r.current.B;!r.flags.uniform&&e.z-t.oz>13.2&&!r.kitchenYelled&&(r.kitchenYelled=!0,r.game.hud.toast("Le manager : « Hé ! Interdit au public en cuisine ! »")),e.z-t.oz<12&&(r.kitchenYelled=!1)}},{id:"starbucks",brand:"starbucks",size:[16,14],height:3.8,street:{x:80,z:335,width:8},welcome:"Starbucks Bellecour : « C’est à quel prénom ? »",build(r){r.shell({floor:nu("#7a5232"),floorTile:3,wall:15261906,frame:1980722,backWallMat:new ne({color:1980722,roughness:.8})});const e=r.mat(6111287,{roughness:.6}),t=r.mat(11581114,{metalness:.8,roughness:.3});r.box(-4,8,6,9,0,1.05,e,"obst"),r.box(-4.05,7.95,6.05,9.05,1.05,1.1,r.mat(2829099,{roughness:.3})),r.solid(-5,8,-4,9,"wall"),r.box(-5,8,-4,9,0,1.1,e),r.box(1,8.1,3,8.6,1.1,1.5,new ne({color:13625582,transparent:!0,opacity:.35,roughness:.05}));for(let s=0;s<6;s++)r.box(1.15+s*.3,8.2,1.35+s*.3,8.45,1.12,1.22,r.mat([13010498,9262372,15843965][s%3]));r.box(-4,12,6,13,0,.95,e,"obst");for(const s of[-2,1])r.box(s,12.2,s+1.2,12.8,.95,1.55,t);const i=su([["Caramel Macchiato","5,90 €","#c8a27a"],["Frappuccino","6,20 €","#e8d8c8"],["Cookie","2,90 €","#a0703a"]],"#1e3932","#fff","#d4e9e2");r.plane(1,2.75,13.25,6,1.1,Math.PI,new ne({map:i,emissive:16777215,emissiveMap:i,emissiveIntensity:.7}));for(const[s,a]of[[-6,2],[-6,5],[5,2],[5,5]])yo(r,s,a,7162945,4073251);ms(r,-2,4,9268835,3355443,4,1);for(const s of[-1.5,.5])Sl(r,s,3.6,4073251),r.seat(s,3.6,0);r.box(-1.2,4.3,-.6,4.7,.78,.8,r.mat(10395294,{metalness:.7})),Ys(r,-.9,.95,4.71,.55,.32,0,(s,a,o)=>{s.fillStyle="#e8f0fe",s.fillRect(0,0,a,o),s.fillStyle="#1a73e8",s.fillRect(10,10,a-20,20),s.fillStyle="#555";for(let l=0;l<5;l++)s.fillRect(10,45+l*16,a-40-l%2*60,7)});for(const s of[2,5])r.box(6.7,s,7.8,s+1,0,.45,r.mat(7162945),"obst"),r.box(7.6,s,7.95,s+1,.45,1,r.mat(7162945)),r.seat(7.2,s+.5,-Math.PI/2);lu(r,{x0:-8,x1:-5,z0:10,z1:14},{z:9,x0:-7,x1:-6},{stalls:[{x:-6.5}],sinks:1,sinkWall:"west",staff:"La barista",code:"1971"}),r.wallZ(-5,9,14,r.mat(15261906));const n=r.till({x:-1.5,z:7.3,cash:[150,400]});r.npc("cashier",-1.5,9.6,Math.PI,{outfit:Gt.starbucks,till:n,name:"La barista"}),r.npc("barista",-1.4,11.6,0,{outfit:Gt.starbucks,anim:"work",name:"Le barista"}),r.npc("customer",-5.5,1.65,0,{sit:!0}),r.npc("customer",.5,3.6,0,{sit:!0}),r.npc("customer",7.2,5.5,-Math.PI/2,{sit:!0}),r.npc("customer",3,7,0);for(const[s,a]of[[3,7],[-1.5,6.8],[4.5,6.6],[0,1.5]])r.spot(s,a);r.light(0,4,16769720,28),r.light(1,11,16769720,22),r.light(-6.5,12,15660287,14),r.act({x:-1.5,z:7.1,r:1.2,label:"Commander au comptoir",act:s=>_M(s)}),r.act({x:5,z:7.1,r:1.2,cond:s=>s.orders.some(a=>a.ready&&a.shop==="starbucks"),label:s=>`Récupérer « ${s.orders.find(a=>a.ready&&a.shop==="starbucks").name} »`,act:s=>{const a=s.orders.find(o=>o.ready&&o.shop==="starbucks");s.orders.splice(s.orders.indexOf(a),1),s.doAction(`Vous savourez votre ${a.name.toLowerCase()}…`,3,()=>{a.effect()},{sound:()=>s.game.audio.gulp()})}}),r.act({x:.5,z:7.2,r:.9,cond:s=>!s.tipsTaken,label:"Piquer la boîte à pourboires",act:s=>{s.tipsTaken=!0;const a=s.watched(),o=Math.round(se.range(8,26));s.game.addMoney(o),a?(s.game.hud.toast(`${a.name||"La barista"} : « Hé ! Rendez ça ! » (+${o} €)`),s.alarm(1,"vol")):s.game.hud.toast(`+${o} € de pourboires. Personne n’a rien vu.`)}}),r.box(.35,8.35,.65,8.65,1.1,1.35,new ne({color:13693168,transparent:!0,opacity:.5})),r.act({x:-.5,z:3.2,r:1.1,label:"Se connecter au Wi-Fi (forum des pralines)",act:s=>s.doAction("Connexion au Wi-Fi…",3,()=>So(s,1,"Forum « Lyon Secret »"),{heading:0})}),r.act({x:6.6,z:3.5,r:1,label:"S’affaler dans le fauteuil",act:s=>{const a=s.game.player;a.x=r.ox+7.2,a.z=r.oz+2.5,s.doAction("Petite pause…",4,()=>s.heal(8,"Reposé. (+8 santé)"),{anim:"sit",heading:-Math.PI/2})}})},update(r){cu(r)}},{id:"fnac",brand:"fnac",size:[24,22],height:4.5,gates:!0,street:{x:2,z:110,width:10},welcome:"Fnac Bellecour. Attention : portiques antivol à la sortie.",build(r){r.shell({floor:ps("#3a3a3a","#343434",6,"rgba(0,0,0,0.3)"),floorTile:6,floorRough:.5,wall:16119285,frame:1710618});const e=r.mat(14788901,{roughness:.5}),t=r.mat(1710618,{roughness:.6});for(const a of[-1.6,1.6])r.box(a-.1,1.6,a+.1,2.2,0,1.6,r.mat(14540253,{metalness:.6})),r.box(a-.06,1.62,a+.06,2.18,1.6,1.7,r.mat(16728128,{emissive:16719904,emissiveIntensity:.8}));for(const a of[-10,-7,-4])jr(r,a,5,a+1,16,1.9,["#c62828","#283593","#2e7d32","#f9a825","#6a1b9a","#eeeeee","#37474f"],a*13,14788901);r.plane(-7,3.3,4.6,5.5,.6,Math.PI,new ne({map:fs("LIVRES · BD · MANGAS","#1a1a1a","#e1a925"),emissive:1118481}));for(const a of[7,12])ms(r,-1,a,1710618,1710618,2,1),r.box(-.7,a+.6,.7,a+.7,.8,1.6,t),Ys(r,0,1.2,a+.58,1.3,.75,Math.PI,(o,l,c)=>{const h=o.createLinearGradient(0,0,0,c);h.addColorStop(0,"#3a7bd5"),h.addColorStop(1,"#00d2ff"),o.fillStyle=h,o.fillRect(0,0,l,c),o.fillStyle="#444",o.beginPath(),o.moveTo(l*.3,c),o.lineTo(l*.47,c*.45),o.lineTo(l*.53,c*.45),o.lineTo(l*.7,c),o.fill(),o.fillStyle="#e0559a",o.fillRect(l*.45,c*.75,l*.1,c*.12),o.fillStyle="#fff",o.font="bold 14px sans-serif",o.fillText("PRALINE RACING",8,18)}),r.act({x:0,z:a-.6,r:1.2,label:"Essayer la console (démo)",act:o=>o.doAction("Vous jouez à « Praline Racing »…",5,()=>{const l=se();o.game.hud.toast(l<.3?"Nouveau record de la borne ! Un vendeur applaudit.":l<.7?"Deuxième place. Le gamin d’à côté vous a battu.":"Vous avez fini dans le Rhône. Comme dans la vraie vie.")},{heading:0})});const i=[{x:6,z:7,name:"Casque audio sans fil",price:349},{x:9,z:7,name:"Smartphone dernier cri",price:999},{x:6,z:11,name:"Console de jeux",price:549},{x:9,z:11,name:"Appareil photo hybride",price:799}];for(const a of i){ms(r,a.x,a.z,16777215,1710618);for(let o=0;o<3;o++)r.box(a.x+.15+o*.25,a.z+.35,a.x+.32+o*.25,a.z+.65,.78,.85,r.mat([1710618,14737632,4545124][o]));r.act({x:a.x+.5,z:a.z-.55,r:1,label:`${a.name} (${Ei(a.price)})`,act:o=>ea(o,a)})}r.plane(7.5,3.3,4.6,5.5,.6,Math.PI,new ne({map:fs("SON · TÉLÉPHONIE · GAMING","#1a1a1a","#e1a925"),emissive:1118481})),r.box(10.4,14,11,16,0,1.2,t,"obst"),r.act({x:9.6,z:15,r:1.1,label:"Écouter un casque (borne d’écoute)",act:a=>a.doAction("♪ Vous écoutez les nouveautés…",4,()=>a.game.hud.toast("Pas mal, ce groupe lyonnais."),{heading:Math.PI/2,sound:()=>a.game.audio.melody()})}),r.act({x:-2.5,z:9,r:1.1,label:"Livre « Les pralines cachées de Lyon » (12 €)",act:a=>ea(a,{name:"Les pralines cachées de Lyon",price:12,desc:"Le guide qui révèle les cachettes."},()=>So(a,3,"Le guide"))}),r.box(-6,18,2,19,0,1.05,e,"obst"),r.box(-6.05,17.95,2.05,19.05,1.05,1.1,t),r.plane(-2,3.3,19.6,4,.6,Math.PI,new ne({map:fs("CAISSES","#e1a925","#1a1a1a"),emissive:3351040}));for(const a of[-4,0])r.box(a-.25,18.3,a+.25,18.5,1.1,1.45,r.mat(2236962));const n=r.till({x:-4,z:17.3,cash:[400,900]}),s=r.till({x:0,z:17.3,cash:[400,900]});r.npc("cashier",-4,19.6,Math.PI,{outfit:Gt.fnac,till:n,name:"La caissière"}),r.npc("cashier",0,19.6,Math.PI,{outfit:Gt.fnac,till:s,name:"Le caissier"}),r.npc("seller",7.5,9.5,-Math.PI/2,{outfit:Gt.fnac,name:"Le vendeur"}),r.npc("guard",2.8,2.6,Math.PI,{outfit:Gt.guard,name:"Le vigile"});for(let a=0;a<4;a++)r.npc("customer",se.range(-8,8),se.range(4,15),se()*6);for(const[a,o]of[[-8.5,8],[-5.5,12],[0,10],[5,9],[8,13],[-2,16],[3,15]])r.spot(a,o);for(let a=0;a<3;a++)r.plane(-11+.02,2.6,6+a*4,2.4,3.2,Math.PI/2,new ne({map:ru(["TOP 20","NOUVEAUTÉS","PRIX LITTÉRAIRE"][a],"Rayon livres",["#c62828","#283593","#2e7d32"][a])}));r.light(-6,9,16777215,40),r.light(6,9,16777215,40),r.light(-2,17,16773340,30)}},{id:"hm",brand:"hm",size:[20,18],height:4.5,gates:!0,street:{x:22,z:30,width:9},welcome:"H&M : cabines d’essayage au fond à droite.",build(r){r.shell({floor:ps("#ece9e4","#e4e0da",4),floorTile:6,wall:16777215,frame:14211288}),[[-6,5],[-2,5],[-6,9],[-2,9],[3,5],[3,9]].forEach(([s,a],o)=>{r.cyl(s+.5,a+.5,.06,0,1.4,r.mat(12434877,{metalness:.8})),r.cyl(s+.5,a+.5,.55,1.35,1.4,r.mat(12434877,{metalness:.8}),null,20),r.solid(s,a,s+1,a+1);for(let l=0;l<14;l++){const c=l/14*Math.PI*2,h=r.box(-.03,-.22,.03,.22,.55,1.35,r.mat([14701978,3622735,16777215,9268835,1402304,16635957][(l+o)%6]));h.position.set(s+.5+Math.cos(c)*.55,.95,a+.5+Math.sin(c)*.55),h.rotation.y=-c}});const t=[{x:-6,z:5,name:"T-shirt basique",price:10},{x:-2,z:9,name:"Jean slim",price:30},{x:3,z:5,name:"Sweat à capuche",price:25},{x:3,z:9,name:"Sac en cuir (ou presque)",price:40}];for(const s of t)r.act({x:s.x+.5,z:s.z-.4,r:.9,label:`${s.name} (${Ei(s.price)})`,act:a=>ea(a,s)});for(const[s,a]of[[-4,15007760],[4,2171169]])r.box(s-.4,1.5,s+.4,2.3,0,.12,r.mat(14737632),"obst"),r.box(s-.22,1.75,s+.22,2.05,.95,1.6,r.mat(a)),r.box(s-.12,1.8,s+.12,2,1.6,1.9,r.mat(16119285)),r.box(s-.18,1.8,s+.18,2,.12,.95,r.mat(2503224));r.act({x:4,z:1.2,r:.9,label:"Veste du mannequin (79 €)",act:s=>ea(s,{name:"Veste du mannequin",price:79})});for(const[s,a]of[[-9,13],[-6,13]]){ms(r,s,a,16448250,12434877,2,1);for(let o=0;o<4;o++)r.box(s+.2+o*.42,a+.3,s+.55+o*.42,a+.7,.78,.9,r.mat([14701978,9479342,16773494,8505220][o]))}r.wallX(13,4,10,r.mat(15921906),[[5,6],[7,8]],2.6);for(const s of[5,7])r.box(s,13.45,s+1,13.55,.3,2.4,r.mat(10395294,{roughness:.95}));r.plane(7,3.2,12.9,5,.5,Math.PI,new ne({map:fs("CABINES D’ESSAYAGE","#ffffff","#e50010"),emissive:2236962})),r.act({x:6.5,z:12.2,r:1.4,label:"Cabine d’essayage",act:s=>vM(s)});const i=new Q(new gt(1.4,2.2),new ne({color:14673642,metalness:1,roughness:.02}));i.position.set(9.97,1.4,10),i.rotation.y=-Math.PI/2,r.group.add(i),r.act({x:9.2,z:10,r:1,label:"Se regarder dans le miroir",act:s=>s.game.hud.toast(se.pick(["Toujours aussi beau, Nicolito.","Ce look… audacieux.","Vous vous faites un clin d’œil. Personne n’a vu (sauf tout le monde)."]))}),r.box(-9,15,-3,16,0,1.05,r.mat(16777215),"obst"),r.box(-9.05,14.95,-2.95,16.05,1.05,1.1,r.mat(2171169));const n=r.till({x:-6,z:14.3,cash:[300,700]});r.npc("cashier",-6,16.7,Math.PI,{outfit:Gt.hm,till:n,name:"La vendeuse"}),r.npc("seller",6.5,11,Math.PI,{outfit:Gt.hm,name:"Le vendeur des cabines"}),r.npc("guard",-2.8,2.6,Math.PI,{outfit:Gt.guard,name:"Le vigile"});for(let s=0;s<4;s++)r.npc("customer",se.range(-8,8),se.range(4,12),se()*6);for(const[s,a]of[[-7.5,7],[-3.5,7],[1.5,7],[5,7],[-8,12],[-4,11.5],[3,12]])r.spot(s,a);for(let s=0;s<2;s++)r.plane(-9.98,2.5,5+s*5,3,3.5,Math.PI/2,new ne({map:ru(["NOUVELLE COLLECTION","HIVER 2026"][s],"H&M",["#e50010","#37474f"][s])}));r.light(-4,7,16777215,40),r.light(5,8,16777215,35),r.light(-6,15,16774374,25)}},{id:"monoprix",brand:"monoprix",size:[24,20],height:4,street:{x:-40,z:513,width:10},welcome:"Monoprix : prenez un panier, payez aux caisses automatiques.",build(r){r.shell({floor:ps("#e9e7e1","#dedbd3",4),floorTile:8,wall:16250352,frame:3355443});const e=[["#c62828","#f9a825","#2e7d32","#ffffff"],["#1565c0","#e0e0e0","#6a1b9a"],["#8d6e63","#ffcc80","#a1887f"],["#e0559a","#f8bbd0","#ad1457"]];[-8,-4,0,4].forEach((n,s)=>jr(r,n,6,n+1,15,1.8,e[s],30+s)),r.box(-11,18.5,11,20,0,2.1,r.mat(15527921,{metalness:.3}),"obst"),r.box(-10.9,18.45,10.9,18.5,.2,2,new ne({color:12576511,emissive:8964351,emissiveIntensity:.25,transparent:!0,opacity:.6})),jr(r,-10,18.6,10,19.4,1.8,["#ffffff","#e3f2fd","#ffe082","#c8e6c9"],77,14540253);for(const[n,s]of[[-6,16361509],[-4,12986408],[0,8172354]])r.box(n,4,n+1,5,0,.8,r.mat(9268835),"obst"),r.box(n+.1,4.1,n+.9,4.9,.8,.95,r.mat(s,{roughness:.5}));const t=[{x:-7.5,z:9,name:"Sandwich jambon-beurre",price:3.5,heal:25},{x:-3.5,z:9,name:"Salade lyonnaise",price:5.9,heal:30},{x:.5,z:12,name:"Côtes-du-Rhône",price:8.9,heal:5,drunk:!0},{x:4.5,z:9,name:"Pralines roses",price:4.2,heal:15},{x:-2,z:17.6,name:"Boisson énergisante",price:2.1,heal:0,stamina:!0},{x:5,z:17.6,name:"Saucisson de Lyon",price:6.5,heal:20}];for(const n of t)r.act({x:n.x+(n.z>17?0:.95),z:n.z,r:.9,label:`Prendre : ${n.name} (${Ei(n.price).replace(/,00/,"")})`,act:s=>{s.basket=s.basket||[],s.basket.push({...n,value:n.price}),s.game.audio.click(),s.game.hud.toast(`${n.name} dans le panier (${s.basket.length} article(s)).`)}});for(const n of[-10,-8])r.box(n,1.5,n+1,2.3,0,1,r.mat(16777215),"obst"),Ys(r,n+.5,1.3,2.31,.4,.3,0,(s,a,o)=>{s.fillStyle="#fff",s.fillRect(0,0,a,o),s.fillStyle="#e2001a",s.fillRect(0,0,a,30),s.fillStyle="#111",s.font="bold 20px sans-serif",s.fillText("Scannez",20,90)});r.act({x:-8.5,z:3,r:1.3,label:n=>n.basket&&n.basket.length?`Caisse automatique (${n.basket.length} article(s))`:"Caisse automatique (panier vide)",act:n=>MM(n)}),r.box(6,3,10,4,0,1,r.mat(4342338),"obst"),r.box(5.95,2.95,10.05,4.05,1,1.05,r.mat(14811162));const i=r.till({x:8,z:2.3,cash:[250,600]});r.npc("cashier",8,4.7,Math.PI,{outfit:Gt.monoprix,till:i,name:"La caissière"}),r.npc("guard",-2.5,2.2,0,{outfit:Gt.guard,name:"Le vigile"}),r.npc("seller",2.5,16.5,Math.PI/2,{outfit:Gt.monoprix,anim:"work",name:"Le chef de rayon"});for(let n=0;n<5;n++)r.npc("customer",se.range(-9,9),se.range(5,16),se()*6);for(const[n,s]of[[-6,8],[-2,11],[2,7],[6,13],[-9.5,12],[9,9],[0,17]])r.spot(n,s);r.plane(0,3.4,15.6,6,.6,Math.PI,new ne({map:fs("FRAIS · CRÈMERIE · BOISSONS","#ffffff","#111111"),emissive:2236962})),r.light(-5,8,16777215,40),r.light(5,8,16777215,40),r.light(0,16,15792383,30)}},{id:"tourisme",brand:"tourisme",size:[14,10],height:4,street:{at:"pavilion"},welcome:"Bienvenue à Lyon ! L’office du tourisme vous renseigne.",build(r){r.shell({floor:ps("#d9d4ca","#cfc9bd",4),floorTile:4,wall:16184302,frame:14024732}),r.box(-4,6,4,7,0,1.05,r.mat(14024732),"obst"),r.box(-4.05,5.95,4.05,7.05,1.05,1.1,r.mat(16448250));const e=document.createElement("canvas");e.width=512,e.height=320;const t=e.getContext("2d");t.fillStyle="#f2eadb",t.fillRect(0,0,512,320),t.fillStyle="#7fb2d8",t.beginPath(),t.moveTo(150,0),t.bezierCurveTo(130,120,190,200,240,320),t.lineTo(262,320),t.bezierCurveTo(212,200,152,120,172,0),t.fill(),t.beginPath(),t.moveTo(360,0),t.bezierCurveTo(330,120,300,220,262,320),t.lineTo(292,320),t.bezierCurveTo(332,220,362,120,392,0),t.fill(),t.fillStyle="#c75b4a",t.fillRect(225,170,40,26),t.fillStyle="#222",t.font="bold 14px sans-serif",t.fillText("Bellecour",222,214),t.fillText("Fourvière",40,120),t.fillText("Vieux Lyon",60,200),t.fillText("Part-Dieu",420,140),t.fillText("Croix-Rousse",220,30),t.fillStyle="#d6001c",t.font="bold 24px sans-serif",t.fillText("LYON",20,300),r.plane(0,2.3,9.98,6,3.7,Math.PI,new ne({map:Ai(e)}));for(const n of[-6,5])jr(r,n,2,n+1,6,1.6,["#d6001c","#ffffff","#1565c0","#fdd835"],n+50,16777215);const i=r.till({x:0,z:5.3,cash:[80,220]});r.npc("cashier",0,7.7,Math.PI,{outfit:Gt.tourisme,till:i,name:"L’hôtesse"}),r.npc("customer",-2.5,4,0),r.npc("customer",3,3,-.5);for(const[n,s]of[[-3,3],[2,4],[-4.5,5],[4.5,2]])r.spot(n,s);r.light(0,4,16777215,30),r.act({x:-1.6,z:5.3,r:1.1,label:"Plan de Lyon gratuit",act:n=>{if(n.mapTaken){n.game.hud.toast("Vous avez déjà un plan.");return}n.mapTaken=!0,So(n,1,"Le plan de l’office")}}),r.act({x:0,z:5.2,r:1,label:n=>n.flags.cityCard?"Infos : la Fête des Lumières":"Lyon City Card : métro et grande roue à volonté (25 €)",act:n=>{if(n.flags.cityCard){n.game.hud.toast("L’hôtesse : « La Fête des Lumières, c’est autour du 8 décembre. Mettez des lumignons aux fenêtres ! »");return}n.buy(25,()=>{n.flags.cityCard=!0,n.game.hud.toast("Lyon City Card achetée : métro et grande roue gratuits.")})()}}),r.act({x:1.6,z:5.3,r:1,label:"Demander son chemin",act:n=>n.game.hud.toast(se.pick(["L’hôtesse : « La basilique ? Montez à Fourvière par la ficelle, au Vieux Lyon. »","L’hôtesse : « Les traboules ? Il y en a partout sur la Presqu’île, cherchez les portes bleues. »","L’hôtesse : « Le métro A et D, c’est juste là, sur la place. »","L’hôtesse : « La statue ? Louis XIV, par Lemot. Les Lyonnais disent “le cheval de bronze”. »"]))})}}];function fs(r,e,t="#fff"){const i=document.createElement("canvas");i.width=1024,i.height=112;const n=i.getContext("2d");return n.fillStyle=e,n.fillRect(0,0,1024,112),n.fillStyle=t,n.font="bold 56px Helvetica, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(r,512,60),Ai(i)}function xM(r){const e=r.game,t=(i,n,s=!1)=>()=>{const a=100+Math.floor(se()*899);r.orders.push({shop:"mcdo",n:a,name:i,heal:n,toy:s,readyAt:e.time+7}),e.hud.toast(`Commande n°${a} : ${i}. Ticket : code des toilettes 4521.`)};e.hud.shop("Borne de commande","Sur place. Paiement sans contact. Votre commande sera prête au comptoir de retrait.",[{label:"Menu Best Of Big Mac (+60 santé)",price:9.9,action:r.buy(9.9,t("Menu Big Mac",60))},{label:"9 Chicken McNuggets (+40 santé)",price:6.2,action:r.buy(6.2,t("9 McNuggets",40))},{label:"Happy Meal, avec un jouet (+30 santé)",price:5.5,action:r.buy(5.5,t("Happy Meal",30,!0))},{label:"McFlurry (+15 santé)",price:3.9,action:r.buy(3.9,t("McFlurry",15))},{label:"Petit café (+5 santé)",price:1.5,action:r.buy(1.5,t("Petit café",5))}])}function _M(r){const e=r.game,t=e.player,i=["Nicoletto","Nicolatte","Niko-Lito","Nicolas Lito","Nicoleta","Mikolito"],n=(s,a)=>()=>{const o=se.pick(i);r.orders.push({shop:"starbucks",name:s,effect:a,readyAt:e.time+6,call:`Le barista : « Un ${s.toLowerCase()} pour… ${o} ? » (c’est vous)`}),e.hud.toast(`« C’est à quel prénom ? » — « Nicolito. » Il écrit : « ${o} ».`)};e.hud.shop("Starbucks","Toutes les boissons existent aussi en taille Venti.",[{label:"Caramel Macchiato (endurance au max)",price:5.9,action:r.buy(5.9,n("Caramel Macchiato",()=>{t.stamina=1,r.game.hud.toast("Caféine : vous pourriez courir jusqu’à Fourvière.")}))},{label:"Frappuccino (+20 santé)",price:6.2,action:r.buy(6.2,n("Frappuccino",()=>r.heal(20,"Frappuccino : +20 santé.")))},{label:"Cookie (+10 santé)",price:2.9,action:r.buy(2.9,n("Cookie",()=>r.heal(10,"Cookie : +10 santé.")))}])}function vM(r){const e=r.game,t=e.player;e.hud.shop("Cabine d’essayage","Un nouveau look… et la police ne vous reconnaît plus.",mM.map(i=>({label:i.label,price:i.price,action:()=>e.money<i.price?(e.hud.toast("Pas assez d’argent."),e.audio.fail(),!1):(e.addMoney(-i.price),i.price&&e.audio.cash(),e.hud.closeShop(),r.doAction("Vous vous changez dans la cabine…",2.5,()=>{t.setOutfit(i.outfit),r.flags.uniform=!1,e.police.wanted>0&&i.id!=="nicolito"?(e.police.setWanted(e.police.wanted-1),e.hud.toast("Nouveau look : la police a perdu votre signalement (−1 étoile).")):e.hud.toast("Ça vous va très bien.")}),!0)})))}function MM(r){const e=r.game,t=r.basket||[];if(!t.length){e.hud.toast("La caisse : « Veuillez scanner votre premier article. »");return}const i=Math.round(t.reduce((s,a)=>s+a.price,0)*100)/100,n=()=>{for(const a of t)a.heal&&r.heal(a.heal),a.stamina&&(e.player.stamina=1);const s=t.some(a=>a.drunk);e.hud.toast(`Courses consommées : ${t.map(a=>a.name).join(", ")}.${s?" Le Côtes-du-Rhône vous monte un peu à la tête.":""}`),r.basket=[]};e.hud.shop("Caisse automatique",`${t.length} article(s) dans le panier.`,[{label:"Scanner et payer",price:i,action:()=>{const s=r.buy(i,()=>{se()<.25&&e.hud.toast("« Article inattendu dans la zone d’ensachage. » Un employé vient valider…"),n()})();return s&&e.hud.closeShop(),s}},{label:"« Oublier » de scanner (vol)",price:0,action:()=>{if(e.hud.closeShop(),se()<.45||r.watched()){e.hud.toast("Contrôle aléatoire ! Le vigile a vu les articles non scannés.");for(const s of r.npcs)s.role==="guard"&&!s.ped.dead&&(s.state="hostile");r.alarm(1,"vol"),e.police.setWanted(Math.max(e.police.wanted,1),r.current.door.x,r.current.door.z)}else e.hud.toast("Personne n’a rien vu…");return n(),!0}}])}const yM=4e3,SM=90;class bM{constructor(e,t,i){this.sys=e,this.def=t,this.W=t.size[0],this.D=t.size[1],this.H=t.height||4,this.ox=yM+i*SM,this.oz=0,this.group=new dt,this.group.position.set(this.ox,0,this.oz),this.group.visible=!1,this.grid=new Ji(this.ox-this.W/2-2,this.oz-3,this.W+4,this.D+5),this.grid.cells.fill(te.BUILD),this.grid.fillRect(this.ox-this.W/2,this.oz,this.ox+this.W/2,this.oz+this.D,te.OPEN),this.lights=[],this.acts=[],this.npcs=[],this.tills=[],this.seats=[],this.spots=[],this.mats={}}mat(e,t={}){const i=e+JSON.stringify(t);return this.mats[i]||(this.mats[i]=new ne({color:e,roughness:.7,...t})),this.mats[i]}box(e,t,i,n,s,a,o,l=null,c=!0){const h=new Q(new ae(Math.abs(i-e),a-s,Math.abs(n-t)),o);return h.position.set((e+i)/2,(s+a)/2,(t+n)/2),h.castShadow=c,h.receiveShadow=!0,this.group.add(h),l&&this.solid(e,t,i,n,l),h}solid(e,t,i,n,s="obst"){this.grid.fillRect(this.ox+Math.min(e,i),this.oz+Math.min(t,n),this.ox+Math.max(e,i),this.oz+Math.max(t,n),s==="wall"?te.BUILD:te.OBST)}wallX(e,t,i,n,s=[],a=this.H){let o=t;for(const[l,c]of[...s].sort((h,u)=>h[0]-u[0]))l>o&&(this.box(o,e+.4,l,e+.6,0,a,n),this.solid(o,e,l,e+1,"wall")),a>=this.H-.01&&this.box(l,e+.4,c,e+.6,2.5,a,n),o=c;i>o&&(this.box(o,e+.4,i,e+.6,0,a,n),this.solid(o,e,i,e+1,"wall"))}wallZ(e,t,i,n,s=[],a=this.H){let o=t;for(const[l,c]of[...s].sort((h,u)=>h[0]-u[0]))l>o&&(this.box(e+.4,o,e+.6,l,0,a,n),this.solid(e,o,e+1,l,"wall")),a>=this.H-.01&&this.box(e+.4,l,e+.6,c,2.5,a,n),o=c;i>o&&(this.box(e+.4,o,e+.6,i,0,a,n),this.solid(e,o,e+1,i,"wall"))}open(e,t,i,n){this.grid.fillRect(this.ox+e,this.oz+t,this.ox+i,this.oz+n,te.OPEN)}plane(e,t,i,n,s,a,o){const l=new Q(new gt(n,s),o);return l.position.set(e,t,i),l.rotation.y=a,this.group.add(l),l}cyl(e,t,i,n,s,a,o=null,l=16){const c=new Q(new tt(i,i,s-n,l),a);return c.position.set(e,(n+s)/2,t),c.castShadow=!0,c.receiveShadow=!0,this.group.add(c),o&&this.solid(e-i,t-i,e+i,t+i,o),c}light(e,t,i=16773853,n=30){this.lights.push({x:e,z:t,color:i,intensity:n})}act(e){return this.acts.push(e),e}npc(e,t,i,n=0,s={}){this.npcs.push({role:e,x:t,z:i,heading:n,...s})}till(e){return this.tills.push(e),e}seat(e,t,i){this.seats.push({x:e,z:t,heading:i})}spot(e,t){this.spots.push({x:e,z:t})}shell(e){const{W:t,D:i,H:n}=this,s=new Q(new gt(t,i),new ne({map:e.floor,roughness:e.floorRough??.35}));e.floor&&e.floor.repeat.set(t/(e.floorTile||4),i/(e.floorTile||4)),s.rotation.x=-Math.PI/2,s.position.set(0,.002,i/2),s.receiveShadow=!0,this.group.add(s);const a=e.wallMat||this.mat(e.wall||15920870,{roughness:.85});this.box(-t/2-.3,0,-t/2,i,0,n,e.sideWallMat||a),this.box(t/2,0,t/2+.3,i,0,n,e.sideWallMat||a),this.box(-t/2-.3,i,t/2+.3,i+.3,0,n,e.backWallMat||a),this.box(-t/2-.3,-.4,t/2+.3,i+.3,n,n+.3,this.mat(e.ceiling||16053490,{roughness:.9}),null,!0);const o=this.mat(16777215,{emissive:16775406,emissiveIntensity:.9});for(let d=-t/2+3;d<t/2-1;d+=5)for(let m=3;m<i-1;m+=5){const x=new Q(new gt(1.2,1.2),o);x.rotation.x=Math.PI/2,x.position.set(d,n-.01,m),this.group.add(x)}const l=this.mat(e.frame||2829099,{metalness:.5,roughness:.4}),c=new ne({color:12572902,roughness:.05,metalness:.1,transparent:!0,opacity:.18,depthWrite:!1});this.box(-t/2-.3,-.3,t/2+.3,0,0,.5,l),this.box(-t/2-.3,-.3,t/2+.3,0,3.1,n,l);for(let d=-t/2;d<=t/2;d+=t/6)this.box(d-.06,-.3,d+.06,0,.5,3.1,l);const h=new Q(new gt(t,2.6),c);h.position.set(0,1.8,-.12),this.group.add(h);const u=new Q(new gt(t+30,9),new Wt({map:this.sys.streetTex,fog:!1}));u.position.set(0,2.6,-6),this.group.add(u);const f=new Q(new gt(t+30,6),new Wt({color:10130570}));f.rotation.x=-Math.PI/2,f.position.set(0,-.02,-3.2),this.group.add(f),this.box(-1,0,1,1.2,0,.02,this.mat(3355443,{roughness:1}),null,!1),this.act({x:0,z:.7,r:1.4,label:()=>"Sortir",act:d=>d.leave()}),e.signInside!==!1&&this.plane(0,3.55,.02,3.6,.68,0,new ne({map:iu(this.def.brand),emissive:16777215,emissiveMap:iu(this.def.brand),emissiveIntensity:.4}))}}class TM{constructor(e){this.game=e,this.shops=[],this.current=null,this.streetTex=tM(),this.lightPool=[];for(let i=0;i<3;i++){const n=new va(16777215,0,30,1.2);n.visible=!1,e.scene.add(n),this.lightPool.push(n)}this.action=null,this.meter=null,this.flags={receipt:!1,uniform:!1,washed:!0,cityCard:!1},this.stolen=[],this.orders=[];const t=e.world;gM.forEach((i,n)=>{const s=new bM(this,i,n);i.build(s,this),e.scene.add(s.group);const a=this.placeDoor(i);a&&this.shops.push({def:i,B:s,door:a,index:n})}),t.shopDoors=this.shops.map(i=>({id:i.def.id,x:i.door.x,z:i.door.z,brand:i.def.brand}))}placeDoor(e){const t=this.game.grid,i=this.game.world;let n,s,a;if(e.street.at==="pavilion"){const l=i.bellecour.pavilion;n={x:l.x,z:l.z},s=l.nx,a=l.nz}else{if(n=t.findNearest(e.street.x,e.street.z,(g,v,y)=>{const M=t.distBuild[y*t.w+v];return g===te.OPEN&&M>=1&&M<=1.5&&t.typeI(v+1,y)!==te.ROAD&&t.typeI(v-1,y)!==te.ROAD},40),!n)return null;const l=t.distB(n.x+1,n.z)-t.distB(n.x-1,n.z),c=t.distB(n.x,n.z+1)-t.distB(n.x,n.z-1),h=Math.hypot(l,c)||1;s=l/h,a=c/h,Math.abs(s)>Math.abs(a)?(s=Math.sign(s),a=0):(a=Math.sign(a),s=0);const u=Math.max(.3,t.rayDistance(n.x,n.z,-s,-a,4,.05,g=>g===te.BUILD)+.03),f=eM(e.brand,e.id.length*7),d=new ne({map:f.map,emissiveMap:f.emissive,emissive:16777215,emissiveIntensity:.15,roughness:.3});d.userData.nightK=1.2,this.game.world.nightMaterials.push(d);const m=new Q(new gt(e.street.width||9,4.2),d);m.position.set(n.x-s*(u-.04),2.1,n.z-a*(u-.04)),m.lookAt(m.position.x+s,2.1,m.position.z+a),this.game.scene.add(m);const x=new Q(new ae(.08,.9,.9),new ne({color:Ni[e.brand].color,emissive:Ni[e.brand].color,emissiveIntensity:.35})),p=(e.street.width||9)/2+.3;x.position.set(n.x-s*(u-.5)+a*p,4.9,n.z-a*(u-.5)-s*p),x.lookAt(x.position.x+a,4.9,x.position.z-s),x.rotation.y+=Math.PI/2,this.game.scene.add(x),n={x:n.x-s*Math.max(0,u-1.1),z:n.z-a*Math.max(0,u-1.1)}}const o=new Q(new Ea(.75,.95,32),new Wt({color:Ni[e.brand].color,transparent:!0,opacity:.55,side:di}));return o.rotation.x=-Math.PI/2,o.position.set(n.x,.04,n.z),this.game.scene.add(o),{x:n.x,z:n.z,nx:s,nz:a,ring:o}}get inside(){return!!this.current}nearDoor(){const e=this.game.player;for(const t of this.shops)if(Re(e.x,e.z,t.door.x,t.door.z)<1.9)return t;return null}enter(e){const t=this.game,i=t.player;this.current||this.fading||(this.fading=!0,t.audio.door(),t.hud.fade(.9,()=>{this.fading=!1;const n=e.B;this.current=e,this.cityGrid=t.grid,t.grid=n.grid,t.interior=e,n.group.visible=!0,i.x=n.ox,i.z=n.oz+1.6,i.y=0,i.vx=i.vz=0,i.heading=0,t.cam.yaw=Math.PI,t.cam.pitch=.2,this.alarmed=!1,this.alarmLevel=0,this.witnessT=-1,this.copsT=0,this.copWaves=0,this.robT=0,this.time=0,this.pendingOutfit=null,n.lights.slice(0,this.lightPool.length).forEach((s,a)=>{const o=this.lightPool[a];o.visible=!0,o.position.set(n.ox+s.x,n.H-.5,n.oz+s.z),o.color.set(s.color),o.intensity=s.intensity*.3});for(const s of n.tills)s.robbed=s.robbed&&s.robbedAt>t.time-300;this.spawnNpcs(e),e.def.onEnter&&e.def.onEnter(this),t.hud.toast(e.def.welcome||`Bienvenue chez ${Ni[e.def.brand].name}`)}))}leave(e=!1){const t=this.game,i=t.player,n=this.current;if(!n||this.fading&&!e)return;if(this.basket&&this.basket.length&&(this.stolen.push(...this.basket),this.basket=[]),!e&&n.def.gates&&this.stolen.length&&!this.gatesRang){this.gatesRang=!0,t.audio.alarm(),t.hud.toast("BIIIP BIIIP ! Les portiques antivol sonnent !"),this.alarm(1,"antivol");for(const a of this.npcs)a.role==="guard"&&!a.ped.dead&&(a.state="hostile");t.police.setWanted(Math.max(t.police.wanted,1),n.door.x,n.door.z)}const s=()=>{this.cancelAction(),this.removeNpcs(),n.B.group.visible=!1;for(const a of this.lightPool)a.visible=!1,a.intensity=0;if(t.grid=this.cityGrid,t.interior=null,this.current=null,i.x=n.door.x+n.door.nx*1.4,i.z=n.door.z+n.door.nz*1.4,i.y=0,i.vx=i.vz=0,i.heading=Math.atan2(n.door.nx,n.door.nz),t.cam.yaw=i.heading+Math.PI,t.police.wanted>0&&(t.police.lastSeen={x:i.x,z:i.z}),this.stolen.length){const a=Math.round(this.stolen.reduce((o,l)=>o+l.value,0)*.4);t.addMoney(a),t.hud.toast(`Recel : ${this.stolen.map(o=>o.name).join(", ")} revendu(s) ${Ei(a)}`),this.stolen=[]}this.flags.washed||(t.hud.toast("Vous êtes sorti sans vous laver les mains…"),this.flags.washed=!0),this.gatesRang=!1};if(e){s();return}this.fading=!0,t.audio.door(),t.hud.fade(.9,()=>{this.fading=!1,s()})}spawnNpcs(e){const t=this.game,i=e.B;this.npcs=[];const n=t.sky.night;for(const s of i.npcs){if(s.role==="customer"&&se()<n*.5)continue;const a=s.outfit?{...xl(),...s.outfit}:xl();let o=i.ox+s.x,l=i.oz+s.z;if(i.grid.blocked(o,l)&&i.spots.length){const u=se.pick(i.spots);o=i.ox+u.x,l=i.oz+u.z}const c=new Un(t,o,l,{outfit:a,persistent:!0});c.managed=!0,c.heading=s.heading,c.state=s.role==="customer"?s.sit?"sit":"browse":"post",c.health=s.role==="guard"?110:60,t.peds.list.push(c);const h={ped:c,role:s.role,home:{x:i.ox+s.x,z:i.oz+s.z,heading:s.heading},name:s.name,state:c.state,timer:se.range(2,6),till:s.till,anim:s.anim};c.h.gun.visible=!1,this.npcs.push(h),s.till&&(s.till.cashier=h)}}removeNpcs(){for(const e of this.npcs)e.ped.remove();this.npcs=[]}spawnCops(e){const t=this.game,i=this.current.B;for(let n=0;n<e;n++){const s=new Un(t,i.ox-.8+n*1.6,i.oz+.6,{cop:!0,outfit:cf,persistent:!0});s.managed=!0,s.heading=0,t.peds.list.push(s),this.npcs.push({ped:s,role:"cop",state:"hostile",timer:0,shootCd:se.range(.6,1.4),home:{x:s.x,z:s.z,heading:0}})}t.audio.siren(.6,t.time),t.hud.toast("La police entre dans la boutique !")}alarm(e,t=""){if(this.game,e>this.alarmLevel&&(this.alarmLevel=e),!this.alarmed){this.alarmed=!0,this.witnessT=3.5;for(const i of this.npcs)i.ped.dead||(i.role==="customer"?(i.state="flee",i.ped.state="flee"):i.role==="guard"?i.state="hostile":i.state!=="hands"&&(i.state="cower"))}}watched(){const e=this.game.player,t=this.game.grid;for(const i of this.npcs){if(i.ped.dead||i.role==="customer"||i.role==="cop"||Re(i.ped.x,i.ped.z,e.x,e.z)>9)continue;const s=Math.atan2(e.x-i.ped.x,e.z-i.ped.z);if(Math.cos(s-i.ped.heading)>.2&&t.lineOfSight(i.ped.x,i.ped.z,e.x,e.z))return i}return null}moveNpc(e,t,i,n,s){const a=e.ped,o=this.game.grid,l=t-a.x,c=i-a.z,h=Math.hypot(l,c);if(h<.15)return a.speed=0,!0;const u=Math.atan2(l,c);for(const f of[0,.6,-.6,1.2,-1.2,1.9,-1.9]){const d=u+f,m=Math.min(h,n*s),x=a.x+Math.sin(d)*m,p=a.z+Math.cos(d)*m,g=a.x+Math.sin(d)*.45,v=a.z+Math.cos(d)*.45;if(!o.blocked(x,p)&&!o.blocked(g,v))return a.x=x,a.z=p,a.heading=si(a.heading,d,10,s),a.speed=n,h<.4}return a.speed=0,!1}updateNpcs(e){const t=this.game,i=t.player,n=this.current.B,s={x:n.ox,z:n.oz+.6};for(let a=this.npcs.length-1;a>=0;a--){const o=this.npcs[a],l=o.ped;if(l.removed){this.npcs.splice(a,1);continue}if(l.dead){l.deadTime+=e,l.h.animate(e,0,"dead"),l.sync(),this.alarmed||this.alarm(2,"meurtre");continue}if(l.state==="hands"&&o.role!=="guard"&&o.role!=="cop"){l.timer-=e,this.alarmed||this.alarm(1,"menace"),l.speed=0,l.h.animate(e,0,"hands"),l.sync(),l.timer<=0&&(l.state=o.role==="customer"?"flee":"cower",o.state=l.state);continue}(l.state==="flee"||l.state==="phone")&&o.state!=="flee"&&o.role!=="guard"&&o.role!=="cop"&&(this.alarmed||this.alarm(1,"panique"),o.state=o.role==="customer"?"flee":"cower");let c="idle";o.timer-=e;const h=Re(l.x,l.z,i.x,i.z);switch(o.state){case"post":{this.moveNpc(o,o.home.x,o.home.z,1.4,e),l.speed===0&&(l.heading=si(l.heading,o.home.heading,6,e)),c=l.speed>0?"walk":o.anim||"idle",h<4&&l.speed===0&&o.role!=="cook"&&(l.heading=si(l.heading,Math.atan2(i.x-l.x,i.z-l.z),3,e));break}case"browse":{if(!o.target||o.timer<=0){const f=n.spots.length?se.pick(n.spots):{x:se.range(-n.W/2+1,n.W/2-1),z:se.range(2,n.D-2)};o.target={x:n.ox+f.x+se.range(-.5,.5),z:n.oz+f.z+se.range(-.5,.5)},o.timer=se.range(6,14)}const u=this.moveNpc(o,o.target.x,o.target.z,1.2,e);c=l.speed>0?"walk":"idle",u&&se()<e*.2&&(o.timer=0);break}case"sit":{l.x=o.home.x,l.z=o.home.z,l.heading=o.home.heading,l.speed=0,c="sit";break}case"flee":{if(c="run",this.moveNpc(o,s.x,s.z,4.5,e)||Re(l.x,l.z,s.x,s.z)<.8){l.remove(),this.npcs.splice(a,1);continue}break}case"cower":{l.speed=0,c="crouch";break}case"hostile":{if(o.role==="cop"){const u=t.grid.lineOfSight(l.x,l.z,i.x,i.z);h>4||!u?(this.moveNpc(o,i.x,i.z,3.6,e),c="run"):(l.speed=0,c="aim",l.heading=si(l.heading,Math.atan2(i.x-l.x,i.z-l.z),10,e)),l.h.gun.visible=!0,o.shootCd-=e,u&&h<16&&o.shootCd<=0&&!i.dead&&(o.shootCd=se.range(.8,1.5),t.weapons.npcShoot({x:l.x,z:l.z,y:1.45},i,.32)),h<1.8&&!t.input.aiming()&&(this.arrestT=(this.arrestT||0)+e,this.arrestT>1.8&&!i.dead&&(this.arrestT=0,t.busted())),h<1.8&&l.speed===0&&(c="aim")}else h>1.1?(this.moveNpc(o,i.x,i.z,4.6,e),c="run"):(l.speed=0,l.heading=si(l.heading,Math.atan2(i.x-l.x,i.z-l.z),12,e),o.punchCd=(o.punchCd||0)-e,o.punchCd<=0&&!i.dead&&(o.punchCd=.9,l.punchT=.3,i.hurt(9),t.audio.punch(),t.cam.shake=.15),c="punch");break}default:c="idle"}l.punchT>0&&(l.punchT=Math.max(0,l.punchT-e),c="punch"),l.h.animate(e,l.speed,c,l.punchT>0?1-l.punchT/.3:0),l.sync()}for(let a=0;a<this.npcs.length;a++){const o=this.npcs[a].ped;if(o.dead||this.npcs[a].state==="sit")continue;const l=o.x-i.x,c=o.z-i.z,h=Math.hypot(l,c);if(h<.6&&h>1e-4){const u=(.6-h)/h;t.grid.blocked(o.x+l*u,o.z+c*u)||(o.x+=l*u,o.z+=c*u)}}}doAction(e,t,i,n={}){const s=this.game.player;this.action={label:e,dur:t,t:0,done:i,...n},s.busy=!0,s.busyAnim=n.anim||"work",s.busyHeading=n.heading,s.busyY=n.y||0,n.sound&&n.sound()}doMeter(e,t,i,n){const s=this.game.player;this.meter={label:e,k:0,speed:t,zone:i,done:n},s.busy=!0,s.busyAnim="work"}cancelAction(){const e=this.game.player;this.action=null,this.meter=null,e.busy=!1,e.busyHeading=void 0,e.busyY=0,this.game.hud.progress(null),this.game.hud.meter(null)}updateAction(e){const t=this.game;if(this.action){const i=this.action;if(i.t+=e,t.hud.progress(i.label,i.t/i.dur),i.tick&&i.tick(e,i.t/i.dur),i.t>=i.dur){const n=i.done;this.cancelAction(),n(this)}return!0}if(this.meter){const i=this.meter;if(i.k+=e*i.speed,t.hud.meter(i.label,i.k,i.zone),t.input.hit("KeyE")||i.k>=1.08){const n=i.k,s=i.done,a=n>=i.zone[0]&&n<=i.zone[1]?"parfait":n<i.zone[0]?"tôt":"tard";this.cancelAction(),s(a,this)}return!0}return!1}buy(e,t){const i=this.game;return()=>i.money<e?(i.hud.toast("Pas assez d’argent."),i.audio.fail(),!1):(i.addMoney(-e),i.audio.cash(),this.flags.receipt=!0,t(),!0)}heal(e,t){const i=this.game.player;i.health=Math.min(100,i.health+e),t&&this.game.hud.toast(t)}steal(e){const t=this.game,i=this.watched();if(t.audio.click(),i){t.hud.toast(i.role==="guard"?"Le vigile vous a vu ! Il arrive…":`${i.name||"Un vendeur"} vous a vu voler !`);for(const n of this.npcs)n.role==="guard"&&!n.ped.dead&&(n.state="hostile");this.alarm(1,"vol"),t.police.setWanted(Math.max(t.police.wanted,1),this.current.door.x,this.current.door.z)}else t.hud.toast(`${e.name} : dans la poche, personne n’a rien vu.`);this.stolen.push(e)}updateTills(e){const t=this.game,i=t.player,n=this.current.B;let s=null;if(t.input.aiming()&&i.weapon!=="fists"&&!i.busy){const o=new I;t.camera.getWorldDirection(o);const l=Math.hypot(o.x,o.z)||1;for(const c of n.tills){const h=c.cashier;if(c.robbed||!h||h.ped.dead||h.ped.removed)continue;const u=h.ped.x-i.x,f=h.ped.z-i.z,d=Math.hypot(u,f);if(d>7)continue;if((u*o.x+f*o.z)/(d*l)>.97||i.aimTarget&&i.aimTarget.target===h.ped){s=c;break}}}if(s){const o=s;if(this.robT+=e,o.cashier.ped.state="hands",o.cashier.ped.timer=3,t.hud.progress(`Braquage : ${o.cashier.name||"le caissier"} vide la caisse…`,this.robT/4),this.robT>.2&&!this.alarmed&&this.alarm(2,"braquage"),this.robT>=4){o.robbed=!0,o.robbedAt=t.time,this.robT=0,t.hud.progress(null);const l=Math.round(se.range(o.cash[0],o.cash[1])),c=n.ox+o.x,h=n.oz+o.z;for(let u=0;u<4;u++)t.pickups.spawn("cash",c+se.range(-.6,.6),h+se.range(-.3,.3),{amount:Math.round(l/4),ttl:60});t.police.setWanted(Math.max(t.police.wanted,2),this.current.door.x,this.current.door.z),t.stats.robberies=(t.stats.robberies||0)+1,t.hud.toast(`Caisse vidée : ${Ei(l)} sur le comptoir. L’alarme silencieuse est partie !`),t.audio.cash()}}else this.robT>0&&(this.robT=Math.max(0,this.robT-e*.5),this.robT===0?t.hud.progress(null):t.hud.progress("Braquage interrompu…",this.robT/4))}update(e){const t=this.game,i=t.player,n=t.input;if(!this.current){if(i.vehicle||i.dead)return;const h=this.nearDoor();h&&(t.hud.help(`E : entrer — ${Ni[h.def.brand].name}`),n.hit("KeyE")&&this.enter(h));for(const u of this.shops)u.door.ring.material.opacity=.35+Math.sin(t.time*3)*.15;return}const s=this.current,a=s.B;if(this.time+=e,this.updateNpcs(e),i.dead){this.cancelAction();return}const o=this.updateAction(e);if(this.updateTills(e),s.def.update&&s.def.update(this,e),this.witnessT>0&&(this.witnessT-=e,this.witnessT<=0&&this.npcs.some(h=>!h.ped.dead&&h.role!=="cop")&&t.police.wanted<this.alarmLevel&&(t.police.setWanted(this.alarmLevel,s.door.x,s.door.z),t.hud.toast("Quelqu’un a appelé la police."))),this.lastShots!==void 0&&t.stats.shots>this.lastShots&&this.alarm(2,"coups de feu"),this.lastShots=t.stats.shots,t.police.wanted>0&&(this.copsT+=e,this.copsT>18&&this.copWaves<3&&(this.copsT=0,this.copWaves++,this.spawnCops(Math.min(3,t.police.wanted)))),o)return;let l=null,c=1/0;for(const h of a.acts){if(h.cond&&!h.cond(this))continue;const u=Re(i.x,i.z,a.ox+h.x,a.oz+h.z);u<(h.r||1.3)&&u<c&&(c=u,l=h)}if(l){const h=typeof l.label=="function"?l.label(this):l.label;t.hud.help(`E : ${h}`),n.hit("KeyE")&&l.act(this,l)}else i.aimTarget&&i.aimTarget.kind==="ped"&&a.tills.some(h=>h.cashier&&h.cashier.ped===i.aimTarget.target&&!h.robbed)&&t.hud.help("Gardez la cible pour braquer la caisse")}}class wM{constructor(e){this.game=e,this.riding=null,this.wheel=e.world.bellecour.wheel,this.stations=e.world.metroStations||[]}get cityCard(){return this.game.interiors.flags.cityCard}pay(e,t){const i=this.game;return this.cityCard?(i.hud.toast(`${t} : Lyon City Card, c’est gratuit.`),!0):i.money<e?(i.hud.toast("Pas assez d’argent."),i.audio.fail(),!1):(i.addMoney(-e),i.audio.cash(),!0)}startRide(){const e=this.game,t=this.wheel;if(!this.pay(9,"Grande roue"))return;let i=0,n=1/0;t.gondolas.forEach((s,a)=>{const o=Math.sin(s.userData.a+t.angle);o<n&&(n=o,i=a)}),e.hud.fade(.8,()=>{this.riding={k:i,t:0,dur:50,yaw:Math.PI/2,pitch:-.1},e.player.h.root.visible=!1,e.hud.toast("Grande roue : regardez autour de vous (souris). E pour descendre.")})}stop(){if(!this.riding)return;const e=this.game,t=e.player,i=this.wheel.booth;this.riding=null,t.h.root.visible=!0,t.x=i.x,t.z=i.z+1,e.cam.yaw=0}updateRide(e){const t=this.game,i=this.riding,n=this.wheel,s=t.camera;i.t+=e,n.angle+=e*.08;const a=t.input.look();i.yaw-=a.dx,i.pitch=gi(i.pitch-a.dy,-1.2,.9);const o=n.gondolaWorld(i.k,new I);s.position.set(o.x,o.y-.6,o.z);const l=new I(Math.sin(i.yaw)*Math.cos(i.pitch),Math.sin(i.pitch),Math.cos(i.yaw)*Math.cos(i.pitch));s.lookAt(s.position.clone().add(l)),Math.abs(s.fov-70)>.1&&(s.fov=70,s.updateProjectionMatrix()),t.player.x=o.x,t.player.z=o.z,t.hud.help(`Grande roue — ${Math.max(0,Math.ceil(i.dur-i.t))} s · E : descendre`),(i.t>i.dur||t.input.hit("KeyE")&&i.t>1)&&t.hud.fade(.8,()=>this.stop())}nearStation(){const e=this.game.player;for(const t of this.stations)for(const i of t.entrances)if(Re(e.x,e.z,i.x,i.z)<2.2)return t;return null}openMetro(e){const t=this.game,i=this.stations.filter(n=>n!==e).map(n=>({label:`Métro ${n.lines.includes("D")?"A":n.lines} → ${n.name}`,price:this.cityCard?0:2,action:()=>this.pay(2,"Ticket TCL")?(t.hud.closeShop(),t.hud.fade(1.4,()=>{const s=n.entrances[0],a=s.ry||0;t.player.x=s.x+Math.sin(a)*2,t.player.z=s.z+Math.cos(a)*2,t.player.heading=a,t.cam.yaw=a,t.hud.toast(`Station ${n.name}. « Attention à la fermeture des portes. »`),t.police.wanted>0&&(t.police.lastSeen=null,t.police.evade=t.police.evadeNeeded*.6)}),!0):!1}));t.hud.shop(`Métro — ${e.name}`,"Ticket 2 € (gratuit avec la Lyon City Card). Le métro vous fait aussi semer la police.",i)}update(e){const t=this.game,i=t.player;if(this.riding){this.updateRide(e);return}if(t.interior||i.vehicle||i.dead)return;const n=this.wheel.booth;if(Re(i.x,i.z,n.x,n.z)<2){t.hud.help(`E : faire un tour de grande roue (${this.cityCard?"City Card":"9 €"})`),t.input.hit("KeyE")&&this.startRide();return}const s=this.nearStation();s&&(t.hud.help(`E : prendre le métro (${s.name})`),t.input.hit("KeyE")&&this.openMetro(s))}}const bo="gran-theft-praline-save-v1";class EM{constructor(){this.map={}}on(e,t){return(this.map[e]=this.map[e]||[]).push(t),()=>{this.map[e]=this.map[e].filter(i=>i!==t)}}emit(e,...t){for(const i of this.map[e]||[])i(...t)}}class AM{constructor(e){this.renderer=new b_({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.75)),this.renderer.setSize(innerWidth,innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=js,this.renderer.toneMapping=Sa,this.renderer.toneMappingExposure=1,e.appendChild(this.renderer.domElement),this.scene=new Du,this.camera=new ni(62,innerWidth/innerHeight,.1,2600),this.input=new Rv(this.renderer.domElement),this.audio=new Cv,this.events=new EM,this.sky=new Av(this.scene),this.world=new Ev(this.scene),this.gfx=new fM(this.renderer,this.scene,this.camera,this.sky),this.vehicles=[],this.time=0,this.money=0,this.state="loading",this.paused=!1,this.pauseReason=null,this.stats={kills:0,copKills:0,cars:0,carjacks:0,shots:0,traboules:0},this.save={pralines:[]},this.god=!1,addEventListener("resize",()=>{this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.gfx.resize()})}async init(e){await this.world.load(e),this.grid=this.world.grid,e("Calcul des itinéraires…"),this.grid.buildNav(),this.effects=new Qv(this.scene);const t=this.world.bellecourCenter;this.spawnPoint={x:t.x+16,z:t.z+20},this.player=new Uv(this,this.spawnPoint.x,this.spawnPoint.z),this.cam=new Ov(this,this.camera),this.cam.yaw=Math.atan2(this.spawnPoint.x-t.x,this.spawnPoint.z-t.z),this.peds=new Gv(this),this.traffic=new Wv(this),this.police=new Kv(this),this.weapons=new Nv(this),this.pickups=new $v(this),this.missions=new Jv(this),this.interior=null,this.interiors=new TM(this),this.attractions=new wM(this),this.hud=new iM(this),this.state="title",document.addEventListener("pointerlockchange",()=>{!this.input.locked&&this.state==="play"&&!this.paused&&this.setPaused(!0,"menu")}),this.lastT=performance.now(),this.renderer.setAnimationLoop(()=>this.frame())}hasSave(){try{return!!localStorage.getItem(bo)}catch{return!1}}newGame(e){let t=null;if(e)try{t=JSON.parse(localStorage.getItem(bo))}catch{t=null}const i=this.player;t?(this.money=t.money||0,this.save.pralines=t.pralines||[],i.ammo=t.ammo||{},i.weapon=t.weapon&&(t.weapon==="fists"||i.ammo[t.weapon])?t.weapon:"fists",i.armor=t.armor||0,i.health=Math.max(50,t.health||100),this.sky.time=t.time??10,Object.assign(this.stats,t.stats||{})):(this.money=250,this.save.pralines=[],this.sky.time=9.5),i.x=this.spawnPoint.x,i.z=this.spawnPoint.z,this.pickups.init(this.save.pralines),this.missions.init(t&&t.mission||0),this.state="play",this.audio.start(),this.input.lock(),t?this.hud.toast("Partie chargée."):(this.hud.big("GRAN THEFT PRALINE","Lyon, Presqu’île. Les Sucrerouge ont volé toutes les pralines de la ville.",5),setTimeout(()=>this.hud.toast("Allez voir Tatie Rose : suivez le marqueur rose sur la minicarte."),5e3))}persist(){const e=this.player,t={money:this.money,pralines:this.save.pralines,ammo:e.ammo,weapon:e.weapon,armor:e.armor,health:e.health,time:this.sky.time,mission:this.missions.index,stats:this.stats,savedAt:Date.now()};try{localStorage.setItem(bo,JSON.stringify(t))}catch{}}addMoney(e){this.money=Math.max(0,this.money+e),e>0&&this.audio.cash()}addVehicle(e){this.vehicles.push(e),this.scene.add(e.mesh)}removeVehicle(e){const t=this.vehicles.indexOf(e);t>=0&&this.vehicles.splice(t,1),this.scene.remove(e.mesh),e.removed=!0,e.driver&&e.driver!=="player"&&e.driver.remove&&e.driver.remove();for(const i of e.crew||[])i.inVehicle===e&&i.remove();this.player.lastVehicle===e&&(this.player.lastVehicle=null)}setPaused(e,t="menu"){this.paused=e,this.pauseReason=e?t:null;const i=document.getElementById("pause");i.style.display=e&&t==="menu"?"flex":"none",e?(this.input.unlock(),this.audio.engine(!1,0,0),this.audio.siren(0,0)):this.state==="play"&&this.input.lock()}wasted(){this.endLife("VOUS ÊTES MORT","hopital",.1,"Hôpital : soins facturés")}busted(){this.endLife("ARRÊTÉ","commissariat",.12,"Commissariat : armes confisquées, amende payée")}endLife(e,t,i,n){const s=this.player;s.dead||(s.dead=!0,e==="ARRÊTÉ"&&(s.health=Math.max(s.health,1)),s.vehicle&&s.exitVehicle(!0),this.missions.active&&this.missions.fail(e==="ARRÊTÉ"?"Vous avez été arrêté.":"Vous êtes mort."),this.hud.big(e,"",4),this.audio.fail(),setTimeout(()=>{this.hud.fade(1.2,()=>{this.interior&&this.interiors.leave(!0),this.attractions.stop();const a=this.world.pois[t],o=Math.max(100,Math.round(this.money*i));this.money=Math.max(0,this.money-o),t==="commissariat"&&(s.ammo={}),s.weapon=s.hasWeapon(s.weapon)?s.weapon:"fists",s.x=a.x+a.nx*2,s.z=a.z+a.nz*2,s.y=0,s.health=100,s.armor=t==="hopital"?0:s.armor,s.dead=!1,s.vx=s.vz=0,s.h.fall=0,this.police.reset(),this.cam.yaw=Math.atan2(a.nx,a.nz)+Math.PI/2,this.hud.toast(`${n} : -${Ei(o)}`),this.persist()})},3500))}updateVehicles(e){const t=this.player;Bv(this.vehicles,(i,n,s)=>{var l;const a=Math.max(0,s-3)*22;i.damage(a),n.damage(a),s>4&&Re(i.x,i.z,t.x,t.z)<50&&this.audio.crash(s);const o=i===t.vehicle?n:n===t.vehicle?i:null;o&&s>5&&((o.police||(l=o.crew)!=null&&l.length)&&this.police.crime(2,o.x,o.z,"cop"),o.ai&&o.driver&&!o.police&&(o.ai.mode="panic"),this.events.emit("vehicleShot",o),this.cam.shake=Math.min(.5,s*.03))});for(const i of this.vehicles){if(!i.driver&&!i.ai&&i!==t.vehicle&&i.speed>.05&&i.physics(e,{throttle:0,steer:0,handbrake:!0},this.grid),i.burnTimer>0&&!i.dead)i.burnTimer-=e,Math.random()<e*25&&this.effects.fire(new I(i.x+se.range(-.5,.5),1.2,i.z+se.range(-.5,.5))),i.burnTimer<=0&&this.explodeVehicle(i);else if(!i.dead&&i.health<i.maxHealth*.4&&Re(i.x,i.z,t.x,t.z)<80){if(i.smokeT-=e,i.smokeT<=0){i.smokeT=.15;const n=Math.sin(i.heading),s=Math.cos(i.heading);this.effects.smoke(new I(i.x+n*i.halfL*.8,1.1,i.z+s*i.halfL*.8),i.health<i.maxHealth*.2?.15:.6,.6)}}else i.dead&&Math.random()<e*2&&Re(i.x,i.z,t.x,t.z)<60&&this.effects.smoke(new I(i.x,1,i.z),.1,.8);i.visuals(e,this.sky.night,this.time)}}explodeVehicle(e){const t=this.player;e.explode();const i=new I(e.x,1,e.z);this.effects.explosion(i);const n=Re(e.x,e.z,t.x,t.z);this.audio.explosion(),this.cam.shake=Math.max(this.cam.shake,Math.max(0,1-n/40)),e.driver&&e.driver!=="player"&&e.driver.die&&(e.driver.inVehicle=null,e.driver.x=e.x+1,e.driver.die(null)),t.vehicle===e?(t.exitVehicle(!0),t.hurt(200)):n<7&&t.hurt(90*(1-n/7));for(const s of this.peds.list){if(s.inVehicle||s.dead)continue;const a=Re(s.x,s.z,e.x,e.z);a<6?s.damage(200,e.lastHitBy||null):a<25&&!s.cop&&(s.state="flee",s.threat={x:e.x,z:e.z},s.timer=10)}for(const s of this.vehicles){if(s===e)continue;const a=Re(s.x,s.z,e.x,e.z);if(a<7){s.damage(500*(1-a/7));const o=(7-a)*1.5;s.vx+=(s.x-e.x)/(a||1)*o,s.vz+=(s.z-e.z)/(a||1)*o}}(e.lastHitBy==="player"||e.playerOwned)&&this.police.crime(e.police?3:2,e.x,e.z,"explosion"),this.events.emit("vehicleExploded",e)}frame(){const e=performance.now();let t=(e-this.lastT)/1e3;this.lastT=e,t=Math.min(t,.05);const i=this.input;if(i.pollPad(),this.state==="title"){this.time+=t;const n=this.time*.05;this.camera.position.set(10+Math.sin(n)*60,45,Math.cos(n)*90),this.camera.lookAt(10,8,0);const s=this.sky.update(t*.2,{x:10,z:0});this.world.setNight(s.night),this.world.update(t,this.time,s.night),this.world.backdrop.update(s.night)}else this.state==="play"&&(i.hit("Escape")&&this.hud.shopOpen?this.hud.closeShop():i.hit("KeyM")&&!this.hud.shopOpen?this.hud.toggleMap():i.hit("Escape")&&this.hud.mapOpen?this.hud.toggleMap():i.hit("KeyP")&&!this.hud.shopOpen&&!this.hud.mapOpen&&this.setPaused(!this.paused,"menu"),this.paused||this.update(t));this.state!=="loading"&&this.gfx.render(t,this.sky.night,!!this.interior),i.endFrame()}update(e){this.time+=e,!this.input.locked&&!this.paused&&this.input.clicked&&this.input.lock(),this.attractions.riding||this.player.update(e),this.interior||(this.traffic.update(e),this.police.update(e)),this.peds.update(e),this.interior||this.updateVehicles(e),this.pickups.update(e),this.interior||this.missions.update(e),this.interiors.update(e),this.attractions.update(e),this.attractions.riding||this.cam.update(e),this.effects.update(e);const t=this.sky.update(e,this.player);this.interior&&(this.sky.hemi.intensity*=.3,this.sky.sun.intensity*=.2),this.world.setNight(t.night),this.world.update(e,this.time,t.night),this.world.backdrop.update(t.night),this.hud.update(e)}}const hu=document.getElementById("loading-text"),Ii=new AM(document.getElementById("app"));window.__gtp=Ii;Ii.init(r=>{hu.textContent=r}).then(()=>{document.getElementById("loading").style.display="none";const r=document.getElementById("title");r.style.display="flex";const e=document.getElementById("btn-continue");e.style.display=Ii.hasSave()?"block":"none";const t=a=>{r.style.display="none",document.getElementById("hud").style.display="block",Ii.newGame(a)};document.getElementById("btn-new").onclick=()=>t(!1),e.onclick=()=>t(!0),document.getElementById("btn-resume").onclick=()=>Ii.setPaused(!1),document.getElementById("btn-save").onclick=()=>{Ii.hud.toast("Sauvegarde : allez à la planque (marqueur vert)."),Ii.setPaused(!1)};const i=document.getElementById("vol");i.oninput=()=>Ii.audio.setVolume(i.value/100);const n=document.getElementById("sens");n.oninput=()=>{Ii.input.sensitivity=n.value/50};const s=document.getElementById("quality");s.value=Ii.gfx.quality,s.onchange=()=>Ii.gfx.setQuality(s.value),window.__ready=!0}).catch(r=>{hu.textContent="Erreur de chargement : "+r.message,console.error(r)});
